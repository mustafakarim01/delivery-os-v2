#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { parse as parse_yaml } from 'yaml';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const docs_root = path.resolve(__dirname, '..');
const sources_root = path.join(docs_root, 'sources');
const manifest_path = path.join(docs_root, 'MANIFEST.yaml');

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120) || 'index';
}

function stable_url_suffix(value) {
  return crypto.createHash('sha256').update(value).digest('hex').slice(0, 12);
}

function parse_args(argv) {
  const args = {
    tier: 'priority',
    dry_run: false,
    force: false,
    source_ids: [],
  };

  for (const arg of argv) {
    if (arg === '--dry-run') args.dry_run = true;
    if (arg === '--force') args.force = true;
    if (arg.startsWith('--tier=')) args.tier = arg.split('=')[1];
    if (arg.startsWith('--source=')) {
      args.source_ids.push(...arg.split('=')[1].split(',').filter(Boolean));
    }
  }

  return args;
}

function load_manifest() {
  return parse_yaml(fs.readFileSync(manifest_path, 'utf8'));
}

function parse_llms_index(content) {
  const links = [];
  const seen = new Set();
  const markdown_pattern = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g;
  let match;

  while ((match = markdown_pattern.exec(content)) !== null) {
    const url = match[2].trim();
    if (seen.has(url)) continue;
    seen.add(url);
    links.push({
      title: match[1].trim(),
      url,
    });
  }

  // Cursor llms.txt (and some others) list bare URLs: "- https://cursor.com/docs/hooks.md"
  const bare_pattern = /^\s*[-*]\s+(https?:\/\/\S+)/gm;
  while ((match = bare_pattern.exec(content)) !== null) {
    let url = match[1].trim().replace(/[),.;]+$/, '');
    // Repair occasional concatenation glitches in upstream indexes.
    url = url.replace(/^(https?:\/\/cursor\.com)https:\/\/cursor\.com\//, '$1/');
    if (seen.has(url)) continue;
    seen.add(url);
    const path_part = url.replace(/^https?:\/\/[^/]+/, '').replace(/\.mdx?$/i, '');
    const title = path_part.split('/').filter(Boolean).pop() || url;
    links.push({ title, url });
  }

  return links;
}

function normalize_fetch_url(url) {
  if (url.endsWith('.md') || url.endsWith('.mdx')) return url;
  if (url.includes('cursor.com/docs/')) return url;
  if (url.includes('shopify.dev/docs/')) return url;
  if (url.includes('w3.org/')) return url;
  if (url.includes('developer.adobe.com/')) return url;
  if (url.includes('herd.laravel.com/docs/')) return url;
  if (url.endsWith('.txt')) return url;
  return url;
}

/** Cursor serves some pages only without .md and others only with .md — try both. */
function candidate_fetch_urls(url) {
  const normalized = normalize_fetch_url(url);
  const candidates = [normalized];
  if (normalized.endsWith('.md')) {
    candidates.push(normalized.slice(0, -3));
  } else if (!normalized.endsWith('.mdx') && !normalized.endsWith('.txt') && !normalized.includes('llms.txt')) {
    candidates.push(`${normalized.replace(/\/$/, '')}.md`);
  }
  return [...new Set(candidates)];
}

async function fetch_first_ok(urls, policy) {
  let last_error;
  for (const url of urls) {
    try {
      return { url, body: await fetch_with_retries(url, policy) };
    } catch (error) {
      last_error = error;
    }
  }
  throw last_error;
}

function target_path_for(category, source_id, url, title = '') {
  const category_dir = path.join(sources_root, category);
  const ext = url.endsWith('.mdx') ? '.mdx' : '.md';
  const base_name = source_id || slugify(title || url);
  return path.join(category_dir, `${base_name}${ext}`);
}

function build_frontmatter({ source_id, source_url, relevance, title = '' }) {
  const fetched_at = new Date().toISOString();
  return [
    '---',
    `source_id: ${source_id}`,
    `source_url: ${JSON.stringify(source_url)}`,
    `fetched_at: ${fetched_at}`,
    'fidelity: full',
    `relevance: ${JSON.stringify(relevance || '')}`,
    title ? `title: ${JSON.stringify(title)}` : null,
    '---',
    '',
  ].filter((line) => line !== null).join('\n');
}

async function fetch_text(url, policy) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), policy.timeout_ms);

  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': policy.user_agent,
        Accept: 'text/markdown, text/plain, text/html, */*',
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} for ${url}`);
    }

    return await response.text();
  } finally {
    clearTimeout(timeout);
  }
}

async function fetch_with_retries(url, policy) {
  let last_error;

  for (let attempt = 0; attempt <= policy.max_retries; attempt += 1) {
    try {
      return await fetch_text(url, policy);
    } catch (error) {
      last_error = error;
      if (attempt < policy.max_retries) {
        await sleep(policy.delay_ms * (attempt + 2));
      }
    }
  }

  throw last_error;
}

async function write_snapshot({
  category,
  source_id,
  source_url,
  relevance,
  title,
  body,
  dry_run,
  force,
}) {
  const target_path = target_path_for(category, source_id, source_url, title);
  const frontmatter = build_frontmatter({ source_id, source_url, relevance, title });
  const content = `${frontmatter}## Fetched public source\n\n${body.trim()}\n\n## Delivery OS interpretation\n\n${relevance || 'Cached official source for manifest-scoped research.'}\n`;

  if (!dry_run) {
    fs.mkdirSync(path.dirname(target_path), { recursive: true });
    if (!force && fs.existsSync(target_path)) {
      const existing = fs.readFileSync(target_path, 'utf8');
      if (existing === content) {
        return { target_path, skipped: true };
      }
    }
    fs.writeFileSync(target_path, content);
  }

  return { target_path, skipped: false };
}

async function fetch_source(source, policy, options) {
  if (source.curated) {
    const target_path = resolve_target_path(source);
    if (!fs.existsSync(target_path)) {
      throw new Error(`curated cache missing: ${target_path}`);
    }
    return { target_path, skipped: true, ok: true, source_id: source.id, curated: true };
  }

  const { url: fetch_url, body: raw_body } = await fetch_first_ok(
    candidate_fetch_urls(source.url),
    policy,
  );
  const body = normalize_body(source.url, raw_body);
  const target_path = resolve_target_path(source);
  const frontmatter = build_frontmatter({
    source_id: source.id,
    source_url: source.url,
    relevance: source.relevance,
    title: source.id,
  });
  const content = `${frontmatter}## Fetched public source\n\n${body.trim()}\n\n## Delivery OS interpretation\n\n${source.relevance || 'Cached official source for manifest-scoped research.'}\n`;

  if (!options.dry_run) {
    fs.mkdirSync(path.dirname(target_path), { recursive: true });
    if (!options.force && fs.existsSync(target_path)) {
      const existing = fs.readFileSync(target_path, 'utf8');
      if (existing === content) {
        return { target_path, skipped: true, ok: true, source_id: source.id, fetch_url };
      }
    }
    fs.writeFileSync(target_path, content);
  }

  return { target_path, skipped: false, ok: true, source_id: source.id, fetch_url };
}

function link_passes_index_filters(link, source) {
  const url = String(link.url || '').trim();
  if (!url.startsWith('http')) return false;
  // Skip non-English locale mirrors (e.g. cursor.com/es/docs/...).
  if (/^https?:\/\/cursor\.com\/(cn|ja|zh-Hant|es|fr|pt-BR|ko|ru|tr|id|de|hi)\//i.test(url)) {
    return false;
  }
  const include_prefixes = source.index_url_include || [];
  if (include_prefixes.length > 0
    && !include_prefixes.some((prefix) => url.startsWith(prefix))) {
    return false;
  }
  const exclude_substrings = source.index_url_exclude || [];
  if (exclude_substrings.some((part) => url.includes(part))) {
    return false;
  }
  return true;
}

async function fetch_index_entries(source, policy, options) {
  const index_body = await fetch_with_retries(source.url, policy);
  const links = parse_llms_index(index_body).filter((link) => link_passes_index_filters(link, source));
  const limit = source.index_limit ?? links.length;
  const selected = links.slice(0, limit);
  const results = [];

  await write_snapshot({
    category: source.category,
    source_id: `${source.id}-index`,
    source_url: source.url,
    relevance: source.relevance,
    title: `${source.id} index`,
    body: index_body,
    dry_run: options.dry_run,
    force: options.force,
  });

  for (const link of selected) {
    await sleep(policy.delay_ms);
    const entry_id = `${source.id}-${slugify(link.title)}-${stable_url_suffix(link.url)}`;
    const entry_url = link.url;

    try {
      const { url: resolved_url, body: raw_body } = await fetch_first_ok(
        candidate_fetch_urls(entry_url),
        policy,
      );
      const body = normalize_body(entry_url, raw_body);
      const result = await write_snapshot({
        category: source.category,
        source_id: entry_id,
        source_url: link.url,
        relevance: source.relevance,
        title: link.title,
        body,
        dry_run: options.dry_run,
        force: options.force,
      });
      results.push({ ...result, source_id: entry_id, ok: true, fetch_url: resolved_url });
    } catch (error) {
      results.push({
        source_id: entry_id,
        ok: false,
        error: error.message,
        url: entry_url,
      });
    }
  }

  return results;
}

function collect_sources(manifest, tier_name) {
  const tier = manifest.tiers?.[tier_name];
  if (!tier) {
    return [];
  }
  return tier.sources || [];
}

function collect_all_tier_sources(manifest, tier_names) {
  const sources = [];
  for (const tier_name of tier_names) {
    sources.push(...collect_sources(manifest, tier_name));
  }
  return sources;
}

function normalize_body(_source_url, body) {
  return body.trim();
}

function resolve_target_path(source) {
  if (source.cache_path) {
    const rel = source.cache_path.replace(/^packages\/official-docs\/sources\//, '');
    return path.join(sources_root, rel);
  }
  return target_path_for(source.category, source.id, source.url, source.id);
}

async function main() {
  const options = parse_args(process.argv.slice(2));
  const manifest = load_manifest();
  const policy = manifest.fetch_policy;
  const tier_names = options.tier === 'all'
    ? Object.keys(manifest.tiers || {})
    : [options.tier];
  const collected_sources = collect_all_tier_sources(manifest, tier_names);
  const sources = options.source_ids.length > 0
    ? collected_sources.filter((source) => options.source_ids.includes(source.id))
    : collected_sources;
  if (sources.length === 0 && options.tier !== 'all' && options.tier !== 'curated') {
    throw new Error(`unknown tier or empty source selection: ${options.tier}`);
  }

  const summary = {
    tier: options.tier,
    dry_run: options.dry_run,
    fetched: 0,
    skipped: 0,
    failed: 0,
    results: [],
  };

  for (const source of sources) {
    await sleep(policy.delay_ms);

    try {
      if (source.index) {
        const index_results = await fetch_index_entries(source, policy, options);
        for (const result of index_results) {
          if (result.ok) {
            summary.fetched += result.skipped ? 0 : 1;
            summary.skipped += result.skipped ? 1 : 0;
          } else {
            summary.failed += 1;
          }
          summary.results.push(result);
        }
      } else {
        const result = await fetch_source(source, policy, options);
        summary.fetched += result.skipped ? 0 : 1;
        summary.skipped += result.skipped ? 1 : 0;
        summary.results.push({ ...result, source_id: source.id });
      }
    } catch (error) {
      summary.failed += 1;
      summary.results.push({
        source_id: source.id,
        ok: false,
        error: error.message,
        url: source.url,
      });
    }
  }

  if (!options.dry_run) {
    const report_path = path.join(docs_root, 'fetch-report.json');
    fs.writeFileSync(report_path, `${JSON.stringify(summary, null, 2)}\n`);
    if (options.tier !== 'priority' && options.tier !== 'all') {
      const tier_report_path = path.join(docs_root, `fetch-report-${options.tier}.json`);
      fs.writeFileSync(tier_report_path, `${JSON.stringify(summary, null, 2)}\n`);
    }
  }

  console.log(`tier=${summary.tier} fetched=${summary.fetched} skipped=${summary.skipped} failed=${summary.failed}`);
  if (summary.failed > 0) {
    for (const result of summary.results.filter((entry) => !entry.ok)) {
      console.error(`FAILED ${result.source_id}: ${result.error} (${result.url || 'n/a'})`);
    }
    process.exit(1);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

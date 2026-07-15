#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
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

function parse_args(argv) {
  const args = {
    tier: 'priority',
    dry_run: false,
    force: false,
  };

  for (const arg of argv) {
    if (arg === '--dry-run') args.dry_run = true;
    if (arg === '--force') args.force = true;
    if (arg.startsWith('--tier=')) args.tier = arg.split('=')[1];
  }

  return args;
}

function load_manifest() {
  return parse_yaml(fs.readFileSync(manifest_path, 'utf8'));
}

function parse_llms_index(content) {
  const links = [];
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g;
  let match;

  while ((match = pattern.exec(content)) !== null) {
    links.push({
      title: match[1].trim(),
      url: match[2].trim(),
    });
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

  const fetch_url = normalize_fetch_url(source.url);
  const raw_body = await fetch_with_retries(fetch_url, policy);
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
        return { target_path, skipped: true, ok: true, source_id: source.id };
      }
    }
    fs.writeFileSync(target_path, content);
  }

  return { target_path, skipped: false, ok: true, source_id: source.id };
}

async function fetch_index_entries(source, policy, options) {
  const index_body = await fetch_with_retries(source.url, policy);
  const links = parse_llms_index(index_body);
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
    const entry_id = `${source.id}-${slugify(link.title)}`;
    const entry_url = link.url.endsWith('.md') || link.url.endsWith('.mdx')
      ? link.url
      : `${link.url.replace(/\/$/, '')}.md`;

    try {
      const body = await fetch_with_retries(entry_url, policy);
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
      results.push({ ...result, source_id: entry_id, ok: true });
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

function html_to_markdown_summary(html, source_url) {
  const title_match = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  const title = title_match ? title_match[1].replace(/\s+/g, ' ').trim() : source_url;
  const meta_match = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i)
    || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i);
  const description = meta_match ? meta_match[1].trim() : '';

  const paragraphs = [];
  const paragraph_pattern = /<p[^>]*>([\s\S]*?)<\/p>/gi;
  let match;
  while ((match = paragraph_pattern.exec(html)) !== null && paragraphs.length < 5) {
    const text = match[1]
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (text.length > 40 && !/[{}]/.test(text) && !/^function\s/i.test(text)) {
      paragraphs.push(text);
    }
  }

  const lines = [`# ${title}`, ''];
  if (description) lines.push(description, '');
  for (const paragraph of paragraphs) lines.push(paragraph, '');
  if (lines.length <= 2) {
    const fallback_text = html
      .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
      .replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&#39;|&apos;/gi, "'")
      .replace(/&quot;/gi, '"')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 1200);
    if (fallback_text.length > 40) lines.push(fallback_text, '');
    else lines.push(`Source: ${source_url}`, '');
  }
  return lines.join('\n').trim();
}

function normalize_body(source_url, body) {
  const trimmed = body.trim();
  if (!trimmed.startsWith('<!DOCTYPE') && !trimmed.startsWith('<html') && !trimmed.startsWith('<HTML')) {
    if (!trimmed.startsWith('<!doctype')) {
      return trimmed;
    }
  }
  if (trimmed.startsWith('<!DOCTYPE')
    || trimmed.startsWith('<!doctype')
    || trimmed.startsWith('<html')
    || trimmed.startsWith('<HTML')) {
    return html_to_markdown_summary(body, source_url);
  }
  return trimmed;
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
  const sources = collect_all_tier_sources(manifest, tier_names);
  if (sources.length === 0 && options.tier !== 'all') {
    throw new Error(`unknown tier or empty tier: ${options.tier}`);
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

  const report_path = path.join(docs_root, 'fetch-report.json');
  if (!options.dry_run) {
    fs.writeFileSync(report_path, `${JSON.stringify(summary, null, 2)}\n`);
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

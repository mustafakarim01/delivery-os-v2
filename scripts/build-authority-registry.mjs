#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { sha256_file } from '../src/lib/governance/proof_registry.mjs';
import { validate_document } from '../src/lib/schema/loader.mjs';

const root_path = process.cwd();
const sources_root = path.join(root_path, 'packages', 'official-docs', 'sources');
const output_path = path.join(
  root_path,
  'docs',
  'delivery',
  'architecture',
  'v3',
  'authority-sources.json',
);
const proof_registry_path = path.join(
  root_path,
  'docs',
  'delivery',
  'architecture',
  'v3',
  'proof-registry.json',
);
const accept_sources = process.argv.includes('--accept');

function list_files(directory_path) {
  if (!fs.existsSync(directory_path)) return [];
  return fs.readdirSync(directory_path)
    .sort()
    .flatMap((name) => {
      const file_path = path.join(directory_path, name);
      const stat = fs.lstatSync(file_path);
      return stat.isDirectory() ? list_files(file_path) : [file_path];
    });
}

function parse_frontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) return null;
  return YAML.parse(match[1]);
}

function authority_type_for(relative_path) {
  if (relative_path.includes('/wcag/')
    || relative_path.includes('/owasp/')
    || relative_path.includes('/nist/')
    || relative_path.includes('/json-schema/')) {
    return 'industry_standard';
  }
  return 'vendor_documentation';
}

function source_id_for(frontmatter, relative_path) {
  const raw_id = frontmatter?.source_id || relative_path;
  return `SRC-${String(raw_id).toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_+|_+$/g, '')}`;
}

function publisher_for(source_url) {
  try {
    return new URL(source_url).hostname.replace(/^www\./, '');
  } catch {
    return 'unknown';
  }
}

const source_files = list_files(sources_root)
  .filter((file_path) => /\.(md|mdx|txt|html)$/i.test(file_path));
const generated_at = new Date().toISOString();
const sources = [];
const errors = [];
const seen_ids = new Set();
const seen_paths = new Set();
const seen_urls = new Map();

for (const absolute_path of source_files) {
  const content = fs.readFileSync(absolute_path, 'utf8');
  const frontmatter = parse_frontmatter(content);
  if (!frontmatter?.source_id || !frontmatter?.source_url || !frontmatter?.fetched_at) continue;
  const relative_path = path.relative(root_path, absolute_path);
  const source_id = source_id_for(frontmatter, relative_path);
  if (seen_ids.has(source_id)) errors.push(`duplicate source_id ${source_id}`);
  if (seen_paths.has(relative_path)) errors.push(`duplicate cache_path ${relative_path}`);
  const prior_url_path = seen_urls.get(frontmatter.source_url);
  if (prior_url_path) {
    errors.push(`duplicate canonical_url ${frontmatter.source_url}: ${prior_url_path}, ${relative_path}`);
  }
  seen_ids.add(source_id);
  seen_paths.add(relative_path);
  seen_urls.set(frontmatter.source_url, relative_path);
  const fidelity = frontmatter.fidelity || 'bounded_excerpt';
  const accepted = accept_sources && fidelity === 'full';
  const source = {
    source_id,
    authority_type: authority_type_for(relative_path),
    publisher: publisher_for(frontmatter.source_url),
    canonical_url: frontmatter.source_url,
    version_scope: `retrieved ${frontmatter.fetched_at}`,
    retrieved_at: frontmatter.fetched_at,
    retrieval_method: 'direct_http',
    cache_path: relative_path,
    content_sha256: sha256_file(absolute_path),
    fidelity,
    status: accepted ? 'accepted' : 'proposed',
    ...(accepted ? {
      accepted_by: 'product_owner',
      accepted_at: generated_at,
    } : {}),
    refresh_trigger: `${publisher_for(frontmatter.source_url)} documentation or applicable version changes`,
  };
  const result = validate_document('authority-source.schema.json', source);
  if (!result.valid) errors.push(`${source_id}: ${result.errors.join('; ')}`);
  sources.push(source);
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}

const output = {
  schema_version: 1,
  generated_at,
  accepted_by: accept_sources ? 'product_owner' : null,
  sources,
};
fs.mkdirSync(path.dirname(output_path), { recursive: true });
fs.writeFileSync(output_path, `${JSON.stringify(output, null, 2)}\n`);

const proof_registry = JSON.parse(fs.readFileSync(proof_registry_path, 'utf8'));
proof_registry.generated_at = generated_at;
proof_registry.sources = sources;
fs.writeFileSync(proof_registry_path, `${JSON.stringify(proof_registry, null, 2)}\n`);

console.log(JSON.stringify({
  output_path,
  proof_registry_path,
  source_count: sources.length,
  accepted: accept_sources,
}, null, 2));

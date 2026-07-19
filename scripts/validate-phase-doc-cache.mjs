#!/usr/bin/env node
/**
 * Validate every official_docs / industry_standard phase manifest rule has on-disk cache.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parse_yaml } from 'yaml';
import { PHASES } from '../src/lib/governance/phases.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const phases_root = path.join(package_root, 'phases');
const EXTERNAL_AUTHORITIES = new Set(['official_docs', 'industry_standard']);

function cache_paths_for_rule(rule) {
  const paths = [];
  if (rule.toolkit_cache_path) paths.push(rule.toolkit_cache_path);
  if (rule.toolkit_cache_paths?.length) paths.push(...rule.toolkit_cache_paths);
  return paths;
}

function read_frontmatter_source_url(cache_path) {
  const abs = path.join(package_root, cache_path);
  if (!fs.existsSync(abs)) return null;
  const raw = fs.readFileSync(abs, 'utf8');
  const match = raw.match(/^source_url:\s*"?([^"\n]+)"?\s*$/m);
  return match ? match[1].trim() : null;
}

function normalized_source_url(source_url) {
  return String(source_url || '')
    .replace(/\.md$/i, '')
    .replace(/\/$/, '');
}

export function validate_phase_doc_cache({ root_path = package_root } = {}) {
  const errors = [];
  let external_rules = 0;

  for (const phase_id of PHASES) {
    const manifest_path = path.join(root_path, 'phases', phase_id, 'official-doc-manifest.yaml');
    if (!fs.existsSync(manifest_path)) {
      errors.push(`${phase_id}: missing official-doc-manifest.yaml`);
      continue;
    }

    const manifest = parse_yaml(fs.readFileSync(manifest_path, 'utf8'));
    for (const rule of manifest.rules || []) {
      if (!EXTERNAL_AUTHORITIES.has(rule.authority)) continue;
      external_rules += 1;

      const cache_paths = cache_paths_for_rule(rule);
      if (cache_paths.length === 0) {
        errors.push(`${phase_id}/${rule.rule_id}: missing toolkit_cache_path`);
        continue;
      }

      for (const cache_path of cache_paths) {
        const abs = path.join(root_path, cache_path);
        if (!fs.existsSync(abs)) {
          errors.push(`${phase_id}/${rule.rule_id}: cache file missing ${cache_path}`);
          continue;
        }
        const cached_url = read_frontmatter_source_url(cache_path);
        if (cached_url
          && rule.source_url
          && cache_path === rule.toolkit_cache_path
          && normalized_source_url(cached_url) !== normalized_source_url(rule.source_url)
          && !rule.curated_summary) {
          errors.push(`${phase_id}/${rule.rule_id}: source_url mismatch manifest=${rule.source_url} cache=${cached_url}`);
        }
      }
    }
  }

  return { valid: errors.length === 0, errors, external_rules };
}

function main() {
  const result = validate_phase_doc_cache();
  if (!result.valid) {
    for (const error of result.errors) console.error(error);
    process.exit(1);
  }
  console.log(`validate:phase-doc-cache ok (${result.external_rules} external rules)`);
}

main();

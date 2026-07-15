#!/usr/bin/env node
/**
 * Sync phase official-doc-manifest external sources into packages/official-docs/MANIFEST.yaml.
 * Run: node scripts/sync-phase-official-sources.mjs [--dry-run]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parse_yaml, stringify as stringify_yaml } from 'yaml';
import { PHASES } from '../src/lib/governance/phases.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const phases_root = path.join(package_root, 'phases');
const fetch_manifest_path = path.join(package_root, 'packages/official-docs/MANIFEST.yaml');

const EXTERNAL_AUTHORITIES = new Set(['official_docs', 'industry_standard']);

function parse_args(argv) {
  return { dry_run: argv.includes('--dry-run') };
}

function cache_path_to_source_id(cache_path) {
  const base = path.basename(cache_path, path.extname(cache_path));
  return base;
}

function cache_path_to_category(cache_path) {
  const rel = cache_path.replace(/^packages\/official-docs\/sources\//, '');
  return rel.split('/')[0] || 'misc';
}

function collect_phase_sources() {
  const entries = new Map();

  for (const phase_id of PHASES) {
    const manifest_path = path.join(phases_root, phase_id, 'official-doc-manifest.yaml');
    if (!fs.existsSync(manifest_path)) continue;
    const manifest = parse_yaml(fs.readFileSync(manifest_path, 'utf8'));

    for (const rule of manifest.rules || []) {
      if (!EXTERNAL_AUTHORITIES.has(rule.authority)) continue;
      if (!rule.source_url) continue;

      const cache_paths = [
        ...(rule.toolkit_cache_path ? [rule.toolkit_cache_path] : []),
        ...(rule.toolkit_cache_paths || []),
      ];

      for (const cache_path of cache_paths) {
        const key = `${rule.source_url}::${cache_path}`;
        if (entries.has(key)) continue;
        entries.set(key, {
          id: cache_path_to_source_id(cache_path),
          category: cache_path_to_category(cache_path),
          url: rule.source_url,
          relevance: rule.research_notes || rule.description || '',
          cache_path,
          curated: rule.curated_summary === true || cache_path.includes('cursor-subagents'),
          phase_id,
          rule_id: rule.rule_id,
        });
      }
    }
  }

  return [...entries.values()];
}

function source_entry_exists(sources, entry) {
  return sources.some((source) => source.url === entry.url || source.id === entry.id);
}

function merge_into_tier(manifest, tier_name, phase_entries, tier_description) {
  if (!manifest.tiers[tier_name]) {
    manifest.tiers[tier_name] = { description: tier_description, sources: [] };
  }
  const sources = manifest.tiers[tier_name].sources || [];
  let added = 0;

  for (const entry of phase_entries) {
    if (source_entry_exists(sources, entry)) continue;
    const source = {
      id: entry.id,
      category: entry.category,
      url: entry.url,
      relevance: entry.relevance.slice(0, 200),
      cache_path: entry.cache_path,
    };
    if (entry.curated) source.curated = true;
    sources.push(source);
    added += 1;
  }

  manifest.tiers[tier_name].sources = sources;
  return added;
}

function main() {
  const options = parse_args(process.argv.slice(2));
  const phase_entries = collect_phase_sources();
  const manifest = parse_yaml(fs.readFileSync(fetch_manifest_path, 'utf8'));

  const curated = phase_entries.filter((entry) => entry.curated);
  const fetchable = phase_entries.filter((entry) => !entry.curated);

  const added_curated = merge_into_tier(
    manifest,
    'curated',
    curated,
    'Hand-maintained summaries — validated on disk, not HTTP-fetched',
  );
  const added_priority = merge_into_tier(
    manifest,
    'priority',
    fetchable,
    manifest.tiers.priority?.description || 'Fetch first — directly validates Delivery OS architecture decisions',
  );

  if (!options.dry_run) {
    fs.writeFileSync(fetch_manifest_path, stringify_yaml(manifest));
  }

  console.log(`phase_sources=${phase_entries.length} added_curated=${added_curated} added_priority=${added_priority}${options.dry_run ? ' (dry-run)' : ''}`);
}

main();

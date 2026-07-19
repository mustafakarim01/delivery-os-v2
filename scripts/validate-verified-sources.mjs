#!/usr/bin/env node
/**
 * Validate verified external source caches: structure, raw-dump guard, ISO EVS checks.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parse_yaml } from 'yaml';
import { PHASES } from '../src/lib/governance/phases.mjs';
import {
  DEFAULT_FETCH_POLICY,
  VERIFIED_SOURCE_SPECS,
  evs_toc_contains_clause,
  fetch_with_retries,
  is_iso_page_withdrawn,
} from './lib/verified-source-fetch.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WITHDRAWN_ISO_URL_PATTERN = /iso\.org\/standard\/45171\.html/;
const EXTERNAL_AUTHORITIES = new Set(['official_docs', 'industry_standard']);
const RAW_DUMP_PATTERN = /<!DOCTYPE html>/i;

function read_frontmatter(cache_path, root_path) {
  const abs = path.join(root_path, cache_path);
  if (!fs.existsSync(abs)) return null;
  const raw = fs.readFileSync(abs, 'utf8');
  const match = raw.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return null;
  return parse_yaml(match[1]);
}

function has_fetched_section(raw, spec) {
  if (spec.extractor === 'iso') {
    return raw.includes('## Fetched public source — ISO abstract');
  }
  return raw.includes('## Fetched public source');
}

export async function validate_verified_sources({ root_path = package_root, skip_network = false } = {}) {
  const errors = [];
  const warnings = [];
  const online_checks = {
    attempted: 0,
    succeeded: 0,
    warnings: 0,
  };

  for (const phase_id of PHASES) {
    const manifest_path = path.join(root_path, 'phases', phase_id, 'official-doc-manifest.yaml');
    if (!fs.existsSync(manifest_path)) continue;

    const manifest = parse_yaml(fs.readFileSync(manifest_path, 'utf8'));
    for (const rule of manifest.rules || []) {
      if (!EXTERNAL_AUTHORITIES.has(rule.authority)) continue;
      if (rule.source_url && WITHDRAWN_ISO_URL_PATTERN.test(rule.source_url)) {
        errors.push(`${phase_id}/${rule.rule_id}: cites withdrawn ISO 29148:2011 URL ${rule.source_url} — use https://www.iso.org/standard/72089.html`);
      }
    }
  }

  for (const spec of VERIFIED_SOURCE_SPECS) {
    const cache_path = path.join(root_path, spec.cache_path);
    if (!fs.existsSync(cache_path)) {
      errors.push(`${spec.source_id}: missing cache ${spec.cache_path}`);
      continue;
    }

    const raw = fs.readFileSync(cache_path, 'utf8');

    if (RAW_DUMP_PATTERN.test(raw)) {
      errors.push(`${spec.source_id}: cache contains raw HTML dump (<!DOCTYPE html>)`);
    }

    if (!has_fetched_section(raw, spec)) {
      errors.push(`${spec.source_id}: cache missing fetched public source section`);
    }

    if (!raw.includes('## Delivery OS interpretation')) {
      errors.push(`${spec.source_id}: cache missing Delivery OS interpretation section`);
    }

    const frontmatter = read_frontmatter(spec.cache_path, root_path);
    if (frontmatter?.fetch_method !== 'http') {
      errors.push(`${spec.source_id}: cache missing fetch_method: http in frontmatter`);
    }

    if (frontmatter?.source_url && WITHDRAWN_ISO_URL_PATTERN.test(frontmatter.source_url)) {
      errors.push(`${spec.source_id}: cache frontmatter cites withdrawn URL ${frontmatter.source_url}`);
    }

    if (frontmatter?.source_url && frontmatter.source_url !== spec.source_url) {
      errors.push(`${spec.source_id}: cache source_url mismatch expected ${spec.source_url}`);
    }

    if (spec.extractor === 'iso') {
      if (spec.sevocab_terms?.length && !raw.includes('## SEVOCAB definitions')) {
        errors.push(`${spec.source_id}: cache missing SEVOCAB definitions section`);
      }
      if (spec.sevocab_terms?.length && !raw.includes('Used by permission')) {
        errors.push(`${spec.source_id}: cache missing SEVOCAB attribution`);
      }
    }

    if (skip_network) continue;

    if (spec.extractor === 'iso') {
      online_checks.attempted += 1;
      try {
        const iso_html = await fetch_with_retries(spec.source_url, DEFAULT_FETCH_POLICY);
        online_checks.succeeded += 1;
        if (is_iso_page_withdrawn(iso_html)) {
          errors.push(`${spec.source_id}: live ISO page appears withdrawn (${spec.source_url})`);
        }
      } catch (error) {
        warnings.push(`${spec.source_id}: could not fetch ISO page (${error.message})`);
        online_checks.warnings += 1;
      }

      if (spec.evs_preview_verify_url && spec.verified_clause_refs?.length) {
        online_checks.attempted += 1;
        try {
          const evs_html = await fetch_with_retries(spec.evs_preview_verify_url, DEFAULT_FETCH_POLICY);
          online_checks.succeeded += 1;
          for (const clause_ref of spec.verified_clause_refs) {
            if (!evs_toc_contains_clause(evs_html, clause_ref)) {
              errors.push(`${spec.source_id}: EVS preview TOC missing clause ${clause_ref}`);
            }
          }
        } catch (error) {
          warnings.push(`${spec.source_id}: could not verify EVS preview (${error.message})`);
          online_checks.warnings += 1;
        }
      }
    } else {
      online_checks.attempted += 1;
      try {
        const response = await fetch(spec.source_url, {
          headers: { 'User-Agent': DEFAULT_FETCH_POLICY.user_agent },
          method: 'HEAD',
        });
        if (!response.ok) {
          warnings.push(`${spec.source_id}: live HEAD check returned HTTP ${response.status} for ${spec.source_url}`);
          online_checks.warnings += 1;
        } else {
          online_checks.succeeded += 1;
        }
      } catch (error) {
        warnings.push(`${spec.source_id}: could not HEAD-check source (${error.message})`);
        online_checks.warnings += 1;
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    online_checks,
  };
}

async function main() {
  const skip_network = process.argv.includes('--offline');
  const result = await validate_verified_sources({ skip_network });

  for (const warning of result.warnings) {
    console.warn(`WARN ${warning}`);
  }

  if (!result.valid) {
    for (const error of result.errors) {
      console.error(error);
    }
    process.exit(1);
  }

  console.log(`validate:verified-sources ok (${VERIFIED_SOURCE_SPECS.length} verified caches${skip_network ? ', offline' : ''})`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}

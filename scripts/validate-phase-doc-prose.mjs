#!/usr/bin/env node
/**
 * Validate phase PO guides and READMEs use strict fetched-excerpt citations.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parse_yaml } from 'yaml';
import { PHASES } from '../src/lib/governance/phases.mjs';
import { VERIFIED_SOURCE_SPECS } from './lib/verified-source-fetch.mjs';
import { fetched_excerpt_for_rule } from './lib/official-doc-excerpt.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EXTERNAL_AUTHORITIES = new Set(['official_docs', 'industry_standard']);
const FETCHED_PHRASE = 'The fetched source states:';
const OLD_PHRASE = 'Source summary:';
const RAW_DUMP_PATTERN = /<!DOCTYPE html>/i;
const FALLBACK_ONLY_PATTERN = /^Source:\s*https?:\/\//i;

function read_manifest_rules(phase_id, root_path) {
  const manifest_path = path.join(root_path, 'phases', phase_id, 'official-doc-manifest.yaml');
  if (!fs.existsSync(manifest_path)) return [];
  const manifest = parse_yaml(fs.readFileSync(manifest_path, 'utf8'));
  return manifest.rules || [];
}

function rule_has_fetched_citation(po_guide, rule_id) {
  const rule_marker = `manifest rule: \`${rule_id}\``;
  const idx = po_guide.indexOf(rule_marker);
  if (idx === -1) return false;

  const window_start = Math.max(0, idx - 2000);
  const chunk = po_guide.slice(window_start, idx + rule_marker.length);
  return chunk.includes(FETCHED_PHRASE);
}

function has_toolkit_cache(rule) {
  return Boolean(rule.toolkit_cache_path || rule.toolkit_cache_paths?.length);
}

function fetched_section_prose(raw) {
  const section_match = raw.match(/## Fetched public source(?: — [^\n]+)?\n\n([\s\S]*?)(?:\n## |\n---|\Z)/);
  if (!section_match) return '';
  return section_match[1]
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#') && !FALLBACK_ONLY_PATTERN.test(line))
    .join(' ')
    .trim();
}

export function validate_phase_doc_prose({ root_path = package_root } = {}) {
  const errors = [];

  for (const phase_id of PHASES) {
    const po_guide_path = path.join(root_path, 'phases', phase_id, 'product-owner-guide.md');
    if (!fs.existsSync(po_guide_path)) {
      errors.push(`${phase_id}: missing product-owner-guide.md`);
      continue;
    }

    const po_guide = fs.readFileSync(po_guide_path, 'utf8');
    if (po_guide.includes(OLD_PHRASE)) {
      errors.push(`${phase_id}: product-owner-guide.md contains deprecated "${OLD_PHRASE}" pattern`);
    }

    for (const rule of read_manifest_rules(phase_id, root_path)) {
      if (!EXTERNAL_AUTHORITIES.has(rule.authority) || !has_toolkit_cache(rule)) continue;

      const excerpt = fetched_excerpt_for_rule(rule, root_path);
      if (!excerpt) {
        errors.push(`${phase_id}/${rule.rule_id}: no fetched excerpt available in toolkit cache`);
        continue;
      }

      if (!rule_has_fetched_citation(po_guide, rule.rule_id)) {
        errors.push(`${phase_id}/${rule.rule_id}: PO guide missing "${FETCHED_PHRASE}" near manifest rule citation`);
      }
    }

    const readme_path = path.join(root_path, 'phases', phase_id, 'README.md');
    if (!fs.existsSync(readme_path)) continue;

    const readme = fs.readFileSync(readme_path, 'utf8');
    if (/Industry standards — WCAG 2\.2, ISO 9241-210/.test(readme)) {
      errors.push(`${phase_id}: README still uses generic industry-standard boilerplate`);
    }

    for (const rule of read_manifest_rules(phase_id, root_path)) {
      if (!EXTERNAL_AUTHORITIES.has(rule.authority) || !has_toolkit_cache(rule)) continue;
      const cache = rule.toolkit_cache_path || rule.toolkit_cache_paths?.[0];
      if (!readme.includes(rule.rule_id) || !readme.includes(cache)) {
        errors.push(`${phase_id}/${rule.rule_id}: README missing manifest rule cache citation`);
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

    const prose = fetched_section_prose(raw);
    if (!prose) {
      errors.push(`${spec.source_id}: verified cache has fallback-only fetched section (no prose)`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

function main() {
  const result = validate_phase_doc_prose();
  if (!result.valid) {
    console.error('validate-phase-doc-prose failed:');
    for (const error of result.errors) console.error(`  - ${error}`);
    process.exit(1);
  }
  console.log('validate-phase-doc-prose OK');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main();
}

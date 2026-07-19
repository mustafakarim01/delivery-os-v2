#!/usr/bin/env node
/**
 * Validate phase PO guides and READMEs link external rules to canonical caches.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parse_yaml } from 'yaml';
import { PHASES } from '../src/lib/governance/phases.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EXTERNAL_AUTHORITIES = new Set(['official_docs', 'industry_standard']);
const OLD_PHRASE = 'Source summary:';

function read_manifest_rules(phase_id, root_path) {
  const manifest_path = path.join(root_path, 'phases', phase_id, 'official-doc-manifest.yaml');
  if (!fs.existsSync(manifest_path)) return [];
  const manifest = parse_yaml(fs.readFileSync(manifest_path, 'utf8'));
  return manifest.rules || [];
}

function rule_has_authority_citation(po_guide, rule) {
  const { rule_id } = rule;
  const rule_marker = `manifest rule: \`${rule_id}\``;
  const idx = po_guide.indexOf(rule_marker);
  if (idx === -1) return false;

  const window_start = Math.max(0, idx - 2000);
  const window_end = Math.min(po_guide.length, idx + rule_marker.length + 1000);
  const chunk = po_guide.slice(window_start, window_end);
  const references = [
    rule.source_url,
    rule.toolkit_cache_path,
    ...(rule.toolkit_cache_paths || []),
  ].filter(Boolean);
  return references.some((reference) => chunk.includes(reference))
    || chunk.includes('The fetched source states:');
}

function has_toolkit_cache(rule) {
  return Boolean(rule.toolkit_cache_path || rule.toolkit_cache_paths?.length);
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

      if (!rule_has_authority_citation(po_guide, rule)) {
        errors.push(`${phase_id}/${rule.rule_id}: PO guide missing canonical authority citation near manifest rule`);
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

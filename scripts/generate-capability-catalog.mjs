#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import {
  build_capability_catalog,
  catalog_coverage_errors,
} from '../src/lib/governance/capability_catalog.mjs';
import { validate_document } from '../src/lib/schema/loader.mjs';

const root_path = process.cwd();
const output_path = path.join(
  root_path,
  'docs',
  'delivery',
  'architecture',
  'v3',
  'capability-catalog.yaml',
);
const review_path = path.join(
  root_path,
  'docs',
  'delivery',
  'architecture',
  'v3',
  'CAPABILITY-REFERENCE.md',
);
const check_only = process.argv.includes('--check');
const catalog = build_capability_catalog(root_path);
if (fs.existsSync(output_path)) {
  const prior_catalog = YAML.parse(fs.readFileSync(output_path, 'utf8'));
  const prior_claims = new Map(
    (prior_catalog.surfaces || []).map((surface) => [surface.source_path, surface.claim_ids || []]),
  );
  for (const surface of catalog.surfaces) {
    surface.claim_ids = prior_claims.get(surface.source_path) || [];
  }
}
const schema_result = validate_document('capability-catalog.schema.json', catalog);
const errors = [...schema_result.errors, ...catalog_coverage_errors(catalog)];

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}

const counts = catalog.surfaces.reduce((result, surface) => {
  result[surface.kind] = (result[surface.kind] || 0) + 1;
  return result;
}, {});
const reference = [
  '# Delivery OS 3 Capability Reference',
  '',
  '> Audience: review',
  '',
  'This file is generated from the machine-readable capability catalog. It inventories implementation surfaces; it does not independently prove support.',
  '',
  `- Catalog ID: \`${catalog.catalog_id}\``,
  `- Total surfaces: ${catalog.surfaces.length}`,
  ...Object.entries(counts)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([kind, count]) => `- ${kind}: ${count}`),
  '',
  'A surface is release-supported only when its linked claims pass accepted authority, code trace, automated test, and runtime acceptance checks.',
  '',
  '## Surface register',
  '',
  ...catalog.surfaces.map((surface) => [
    `### ${surface.surface_id}`,
    '',
    `- Kind: \`${surface.kind}\``,
    `- Source: \`${surface.source_path}\``,
    `- Disposition: \`${surface.disposition}\``,
    `- Support: \`${surface.support_status}\``,
    `- Owner: \`${surface.owner}\``,
    `- Lifecycle: ${surface.lifecycle}`,
    `- Generated from: ${surface.generated_from ? `\`${surface.generated_from}\`` : 'not generated'}`,
    `- Claims: ${surface.claim_ids.length ? surface.claim_ids.map((claim_id) => `\`${claim_id}\``).join(', ') : 'none; support claim remains unverified'}`,
    '',
  ].join('\n')),
].join('\n');

if (check_only) {
  if (!fs.existsSync(output_path) || !fs.existsSync(review_path)) {
    console.error('capability catalog outputs are missing');
    process.exit(1);
  }
  const current = YAML.parse(fs.readFileSync(output_path, 'utf8'));
  const current_paths = (current.surfaces || []).map((surface) => surface.source_path);
  const expected_paths = catalog.surfaces.map((surface) => surface.source_path);
  if (JSON.stringify(current_paths) !== JSON.stringify(expected_paths)) {
    console.error('capability catalog is stale');
    process.exit(1);
  }
  process.exit(0);
}

fs.mkdirSync(path.dirname(output_path), { recursive: true });
fs.writeFileSync(output_path, YAML.stringify(catalog));
fs.writeFileSync(review_path, reference);
console.log(JSON.stringify({ output_path, review_path, surfaces: catalog.surfaces.length }, null, 2));

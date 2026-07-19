import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

const root_path = process.cwd();
const architecture_root = path.join(root_path, 'docs', 'delivery', 'architecture', 'v3');

test('every active inventoried surface has reciprocal claim coverage', () => {
  const catalog = YAML.parse(
    fs.readFileSync(path.join(architecture_root, 'capability-catalog.yaml'), 'utf8'),
  );
  const proof_registry = JSON.parse(
    fs.readFileSync(path.join(architecture_root, 'proof-registry.json'), 'utf8'),
  );
  const claim_ids = new Set(proof_registry.claims.map((claim) => claim.claim_id));
  const uncovered = catalog.surfaces.filter(
    (surface) => !['archive', 'quarantine', 'removed'].includes(surface.disposition)
      && (surface.claim_ids.length === 0
      || surface.claim_ids.some((claim_id) => !claim_ids.has(claim_id))),
  );
  assert.deepEqual(
    uncovered.map((surface) => surface.source_path),
    [],
    'every surface must link to a registered claim',
  );
  const linker_source = fs.readFileSync(
    path.join(root_path, 'scripts/link-capability-claims.mjs'),
    'utf8',
  );
  const generated_surfaces = catalog.surfaces.filter(
    (surface) => surface.claim_ids.includes('CLAIM-PROOF_REGISTRY_GENERATION'),
  );
  for (const surface of generated_surfaces) {
    assert.match(
      linker_source,
      new RegExp(surface.source_path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
      `generated surface lacks explicit provenance declaration: ${surface.source_path}`,
    );
  }
});

test('v3 human documentation declares audience and machine registries validate shape', () => {
  for (const file_name of [
    'README.md',
    'PROOF-CONTRACT.md',
    'MIGRATION-RUNBOOK.md',
    'CAPABILITY-REFERENCE.md',
  ]) {
    const content = fs.readFileSync(path.join(architecture_root, file_name), 'utf8');
    assert.match(content, /> Audience: review/);
  }
  const proof_registry = JSON.parse(
    fs.readFileSync(path.join(architecture_root, 'proof-registry.json'), 'utf8'),
  );
  assert.equal(proof_registry.schema_version, 1);
  assert.ok(proof_registry.sources.length > 0);
  assert.ok(proof_registry.claims.length > 0);
  assert.ok(proof_registry.environments.length > 0);
});

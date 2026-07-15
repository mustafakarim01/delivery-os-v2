import test from 'node:test';
import assert from 'node:assert/strict';
import { validate_feature_artifacts, register_feature_artifact } from '../../src/lib/governance/feature_artifacts.mjs';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const progress_base = {
  version: 2,
  features: { 'Feature-001': { status: 'in_progress' } },
  evidence: [],
};

const registry = {
  version: 2,
  journeys: {
    'Journey-001': { title: 'Checkout', status: 'in_progress', feature_ids: ['Feature-001'] },
  },
  features: {
    'Feature-001': { title: 'Checkout submit', journey_id: 'Journey-001', status: 'in_progress' },
  },
};

test('feature artifact gate fails when required artifacts are missing', () => {
  const result = validate_feature_artifacts(progress_base, registry, {
    required_artifact_types: ['feature_markdown', 'feature_official_doc_refs'],
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /feature_markdown/.test(error)));
  assert.ok(result.errors.some((error) => /feature_official_doc_refs/.test(error)));
});

test('feature artifact gate passes when required artifacts are registered', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-feature-'));
  const feature_dir = path.join(temp_dir, 'docs/delivery/features/Feature-001-checkout-submit/internal');
  fs.mkdirSync(feature_dir, { recursive: true });
  const files = {
    feature_markdown: path.join(feature_dir, 'feature-spec.md'),
    feature_official_doc_refs: path.join(feature_dir, 'official-doc-refs.yaml'),
  };
  for (const file_path of Object.values(files)) fs.writeFileSync(file_path, 'content');

  const progress = { ...progress_base, evidence: [] };
  for (const [artifact_type, file_path] of Object.entries(files)) {
    register_feature_artifact({
      progress,
      root_path: temp_dir,
      feature_id: 'Feature-001',
      artifact_type,
      file_path: path.relative(temp_dir, file_path),
    });
  }

  const result = validate_feature_artifacts(progress, registry, {
    root_path: temp_dir,
    required_artifact_types: ['feature_markdown', 'feature_official_doc_refs'],
  });
  assert.equal(result.valid, true, result.errors.join('; '));
});

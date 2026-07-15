import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { validate_journey_feature_coverage } from '../../src/lib/governance/journey_feature_coverage.mjs';
import { register_feature_artifact } from '../../src/lib/governance/feature_artifacts.mjs';

const registry = {
  version: 2,
  journeys: {
    'Journey-001': { title: 'Checkout', status: 'in_progress', feature_ids: ['Feature-001'] },
  },
  features: {
    'Feature-001': { title: 'Checkout submit', journey_id: 'Journey-001', status: 'in_progress' },
  },
};

const future_state_spec = {
  journey_specs: [
    {
      journey_id: 'Journey-001',
      feature_ids: ['Feature-001'],
      happy_path: [
        {
          step_id: 'step-001',
          description: 'Customer submits order.',
          feature_ids: ['Feature-001'],
        },
      ],
      alternate_paths: [
        {
          path_id: 'alt-payment-declined',
          condition: 'Payment fails.',
          steps: [
            {
              step_id: 'alt-step-001',
              description: 'Show actionable error.',
              feature_ids: ['Feature-001'],
            },
          ],
        },
      ],
    },
  ],
  feature_specs: [
    {
      feature_id: 'Feature-001',
      journey_id: 'Journey-001',
    },
  ],
};

test('journey feature coverage fails when step lacks feature_ids', () => {
  const spec = {
    ...future_state_spec,
    journey_specs: [{
      ...future_state_spec.journey_specs[0],
      happy_path: [{ step_id: 'step-001', description: 'Missing features.', feature_ids: [] }],
    }],
  };
  const result = validate_journey_feature_coverage({ evidence: [] }, registry, { future_state_spec: spec });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /missing feature_ids/.test(error)));
});

test('journey feature coverage fails when feature artifacts are missing', () => {
  const result = validate_journey_feature_coverage({ evidence: [] }, registry, { future_state_spec });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /missing feature_markdown/.test(error)));
});

test('journey feature coverage passes with registered feature artifacts', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-coverage-'));
  const feature_dir = path.join(temp_dir, 'docs/delivery/features/Feature-001-checkout-submit/internal');
  fs.mkdirSync(feature_dir, { recursive: true });
  const files = {
    feature_markdown: path.join(feature_dir, 'feature-spec.md'),
    feature_official_doc_refs: path.join(feature_dir, 'official-doc-refs.yaml'),
  };
  for (const file_path of Object.values(files)) fs.writeFileSync(file_path, 'content');

  const progress = { evidence: [] };
  for (const [artifact_type, file_path] of Object.entries(files)) {
    register_feature_artifact({
      progress,
      root_path: temp_dir,
      feature_id: 'Feature-001',
      artifact_type,
      file_path: path.relative(temp_dir, file_path),
    });
  }

  const result = validate_journey_feature_coverage(progress, registry, { future_state_spec });
  assert.equal(result.valid, true, result.errors.join('; '));
});

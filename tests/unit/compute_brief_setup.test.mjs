import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { compute_delivery_brief } from '../../src/lib/brief/compute_brief.mjs';
import { read_yaml, write_yaml } from '../../src/lib/schema/loader.mjs';

function write_split_layout_project(project_root) {
  const machine_root = path.join(project_root, 'docs/delivery/machine');
  const review_root = path.join(project_root, 'docs/delivery/review');
  fs.mkdirSync(machine_root, { recursive: true });
  fs.mkdirSync(review_root, { recursive: true });

  write_yaml(path.join(project_root, 'delivery.config.yaml'), {
    layout: {
      mode: 'split',
      review_root: 'docs/delivery/review',
      machine_root: 'docs/delivery/machine',
    },
    adapters: {
      frameio: {
        enabled: false,
      },
    },
  });

  write_yaml(path.join(machine_root, 'progress.yaml'), {
    version: 2,
    project: {
      name: 'split-layout-test',
      current_phase: '08_prototype_approval',
      adapter_locked: true,
    },
    phases: {
      '08_prototype_approval': { status: 'in_progress' },
    },
    interview: {
      status: 'complete',
      questions: [{ id: 'Q-001', state: 'confirmed' }],
    },
    evidence: [],
    approvals: [],
  });

  write_yaml(path.join(machine_root, 'registry.yaml'), {
    journeys: {},
    features: {},
  });

  write_yaml(path.join(machine_root, 'legacy-source-map.yaml'), {
    status: 'classified',
    sources: [],
  });

  fs.mkdirSync(path.join(project_root, '.cursor'), { recursive: true });
  fs.writeFileSync(
    path.join(project_root, '.cursor', 'delivery-os-plugin-manifest.json'),
    JSON.stringify({ version: 1, files: [] }, null, 2),
  );
}

test('compute_delivery_brief detects split-layout setup state from machine progress path', () => {
  const project_root = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-brief-split-'));
  write_split_layout_project(project_root);

  const progress_doc = read_yaml(path.join(project_root, 'docs/delivery/machine/progress.yaml'));
  const config = read_yaml(path.join(project_root, 'delivery.config.yaml'));
  const registry = read_yaml(path.join(project_root, 'docs/delivery/machine/registry.yaml'));

  const brief = compute_delivery_brief({
    project_root,
    progress: progress_doc,
    config,
    registry,
    project_name: 'split-layout-test',
    frameio_doctor: { valid: true, errors: [], warnings: [] },
    legacy_map_exists: true,
    legacy_needs_classification: false,
  });

  assert.equal(brief.setup.progress_exists, true);
  assert.equal(brief.setup.adapter_locked, true);
  assert.equal(brief.setup.setup_complete, true);
  assert.equal(brief.setup.missing_steps.length, 0);
  assert.equal(brief.phase.id, '08_prototype_approval');
});

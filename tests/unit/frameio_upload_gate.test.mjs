import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  should_run_frameio_reupload_gate,
  validate_frameio_reupload_readiness,
} from '../../src/lib/adapters/frameio_upload_gate.mjs';

test('should_run_frameio_reupload_gate is true only when next version is after prior', () => {
  assert.equal(should_run_frameio_reupload_gate({
    prior_version_id: '0.18',
    next_version_id: '0.19',
  }), true);
  assert.equal(should_run_frameio_reupload_gate({
    prior_version_id: '0.19',
    next_version_id: '0.19',
  }), false);
});

test('validate_frameio_reupload_readiness fails when implemented comment lacks grading', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-upload-gate-'));
  const reconciliation_path = 'docs/delivery/evidence/frameio-comment-reconciliation/test.yaml';
  const comment_id = 'thread-upload-gate-1';

  fs.mkdirSync(path.join(temp_dir, path.dirname(reconciliation_path)), { recursive: true });
  fs.mkdirSync(path.join(temp_dir, 'docs/delivery/machine/evidence/comment-pin-context'), { recursive: true });
  fs.writeFileSync(path.join(temp_dir, reconciliation_path), `comments:
  - frameio_comment_id: ${comment_id}
    asset_type: recording
    processing_status: implemented
    triage_confirmed: true
    expected_output: Visible copy updated
    implementation_evidence:
      - resources/js/pages/leads/Create.vue
`);
  fs.writeFileSync(path.join(temp_dir, 'docs/delivery/machine/evidence/comment-pin-context', `${comment_id}.yaml`), `frameio_comment_id: ${comment_id}
triage_confirmed: true
`);

  const gate = validate_frameio_reupload_readiness({
    root_path: temp_dir,
    reconciliation_path,
    phase_id: '08_prototype_approval',
  });

  assert.equal(gate.valid, false);
  assert.ok(gate.errors.some((error) => /grading artifact missing/.test(error)));
});

test('validate_frameio_reupload_readiness blocks version bump with unchanged recording_sha256', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-upload-gate-bump-'));
  const reconciliation_path = 'docs/delivery/evidence/frameio-comment-reconciliation/test.yaml';
  const prior_manifest_path = 'docs/delivery/machine/evidence/frameio-manifests/prior.json';
  const next_manifest_path = 'docs/delivery/machine/evidence/frameio-manifests/next.json';

  fs.mkdirSync(path.join(temp_dir, path.dirname(reconciliation_path)), { recursive: true });
  fs.mkdirSync(path.join(temp_dir, path.dirname(prior_manifest_path)), { recursive: true });
  fs.writeFileSync(path.join(temp_dir, reconciliation_path), `comments:
  - frameio_comment_id: thread-bump-1
    journey_id: Journey-001
    asset_type: recording
    processing_status: implemented
`);
  fs.writeFileSync(path.join(temp_dir, prior_manifest_path), JSON.stringify({
    version: '0.18',
    journeys: [{ journey_id: 'Journey-001', recording_sha256: 'sha256:same-hash' }],
  }));
  fs.writeFileSync(path.join(temp_dir, next_manifest_path), JSON.stringify({
    version: '0.19',
    journeys: [{ journey_id: 'Journey-001', recording_sha256: 'sha256:same-hash' }],
  }));

  const gate = validate_frameio_reupload_readiness({
    root_path: temp_dir,
    reconciliation_path,
    prior_manifest_path,
    next_manifest_path,
    phase_id: '08_prototype_approval',
  });

  assert.equal(gate.valid, false);
  assert.ok(gate.errors.some((error) => /recording_sha256/.test(error) || /unchanged/.test(error)));
});

test('validate_frameio_reupload_readiness rejects markdown reconciliation path', () => {
  const gate = validate_frameio_reupload_readiness({
    root_path: process.cwd(),
    reconciliation_path: 'docs/delivery/evidence/frameio-comment-reconciliation/test.md',
    phase_id: '08_prototype_approval',
  });

  assert.equal(gate.valid, false);
  assert.ok(gate.errors.some((error) => /\.yaml/.test(error) || /markdown/i.test(error)));
});

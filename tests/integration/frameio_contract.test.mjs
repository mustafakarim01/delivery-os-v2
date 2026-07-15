import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { read_yaml, write_yaml } from '../../src/lib/schema/loader.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const backfill_script_path = path.join(package_root, 'scripts/backfill-frameio-evidence.mjs');
const reset_script_path = path.join(package_root, 'scripts/reset-frameio-progress.mjs');

const backfill_env = {
  ...process.env,
  DELIVERY_OS_PO_OVERRIDE_TOKEN: 'explicit_po_authorization',
};

function run_node_script(script_path, args, options = {}) {
  return execFileSync('node', [script_path, ...args], {
    encoding: 'utf8',
    env: backfill_env,
    ...options,
  });
}

function write_json(file_path, value) {
  fs.mkdirSync(path.dirname(file_path), { recursive: true });
  fs.writeFileSync(file_path, JSON.stringify(value, null, 2));
}

function write_project_progress(project_root, progress) {
  const progress_path = path.join(project_root, 'docs/delivery/progress.yaml');
  fs.mkdirSync(path.dirname(progress_path), { recursive: true });
  write_yaml(progress_path, progress);
}

test('backfill frameio evidence is dry-run by default and requires live verification confirmation', () => {
  const project_root = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-frameio-backfill-'));
  write_project_progress(project_root, {
    project: { current_phase: '08_prototype_approval' },
    phases: {
      '07_prototype_visual_ux_review': { status: 'approved' },
      '08_prototype_approval': { status: 'approved' },
      '12_production_visual_ux_review': { status: 'blocked' },
      '13_client_handoff': { status: 'blocked' },
    },
    evidence: [],
    approvals: [],
  });
  write_json(
    path.join(project_root, 'docs/delivery/evidence/frameio-manifests/prototype-da.json'),
    {
      review_id: 'review-1',
      asset_id: 'asset-1',
      folder_id: 'folder-1',
      version: 'version-1',
      comment_thread_ids: [],
      comment_count: 0,
      frameio_live_verified_at: '2026-07-10T00:00:00.000Z',
      verification_source: 'frameio_api_readonly',
      journeys: [
        {
          journey_id: 'Journey-001',
          pdf_upload: { file_id: 'pdf-1' },
          recording_upload: { file_id: 'video-1', view_url: 'https://app.frame.io/reviews/review-1' },
        },
      ],
    },
  );

  run_node_script(backfill_script_path, [project_root]);
  let progress = read_yaml(path.join(project_root, 'docs/delivery/progress.yaml'));
  assert.equal(progress.evidence.length, 0);

  run_node_script(backfill_script_path, [project_root, '--confirm', '--confirm-live-verified']);
  progress = read_yaml(path.join(project_root, 'docs/delivery/progress.yaml'));
  assert.equal(progress.evidence.length, 4);
  const approval_review = progress.evidence.find(
    (record) => record.type === 'frameio_review' && record.scope?.phase === '08_prototype_approval',
  );
  assert.equal(approval_review.path, 'docs/delivery/evidence/frameio-manifests/prototype-da.json');
  assert.equal(approval_review.scope.frameio_review_id, 'review-1');
  const approval_reconciliation = progress.evidence.find(
    (record) => record.type === 'feedback_reconciliation' && record.scope?.phase === '08_prototype_approval',
  );
  assert.equal(approval_reconciliation.scope.reconciled, false);
  assert.equal(approval_reconciliation.scope.review_closed, false);
  assert.deepEqual(approval_reconciliation.scope.reconciled_comment_thread_ids, []);
  assert.deepEqual(approval_reconciliation.scope.unresolved_comment_ids, ['pending_manual_reconciliation']);
  assert.equal(approval_reconciliation.scope.client_signoff_obtained, false);
  assert.equal(approval_reconciliation.scope.product_owner_signoff_obtained, false);
  assert.equal(approval_reconciliation.scope.frameio_version_id, 'version-1');

  run_node_script(backfill_script_path, [project_root]);
  progress = read_yaml(path.join(project_root, 'docs/delivery/progress.yaml'));
  assert.equal(progress.evidence.length, 4);

  write_json(
    path.join(project_root, 'docs/delivery/evidence/frameio-manifests/prototype-da.json'),
    {
      review_id: 'review-2',
      asset_id: 'asset-2',
      folder_id: 'folder-2',
      version: 'version-2',
      comment_thread_ids: [],
      comment_count: 0,
      frameio_live_verified_at: '2026-07-10T00:00:00.000Z',
      verification_source: 'frameio_api_readonly',
      journeys: [
        {
          journey_id: 'Journey-001',
          pdf_upload: { file_id: 'pdf-1' },
          recording_upload: { file_id: 'video-1', view_url: 'https://app.frame.io/reviews/review-2' },
        },
      ],
    },
  );
  run_node_script(backfill_script_path, [project_root, '--confirm', '--confirm-live-verified']);
  progress = read_yaml(path.join(project_root, 'docs/delivery/progress.yaml'));
  const updated_review = progress.evidence.find(
    (record) => record.type === 'frameio_review' && record.scope?.phase === '08_prototype_approval',
  );
  assert.equal(updated_review.scope.frameio_review_id, 'review-2');
  assert.equal(updated_review.scope.frameio_asset_id, 'asset-2');
  assert.equal(updated_review.scope.frameio_version_id, 'version-2');
});

test('frameio reset requires explicit confirm and rewrites placeholder reconciliation', () => {
  const project_root = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-frameio-reset-'));
  const progress_path = path.join(project_root, 'docs/delivery/progress.yaml');
  const reconciliation_path = path.join(
    project_root,
    'docs/delivery/evidence/frameio-comment-reconciliation/prototype-da.md',
  );
  fs.mkdirSync(path.dirname(reconciliation_path), { recursive: true });
  fs.writeFileSync(
    reconciliation_path,
    [
      '# Frame.io comment reconciliation',
      '',
      'All client comment threads reviewed and reconciled.',
      '- reconciled: true',
      '- review_closed: true',
      '- reconciled_comment_thread_ids: []',
      '- unresolved_comment_ids: []',
      '- client_signoff_obtained: true',
      '- product_owner_signoff_obtained: true',
      '',
    ].join('\n'),
  );
  write_project_progress(project_root, {
    project: { current_phase: '08_prototype_approval' },
    phases: {
      '07_prototype_visual_ux_review': { status: 'approved', approval_id: 'APR-001' },
      '08_prototype_approval': { status: 'approved', approval_id: 'APR-002' },
      '12_production_visual_ux_review': { status: 'blocked' },
      '13_client_handoff': { status: 'blocked' },
    },
    approvals: [
      { id: 'APR-001', scope: { type: 'phase', ref: '07_prototype_visual_ux_review' } },
      { id: 'APR-002', scope: { type: 'phase', ref: '08_prototype_approval' } },
    ],
    evidence: [
      {
        id: 'EVD-001',
        type: 'frameio_review',
        path: 'docs/delivery/evidence/frameio-manifests/prototype-da.json',
        hash: 'sha256:abc',
        captured_at: new Date().toISOString(),
        scope: { phase: '08_prototype_approval' },
      },
      {
        id: 'EVD-002',
        type: 'feedback_reconciliation',
        path: 'docs/delivery/evidence/frameio-comment-reconciliation/prototype-da.md',
        hash: 'sha256:def',
        captured_at: new Date().toISOString(),
        scope: {
          phase: '08_prototype_approval',
          reconciled: true,
          review_closed: true,
          reconciled_comment_thread_ids: [],
          unresolved_comment_ids: [],
          client_signoff_obtained: true,
          product_owner_signoff_obtained: true,
        },
      },
    ],
  });
  fs.mkdirSync(path.join(project_root, 'docs/delivery/evidence/frameio-manifests'), { recursive: true });
  fs.writeFileSync(path.join(project_root, 'docs/delivery/evidence/frameio-manifests/prototype-da.json'), '{}');
  fs.writeFileSync(
    path.join(project_root, 'delivery.config.yaml'),
    YAML.stringify({
      adapters: {
        frameio: { enabled: true, account_id: 'acct-1', project_id: 'proj-1' },
      },
    }),
  );

  assert.throws(
    () => run_node_script(reset_script_path, ['--project-root', project_root]),
    /without --confirm/,
  );
  let progress = read_yaml(progress_path);
  assert.equal(progress.project.current_phase, '08_prototype_approval');

  run_node_script(reset_script_path, ['--project-root', project_root, '--confirm']);
  progress = read_yaml(progress_path);
  assert.equal(progress.project.current_phase, '07_prototype_visual_ux_review');
  assert.equal(progress.evidence.some((record) => record.type === 'frameio_review'), false);
  const reset_content = fs.readFileSync(reconciliation_path, 'utf8');
  assert.match(reset_content, /reconciled:\s*false/);
  assert.match(reset_content, /review_closed:\s*false/);
  assert.match(reset_content, /reconciled_comment_thread_ids:\s*\[\]/);
  assert.match(reset_content, /unresolved_comment_ids:\s*\[pending_manual_reconciliation\]/);
  assert.match(reset_content, /client_signoff_obtained:\s*false/);
  assert.match(reset_content, /product_owner_signoff_obtained:\s*false/);
});

test('frameio manifest rejects folder_id used as review_id or asset_id', async () => {
  const { validate_frameio_manifest_package } = await import('../../src/lib/governance/media_package.mjs');
  const project_root = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-frameio-manifest-folder-id-'));
  const manifest_path = 'docs/delivery/evidence/frameio-manifests/prototype-da.json';
  write_json(path.join(project_root, manifest_path), {
    version: '0.6',
    folder_id: 'folder-1',
    review_id: 'folder-1',
    asset_id: 'folder-1',
    journeys: [
      {
        journey_id: 'Journey-001',
        pdf_upload: { file_id: 'pdf-1' },
        recording_upload: { file_id: 'video-1' },
      },
    ],
  });

  const result = validate_frameio_manifest_package(manifest_path, project_root);
  assert.equal(result.valid, false);
  assert.match(result.errors.join('\n'), /must not use folder_id as review_id/);
  assert.match(result.errors.join('\n'), /must not use folder_id as asset_id/);
});

test('feedback reconciliation rejects zero-comment signoff without explicit PO approval', async () => {
  const { feedback_reconciliation_contract_errors } = await import('../../src/lib/adapters/frameio.mjs');
  const errors = feedback_reconciliation_contract_errors({
    scope: {
      phase: '07_prototype_visual_ux_review',
      frameio_review_id: 'review-1',
      frameio_asset_id: 'asset-1',
      frameio_version_id: '0.6',
      reconciled: true,
      review_closed: true,
      reconciled_comment_thread_ids: [],
      unresolved_comment_ids: [],
      client_signoff_obtained: true,
      product_owner_signoff_obtained: true,
      comment_count: 0,
    },
  }, '07_prototype_visual_ux_review');

  assert.match(errors.join('\n'), /po_explicit_approval/);
});

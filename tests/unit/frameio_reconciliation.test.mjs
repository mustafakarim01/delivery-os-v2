import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  frameio_version_is_after,
  comment_fix_visual_proof_errors,
  implemented_comment_triage_errors,
  implementation_evidence_validation_errors,
  reconciliation_carry_forward_errors,
  template_order_validation_errors,
  validate_frameio_version_bump_media_freshness,
} from '../../src/lib/adapters/frameio_reconciliation.mjs';

test('frameio_version_is_after compares numeric version segments', () => {
  assert.equal(frameio_version_is_after('0.17', '0.16'), true);
  assert.equal(frameio_version_is_after('0.16', '0.17'), false);
  assert.equal(frameio_version_is_after('0.16', '0.16'), false);
});

test('reconciliation carry-forward fails when reconciled true but thread ids empty with implemented comments', () => {
  const errors = reconciliation_carry_forward_errors({
    reconciliation_document: {
      comments: [
        {
          frameio_comment_id: 'thread-1',
          journey_id: 'Journey-001',
          processing_status: 'implemented',
        },
      ],
    },
    reconciliation_scope: {
      reconciled: true,
      reconciled_comment_thread_ids: [],
      unresolved_comment_ids: [],
    },
    current_review_scope: {
      comment_count: 0,
      comment_thread_ids: [],
    },
    phase_id: '08_prototype_approval',
  });

  assert.ok(errors.some((error) => /missing thread linkage for thread-1/.test(error)));
  assert.ok(errors.some((error) => /cannot be reconciled with zero current review comments/.test(error)));
});

test('reconciliation carry-forward passes when implemented comments are linked', () => {
  const errors = reconciliation_carry_forward_errors({
    reconciliation_document: {
      comments: [
        {
          frameio_comment_id: 'thread-1',
          journey_id: 'Journey-001',
          processing_status: 'implemented',
        },
      ],
    },
    reconciliation_scope: {
      reconciled: true,
      reconciled_comment_thread_ids: ['thread-1'],
      unresolved_comment_ids: [],
    },
    current_review_scope: {
      comment_count: 0,
      comment_thread_ids: [],
    },
    phase_id: '08_prototype_approval',
  });

  assert.equal(errors.length, 0);
});

test('version bump media freshness fails when implemented journey recording hash is unchanged', () => {
  const errors = validate_frameio_version_bump_media_freshness({
    current_manifest: {
      version: '0.17',
      journeys: [{
        journey_id: 'Journey-001',
        recording_sha256: 'sha256:same-hash',
      }],
    },
    prior_manifest: {
      version: '0.16',
      journeys: [{
        journey_id: 'Journey-001',
        recording_sha256: 'sha256:same-hash',
      }],
    },
    reconciliation_document: {
      comments: [{
        frameio_comment_id: 'thread-1',
        journey_id: 'Journey-001',
        processing_status: 'implemented',
      }],
    },
    phase_id: '08_prototype_approval',
  });

  assert.ok(errors.some((error) => /requires fresh walkthrough recording for Journey-001/.test(error)));
});

test('version bump media freshness passes for no_action-only journeys with unchanged hash', () => {
  const errors = validate_frameio_version_bump_media_freshness({
    current_manifest: {
      version: '0.17',
      journeys: [{
        journey_id: 'Journey-005',
        recording_sha256: 'sha256:same-hash',
      }],
    },
    prior_manifest: {
      version: '0.16',
      journeys: [{
        journey_id: 'Journey-005',
        recording_sha256: 'sha256:same-hash',
      }],
    },
    reconciliation_document: {
      comments: [{
        frameio_comment_id: 'thread-1',
        journey_id: 'Journey-005',
        processing_status: 'no_action',
      }],
    },
    phase_id: '08_prototype_approval',
  });

  assert.equal(errors.length, 0);
});

test('implemented comment triage requires route and visible copy for recording comments', () => {
  const errors = implemented_comment_triage_errors({
    frameio_comment_id: 'thread-1',
    asset_type: 'recording',
    processing_status: 'implemented',
  });

  assert.ok(errors.some((error) => /missing resolved_route/.test(error)));
  assert.ok(errors.some((error) => /missing resolved_visible_copy/.test(error)));
});

test('implementation evidence rejects prototype-only fixes for production routes', () => {
  const errors = implementation_evidence_validation_errors({
    comment: {
      frameio_comment_id: 'thread-1',
      processing_status: 'implemented',
      resolved_route: '/mustis-team/leads/create',
      resolved_visible_copy: 'Kun én ting er nok til at gemme',
      anchor_y: 0.12,
      implementation_evidence: [
        'resources/js/prototypes/_shared/LeadDetailPrototype.vue',
      ],
    },
    root_path: process.cwd(),
  });

  assert.ok(errors.some((error) => /prototype files but triage/.test(error)));
  assert.ok(errors.some((error) => /must contain resolved_visible_copy/.test(error)));
  assert.ok(errors.some((error) => /top frame band/.test(error)));
});

test('implementation evidence passes for production create page banner fix', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-frameio-targeting-'));
  const create_path = 'resources/js/pages/leads/Create.vue';
  const absolute_path = path.join(temp_dir, create_path);
  fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
  fs.writeFileSync(absolute_path, '<template>Kun én ting er nok til at gemme</template>\n');

  const errors = implementation_evidence_validation_errors({
    comment: {
      frameio_comment_id: 'thread-1',
      processing_status: 'implemented',
      element_detail: 'frame:654',
      timestamp_frames: 654,
      resolved_route: '/mustis-team/leads/create',
      resolved_visible_copy: 'Kun én ting er nok til at gemme',
      anchor_y: 0.12,
      implementation_evidence: [create_path],
    },
    root_path: temp_dir,
    timeline_document: {
      entries: [{
        frame_approx: 600,
        route: '/mustis-team/leads/create',
        page_component: 'leads/Create',
        state_id: 'add-lead-page-empty',
      }],
    },
  });

  assert.equal(errors.length, 0);
});

test('template order validation fails when Create.vue places title before banner', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-template-order-'));
  const create_path = 'resources/js/pages/leads/Create.vue';
  const absolute_path = path.join(temp_dir, create_path);
  fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
  fs.writeFileSync(absolute_path, `<template>
    <h1>Ny forespørgsel</h1>
    <div class="border-emerald-200 bg-emerald-50">Kun én ting er nok til at gemme</div>
  </template>`);

  const errors = template_order_validation_errors({
    comment: {
      frameio_comment_id: 'thread-1',
      processing_status: 'implemented',
      target_element_description: 'green intake hint banner above page title',
      implementation_evidence: [create_path],
    },
    root_path: temp_dir,
  });

  assert.equal(errors.length, 1);
  assert.match(errors[0], /banner before h1/);
});

test('comment fix visual proof fails when proof artifact missing for positional comment', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-visual-proof-'));
  const errors = comment_fix_visual_proof_errors({
    comment: {
      frameio_comment_id: 'f77161cf-c8fb-4098-92d5-80c5c38ffd91',
      processing_status: 'implemented',
      comment_text: 'over titel',
      target_element_description: 'green intake hint banner above page title',
      resolved_state_id: 'add-lead-page-empty',
    },
    root_path: temp_dir,
  });

  assert.equal(errors.length, 1);
  assert.match(errors[0], /comment fix proof missing/);
});

test('comment fix visual proof passes with proof artifact and screenshot', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-visual-proof-pass-'));
  const proof_dir = path.join(temp_dir, 'docs/delivery/machine/evidence/comment-fix-proofs');
  const screenshot_path = 'docs/delivery/machine/evidence/comment-fix-proofs/f77161cf-c8fb-4098-92d5-80c5c38ffd91-add-lead-page-empty.png';
  fs.mkdirSync(path.dirname(path.join(temp_dir, screenshot_path)), { recursive: true });
  fs.writeFileSync(path.join(temp_dir, screenshot_path), 'png');
  fs.mkdirSync(proof_dir, { recursive: true });
  fs.writeFileSync(path.join(proof_dir, 'f77161cf-c8fb-4098-92d5-80c5c38ffd91.yaml'), `frameio_comment_id: f77161cf-c8fb-4098-92d5-80c5c38ffd91
state_id: add-lead-page-empty
dom_assertion:
  banner_precedes_h1: true
screenshot_path: ${screenshot_path}
build_manifest_sha256: sha256:abc123
`);

  const errors = comment_fix_visual_proof_errors({
    comment: {
      frameio_comment_id: 'f77161cf-c8fb-4098-92d5-80c5c38ffd91',
      processing_status: 'implemented',
      comment_text: 'over titel',
      target_element_description: 'green intake hint banner above page title',
      resolved_state_id: 'add-lead-page-empty',
    },
    root_path: temp_dir,
  });

  assert.equal(errors.length, 0);
});

test('feedback reconciliation registration guard detects empty thread ids with implemented comments', async () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-frameio-reconciliation-'));
  const artifact_path = 'docs/delivery/evidence/frameio-comment-reconciliation/prototype.yaml';
  const absolute_path = path.join(temp_dir, artifact_path);
  fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
  fs.writeFileSync(absolute_path, `comments:
  - frameio_comment_id: thread-1
    journey_id: Journey-001
    processing_status: implemented
`);

  const { feedback_reconciliation_registration_errors } = await import('../../src/lib/adapters/frameio_reconciliation.mjs');
  const errors = feedback_reconciliation_registration_errors({
    root_path: temp_dir,
    file_path: artifact_path,
    reconciled: true,
    reconciled_comment_thread_ids: [],
  });

  assert.equal(errors.length, 1);
  assert.match(errors[0], /requires --reconciled-comment-thread-id/);
});

test('reconciliation_pending_comment_errors blocks reconciled while comments remain pending', async () => {
  const { reconciliation_pending_comment_errors } = await import('../../src/lib/adapters/frameio_reconciliation.mjs');
  const errors = reconciliation_pending_comment_errors({
    reconciliation_document: {
      comments: [
        { frameio_comment_id: 'thread-pending', processing_status: 'pending' },
        { frameio_comment_id: 'thread-done', processing_status: 'implemented' },
      ],
    },
    reconciliation_scope: { reconciled: true },
    phase_id: '08_prototype_approval',
  });

  assert.match(errors.join('\n'), /remain pending/);
  assert.match(errors.join('\n'), /thread-pending/);
});

test('feedback_reconciliation_registration_errors rejects markdown artifact paths', async () => {
  const { feedback_reconciliation_registration_errors } = await import('../../src/lib/adapters/frameio_reconciliation.mjs');
  const errors = feedback_reconciliation_registration_errors({
    root_path: process.cwd(),
    file_path: 'docs/delivery/evidence/frameio-comment-reconciliation/prototype-da.md',
    reconciled: true,
    reconciled_comment_thread_ids: [],
  });

  assert.match(errors.join('\n'), /must be YAML/);
});

test('review_closure_implemented_comments_errors blocks closure when implemented comments exist', async () => {
  const { review_closure_implemented_comments_errors } = await import('../../src/lib/adapters/frameio_reconciliation.mjs');
  const errors = review_closure_implemented_comments_errors({
    reconciliation_document: {
      comments: [
        { frameio_comment_id: 'thread-1', processing_status: 'implemented' },
      ],
    },
    reconciliation_scope: { review_closed: true },
    phase_id: '08_prototype_approval',
  });

  assert.equal(errors.length, 1);
  assert.match(errors[0], /cannot set review_closed: true/);
  assert.match(errors[0], /upload a new Frame.io version/);
});

test('review_closure_implemented_comments_errors allows interim reconciled state with implemented comments', async () => {
  const { review_closure_implemented_comments_errors } = await import('../../src/lib/adapters/frameio_reconciliation.mjs');
  const errors = review_closure_implemented_comments_errors({
    reconciliation_document: {
      comments: [
        { frameio_comment_id: 'thread-1', processing_status: 'implemented' },
      ],
    },
    reconciliation_scope: { review_closed: false },
    phase_id: '08_prototype_approval',
  });

  assert.equal(errors.length, 0);
});

test('review_closure_implemented_comments_errors allows closure when only non-implemented dispositions exist', async () => {
  const { review_closure_implemented_comments_errors } = await import('../../src/lib/adapters/frameio_reconciliation.mjs');
  const errors = review_closure_implemented_comments_errors({
    reconciliation_document: {
      comments: [
        { frameio_comment_id: 'thread-1', processing_status: 'no_action' },
        { frameio_comment_id: 'thread-2', processing_status: 'defer' },
      ],
    },
    reconciliation_scope: { review_closed: true },
    phase_id: '08_prototype_approval',
  });

  assert.equal(errors.length, 0);
});

test('feedback_reconciliation_registration_errors blocks review_closed with implemented comments', async () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-frameio-closure-'));
  const artifact_path = 'docs/delivery/evidence/frameio-comment-reconciliation/prototype.yaml';
  const absolute_path = path.join(temp_dir, artifact_path);
  fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
  fs.writeFileSync(absolute_path, `comments:
  - frameio_comment_id: thread-1
    journey_id: Journey-001
    processing_status: implemented
`);

  const { feedback_reconciliation_registration_errors } = await import('../../src/lib/adapters/frameio_reconciliation.mjs');
  const errors = feedback_reconciliation_registration_errors({
    root_path: temp_dir,
    file_path: artifact_path,
    reconciled: true,
    review_closed: true,
    reconciled_comment_thread_ids: ['thread-1'],
  });

  assert.ok(errors.some((error) => /cannot set review_closed: true/.test(error)));
});

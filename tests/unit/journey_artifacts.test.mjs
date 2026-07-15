import test from 'node:test';
import assert from 'node:assert/strict';
import { validate_journey_artifacts, register_journey_artifact } from '../../src/lib/governance/journey_artifacts.mjs';
import { validate_frameio_gates } from '../../src/lib/adapters/frameio.mjs';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const progress_base = {
  version: 2,
  journeys: { 'Journey-001': { status: 'in_progress' } },
  evidence: [],
};

const registry = {
  version: 2,
  journeys: { 'Journey-001': { title: 'Checkout', status: 'in_progress', feature_ids: [] } },
  features: {},
};

function live_frameio_scope(overrides = {}) {
  return {
    review_url: 'https://app.frame.io/reviews/1',
    frameio_review_id: 'review-1',
    frameio_asset_id: 'asset-1',
    frameio_version_id: 'version-1',
    comment_thread_ids: [],
    comment_count: 0,
    frameio_live_verified_at: '2026-07-10T00:00:00.000Z',
    verification_source: 'frameio_api_readonly',
    ...overrides,
  };
}

test('journey artifact gate fails when required artifacts are missing', () => {
  const result = validate_journey_artifacts(progress_base, registry);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /journey_markdown/.test(error)));
});

test('journey artifact gate can target phase-specific artifact subsets', () => {
  const progress = {
    ...progress_base,
    evidence: [{
      id: 'EVD-001',
      type: 'journey_markdown',
      path: 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/journey-spec.md',
      hash: 'sha256:abc',
      captured_at: new Date().toISOString(),
      scope: { journey_id: 'Journey-001' },
    }],
  };
  const future_state_result = validate_journey_artifacts(progress, registry, {
    required_artifact_types: ['journey_markdown'],
  });
  assert.equal(future_state_result.valid, true, future_state_result.errors.join('; '));
  const handoff_result = validate_journey_artifacts(progress, registry, {
    required_artifact_types: ['journey_pdf', 'walkthrough_video'],
  });
  assert.equal(handoff_result.valid, false);
  assert.ok(handoff_result.errors.some((error) => /journey_pdf/.test(error)));
  assert.ok(handoff_result.errors.some((error) => /walkthrough_video/.test(error)));
});

test('journey artifact gate passes when all four artifacts are registered', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-journey-'));
  const journey_dir = path.join(temp_dir, 'docs/delivery/journeys/Journey-001');
  fs.mkdirSync(journey_dir, { recursive: true });
  const files = {
    journey_markdown: path.join(journey_dir, 'journey-spec.md'),
    journey_visual_flow: path.join(journey_dir, 'visual-flow.mmd'),
    journey_pdf: path.join(journey_dir, 'client-brief.pdf'),
    walkthrough_video: path.join(temp_dir, 'docs/delivery/evidence/Journey-001-checkout-order-confirmation/walkthrough.mp4'),
  };
  fs.mkdirSync(path.dirname(files.walkthrough_video), { recursive: true });
  for (const file_path of Object.values(files)) fs.writeFileSync(file_path, 'content');

  const progress = { ...progress_base, evidence: [] };
  for (const [artifact_type, file_path] of Object.entries(files)) {
    register_journey_artifact({
      progress,
      root_path: temp_dir,
      journey_id: 'Journey-001',
      artifact_type,
      file_path: path.relative(temp_dir, file_path),
    });
  }

  const result = validate_journey_artifacts(progress, registry, { root_path: temp_dir });
  assert.equal(result.valid, true);
});

test('frameio gate requires review and reconciliation when enabled', () => {
  const config = { adapters: { frameio: { enabled: true } } };
  const progress = { evidence: [] };
  const result = validate_frameio_gates(progress, config, '08_prototype_approval');
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /frameio_review/.test(error)));
});

test('frameio gate enforces required review metadata', () => {
  const config = { adapters: { frameio: { enabled: true } } };
  const progress = {
    evidence: [
      {
        type: 'frameio_review',
        path: 'docs/delivery/evidence/frameio-manifests/prototype-approval.json',
        scope: { phase: '08_prototype_approval' },
      },
      {
        type: 'feedback_reconciliation',
        scope: {
          phase: '08_prototype_approval',
          frameio_review_id: 'review-1',
          frameio_asset_id: 'asset-1',
          frameio_version_id: 'version-1',
          reconciled: true,
          review_closed: true,
          reconciled_comment_thread_ids: [],
          unresolved_comment_ids: [],
          client_signoff_obtained: true,
          product_owner_signoff_obtained: true,
        },
      },
    ],
  };
  const result = validate_frameio_gates(progress, config, '08_prototype_approval');
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /missing required metadata review_url/.test(error)));
});

test('frameio gate requires explicit review closure when reconciliation exists', () => {
  const config = { adapters: { frameio: { enabled: true } } };
  const progress = {
    evidence: [
      {
        type: 'frameio_review',
        path: 'docs/delivery/evidence/frameio-manifests/prototype-approval.json',
        scope: {
          phase: '08_prototype_approval',
          ...live_frameio_scope(),
        },
      },
      {
        type: 'feedback_reconciliation',
        scope: {
          phase: '08_prototype_approval',
          frameio_review_id: 'review-1',
          frameio_asset_id: 'asset-1',
          frameio_version_id: 'version-1',
          reconciled: true,
          review_closed: false,
          reconciled_comment_thread_ids: [],
          unresolved_comment_ids: [],
          client_signoff_obtained: false,
          product_owner_signoff_obtained: false,
        },
      },
    ],
  };
  const result = validate_frameio_gates(progress, config, '08_prototype_approval');
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /review closure/.test(error)));
});

test('frameio gate passes when review is reconciled and explicitly closed', () => {
  const config = { adapters: { frameio: { enabled: true } } };
  const progress = {
    evidence: [
      {
        type: 'frameio_review',
        path: 'docs/delivery/evidence/frameio-manifests/prototype-approval.json',
        scope: {
          phase: '08_prototype_approval',
          ...live_frameio_scope(),
        },
      },
      {
        type: 'feedback_reconciliation',
        scope: {
          phase: '08_prototype_approval',
          frameio_review_id: 'review-1',
          frameio_asset_id: 'asset-1',
          frameio_version_id: 'version-1',
          reconciled: true,
          review_closed: true,
          reconciled_comment_thread_ids: [],
          unresolved_comment_ids: [],
          client_signoff_obtained: true,
          product_owner_signoff_obtained: true,
          comment_count: 0,
          po_explicit_approval: true,
        },
      },
    ],
  };
  const result = validate_frameio_gates(progress, config, '08_prototype_approval');
  assert.equal(result.valid, true);
});

test('frameio gate requires reconciliation linked to current review version', () => {
  const config = { adapters: { frameio: { enabled: true } } };
  const progress = {
    evidence: [
      {
        id: 'EVD-001',
        type: 'frameio_review',
        path: 'docs/delivery/evidence/frameio-manifests/prototype-approval-v1.json',
        captured_at: '2026-01-01T00:00:00.000Z',
        scope: {
          phase: '08_prototype_approval',
          ...live_frameio_scope(),
        },
      },
      {
        id: 'EVD-002',
        type: 'frameio_review',
        path: 'docs/delivery/evidence/frameio-manifests/prototype-approval-v2.json',
        captured_at: '2026-01-02T00:00:00.000Z',
        scope: {
          phase: '08_prototype_approval',
          ...live_frameio_scope({
            review_url: 'https://app.frame.io/reviews/2',
            frameio_review_id: 'review-2',
            frameio_asset_id: 'asset-2',
            frameio_version_id: 'version-2',
          }),
        },
      },
      {
        id: 'EVD-003',
        type: 'feedback_reconciliation',
        scope: {
          phase: '08_prototype_approval',
          frameio_review_id: 'review-1',
          frameio_asset_id: 'asset-1',
          frameio_version_id: 'version-1',
          reconciled: true,
          review_closed: true,
          reconciled_comment_thread_ids: [],
          unresolved_comment_ids: [],
          client_signoff_obtained: true,
          product_owner_signoff_obtained: true,
        },
      },
    ],
  };
  const result = validate_frameio_gates(progress, config, '08_prototype_approval');
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /linked to current Frame\.io review\/version/.test(error)));
});

test('frameio gate fails v0.16-style reconciliation with yaml implemented comments but empty thread ids', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-frameio-v016-'));
  const reconciliation_path = 'docs/delivery/evidence/frameio-comment-reconciliation/prototype-da.yaml';
  const manifest_v016_path = 'docs/delivery/evidence/frameio-manifests/prototype-v016.json';
  const manifest_v017_path = 'docs/delivery/evidence/frameio-manifests/prototype-v017.json';
  fs.mkdirSync(path.join(temp_dir, path.dirname(reconciliation_path)), { recursive: true });
  fs.mkdirSync(path.join(temp_dir, path.dirname(manifest_v016_path)), { recursive: true });
  fs.writeFileSync(path.join(temp_dir, reconciliation_path), `reconciled: true
reconciled_comment_thread_ids: []
comments:
  - frameio_comment_id: thread-1
    journey_id: Journey-001
    processing_status: implemented
`);
  fs.writeFileSync(path.join(temp_dir, manifest_v016_path), JSON.stringify({
    version: '0.16',
    review_id: 'review-1',
    asset_id: 'asset-1',
    folder_id: 'folder-1',
    journeys: [{ journey_id: 'Journey-001', recording_sha256: 'sha256:old', pdf_upload: { file_id: 'pdf-1' }, recording_upload: { file_id: 'vid-1' } }],
  }));
  fs.writeFileSync(path.join(temp_dir, manifest_v017_path), JSON.stringify({
    version: '0.17',
    review_id: 'review-2',
    asset_id: 'asset-2',
    folder_id: 'folder-2',
    journeys: [{ journey_id: 'Journey-001', recording_sha256: 'sha256:old', pdf_upload: { file_id: 'pdf-2' }, recording_upload: { file_id: 'vid-2' } }],
  }));

  const config = { adapters: { frameio: { enabled: true } } };
  const progress = {
    evidence: [
      {
        id: 'EVD-001',
        type: 'frameio_review',
        path: manifest_v016_path,
        captured_at: '2026-01-01T00:00:00.000Z',
        scope: {
          phase: '08_prototype_approval',
          ...live_frameio_scope({ frameio_version_id: '0.16' }),
        },
      },
      {
        id: 'EVD-002',
        type: 'frameio_review',
        path: manifest_v017_path,
        captured_at: '2026-01-02T00:00:00.000Z',
        scope: {
          phase: '08_prototype_approval',
          ...live_frameio_scope({
            review_url: 'https://app.frame.io/reviews/2',
            frameio_review_id: 'review-2',
            frameio_asset_id: 'asset-2',
            frameio_version_id: '0.17',
          }),
        },
      },
      {
        id: 'EVD-003',
        type: 'feedback_reconciliation',
        path: reconciliation_path,
        scope: {
          phase: '08_prototype_approval',
          frameio_review_id: 'review-2',
          frameio_asset_id: 'asset-2',
          frameio_version_id: '0.17',
          reconciled: true,
          review_closed: false,
          reconciled_comment_thread_ids: [],
          unresolved_comment_ids: [],
          client_signoff_obtained: false,
          product_owner_signoff_obtained: false,
        },
      },
    ],
  };

  const result = validate_frameio_gates(progress, config, '08_prototype_approval', { root_path: temp_dir });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /missing thread linkage for thread-1/.test(error)));
  assert.ok(result.errors.some((error) => /requires fresh walkthrough recording for Journey-001/.test(error)));
});

test('frameio gate requires reconciliation coverage for each comment thread id', () => {
  const config = { adapters: { frameio: { enabled: true } } };
  const progress = {
    evidence: [
      {
        id: 'EVD-001',
        type: 'frameio_review',
        path: 'docs/delivery/evidence/frameio-manifests/prototype-approval.json',
        scope: {
          phase: '08_prototype_approval',
          ...live_frameio_scope({
            comment_thread_ids: ['thread-1', 'thread-2'],
            comment_count: 2,
          }),
        },
      },
      {
        id: 'EVD-002',
        type: 'feedback_reconciliation',
        scope: {
          phase: '08_prototype_approval',
          frameio_review_id: 'review-1',
          frameio_asset_id: 'asset-1',
          frameio_version_id: 'version-1',
          reconciled: true,
          review_closed: true,
          reconciled_comment_thread_ids: ['thread-1'],
          unresolved_comment_ids: [],
          client_signoff_obtained: true,
          product_owner_signoff_obtained: true,
        },
      },
    ],
  };
  const result = validate_frameio_gates(progress, config, '08_prototype_approval');
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /missing thread linkage/.test(error)));
});

test('journey artifact validation rejects duplicate journey media hashes', () => {
  const progress = {
    ...progress_base,
    journeys: {
      'Journey-001': { status: 'in_progress' },
      'Journey-002': { status: 'in_progress' },
    },
    evidence: [
      {
        id: 'EVD-001',
        type: 'journey_pdf',
        path: 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/client-brief.pdf',
        hash: 'sha256:duplicate-media',
        scope: { journey_id: 'Journey-001' },
      },
      {
        id: 'EVD-002',
        type: 'journey_pdf',
        path: 'docs/delivery/journeys/Journey-002-payment/client-brief.pdf',
        hash: 'sha256:duplicate-media',
        scope: { journey_id: 'Journey-002' },
      },
      {
        id: 'EVD-003',
        type: 'journey_markdown',
        path: 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/journey-spec.md',
        hash: 'sha256:md-1',
        scope: { journey_id: 'Journey-001' },
      },
      {
        id: 'EVD-004',
        type: 'journey_markdown',
        path: 'docs/delivery/journeys/Journey-002-payment/journey-spec.md',
        hash: 'sha256:md-2',
        scope: { journey_id: 'Journey-002' },
      },
      {
        id: 'EVD-005',
        type: 'journey_visual_flow',
        path: 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/visual-flow.mmd',
        hash: 'sha256:flow-1',
        scope: { journey_id: 'Journey-001' },
      },
      {
        id: 'EVD-006',
        type: 'journey_visual_flow',
        path: 'docs/delivery/journeys/Journey-002-payment/visual-flow.mmd',
        hash: 'sha256:flow-2',
        scope: { journey_id: 'Journey-002' },
      },
      {
        id: 'EVD-007',
        type: 'walkthrough_video',
        path: 'docs/delivery/evidence/Journey-001-checkout-order-confirmation/walkthrough.mp4',
        hash: 'sha256:video-1',
        scope: { journey_id: 'Journey-001' },
      },
      {
        id: 'EVD-008',
        type: 'walkthrough_video',
        path: 'docs/delivery/evidence/Journey-002-payment/walkthrough.mp4',
        hash: 'sha256:video-2',
        scope: { journey_id: 'Journey-002' },
      },
    ],
  };
  const strict_registry = {
    version: 2,
    journeys: {
      'Journey-001': { title: 'Checkout', status: 'in_progress', feature_ids: [] },
      'Journey-002': { title: 'Payment', status: 'in_progress', feature_ids: [] },
    },
    features: {},
  };
  const result = validate_journey_artifacts(progress, strict_registry, { root_path: os.tmpdir() });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /media hash/.test(error)));
});

test('journey artifact validation allows duplicate media with explicit policy waiver', () => {
  const progress = {
    ...progress_base,
    journeys: {
      'Journey-001': { status: 'in_progress' },
      'Journey-002': { status: 'in_progress' },
    },
    policy_waivers: [
      {
        id: 'WVR-001',
        policy: 'duplicate_journey_media',
        journey_ids: ['Journey-001', 'Journey-002'],
        artifact_types: ['journey_pdf'],
        reason: 'Temporary legal package reuse',
        reviewer: 'product_owner',
        reviewer_role: 'product_owner',
        approved_at: '2026-07-10T00:00:00.000Z',
        expiry_or_revalidation_condition: 'Revalidate before the next client review round',
        audit_trail: [{ at: '2026-07-10T00:00:00.000Z', actor: 'product_owner', note: 'Approved waiver' }],
      },
    ],
    evidence: [
      {
        id: 'EVD-001',
        type: 'journey_pdf',
        path: 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/client-brief.pdf',
        hash: 'sha256:duplicate-media',
        scope: { journey_id: 'Journey-001' },
      },
      {
        id: 'EVD-002',
        type: 'journey_pdf',
        path: 'docs/delivery/journeys/Journey-002-payment/client-brief.pdf',
        hash: 'sha256:duplicate-media',
        scope: { journey_id: 'Journey-002' },
      },
      {
        id: 'EVD-003',
        type: 'journey_markdown',
        path: 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/journey-spec.md',
        hash: 'sha256:md-1',
        scope: { journey_id: 'Journey-001' },
      },
      {
        id: 'EVD-004',
        type: 'journey_markdown',
        path: 'docs/delivery/journeys/Journey-002-payment/journey-spec.md',
        hash: 'sha256:md-2',
        scope: { journey_id: 'Journey-002' },
      },
      {
        id: 'EVD-005',
        type: 'journey_visual_flow',
        path: 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/visual-flow.mmd',
        hash: 'sha256:flow-1',
        scope: { journey_id: 'Journey-001' },
      },
      {
        id: 'EVD-006',
        type: 'journey_visual_flow',
        path: 'docs/delivery/journeys/Journey-002-payment/visual-flow.mmd',
        hash: 'sha256:flow-2',
        scope: { journey_id: 'Journey-002' },
      },
      {
        id: 'EVD-007',
        type: 'walkthrough_video',
        path: 'docs/delivery/evidence/Journey-001-checkout-order-confirmation/walkthrough.mp4',
        hash: 'sha256:video-1',
        scope: { journey_id: 'Journey-001' },
      },
      {
        id: 'EVD-008',
        type: 'walkthrough_video',
        path: 'docs/delivery/evidence/Journey-002-payment/walkthrough.mp4',
        hash: 'sha256:video-2',
        scope: { journey_id: 'Journey-002' },
      },
    ],
  };
  const strict_registry = {
    version: 2,
    journeys: {
      'Journey-001': { title: 'Checkout', status: 'in_progress', feature_ids: [] },
      'Journey-002': { title: 'Payment', status: 'in_progress', feature_ids: [] },
    },
    features: {},
  };
  const result = validate_journey_artifacts(progress, strict_registry, { root_path: os.tmpdir() });
  assert.equal(result.valid, true, result.errors.join('; '));
});

test('journey artifact validation accepts boundary-only journey exceptions for media artifacts', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-boundary-journey-'));
  const boundary_template_path = path.join(
    temp_dir,
    'docs/delivery/journeys/Journey-002-payment/boundary-journey-exception.yaml',
  );
  fs.mkdirSync(path.dirname(boundary_template_path), { recursive: true });
  fs.writeFileSync(
    boundary_template_path,
    [
      'artifact_role: boundary_journey_exception',
      'journey_id: Journey-002',
      'exception_kind: boundary_only',
      'rationale: Out of contracted scope.',
      'waive_required_artifact_types:',
      '  - journey_pdf',
      '  - walkthrough_video',
      'media_policy:',
      '  fake_media_allowed: false',
      '  proof_strategy: Documented as boundary-only.',
      'waiver_authority:',
      '  approved_by: product_owner',
      '  approved_by_role: product_owner',
      '  approved_at: "2026-07-10T00:00:00.000Z"',
      '  expiry_or_revalidation_condition: Revalidate before next client review.',
      '  audit_trail:',
      '    - at: "2026-07-10T00:00:00.000Z"',
      '      actor: product_owner',
      '      note: Approved boundary exception.',
      '',
    ].join('\n'),
  );

  const progress = {
    version: 2,
    journeys: {
      'Journey-001': { status: 'in_progress' },
      'Journey-002': {
        status: 'in_progress',
        exception_metadata: {
          exception_type: 'boundary_journey',
          exception_kind: 'boundary_only',
          template_path: 'docs/delivery/journeys/Journey-002-payment/boundary-journey-exception.yaml',
          rationale: 'Out of contracted scope.',
          approved_by: 'product_owner',
          approved_by_role: 'product_owner',
          approved_at: '2026-07-10T00:00:00.000Z',
          expiry_or_revalidation_condition: 'Revalidate before next client review.',
          audit_trail: [{ at: '2026-07-10T00:00:00.000Z', actor: 'product_owner', note: 'Approved boundary exception' }],
        },
      },
    },
    evidence: [
      {
        id: 'EVD-001',
        type: 'journey_markdown',
        path: 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/journey-spec.md',
        hash: 'sha256:md-1',
        scope: { journey_id: 'Journey-001' },
      },
      {
        id: 'EVD-002',
        type: 'journey_markdown',
        path: 'docs/delivery/journeys/Journey-002-payment/journey-spec.md',
        hash: 'sha256:md-2',
        scope: { journey_id: 'Journey-002' },
      },
      {
        id: 'EVD-003',
        type: 'journey_visual_flow',
        path: 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/visual-flow.mmd',
        hash: 'sha256:flow-1',
        scope: { journey_id: 'Journey-001' },
      },
      {
        id: 'EVD-004',
        type: 'journey_visual_flow',
        path: 'docs/delivery/journeys/Journey-002-payment/visual-flow.mmd',
        hash: 'sha256:flow-2',
        scope: { journey_id: 'Journey-002' },
      },
      {
        id: 'EVD-005',
        type: 'journey_pdf',
        path: 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/client-brief.pdf',
        hash: 'sha256:pdf-1',
        scope: { journey_id: 'Journey-001' },
      },
      {
        id: 'EVD-006',
        type: 'walkthrough_video',
        path: 'docs/delivery/evidence/Journey-001-checkout-order-confirmation/walkthrough.mp4',
        hash: 'sha256:video-1',
        scope: { journey_id: 'Journey-001' },
      },
    ],
  };
  const strict_registry = {
    version: 2,
    journeys: {
      'Journey-001': { title: 'Checkout', status: 'in_progress', feature_ids: [] },
      'Journey-002': { title: 'Boundary', status: 'in_progress', feature_ids: [] },
    },
    features: {},
  };
  const result = validate_journey_artifacts(progress, strict_registry, { root_path: temp_dir });
  assert.equal(result.valid, true, result.errors.join('; '));
});

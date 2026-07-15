import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  feedback_reconciliation_contract_errors,
  validate_frameio_gates,
} from '../../src/lib/adapters/frameio.mjs';
import { reconciliation_artifact_path_errors } from '../../src/lib/adapters/frameio_reconciliation.mjs';

const config = {
  adapters: {
    frameio: { enabled: true },
  },
};

const reconciliation_yaml_path = 'tests/fixtures/frameio-reconciliation-minimal.yaml';

const review_record = {
  type: 'frameio_review',
  path: 'docs/delivery/machine/evidence/frameio-manifests/prototype-da-v0.7-2026-07-10.json',
  scope: {
    phase: '07_prototype_visual_ux_review',
    review_url: 'https://next.frame.io/project/example/view/example',
    frameio_review_id: 'review-1',
    frameio_asset_id: 'asset-1',
    frameio_version_id: '0.7',
    comment_thread_ids: [],
    comment_count: 0,
    frameio_live_verified_at: '2026-07-10T00:00:00.000Z',
    verification_source: 'frameio_upload_and_comment_export',
  },
};

function build_reconciliation(overrides = {}) {
  const base_scope = {
    phase: '07_prototype_visual_ux_review',
    frameio_review_id: 'review-1',
    frameio_asset_id: 'asset-1',
    frameio_version_id: '0.7',
    reconciled: true,
    review_closed: false,
    reconciled_comment_thread_ids: [],
    unresolved_comment_ids: [],
    client_signoff_obtained: false,
    product_owner_signoff_obtained: false,
    po_explicit_approval: false,
    comment_count: 0,
  };

  return {
    type: 'feedback_reconciliation',
    path: reconciliation_yaml_path,
    captured_at: '2026-07-12T12:00:00.000Z',
    scope: {
      ...base_scope,
      ...(overrides.scope || {}),
    },
    ...overrides,
    scope: {
      ...base_scope,
      ...(overrides.scope || {}),
    },
  };
}

test('feedback_reconciliation rejects zero-comment client closure without po_explicit_approval', () => {
  const record = build_reconciliation({
    scope: {
      review_closed: true,
      client_signoff_obtained: true,
      product_owner_signoff_obtained: true,
      po_explicit_approval: false,
    },
  });

  const errors = feedback_reconciliation_contract_errors(record, '08_prototype_approval', {
    linked_review: review_record,
  });

  assert.match(errors.join('\n'), /comment_count 0 without po_explicit_approval/);
});

test('feedback_reconciliation rejects client closure during phase 07 PO review', () => {
  const record = build_reconciliation({
    scope: {
      review_closed: true,
      client_signoff_obtained: true,
      po_explicit_approval: true,
    },
  });

  const errors = feedback_reconciliation_contract_errors(record, '07_prototype_visual_ux_review', {
    linked_review: review_record,
  });

  assert.match(errors.join('\n'), /must not set review_closed: true during PO visual review/);
  assert.match(errors.join('\n'), /must not set client_signoff_obtained: true during PO visual review/);
});

test('validate_frameio_gates allows phase 07 PO review without client closure', () => {
  const progress = {
    evidence: [
      review_record,
      build_reconciliation(),
    ],
  };

  const result = validate_frameio_gates(progress, config, '07_prototype_visual_ux_review', {
    root_path: process.cwd(),
    layout: {
      frameio_manifest_dir_rel: 'docs/delivery/machine/evidence/frameio-manifests',
    },
  });

  assert.equal(result.valid, true, result.errors.join('; '));
});

test('validate_frameio_gates rejects fake pass closure on phase 07', () => {
  const progress = {
    evidence: [
      review_record,
      build_reconciliation({
        captured_at: '2026-07-12T13:00:00.000Z',
        scope: {
          review_closed: true,
          client_signoff_obtained: true,
          product_owner_signoff_obtained: true,
          po_explicit_approval: true,
        },
      }),
    ],
  };

  const result = validate_frameio_gates(progress, config, '07_prototype_visual_ux_review', {
    root_path: process.cwd(),
    layout: {
      frameio_manifest_dir_rel: 'docs/delivery/machine/evidence/frameio-manifests',
    },
  });

  assert.equal(result.valid, false);
  assert.match(result.errors.join('\n'), /must not close Frame.io review during PO visual review/);
});

test('validate_frameio_gates requires full closure on phase 08', () => {
  const progress = {
    evidence: [
      {
        ...review_record,
        scope: {
          ...review_record.scope,
          phase: '08_prototype_approval',
        },
      },
      build_reconciliation({
        scope: {
          phase: '08_prototype_approval',
          review_closed: false,
          client_signoff_obtained: false,
          product_owner_signoff_obtained: false,
        },
      }),
    ],
  };

  const result = validate_frameio_gates(progress, config, '08_prototype_approval', {
    root_path: process.cwd(),
    layout: {
      frameio_manifest_dir_rel: 'docs/delivery/machine/evidence/frameio-manifests',
    },
  });

  assert.equal(result.valid, false);
  assert.match(result.errors.join('\n'), /missing explicit Frame.io review closure/);
});

test('reconciliation_artifact_path_errors rejects markdown reconciliation paths', () => {
  const errors = reconciliation_artifact_path_errors(
    'docs/delivery/evidence/frameio-comment-reconciliation/prototype-da.md',
    '08_prototype_approval',
  );

  assert.match(errors.join('\n'), /must be YAML/);
});

test('validate_frameio_gates rejects markdown reconciliation artifact paths', () => {
  const progress = {
    evidence: [
      review_record,
      build_reconciliation({
        path: 'docs/delivery/evidence/frameio-comment-reconciliation/prototype-da.md',
      }),
    ],
  };

  const result = validate_frameio_gates(progress, config, '07_prototype_visual_ux_review', {
    root_path: process.cwd(),
    layout: {
      frameio_manifest_dir_rel: 'docs/delivery/machine/evidence/frameio-manifests',
    },
  });

  assert.equal(result.valid, false);
  assert.match(result.errors.join('\n'), /must be YAML/);
});

test('validate_frameio_gates rejects review_closed when reconciliation lists implemented comments', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-frameio-closure-gate-'));
  const reconciliation_path = 'docs/delivery/evidence/frameio-comment-reconciliation/prototype-closure.yaml';
  const absolute_path = path.join(temp_dir, reconciliation_path);
  fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
  fs.writeFileSync(absolute_path, `comments:
  - frameio_comment_id: thread-closure-1
    journey_id: Journey-001
    processing_status: implemented
`);

  const progress = {
    evidence: [
      {
        ...review_record,
        scope: {
          ...review_record.scope,
          phase: '08_prototype_approval',
        },
      },
      build_reconciliation({
        scope: {
          phase: '08_prototype_approval',
          review_closed: true,
          client_signoff_obtained: true,
          product_owner_signoff_obtained: true,
          po_explicit_approval: true,
          reconciled_comment_thread_ids: ['thread-closure-1'],
        },
        path: reconciliation_path,
      }),
    ],
  };

  const result = validate_frameio_gates(progress, config, '08_prototype_approval', {
    root_path: temp_dir,
    layout: {
      frameio_manifest_dir_rel: 'docs/delivery/machine/evidence/frameio-manifests',
    },
  });

  assert.equal(result.valid, false);
  assert.match(result.errors.join('\n'), /cannot set review_closed: true/);
  assert.match(result.errors.join('\n'), /upload a new Frame.io version/);
});

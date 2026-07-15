import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { phase_can_advance } from '../../src/lib/schema/validate.mjs';

const base_progress = {
  version: 2,
  delivery_os: { version: '2.0.0', source: 'local' },
  project: { name: 'demo', current_phase: '01_discovery_current_state', adapter_locked: true },
  phases: {
    '00_project_setup': { status: 'approved', approval_id: 'APR-001' },
    '02_research_and_standards': { status: 'approved', approval_id: 'APR-002' },
    '01_discovery_current_state': { status: 'blocked' },
    '03_future_state_journeys_features': { status: 'blocked' },
    '04_workplace_journey_validation': { status: 'blocked' },
    '05_prototype_planning': { status: 'blocked' },
    '06_prototype_build': { status: 'blocked' },
    '07_prototype_visual_ux_review': { status: 'blocked' },
    '08_prototype_approval': { status: 'blocked' },
    '09_implementation_planning': { status: 'blocked' },
    '10_implementation': { status: 'blocked' },
    '11_refactor_and_code_quality_review': { status: 'blocked' },
    '12_production_visual_ux_review': { status: 'blocked' },
    '13_client_handoff': { status: 'blocked' },
  },
  journeys: {},
  features: {},
  interview: {
    status: 'blocked',
    domains: ['users_roles'],
    questions: [{ id: 'Q-001', domain: 'users_roles', prompt: 'Who?', answer_state: 'unknown' }],
  },
  artifacts: {},
  approvals: [],
  evidence: [],
  invalidations: [],
  reviews: [],
  issues: {},
};

test('discovery is blocked while interview has unknown answers', () => {
  const gate = phase_can_advance(base_progress, '01_discovery_current_state');
  assert.equal(gate.allowed, false);
  assert.match(gate.reason, /interview/);
});

test('visual approval gating rejects failed browser snapshot semantics', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-validate-visual-'));
  const screenshot_path = path.join(temp_dir, 'docs/delivery/evidence/desktop.png');
  const snapshot_path = path.join(temp_dir, 'docs/delivery/evidence/desktop.yaml');
  const accessibility_path = path.join(temp_dir, 'docs/delivery/evidence/mobile.json');
  fs.mkdirSync(path.dirname(screenshot_path), { recursive: true });
  const png_buffer = Buffer.alloc(2_048, 0);
  png_buffer.set([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A], 0);
  fs.writeFileSync(screenshot_path, png_buffer);
  fs.writeFileSync(snapshot_path, 'status: failed\nconsole_errors:\n  - "ReferenceError"\n');
  fs.writeFileSync(accessibility_path, JSON.stringify({ status: 'passed', violations: [] }, null, 2));

  const ready_progress = {
    ...base_progress,
    project: { ...base_progress.project, current_phase: '07_prototype_visual_ux_review' },
    phases: {
      ...base_progress.phases,
      '00_project_setup': { status: 'approved', approval_id: 'APR-001' },
      '02_research_and_standards': { status: 'approved', approval_id: 'APR-002' },
      '01_discovery_current_state': { status: 'approved', approval_id: 'APR-003' },
      '03_future_state_journeys_features': { status: 'approved', approval_id: 'APR-004' },
      '04_workplace_journey_validation': { status: 'approved', approval_id: 'APR-004B' },
      '05_prototype_planning': { status: 'approved', approval_id: 'APR-005' },
      '06_prototype_build': { status: 'approved', approval_id: 'APR-006' },
      '07_prototype_visual_ux_review': { status: 'in_progress' },
    },
    interview: {
      status: 'confirmed',
      domains: ['users_roles'],
      questions: [{
        id: 'Q-001',
        domain: 'users_roles',
        prompt: 'Who?',
        answer_state: 'confirmed',
        answer: 'The product owner, designer, and implementation engineer are confirmed delivery stakeholders.',
      }],
    },
    evidence: [
      {
        id: 'EVD-101',
        type: 'screenshot',
        path: 'docs/delivery/evidence/desktop.png',
        scope: {
          phase: '07_prototype_visual_ux_review',
          viewport: 'desktop',
          artifact_role: 'prototype_visual_review',
        },
      },
      {
        id: 'EVD-102',
        type: 'browser_snapshot',
        path: 'docs/delivery/evidence/desktop.yaml',
        scope: {
          phase: '07_prototype_visual_ux_review',
          viewport: 'desktop',
          artifact_role: 'prototype_visual_review',
        },
      },
      {
        id: 'EVD-103',
        type: 'accessibility_report',
        path: 'docs/delivery/evidence/mobile.json',
        scope: {
          phase: '07_prototype_visual_ux_review',
          viewport: 'mobile',
          artifact_role: 'prototype_accessibility_review',
        },
      },
      {
        id: 'EVD-104',
        type: 'screenshot',
        path: 'docs/delivery/evidence/desktop.png',
        scope: {
          phase: '07_prototype_visual_ux_review',
          viewport: 'mobile',
          artifact_role: 'prototype_visual_review',
        },
      },
    ],
    app_surfaces: {
      records: [
        {
          id: 'SURF-001',
          type: 'page',
          name: 'Prototype review page',
          source_ref: 'docs/delivery/evidence/desktop.yaml',
          disposition: 'journey',
          journey_id: 'Journey-001',
        },
      ],
    },
    invalidations: [],
  };

  const gate = phase_can_advance(ready_progress, '07_prototype_visual_ux_review', {
    root_path: temp_dir,
    require_evidence_for_approval: true,
  });

  assert.equal(gate.allowed, false);
  assert.match(gate.reason, /failed visual evidence|failure status|visual-review-rubric/i);
});

test('future-state phase approval does not require handoff PDF/video artifacts', () => {
  const progress = {
    ...base_progress,
    project: { ...base_progress.project, adapter_locked: false },
    phases: {
      ...base_progress.phases,
      '00_project_setup': { status: 'approved', approval_id: 'APR-001' },
      '02_research_and_standards': { status: 'approved', approval_id: 'APR-002' },
      '01_discovery_current_state': { status: 'approved', approval_id: 'APR-003' },
      '03_future_state_journeys_features': { status: 'in_progress' },
    },
    journeys: { 'Journey-001': { status: 'in_progress' } },
    interview: {
      status: 'complete',
      domains: ['users_roles'],
      questions: [{
        id: 'Q-001',
        domain: 'users_roles',
        prompt: 'Who owns approvals?',
        answer_state: 'confirmed',
        answer: 'Product owner approves each scope.',
      }],
    },
    invalidations: [],
    evidence: [
      {
        id: 'EVD-001',
        type: 'approval_file',
        path: 'docs/delivery/future-state.md',
        hash: 'sha256:future',
        captured_at: new Date().toISOString(),
        scope: {
          phase: '03_future_state_journeys_features',
          artifact_role: 'future_state_spec',
        },
      },
      {
        id: 'EVD-002',
        type: 'journey_markdown',
        path: 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/journey-spec.md',
        hash: 'sha256:journey',
        captured_at: new Date().toISOString(),
        scope: {
          phase: '03_future_state_journeys_features',
          journey_id: 'Journey-001',
          artifact_role: 'markdown_spec',
        },
      },
    ],
    app_surfaces: {
      records: [
        {
          id: 'SURF-001',
          type: 'route',
          name: 'Journey 001 route',
          source_ref: 'routes/web.php:/journey-001',
          disposition: 'journey',
          journey_id: 'Journey-001',
        },
      ],
    },
  };
  const registry = {
    version: 2,
    journeys: {
      'Journey-001': {
        title: 'Journey 001',
        status: 'in_progress',
        feature_ids: [],
      },
    },
    features: {},
  };
  const gate = phase_can_advance(progress, '03_future_state_journeys_features', {
    registry,
    require_evidence_for_approval: true,
    require_journey_artifacts_for_approval: true,
  });
  assert.equal(gate.allowed, true, gate.reason);
});

test('prototype planning is blocked until workplace validation is approved', () => {
  const progress = {
    ...base_progress,
    interview: {
      status: 'complete',
      domains: ['users_roles'],
      questions: [{
        id: 'Q-001',
        domain: 'users_roles',
        prompt: 'Who?',
        answer_state: 'confirmed',
        answer: 'Product owner approves each scope.',
      }],
    },
    phases: {
      ...base_progress.phases,
      '01_discovery_current_state': { status: 'approved', approval_id: 'APR-003' },
      '03_future_state_journeys_features': { status: 'approved', approval_id: 'APR-004' },
      '04_workplace_journey_validation': { status: 'blocked' },
      '05_prototype_planning': { status: 'blocked' },
    },
  };
  const gate = phase_can_advance(progress, '05_prototype_planning');
  assert.equal(gate.allowed, false);
  assert.match(gate.reason, /04_workplace_journey_validation|workplace journey validation/i);
});

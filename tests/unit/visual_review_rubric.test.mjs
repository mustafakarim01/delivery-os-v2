import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import YAML from 'yaml';
import { validate_visual_review_rubric_coverage } from '../../src/lib/governance/visual_review_rubric.mjs';

function write_rubric(root_path, journey_reviews, extra = {}) {
  const rubric_path = path.join(root_path, 'docs/delivery/reviews/visual-review-rubric.yaml');
  fs.mkdirSync(path.dirname(rubric_path), { recursive: true });
  for (const review of journey_reviews) {
    if (!review.evidence_ref) {
      review.evidence_ref = `docs/delivery/evidence/${review.journey_id}-${review.viewport}.png`;
      const evidence_abs = path.join(root_path, review.evidence_ref);
      fs.mkdirSync(path.dirname(evidence_abs), { recursive: true });
      fs.writeFileSync(evidence_abs, Buffer.from('89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000a49444154789c6300010000050001', 'hex'));
    }
  }
  fs.writeFileSync(rubric_path, YAML.stringify({
    artifact_role: 'prototype_visual_review',
    phase_id: '07_prototype_visual_ux_review',
    review_round: 1,
    reviewed_at: '2026-07-10T00:00:00.000Z',
    brand_token_compliance: 'pass',
    score: {
      visual_consistency: 18,
      interaction_clarity: 18,
      accessibility: 18,
      responsive_behavior: 18,
      copy_quality: 18,
      total: 90,
    },
    journey_reviews,
    gate_decision: 'pass',
    ...extra,
  }));
}

test('validate_visual_review_rubric_coverage requires every registry journey', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-rubric-coverage-'));
  write_rubric(root_path, [
    {
      journey_id: 'Journey-001',
      viewport: 'desktop',
      state_id: 'checkout',
      status: 'pass',
      findings: [],
    },
  ]);

  const progress = {
    project: { current_phase: '07_prototype_visual_ux_review' },
    phases: { '07_prototype_visual_ux_review': { status: 'in_progress' } },
    journeys: {},
  };
  const registry = {
    journeys: {
      'Journey-001': { title: 'Checkout' },
      'Journey-002': { title: 'Returns' },
    },
  };

  const result = validate_visual_review_rubric_coverage(progress, registry, root_path);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes('Journey-002')));
});

test('validate_visual_review_rubric_coverage requires boundary_review for boundary journeys', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-rubric-boundary-'));
  write_rubric(root_path, [
    {
      journey_id: 'Journey-001',
      viewport: 'desktop',
      state_id: 'checkout',
      status: 'pass',
      findings: [],
    },
    {
      journey_id: 'Journey-002',
      viewport: 'desktop',
      state_id: 'billing',
      status: 'pass',
      findings: [],
    },
  ]);

  const progress = {
    project: { current_phase: '07_prototype_visual_ux_review' },
    phases: { '07_prototype_visual_ux_review': { status: 'in_progress' } },
    journeys: {
      'Journey-002': {
        exception_metadata: {
          exception_kind: 'boundary_only',
          waive_required_artifact_types: ['journey_pdf', 'walkthrough_video'],
        },
      },
    },
  };
  const registry = {
    journeys: {
      'Journey-001': { title: 'Checkout' },
      'Journey-002': { title: 'Billing boundary' },
    },
  };

  const result = validate_visual_review_rubric_coverage(progress, registry, root_path);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes('boundary_review')));
});

test('validate_visual_review_rubric_coverage passes when all journeys are covered', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-rubric-pass-'));
  write_rubric(root_path, [
    {
      journey_id: 'Journey-001',
      viewport: 'desktop',
      state_id: 'checkout',
      status: 'pass',
      findings: [],
    },
    {
      journey_id: 'Journey-002',
      viewport: 'desktop',
      state_id: 'billing-boundary',
      status: 'boundary_review',
      findings: [{
        severity: 'info',
        issue: 'Boundary exception applies.',
        evidence_ref: 'docs/delivery/journeys/Journey-002/boundary-journey-exception.yaml',
      }],
    },
  ]);

  const progress = {
    project: { current_phase: '07_prototype_visual_ux_review' },
    phases: { '07_prototype_visual_ux_review': { status: 'in_progress' } },
    journeys: {
      'Journey-002': {
        exception_metadata: {
          exception_kind: 'boundary_only',
          waive_required_artifact_types: ['journey_pdf', 'walkthrough_video'],
        },
      },
    },
  };
  const registry = {
    journeys: {
      'Journey-001': { title: 'Checkout' },
      'Journey-002': { title: 'Billing boundary' },
    },
  };

  const result = validate_visual_review_rubric_coverage(progress, registry, root_path);
  assert.equal(result.valid, true, result.errors.join('; '));
});

test('validate_visual_review_rubric_coverage rejects pass rubric when brand_token_compliance is fail', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-rubric-brand-fail-'));
  write_rubric(root_path, [{
    journey_id: 'Journey-001',
    viewport: 'desktop',
    state_id: 'checkout',
    status: 'pass',
    findings: [],
  }], {
    brand_token_compliance: 'fail',
    score: {
      visual_consistency: 19,
      interaction_clarity: 18,
      accessibility: 18,
      responsive_behavior: 18,
      copy_quality: 18,
      total: 91,
    },
  });

  const progress = {
    project: { current_phase: '07_prototype_visual_ux_review' },
    phases: { '07_prototype_visual_ux_review': { status: 'in_progress' } },
    journeys: {},
  };
  const registry = { journeys: { 'Journey-001': { title: 'Checkout' } } };

  const result = validate_visual_review_rubric_coverage(progress, registry, root_path);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes('brand_token_compliance must be pass')));
});

test('validate_visual_review_rubric_coverage enforces score threshold from design standards decision', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-rubric-score-'));
  const rubric_path = path.join(root_path, 'docs/delivery/reviews/visual-review-rubric.yaml');
  const decision_path = path.join(root_path, 'docs/delivery/research/design-standards-decision.yaml');
  fs.mkdirSync(path.dirname(rubric_path), { recursive: true });
  fs.mkdirSync(path.dirname(decision_path), { recursive: true });
  fs.writeFileSync(rubric_path, YAML.stringify({
    artifact_role: 'prototype_visual_review',
    phase_id: '07_prototype_visual_ux_review',
    review_round: 1,
    reviewed_at: '2026-07-10T00:00:00.000Z',
    score: {
      visual_consistency: 15,
      interaction_clarity: 15,
      accessibility: 15,
      responsive_behavior: 15,
      copy_quality: 15,
      total: 75,
    },
    journey_reviews: [{
      journey_id: 'Journey-001',
      viewport: 'desktop',
      state_id: 'checkout',
      status: 'pass',
      evidence_ref: 'docs/delivery/evidence/Journey-001-desktop.png',
      findings: [],
    }],
    brand_token_compliance: 'pass',
    gate_decision: 'pass',
  }));
  fs.mkdirSync(path.join(root_path, 'docs/delivery/evidence'), { recursive: true });
  fs.writeFileSync(
    path.join(root_path, 'docs/delivery/evidence/Journey-001-desktop.png'),
    Buffer.from('89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000a49444154789c6300010000050001', 'hex'),
  );
  fs.writeFileSync(decision_path, YAML.stringify({
    artifact_role: 'design_standards_decision',
    phase_id: '02_research_and_standards',
    decided_at: '2026-07-12T10:00:00.000Z',
    design_authority: 'official_standards_and_stack_docs',
    enforcement: {
      accessibility_floor: 'wcag_2_2_aa',
      figma_mandatory: false,
      house_default_without_brand: true,
      rubric_min_score_prototype: 90,
      rubric_min_score_production: 92,
      fail_on_gate_changes_required: true,
      wcag_checklist_in_validate: true,
      require_standard_id_on_major_findings: true,
      layout_capture_in_validate: false,
      require_state_matrix_rubric_coverage: false,
    },
    interview_answers: { 'Q-001': 'yes' },
  }));

  const progress = {
    project: { current_phase: '07_prototype_visual_ux_review' },
    phases: { '07_prototype_visual_ux_review': { status: 'in_progress' } },
    journeys: {},
  };
  const registry = { journeys: { 'Journey-001': { title: 'Checkout' } } };

  const result = validate_visual_review_rubric_coverage(progress, registry, root_path);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes('below minimum 90')));
});

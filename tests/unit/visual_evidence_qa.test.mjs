import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import YAML from 'yaml';
import { qa_visual_evidence } from '../../src/lib/governance/qa_visual_evidence.mjs';
import { write_valid_png_fixture } from '../fixtures/helpers/validation_fixtures.mjs';

function write_visual_project(root_path) {
  const docs_root = path.join(root_path, 'docs/delivery');
  fs.mkdirSync(path.join(docs_root, 'machine/reviews'), { recursive: true });
  fs.mkdirSync(path.join(docs_root, 'machine/journeys/Journey-001-checkout'), { recursive: true });
  fs.writeFileSync(path.join(docs_root, 'machine/progress.yaml'), YAML.stringify({
    version: 2,
    project: { current_phase: '07_prototype_visual_ux_review' },
    phases: { '07_prototype_visual_ux_review': { status: 'in_progress' } },
    evidence: [
      {
        id: 'EVD-001',
        type: 'screenshot',
        path: 'docs/delivery/machine/evidence/Journey-001/desktop-checkout.png',
        scope: {
          phase: '07_prototype_visual_ux_review',
          journey: 'Journey-001',
          viewport: 'desktop',
          artifact_role: 'prototype_visual_review',
        },
      },
      {
        id: 'EVD-002',
        type: 'screenshot',
        path: 'docs/delivery/machine/evidence/Journey-001/mobile-checkout.png',
        scope: {
          phase: '07_prototype_visual_ux_review',
          journey: 'Journey-001',
          viewport: 'mobile',
          artifact_role: 'prototype_visual_review',
        },
      },
    ],
  }), 'utf8');
  fs.writeFileSync(path.join(docs_root, 'machine/registry.yaml'), YAML.stringify({
    journeys: {
      'Journey-001': { title: 'Checkout' },
    },
  }), 'utf8');

  const desktop_png = path.join(docs_root, 'machine/evidence/Journey-001/desktop-checkout.png');
  const mobile_png = path.join(docs_root, 'machine/evidence/Journey-001/mobile-checkout.png');
  write_valid_png_fixture(desktop_png);
  write_valid_png_fixture(mobile_png);

  fs.writeFileSync(path.join(docs_root, 'machine/reviews/visual-review-rubric.yaml'), YAML.stringify({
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
    journey_reviews: [
      {
        journey_id: 'Journey-001',
        viewport: 'desktop',
        state_id: 'checkout',
        status: 'pass',
        evidence_ref: 'docs/delivery/machine/evidence/Journey-001/desktop-checkout.png',
        findings: [],
      },
      {
        journey_id: 'Journey-001',
        viewport: 'mobile',
        state_id: 'checkout',
        status: 'pass',
        evidence_ref: 'docs/delivery/machine/evidence/Journey-001/mobile-checkout.png',
        findings: [],
      },
    ],
    gate_decision: 'pass',
  }), 'utf8');
}

test('qa_visual_evidence passes with per-journey desktop and mobile evidence', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-visual-evidence-pass-'));
  write_visual_project(root_path);

  const report = qa_visual_evidence(root_path);
  assert.equal(report.ok, true, report.failures.join('; '));
  assert.equal(report.journeys[0].desktop, true);
  assert.equal(report.journeys[0].mobile, true);
});

test('qa_visual_evidence fails when journey review row lacks evidence_ref file', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-visual-evidence-fail-'));
  write_visual_project(root_path);
  fs.rmSync(path.join(root_path, 'docs/delivery/machine/evidence/Journey-001/mobile-checkout.png'));

  const report = qa_visual_evidence(root_path);
  assert.equal(report.ok, false);
  assert.ok(report.failures.some((failure) => /invalid PNG/.test(failure)));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import YAML from 'yaml';
import { qa_layout_capture } from '../../src/lib/governance/qa_layout_capture.mjs';

function write_registry(root_path) {
  const registry_path = path.join(root_path, 'docs/delivery/registry.yaml');
  fs.mkdirSync(path.dirname(registry_path), { recursive: true });
  fs.writeFileSync(registry_path, YAML.stringify({
    journeys: {
      'Journey-001': { title: 'Checkout' },
    },
  }));
}

function write_progress(root_path) {
  const progress_path = path.join(root_path, 'docs/delivery/progress.yaml');
  fs.writeFileSync(progress_path, YAML.stringify({
    project: { current_phase: '07_prototype_visual_ux_review' },
    phases: { '07_prototype_visual_ux_review': { status: 'in_progress' } },
    journeys: {},
    evidence: [{
      type: 'screenshot',
      path: 'docs/delivery/evidence/prototype-screenshots/Journey-001/desktop/Journey-001-01-main.png',
      scope: {
        phase: '07_prototype_visual_ux_review',
        viewport: 'desktop',
        journey_id: 'Journey-001',
        artifact_role: 'prototype_visual_review',
      },
    }],
  }));
}

function write_layout_report(root_path, status = 'pass') {
  const report_path = path.join(root_path, 'docs/delivery/evidence/layout-capture-reports/Journey-001.yaml');
  fs.mkdirSync(path.dirname(report_path), { recursive: true });
  fs.writeFileSync(report_path, YAML.stringify({
    artifact_role: 'layout_capture_report',
    journey_id: 'Journey-001',
    updated_at: '2026-07-12T00:00:00.000Z',
    captures: [{
      state_id: '01-main',
      viewport: 'desktop',
      screenshot_ref: 'docs/delivery/evidence/prototype-screenshots/Journey-001/desktop/Journey-001-01-main.png',
      issues: status === 'fail'
        ? [{ check_id: 'horizontal_overflow', severity: 'major', message: 'overflow' }]
        : [],
      status,
    }],
  }));
}

test('qa_layout_capture fails when layout report is missing', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-layout-qa-'));
  write_registry(root_path);
  write_progress(root_path);

  const report = qa_layout_capture(root_path);
  assert.equal(report.ok, false);
  assert.match(report.failures[0], /missing docs\/delivery\/evidence\/layout-capture-reports\/Journey-001.yaml/);
});

test('qa_layout_capture fails when layout capture status is fail', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-layout-qa-'));
  write_registry(root_path);
  write_progress(root_path);
  write_layout_report(root_path, 'fail');

  const report = qa_layout_capture(root_path);
  assert.equal(report.ok, false);
  assert.match(report.failures[0], /layout capture failed/);
});

test('qa_layout_capture passes when layout report matches registered screenshots', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-layout-qa-'));
  write_registry(root_path);
  write_progress(root_path);
  write_layout_report(root_path, 'pass');

  const report = qa_layout_capture(root_path);
  assert.equal(report.ok, true);
});

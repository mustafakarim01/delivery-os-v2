import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import YAML from 'yaml';
import {
  evaluate_layout_metrics,
  append_layout_capture_report,
  load_layout_capture_report,
} from '../../src/lib/governance/layout_capture_probe.mjs';

test('evaluate_layout_metrics flags horizontal overflow as major', () => {
  const result = evaluate_layout_metrics({
    viewport_width: 1280,
    viewport_height: 800,
    scroll_width: 1400,
    client_width: 1280,
    clipped_interactive: [],
    offscreen_primary_actions: [],
    duplicate_table_rows: [],
    form_field_width_imbalance: [],
  }, { state_id: '01-test', viewport: 'desktop' });

  assert.equal(result.status, 'fail');
  assert.equal(result.issues.length, 1);
  assert.equal(result.issues[0].check_id, 'horizontal_overflow');
  assert.equal(result.issues[0].severity, 'major');
});

test('evaluate_layout_metrics flags duplicate table rows as major', () => {
  const result = evaluate_layout_metrics({
    viewport_width: 1280,
    viewport_height: 800,
    scroll_width: 1280,
    client_width: 1280,
    clipped_interactive: [],
    offscreen_primary_actions: [],
    duplicate_table_rows: [{ row_hash: 'Smørrebrød mix|30 stk|Koldt|Gluten', count: 3 }],
    form_field_width_imbalance: [],
  });

  assert.equal(result.status, 'fail');
  assert.equal(result.issues[0].check_id, 'duplicate_table_rows');
});

test('evaluate_layout_metrics treats form field imbalance as minor only', () => {
  const result = evaluate_layout_metrics({
    viewport_width: 1280,
    viewport_height: 800,
    scroll_width: 1280,
    client_width: 1280,
    clipped_interactive: [],
    offscreen_primary_actions: [],
    duplicate_table_rows: [],
    form_field_width_imbalance: [{ max_ratio: 0.8, min_ratio: 0.1, field_count: 2 }],
  });

  assert.equal(result.status, 'pass');
  assert.equal(result.issues[0].severity, 'minor');
});

test('append_layout_capture_report writes and updates journey report', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-layout-report-'));
  fs.mkdirSync(path.join(root_path, 'docs/delivery/evidence/layout-capture-reports'), { recursive: true });

  append_layout_capture_report(root_path, 'Journey-002', {
    state_id: '01-event-create-empty',
    viewport: 'desktop',
    screenshot_ref: 'docs/delivery/evidence/prototype-screenshots/Journey-002/desktop/Journey-002-01-event-create-empty.png',
    issues: [{
      check_id: 'form_field_width_imbalance',
      severity: 'minor',
      message: 'form field width imbalance',
    }],
    status: 'pass',
  });

  const loaded = load_layout_capture_report(root_path, 'Journey-002');
  assert.equal(loaded.ok, true);
  assert.equal(loaded.document.captures.length, 1);

  append_layout_capture_report(root_path, 'Journey-002', {
    state_id: '01-event-create-empty',
    viewport: 'desktop',
    screenshot_ref: 'docs/delivery/evidence/prototype-screenshots/Journey-002/desktop/Journey-002-01-event-create-empty.png',
    issues: [{
      check_id: 'duplicate_table_rows',
      severity: 'major',
      message: 'duplicate rows',
    }],
    status: 'fail',
  });

  const updated = load_layout_capture_report(root_path, 'Journey-002');
  assert.equal(updated.ok, true);
  assert.equal(updated.document.captures.length, 1);
  assert.equal(updated.document.captures[0].status, 'fail');
});

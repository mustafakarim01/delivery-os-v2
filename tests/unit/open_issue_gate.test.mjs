import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { validate_open_issue_gate } from '../../src/lib/governance/open_issue_gate.mjs';

test('open issue gate blocks progress when blocking discovery issue is open', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-issues-'));
  const machine_dir = path.join(temp_dir, 'docs/delivery/machine');
  const issues_dir = path.join(machine_dir, 'issues');
  fs.mkdirSync(issues_dir, { recursive: true });
  fs.writeFileSync(path.join(machine_dir, 'progress.yaml'), 'project:\n  current_phase: 03_future_state_journeys_features\n');
  fs.writeFileSync(path.join(issues_dir, 'ISSUE-001.yaml'), `
id: ISSUE-001
status: open
severity: blocking_discovery
title: Unregistered journeys
resolution_required_before:
  - 03_future_state_journeys_features
`);

  const progress = {
    project: { current_phase: '03_future_state_journeys_features' },
    phases: {
      '03_future_state_journeys_features': { status: 'in_progress' },
    },
  };

  const result = validate_open_issue_gate(progress, temp_dir);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /ISSUE-001/.test(error)));
});

test('open issue gate ignores closed issues', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-issues-closed-'));
  const issues_dir = path.join(temp_dir, 'docs/delivery/machine/issues');
  fs.mkdirSync(issues_dir, { recursive: true });
  fs.writeFileSync(path.join(issues_dir, 'ISSUE-001.yaml'), `
id: ISSUE-001
status: closed
severity: blocking_discovery
title: Resolved
`);

  const progress = {
    project: { current_phase: '03_future_state_journeys_features' },
    phases: {
      '03_future_state_journeys_features': { status: 'in_progress' },
    },
  };

  const result = validate_open_issue_gate(progress, temp_dir);
  assert.equal(result.valid, true, result.errors.join('; '));
});

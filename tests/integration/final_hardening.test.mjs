import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  create_approval_record,
} from '../../src/lib/governance/approvals.mjs';
import { create_evidence_record } from '../../src/lib/governance/evidence.mjs';
import {
  resolve_invalidation_with_integrity,
} from '../../src/lib/governance/invalidation_integrity.mjs';
import {
  validate_phase_metadata,
  validate_upstream_prerequisites,
} from '../../src/lib/governance/phase_exceptions.mjs';
import { validate_progress_document } from '../../src/lib/schema/validate.mjs';
import {
  install_repo_enforcement,
  discover_enforcement_conflicts,
} from '../../src/lib/sync/install_enforcement.mjs';
import {
  sync_cursor_assets,
  preflight_sync_cursor,
  is_managed_file,
} from '../../src/lib/sync/sync_cursor.mjs';
import { read_yaml, write_yaml } from '../../src/lib/schema/loader.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const cli_path = path.join(package_root, 'src/cli/delivery-os.mjs');

function run_cli(cwd, args) {
  return execFileSync('node', [cli_path, ...args], { cwd, encoding: 'utf8' });
}

function run_cli_expect_fail(cwd, args) {
  try {
    execFileSync('node', [cli_path, ...args], { cwd, encoding: 'utf8' });
    return false;
  } catch {
    return true;
  }
}

test('sync preflight rejects unmanaged skill conflict without partial writes', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-hard-sync-skill-'));
  const conflict_path = path.join(temp_dir, '.cursor/skills/delivery-router/SKILL.md');
  fs.mkdirSync(path.dirname(conflict_path), { recursive: true });
  fs.writeFileSync(conflict_path, '# custom skill\n');
  let threw = false;
  try {
    sync_cursor_assets(temp_dir, { dry_run: false });
  } catch (error) {
    threw = true;
    assert.match(error.message, /unmanaged cursor files/i);
  }
  assert.equal(threw, true);
  assert.equal(is_managed_file(conflict_path), false);
  assert.equal(fs.existsSync(path.join(temp_dir, '.cursor', 'delivery-os-manifest.json')), false);
});

test('sync preflight rejects unmanaged cli wrapper without manifest writes', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-hard-sync-cli-'));
  const cli_path_local = path.join(temp_dir, 'scripts/delivery-os.mjs');
  fs.mkdirSync(path.dirname(cli_path_local), { recursive: true });
  fs.writeFileSync(cli_path_local, '#!/usr/bin/env node\nconsole.log("custom")\n');
  let threw = false;
  try {
    preflight_sync_cursor(temp_dir, {});
  } catch (error) {
    threw = true;
    assert.match(error.message, /unmanaged cursor files/i);
  }
  assert.equal(threw, true);
  assert.equal(fs.existsSync(path.join(temp_dir, '.cursor', 'delivery-os-manifest.json')), false);
});

test('standalone install-enforcement hook conflict leaves workflow untouched', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-hard-enforce-hook-'));
  const hook_path = path.join(temp_dir, '.git/hooks/pre-commit');
  const workflow_path = path.join(temp_dir, '.github/workflows/delivery-os-validate.yml');
  fs.mkdirSync(path.dirname(hook_path), { recursive: true });
  fs.writeFileSync(hook_path, '#!/bin/sh\necho custom\n');
  assert.equal(discover_enforcement_conflicts(temp_dir, { pre_commit: true, ci: true }).includes(hook_path), true);
  let threw = false;
  try {
    install_repo_enforcement(temp_dir, { pre_commit: true, ci: true });
  } catch (error) {
    threw = true;
    assert.match(error.message, /unmanaged enforcement file/i);
  }
  assert.equal(threw, true);
  assert.equal(fs.existsSync(workflow_path), false);
});

test('cli invalidate clears stale approval metadata from blocked phase', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-hard-inv-meta-'));
  run_cli(temp_dir, ['init']);
  const artifact_path = path.join(temp_dir, 'docs/change.md');
  fs.writeFileSync(artifact_path, '# change\n');
  const progress_path = path.join(temp_dir, 'docs/delivery/progress.yaml');
  const progress = read_yaml(progress_path);
  progress.phases['00_project_setup'] = {
    status: 'approved',
    approval_id: 'APR-001',
    approved_at: '2026-01-01T00:00:00.000Z',
    approved_by: 'product_owner',
  };
  write_yaml(progress_path, progress);
  run_cli(temp_dir, [
    'invalidate',
    '--artifact', 'docs/change.md',
    '--scope-ref', '00_project_setup',
    '--reason', 'changed',
  ]);
  const updated = read_yaml(progress_path);
  assert.equal(updated.phases['00_project_setup'].status, 'blocked');
  assert.equal(updated.phases['00_project_setup'].approval_id, undefined);
  assert.equal(updated.phases['00_project_setup'].approved_at, undefined);
});

test('cli invalidate clears exception metadata from not_applicable phase', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-hard-inv-na-'));
  run_cli(temp_dir, ['init']);
  const artifact_path = path.join(temp_dir, 'docs/change.md');
  fs.writeFileSync(artifact_path, '# change\n');
  const progress_path = path.join(temp_dir, 'docs/delivery/progress.yaml');
  const progress = read_yaml(progress_path);
  progress.phases['00_project_setup'] = {
    status: 'not_applicable',
    exception_artifact: 'docs/delivery/exceptions/setup-na.md',
    exception_approval_id: 'APR-001',
  };
  write_yaml(progress_path, progress);
  run_cli(temp_dir, [
    'invalidate',
    '--artifact', 'docs/change.md',
    '--scope-ref', '00_project_setup',
    '--reason', 'changed',
  ]);
  const updated = read_yaml(progress_path);
  assert.equal(updated.phases['00_project_setup'].status, 'blocked');
  assert.equal(updated.phases['00_project_setup'].exception_artifact, undefined);
  assert.equal(updated.phases['00_project_setup'].exception_approval_id, undefined);
});

test('resolve rejects pre-invalidation remediation evidence and replacement approval', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-hard-inv-time-'));
  const evidence_file = path.join(temp_dir, 'docs/delivery/evidence/x.png');
  const approval_file = path.join(temp_dir, 'docs/delivery/README.md');
  fs.mkdirSync(path.dirname(evidence_file), { recursive: true });
  fs.writeFileSync(evidence_file, 'png');
  fs.writeFileSync(approval_file, '# readme\n');
  const created_at = new Date().toISOString();
  const progress = {
    phases: { '00_project_setup': { status: 'blocked' } },
    evidence: [create_evidence_record({
      evidence_records: [],
      type: 'screenshot',
      file_path: 'docs/delivery/evidence/x.png',
      root_path: temp_dir,
      scope: { phase: '00_project_setup' },
    })],
    approvals: [create_approval_record({
      approvals: [],
      scope_type: 'phase',
      scope_ref: '00_project_setup',
      decision: 'approved',
      actor: 'product_owner',
      artifact_paths: ['docs/delivery/README.md'],
      root_path: temp_dir,
    })],
    invalidations: [{
      id: 'INV-001',
      upstream_artifact: 'docs/change.md',
      affected_scope: { type: 'phase', refs: ['00_project_setup'] },
      reason: 'changed',
      created_at,
      resolved: false,
      remediation_evidence_ids: [],
      replacement_approval_ids: [],
    }],
  };
  progress.evidence[0].captured_at = new Date(Date.now() - 60_000).toISOString();
  const evidence_result = resolve_invalidation_with_integrity(progress, 'INV-001', {
    remediation_evidence_ids: [progress.evidence[0].id],
    replacement_approval_ids: [progress.approvals[0].id],
    root_path: temp_dir,
  });
  assert.equal(evidence_result.ok, false);
  progress.evidence[0].captured_at = new Date(Date.now() + 60_000).toISOString();
  progress.approvals[0].approved_at = new Date(Date.now() - 60_000).toISOString();
  const approval_result = resolve_invalidation_with_integrity(progress, 'INV-001', {
    remediation_evidence_ids: [progress.evidence[0].id],
    replacement_approval_ids: [progress.approvals[0].id],
    root_path: temp_dir,
  });
  assert.equal(approval_result.ok, false);
});

test('validate rejects contradictory phase metadata', () => {
  const progress = {
    phases: {
      '00_project_setup': {
        status: 'blocked',
        approval_id: 'APR-001',
      },
      '02_research_and_standards': {
        status: 'in_progress',
        exception_artifact: 'docs/delivery/exceptions/x.md',
      },
    },
  };
  const errors = validate_phase_metadata(progress);
  assert.ok(errors.some((error) => /approval metadata/.test(error)));
  assert.ok(errors.some((error) => /exception metadata/.test(error)));
});

test('phase not-applicable rejects incomplete upstream phases', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-hard-na-upstream-'));
  run_cli(temp_dir, ['init']);
  const exception_path = path.join(temp_dir, 'docs/delivery/exceptions/setup-na.md');
  const approval_artifact = path.join(temp_dir, 'docs/delivery/README.md');
  fs.mkdirSync(path.dirname(exception_path), { recursive: true });
  fs.writeFileSync(exception_path, '# exception\n');
  fs.writeFileSync(approval_artifact, '# readme\n');
  const progress_path = path.join(temp_dir, 'docs/delivery/progress.yaml');
  const progress = read_yaml(progress_path);
  const approval = create_approval_record({
    approvals: progress.approvals,
    scope_type: 'phase',
    scope_ref: '02_research_and_standards',
    decision: 'approved',
    actor: 'product_owner',
    artifact_paths: ['docs/delivery/README.md'],
    root_path: temp_dir,
  });
  progress.approvals.push(approval);
  write_yaml(progress_path, progress);
  assert.equal(
    run_cli_expect_fail(temp_dir, [
      'phase', 'not-applicable',
      '--phase', '02_research_and_standards',
      '--actor', 'product_owner',
      '--reason', 'not needed',
      '--exception-artifact', 'docs/delivery/exceptions/setup-na.md',
      '--approval', approval.id,
    ]),
    true,
  );
  const upstream = validate_upstream_prerequisites(read_yaml(progress_path), '02_research_and_standards');
  assert.equal(upstream.valid, false);
});

test('validate_progress_document flags blocked phase with stale approval metadata', () => {
  const progress = {
    version: 2,
    delivery_os: { version: '2.5.1', source: 'local' },
    project: { name: 'demo', current_phase: '00_project_setup', adapter_locked: false },
    phases: {
      '00_project_setup': { status: 'blocked', approval_id: 'APR-001' },
      '02_research_and_standards': { status: 'blocked' },
      '01_discovery_current_state': { status: 'blocked' },
      '03_future_state_journeys_features': { status: 'blocked' },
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
    interview: { status: 'not_started', domains: [], questions: [] },
    artifacts: {},
    approvals: [],
    evidence: [],
    invalidations: [],
    reviews: [],
    issues: {},
  };
  const result = validate_progress_document(progress);
  assert.equal(result.valid, false);
  assert.ok(result.errors.length > 0, 'expected validation errors for inconsistent blocked phase state');
});

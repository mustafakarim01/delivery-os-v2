import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { validate_full_config } from '../../src/lib/adapters/validate_config.mjs';
import { resolve_invalidation_with_integrity } from '../../src/lib/governance/invalidation_integrity.mjs';
import { create_approval_record, validate_stakeholder_prompts } from '../../src/lib/governance/approvals.mjs';
import { create_evidence_record } from '../../src/lib/governance/evidence.mjs';
import { install_cli_script, is_managed_file } from '../../src/lib/sync/sync_cursor.mjs';
import { install_plugin_assets } from '../../src/lib/sync/install_plugin.mjs';
import { install_repo_enforcement } from '../../src/lib/sync/install_enforcement.mjs';
import { read_yaml } from '../../src/lib/schema/loader.mjs';
import { validate_progress_document } from '../../src/lib/schema/validate.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const cli_path = path.join(package_root, 'src/cli/delivery-os.mjs');
const template_config_path = path.join(package_root, 'packages/templates/delivery.config.yaml');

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

test('CLI flag routing preserves command flags', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-polish-flags-'));
  run_cli(temp_dir, ['init']);
  run_cli(temp_dir, ['legacy-intake', '--force']);
  const artifact_path = path.join(temp_dir, 'docs/change.md');
  fs.writeFileSync(artifact_path, '# change\n');
  run_cli(temp_dir, ['invalidate', '--artifact', 'docs/change.md', '--scope-ref', '00_project_setup', '--reason', 'changed']);
  const progress = read_yaml(path.join(temp_dir, 'docs/delivery/progress.yaml'));
  assert.equal(progress.invalidations.length, 1);
  assert.equal(progress.invalidations[0].upstream_artifact, 'docs/change.md');
});

test('CLI flag routing preserves --dry-run for sync-cursor', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-polish-sync-'));
  const output = run_cli(temp_dir, ['sync-cursor', '--dry-run']);
  const result = JSON.parse(output);
  assert.equal(result.dry_run, true);
  assert.ok(result.actions.some((action) => action.target_path?.endsWith('scripts/delivery-os.mjs')));
  assert.equal(fs.existsSync(path.join(temp_dir, 'scripts/delivery-os.mjs')), false);
});

test('adapter lock rejects placeholder config values', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-polish-adapter-'));
  run_cli(temp_dir, ['init']);
  fs.copyFileSync(template_config_path, path.join(temp_dir, 'delivery.config.yaml'));
  assert.equal(run_cli_expect_fail(temp_dir, ['adapter', 'lock', '--actor', 'product_owner']), true);
  const config = read_yaml(template_config_path);
  config.project.name = 'demo-project';
  config.stack.framework.name = 'next';
  config.stack.framework.version = '15';
  config.stack.ui.component_library = 'shadcn';
  config.stack.testing.unit = 'vitest';
  config.adapters.github.repository = 'org/repo';
  config.adapters.external_feedback.project_ref = 'LIN-1';
  config.adapters.frameio.account_id = 'acct-1';
  config.adapters.frameio.project_id = 'proj-1';
  const result = validate_full_config(config);
  assert.equal(result.valid, true);
});

test('evidence add supports browser_snapshot and test_result', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-polish-evidence-'));
  run_cli(temp_dir, ['init']);
  const evidence_dir = path.join(temp_dir, 'docs/delivery/evidence');
  fs.mkdirSync(evidence_dir, { recursive: true });
  const snapshot_path = path.join(evidence_dir, 'desktop.yaml');
  const test_path = path.join(evidence_dir, 'unit.xml');
  fs.writeFileSync(snapshot_path, 'snapshot: desktop\n');
  fs.writeFileSync(test_path, '<testsuite></testsuite>');
  run_cli(temp_dir, [
    'evidence', 'add',
    '--path', 'docs/delivery/evidence/desktop.yaml',
    '--type', 'browser_snapshot',
    '--phase', '07_prototype_visual_ux_review',
    '--viewport', 'desktop',
    '--artifact-role', 'prototype_visual_review',
  ]);
  run_cli(temp_dir, [
    'evidence', 'add',
    '--path', 'docs/delivery/evidence/unit.xml',
    '--type', 'test_result',
    '--phase', '10_implementation',
    '--artifact-role', 'implementation_execution',
  ]);
  const progress = read_yaml(path.join(temp_dir, 'docs/delivery/progress.yaml'));
  const snapshot_record = progress.evidence.find((record) => record.type === 'browser_snapshot');
  const test_result_record = progress.evidence.find((record) => record.type === 'test_result');
  assert.ok(snapshot_record);
  assert.ok(test_result_record);
  assert.equal(snapshot_record.scope.artifact_role, 'prototype_visual_review');
  assert.equal(test_result_record.scope.artifact_role, 'implementation_execution');
});

test('client-facing approval requires stakeholder signoff obtained', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-polish-stakeholder-'));
  const artifact_path = path.join(temp_dir, 'docs/delivery/README.md');
  fs.mkdirSync(path.dirname(artifact_path), { recursive: true });
  fs.writeFileSync(artifact_path, '# readme\n');
  const approval = create_approval_record({
    approvals: [],
    scope_type: 'phase',
    scope_ref: '08_prototype_approval',
    decision: 'approved',
    actor: 'product_owner',
    artifact_paths: ['docs/delivery/README.md'],
    root_path: temp_dir,
    stakeholder_prompt: { required: true, requested: true, obtained: false, notes: '' },
  });
  const errors = validate_stakeholder_prompts({ approvals: [approval], evidence: [] });
  assert.ok(errors.some((error) => /stakeholder signoff obtained/i.test(error)));
});

test('invalidation resolve rejects unknown evidence and approval ids', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-polish-inv-'));
  const evidence_file = path.join(temp_dir, 'docs/delivery/evidence/x.png');
  const approval_file = path.join(temp_dir, 'docs/delivery/README.md');
  fs.mkdirSync(path.dirname(evidence_file), { recursive: true });
  fs.writeFileSync(evidence_file, 'png');
  fs.writeFileSync(approval_file, '# readme\n');
  const progress = {
    evidence: [create_evidence_record({
      evidence_records: [],
      type: 'screenshot',
      file_path: 'docs/delivery/evidence/x.png',
      root_path: temp_dir,
      scope: { phase: '03_future_state_journeys_features' },
    })],
    approvals: [create_approval_record({
      approvals: [],
      scope_type: 'phase',
      scope_ref: '03_future_state_journeys_features',
      decision: 'approved',
      actor: 'product_owner',
      artifact_paths: ['docs/delivery/README.md'],
      root_path: temp_dir,
    })],
    invalidations: [{
      id: 'INV-001',
      upstream_artifact: 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/future-state.md',
      affected_scope: { type: 'phase', refs: ['03_future_state_journeys_features'] },
      reason: 'changed',
      created_at: new Date().toISOString(),
      resolved: false,
      remediation_evidence_ids: [],
      replacement_approval_ids: [],
    }],
  };
  const bad_evidence = resolve_invalidation_with_integrity(progress, 'INV-001', {
    remediation_evidence_ids: ['EVD-999'],
    replacement_approval_ids: [progress.approvals[0].id],
  });
  assert.equal(bad_evidence.ok, false);
  const bad_approval = resolve_invalidation_with_integrity(progress, 'INV-001', {
    remediation_evidence_ids: [progress.evidence[0].id],
    replacement_approval_ids: ['APR-999'],
  });
  assert.equal(bad_approval.ok, false);
});

test('install-plugin replaces unmanaged scripts/delivery-os.mjs with managed wrapper', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-polish-script-'));
  const script_path = path.join(temp_dir, 'scripts/delivery-os.mjs');
  fs.mkdirSync(path.dirname(script_path), { recursive: true });
  fs.writeFileSync(script_path, '#!/usr/bin/env node\nconsole.log("custom");\n');
  install_plugin_assets(temp_dir, { dry_run: false });
  assert.equal(is_managed_file(script_path), true);
  assert.match(fs.readFileSync(script_path, 'utf8'), /@delivery-os\/managed/);
  assert.match(fs.readFileSync(script_path, 'utf8'), /resolve_cli_path/);
});

test('install-plugin writes hooks config to .cursor/hooks.json', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-polish-hooks-'));
  install_plugin_assets(temp_dir, { dry_run: false });
  const hooks_config_path = path.join(temp_dir, '.cursor/hooks.json');
  const nested_hooks_config_path = path.join(temp_dir, '.cursor/hooks/hooks.json');
  const session_brief_path = path.join(temp_dir, '.cursor/hooks/session-brief.mjs');
  assert.ok(fs.existsSync(hooks_config_path), 'expected .cursor/hooks.json');
  assert.ok(!fs.existsSync(nested_hooks_config_path), 'must not install .cursor/hooks/hooks.json');
  assert.ok(fs.existsSync(session_brief_path), 'expected session-brief hook script');
  const hooks_config = JSON.parse(fs.readFileSync(hooks_config_path, 'utf8'));
  assert.equal(hooks_config.version, 1);
  assert.equal(hooks_config.hooks.sessionStart[0].command, 'node .cursor/hooks/session-brief.mjs');
  assert.doesNotMatch(JSON.stringify(hooks_config), /delegation-gate/);
  assert.ok(hooks_config.hooks.preToolUse.some((entry) => (
    entry.command === 'node .cursor/hooks/cursor-audit.mjs preToolUse'
      && entry.failClosed === undefined
  )));
  assert.ok(!fs.existsSync(path.join(temp_dir, '.cursor/hooks/delegation-gate.mjs')));
  assert.ok(fs.existsSync(path.join(temp_dir, '.cursor/hooks/cursor-audit.mjs')));
  const installed_interview_skill = fs.readFileSync(
    path.join(temp_dir, '.cursor/skills/delivery-interview/SKILL.md'),
    'utf8',
  );
  const installed_interview_agent = fs.readFileSync(
    path.join(temp_dir, '.cursor/agents/delivery-interview.md'),
    'utf8',
  );
  assert.match(installed_interview_skill, /selected_option_ids/);
  assert.match(installed_interview_skill, /deterministic.*CLI contract/i);
  assert.doesNotMatch(installed_interview_skill, /reserved lease|lease_id/);
  assert.match(installed_interview_agent, /selected_option_ids/);
  assert.match(installed_interview_agent, /deterministic CLI/i);
  assert.doesNotMatch(installed_interview_agent, /reserved lease|lease_id/);

  const flattened_manifest = JSON.parse(fs.readFileSync(
    path.join(temp_dir, '.cursor-plugin/plugin.json'),
    'utf8',
  ));
  assert.equal(flattened_manifest.skills, '.cursor/skills');
  assert.equal(flattened_manifest.agents, '.cursor/agents');
  assert.equal(flattened_manifest.hooks, '.cursor/hooks.json');
});

test('managed script wrapper is detected and installable', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-polish-managed-script-'));
  const action = install_cli_script(temp_dir, { dry_run: false, backup: false });
  assert.ok(fs.existsSync(action.cli_target));
  assert.equal(is_managed_file(action.cli_target), true);
});

test('install-enforcement writes workflow and optional pre-commit hook', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-polish-enforcement-'));
  fs.mkdirSync(path.join(temp_dir, '.git/hooks'), { recursive: true });
  const dry = install_repo_enforcement(temp_dir, { dry_run: true, pre_commit: true });
  assert.ok(dry.actions.some((action) => action.path.endsWith('delivery-os-validate.yml')));
  assert.ok(dry.actions.some((action) => action.path.endsWith('pre-commit')));
  install_repo_enforcement(temp_dir, { dry_run: false, pre_commit: true });
  assert.ok(fs.existsSync(path.join(temp_dir, '.github/workflows/delivery-os-validate.yml')));
  assert.ok(fs.existsSync(path.join(temp_dir, '.git/hooks/pre-commit')));
});

test('runtime progress omits null optional fields', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-polish-nulls-'));
  run_cli(temp_dir, ['init']);
  const progress = read_yaml(path.join(temp_dir, 'docs/delivery/progress.yaml'));
  const schema_result = validate_progress_document(progress, {
    require_interview_complete_for_discovery: false,
    require_adapter_lock: false,
    require_audit: false,
    config_exists: false,
    root_path: temp_dir,
  });
  assert.equal(schema_result.valid, true, schema_result.errors.join('; '));
  assert.equal(progress.project.last_validated_at, undefined);
});

test('phase not-applicable requires exception artifact and approval', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-polish-na-'));
  run_cli(temp_dir, ['init']);
  assert.equal(
    run_cli_expect_fail(temp_dir, ['phase', 'not-applicable', '--phase', '02_research_and_standards', '--actor', 'product_owner', '--reason', 'n/a']),
    true,
  );
});

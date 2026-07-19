import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import {
  assert_client_facing_signoff_ready,
  create_approval_record,
} from '../../src/lib/governance/approvals.mjs';
import { config_file_hash } from '../../src/lib/adapters/config_hash.mjs';
import { validate_locked_config_integrity } from '../../src/lib/adapters/validate_config_integrity.mjs';
import { create_evidence_record } from '../../src/lib/governance/evidence.mjs';
import { resolve_invalidation_with_integrity } from '../../src/lib/governance/invalidation_integrity.mjs';
import { validate_resolved_invalidations } from '../../src/lib/governance/invalidation_validate.mjs';
import { validate_invalidation_create } from '../../src/lib/governance/invalidation_create.mjs';
import { install_plugin_assets } from '../../src/lib/sync/install_plugin.mjs';
import { read_yaml, write_yaml } from '../../src/lib/schema/loader.mjs';
import { populate_complete_interview, build_complete_interview_state } from '../fixtures/helpers/validation_fixtures.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const cli_path = path.join(package_root, 'src/cli/delivery-os.mjs');
const package_json = JSON.parse(fs.readFileSync(path.join(package_root, 'package.json'), 'utf8'));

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

function build_valid_config() {
  return {
    delivery_os: { version: '2.5.1', source: 'npm', install_mode: 'synced' },
    project: { name: 'demo-project', type: 'web_app' },
    stack: {
      framework: { name: 'next', version: '15' },
      language: { name: 'typescript' },
      package_manager: { name: 'pnpm' },
      styling: { name: 'tailwindcss' },
      ui: { component_library: 'shadcn' },
      testing: { unit: 'vitest', e2e: 'playwright' },
    },
    standards: {
      official_docs_required: true,
      accessibility_target: 'wcag_2_2_aa',
      visual_review_required: true,
      refactor_review_required: true,
      education_briefs_required: true,
    },
    adapters: {
      github: { repository: 'org/repo', default_branch: 'main', checks_required: true },
      browser_evidence: { capture_root: 'docs/delivery/evidence', desktop_required: true, mobile_required: true },
      approval_files: { root_path: 'docs/delivery/approvals', client_signoff_required: true },
      external_feedback: { provider: 'linear', project_ref: 'LIN-1' },
      frameio: { enabled: false, account_id: 'acct-1', project_id: 'proj-1' },
    },
  };
}

test('adapter lock stores adapter_config_hash and validate rejects drift', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-final-config-hash-'));
  run_cli(temp_dir, ['init']);
  const config_path = path.join(temp_dir, 'delivery.config.yaml');
  fs.writeFileSync(config_path, YAML.stringify(build_valid_config()));
  run_cli(temp_dir, ['adapter', 'lock', '--actor', 'product_owner']);
  const progress = read_yaml(path.join(temp_dir, 'docs/delivery/progress.yaml'));
  assert.equal(progress.project.adapter_config_hash, config_file_hash(config_path));
  const config = read_yaml(config_path);
  config.project.name = 'changed-name';
  fs.writeFileSync(config_path, YAML.stringify(config));
  assert.equal(run_cli_expect_fail(temp_dir, ['validate']), true);
});

test('validate rejects locked config placeholder drift', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-final-placeholder-'));
  const config_path = path.join(temp_dir, 'delivery.config.yaml');
  const config = build_valid_config();
  fs.mkdirSync(path.dirname(config_path), { recursive: true });
  fs.writeFileSync(config_path, YAML.stringify(config));
  const progress = {
    project: {
      adapter_locked: true,
      adapter_config_hash: config_file_hash(config_path),
    },
  };
  assert.deepEqual(validate_locked_config_integrity(progress, config_path, config), []);
  config.project.name = 'replace-me';
  assert.ok(validate_locked_config_integrity(progress, config_path, config).some((error) => /locked config/.test(error)));
});

test('invalidate rejects unsupported scope types', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-final-scope-type-'));
  run_cli(temp_dir, ['init']);
  const artifact_path = path.join(temp_dir, 'docs/change.md');
  fs.writeFileSync(artifact_path, '# change\n');
  assert.equal(
    run_cli_expect_fail(temp_dir, [
      'invalidate',
      '--artifact', 'docs/change.md',
      '--scope-type', 'mystery',
      '--scope-ref', '00_project_setup',
      '--reason', 'changed',
    ]),
    true,
  );
  const create_check = validate_invalidation_create({ journeys: {}, features: {} }, { journeys: {}, features: {} }, temp_dir, {
    upstream_artifact: 'docs/change.md',
    scope_type: 'mystery',
    scope_refs: ['00_project_setup'],
  });
  assert.equal(create_check.valid, false);
});

test('invalidation resolve unblocks affected phase when remediation is valid', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-final-unblock-'));
  const evidence_file = path.join(temp_dir, 'docs/delivery/evidence/remediation.png');
  const approval_file = path.join(temp_dir, 'docs/delivery/README.md');
  fs.mkdirSync(path.dirname(evidence_file), { recursive: true });
  fs.writeFileSync(evidence_file, 'png');
  fs.writeFileSync(approval_file, '# readme\n');
  const created_at = new Date(Date.now() - 60_000).toISOString();
  const progress = {
    phases: {
      '00_project_setup': { status: 'blocked' },
    },
    evidence: [create_evidence_record({
      evidence_records: [],
      type: 'screenshot',
      file_path: 'docs/delivery/evidence/remediation.png',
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
  const result = resolve_invalidation_with_integrity(progress, 'INV-001', {
    remediation_evidence_ids: [progress.evidence[0].id],
    replacement_approval_ids: [progress.approvals[0].id],
    root_path: temp_dir,
  });
  assert.equal(result.ok, true);
  assert.equal(progress.phases['00_project_setup'].status, 'in_progress');
});

test('validate flags resolved invalidations with stale remediation evidence', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-final-resolved-inv-'));
  const evidence_file = path.join(temp_dir, 'docs/delivery/evidence/x.png');
  const approval_file = path.join(temp_dir, 'docs/delivery/README.md');
  fs.mkdirSync(path.dirname(evidence_file), { recursive: true });
  fs.writeFileSync(evidence_file, 'png');
  fs.writeFileSync(approval_file, '# readme\n');
  const created_at = new Date(Date.now() - 60_000).toISOString();
  const evidence = create_evidence_record({
    evidence_records: [],
    type: 'screenshot',
    file_path: 'docs/delivery/evidence/x.png',
    root_path: temp_dir,
    scope: { phase: '00_project_setup' },
  });
  const approval = create_approval_record({
    approvals: [],
    scope_type: 'phase',
    scope_ref: '00_project_setup',
    decision: 'approved',
    actor: 'product_owner',
    artifact_paths: ['docs/delivery/README.md'],
    root_path: temp_dir,
  });
  const progress = {
    evidence: [evidence],
    approvals: [approval],
    invalidations: [{
      id: 'INV-001',
      upstream_artifact: 'docs/change.md',
      affected_scope: { type: 'phase', refs: ['00_project_setup'] },
      reason: 'changed',
      created_at,
      resolved: true,
      resolved_at: new Date().toISOString(),
      remediation_evidence_ids: [evidence.id],
      replacement_approval_ids: [approval.id],
    }],
  };
  assert.equal(validate_resolved_invalidations(progress, temp_dir).length, 0);
  fs.writeFileSync(evidence_file, 'changed');
  assert.ok(validate_resolved_invalidations(progress, temp_dir).some((error) => /stale hash/.test(error)));
});

test('client-facing approve rejects stale signoff evidence before write', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-final-signoff-'));
  const signoff_path = path.join(temp_dir, 'docs/delivery/approvals/signoff.md');
  const artifact_path = path.join(temp_dir, 'docs/delivery/README.md');
  fs.mkdirSync(path.dirname(signoff_path), { recursive: true });
  fs.writeFileSync(signoff_path, '# signoff\n');
  fs.writeFileSync(artifact_path, '# readme\n');
  run_cli(temp_dir, ['init']);
  run_cli(temp_dir, [
    'evidence', 'add',
    '--path', 'docs/delivery/approvals/signoff.md',
    '--type', 'approval_file',
    '--phase', '08_prototype_approval',
  ]);
  fs.writeFileSync(signoff_path, '# changed signoff\n');
  assert.equal(
    run_cli_expect_fail(temp_dir, [
      'approve',
      '--phase', '08_prototype_approval',
      '--actor', 'product_owner',
      '--artifact', 'docs/delivery/README.md',
      '--stakeholder-obtained',
    ]),
    true,
  );
  const progress = read_yaml(path.join(temp_dir, 'docs/delivery/progress.yaml'));
  assert.notEqual(progress.phases['08_prototype_approval']?.status, 'approved');
  const signoff_check = assert_client_facing_signoff_ready(progress, '08_prototype_approval', true, temp_dir);
  assert.equal(signoff_check.ok, false);
});

test('phase not-applicable removes stale approval metadata and advances current phase', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-final-na-cleanup-'));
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
    scope_ref: '00_project_setup',
    decision: 'approved',
    actor: 'product_owner',
    artifact_paths: ['docs/delivery/README.md'],
    root_path: temp_dir,
  });
  progress.approvals.push(approval);
  progress.phases['00_project_setup'] = {
    status: 'in_progress',
    approval_id: 'APR-stale',
    approved_at: '2026-01-01T00:00:00.000Z',
    approved_by: 'old_actor',
  };
  progress.project.current_phase = '00_project_setup';
  write_yaml(progress_path, progress);
  run_cli(temp_dir, [
    'phase', 'not-applicable',
    '--phase', '00_project_setup',
    '--actor', 'product_owner',
    '--reason', 'not needed',
    '--exception-artifact', 'docs/delivery/exceptions/setup-na.md',
    '--approval', approval.id,
  ]);
  const progress_after = read_yaml(progress_path);
  const phase = progress_after.phases['00_project_setup'];
  assert.equal(phase.status, 'not_applicable');
  assert.equal(phase.approval_id, undefined);
  assert.equal(phase.approved_at, undefined);
  assert.equal(phase.approved_by, undefined);
  assert.equal(progress_after.project.current_phase, '01_discovery_current_state');
});

test('phase not-applicable rejects non product-owner exception approval', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-final-na-role-'));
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
    scope_ref: '00_project_setup',
    decision: 'approved',
    actor: 'developer',
    actor_role: 'developer',
    artifact_paths: ['docs/delivery/README.md'],
    root_path: temp_dir,
  });
  progress.approvals.push(approval);
  write_yaml(progress_path, progress);
  assert.equal(
    run_cli_expect_fail(temp_dir, [
      'phase', 'not-applicable',
      '--phase', '00_project_setup',
      '--actor', 'product_owner',
      '--reason', 'not needed',
      '--exception-artifact', 'docs/delivery/exceptions/setup-na.md',
      '--approval', approval.id,
    ]),
    true,
  );
});

test('install-plugin preflights enforcement and avoids partial writes on conflict', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-final-sync-preflight-'));
  const workflow_path = path.join(temp_dir, '.github/workflows/delivery-os-validate.yml');
  fs.mkdirSync(path.dirname(workflow_path), { recursive: true });
  fs.writeFileSync(workflow_path, 'name: custom\n');
  let threw = false;
  try {
    install_plugin_assets(temp_dir, { install_enforcement: true });
  } catch (error) {
    threw = true;
    assert.match(error.message, /unmanaged|conflict/i);
  }
  assert.equal(threw, true);
  assert.equal(fs.existsSync(path.join(temp_dir, '.cursor', 'skills')), false);
  assert.equal(fs.readFileSync(workflow_path, 'utf8'), 'name: custom\n');
});

test('validate --stamp records last_validated_at', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-final-validate-stamp-'));
  run_cli(temp_dir, ['init']);
  fs.writeFileSync(path.join(temp_dir, 'delivery.config.yaml'), YAML.stringify(build_valid_config()));
  run_cli(temp_dir, ['adapter', 'lock', '--actor', 'product_owner']);
  populate_complete_interview(path.join(temp_dir, 'docs/delivery/progress.yaml'));
  run_cli(temp_dir, ['validate', '--stamp']);
  const progress = read_yaml(path.join(temp_dir, 'docs/delivery/progress.yaml'));
  assert.ok(progress.project.last_validated_at);
});

test('package metadata is release-ready', () => {
  assert.equal(package_json.version, '3.0.0');
  assert.equal(package_json.engines.node, '>=22.13');
  assert.ok(package_json.repository?.url);
  assert.ok(package_json.bugs?.url);
  assert.ok(package_json.homepage);
  assert.ok(package_json.publishConfig?.access);
  assert.match(package_json.scripts.prepublishOnly, /npm test/);
  assert.match(package_json.scripts.prepublishOnly, /npm run lint/);
  assert.match(package_json.scripts.prepublishOnly, /catalog:check/);
  assert.match(package_json.scripts.prepublishOnly, /eval:router:sdk/);
  assert.match(package_json.scripts.prepublishOnly, /eval:skills:sdk/);
  assert.match(package_json.scripts.prepublishOnly, /validate:release/);
  assert.ok(package_json.files.includes('docs/delivery/architecture/v3'));
  assert.ok(package_json.files.includes('!packages/delivery-os-plugin/skills/**/evals/sdk/**'));
  assert.ok(package_json.files.includes('!packages/delivery-os-plugin/skills/**/evals/report.json'));
});

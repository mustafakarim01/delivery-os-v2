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
import { create_evidence_record } from '../../src/lib/governance/evidence.mjs';
import {
  remediation_evidence_matches_scope,
  resolve_invalidation_with_integrity,
} from '../../src/lib/governance/invalidation_integrity.mjs';
import { validate_invalidation_create } from '../../src/lib/governance/invalidation_create.mjs';
import { is_known_evidence_type } from '../../src/lib/governance/evidence_types.mjs';
import { scan_config_for_placeholders, validate_full_config } from '../../src/lib/adapters/validate_config.mjs';
import {
  install_repo_enforcement,
  is_managed_enforcement_file,
  load_workflow_template,
} from '../../src/lib/sync/install_enforcement.mjs';
import { read_yaml, write_yaml } from '../../src/lib/schema/loader.mjs';
import { seed_phase_03_governance } from '../fixtures/helpers/governance_fixtures.mjs';
import { build_complete_interview_state } from '../fixtures/helpers/validation_fixtures.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const cli_path = path.join(package_root, 'src/cli/delivery-os.mjs');
const workflow_template_path = path.join(package_root, 'packages/templates/github/workflows/delivery-os-validate.yml');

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

const required_interview_domains = [
  'users_roles',
  'workflows',
  'data',
  'permissions',
  'validation',
  'edge_cases',
  'integrations',
  'existing_systems',
  'approvals',
  'recovery',
  'design_standards',
  'design_constitution',
];

function complete_interview_state() {
  return build_complete_interview_state();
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
      frameio: { enabled: false, account_id: 'replace-me', project_id: 'replace-me' },
    },
  };
}

test('unknown evidence type is rejected by CLI', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-hard-evidence-'));
  run_cli(temp_dir, ['init']);
  const evidence_path = path.join(temp_dir, 'docs/delivery/evidence/x.png');
  fs.mkdirSync(path.dirname(evidence_path), { recursive: true });
  fs.writeFileSync(evidence_path, 'png');
  assert.equal(
    run_cli_expect_fail(temp_dir, ['evidence', 'add', '--path', 'docs/delivery/evidence/x.png', '--type', 'not_a_real_type']),
    true,
  );
  assert.equal(is_known_evidence_type('not_a_real_type'), false);
});

test('client-facing approve rejects missing stakeholder signoff evidence before write', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-hard-approve-'));
  const artifact_path = path.join(temp_dir, 'docs/delivery/README.md');
  fs.mkdirSync(path.dirname(artifact_path), { recursive: true });
  fs.writeFileSync(artifact_path, '# readme\n');
  run_cli(temp_dir, ['init']);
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
});

test('invalidate rejects missing upstream artifact and unknown phase scope', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-hard-inv-create-'));
  run_cli(temp_dir, ['init']);
  assert.equal(
    run_cli_expect_fail(temp_dir, ['invalidate', '--artifact', 'docs/missing.md', '--scope-ref', '00_project_setup', '--reason', 'changed']),
    true,
  );
  const artifact_path = path.join(temp_dir, 'docs/change.md');
  fs.writeFileSync(artifact_path, '# change\n');
  assert.equal(
    run_cli_expect_fail(temp_dir, ['invalidate', '--artifact', 'docs/change.md', '--scope-ref', '99_fake_phase', '--reason', 'changed']),
    true,
  );
});

test('invalidation resolve rejects already resolved and scope-mismatched remediation evidence', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-hard-inv-resolve-'));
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
      scope: { phase: '00_project_setup' },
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
      upstream_artifact: 'docs/change.md',
      affected_scope: { type: 'phase', refs: ['03_future_state_journeys_features'] },
      reason: 'changed',
      created_at: new Date().toISOString(),
      resolved: false,
      remediation_evidence_ids: [],
      replacement_approval_ids: [],
    }],
  };
  const wrong_scope = resolve_invalidation_with_integrity(progress, 'INV-001', {
    remediation_evidence_ids: [progress.evidence[0].id],
    replacement_approval_ids: [progress.approvals[0].id],
  });
  assert.equal(wrong_scope.ok, false);
  progress.invalidations[0].resolved = true;
  const already_resolved = resolve_invalidation_with_integrity(progress, 'INV-001', {
    remediation_evidence_ids: [progress.evidence[0].id],
    replacement_approval_ids: [progress.approvals[0].id],
  });
  assert.equal(already_resolved.ok, false);
  assert.equal(
    remediation_evidence_matches_scope(progress.evidence[0], progress.invalidations[0]),
    false,
  );
});

test('adapter lock succeeds with valid config and rejects project placeholders', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-hard-adapter-'));
  run_cli(temp_dir, ['init']);
  const config = build_valid_config();
  fs.writeFileSync(path.join(temp_dir, 'delivery.config.yaml'), YAML.stringify(config));
  run_cli(temp_dir, ['adapter', 'lock', '--actor', 'product_owner']);
  const progress = read_yaml(path.join(temp_dir, 'docs/delivery/progress.yaml'));
  assert.equal(progress.project.adapter_locked, true);
  config.project.name = 'replace-me';
  assert.equal(validate_full_config(config).valid, false);
  assert.ok(scan_config_for_placeholders(config).some((error) => /project.name/.test(error)));
});

test('phase not-applicable happy path writes auditable exception state', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-hard-na-'));
  run_cli(temp_dir, ['init']);
  const exception_path = path.join(temp_dir, 'docs/delivery/exceptions/research-na.md');
  const approval_artifact = path.join(temp_dir, 'docs/delivery/README.md');
  const research_snapshot_path = path.join(temp_dir, 'docs/delivery/research/standards-snapshot.yaml');
  fs.mkdirSync(path.dirname(exception_path), { recursive: true });
  fs.mkdirSync(path.dirname(research_snapshot_path), { recursive: true });
  fs.writeFileSync(exception_path, '# exception\n');
  fs.writeFileSync(approval_artifact, '# readme\n');
  fs.copyFileSync(
    path.join(package_root, 'packages/templates/docs/delivery/research/standards-snapshot.yaml'),
    research_snapshot_path,
  );
  const progress_path = path.join(temp_dir, 'docs/delivery/progress.yaml');
  const progress_seed = read_yaml(progress_path);
  progress_seed.interview = complete_interview_state();
  write_yaml(progress_path, progress_seed);
  run_cli(temp_dir, [
    'approve',
    '--phase', '00_project_setup',
    '--actor', 'product_owner',
    '--artifact', 'docs/delivery/README.md',
  ]);
  const progress_after_setup = read_yaml(progress_path);
  progress_after_setup.phases['01_discovery_current_state'] = { status: 'approved', approval_id: 'APR-discovery' };
  write_yaml(progress_path, progress_after_setup);
  run_cli(temp_dir, [
    'evidence', 'add',
    '--path', 'docs/delivery/research/standards-snapshot.yaml',
    '--type', 'approval_file',
    '--phase', '02_research_and_standards',
    '--artifact-role', 'research_standards_snapshot',
  ]);
  run_cli(temp_dir, [
    'approve',
    '--phase', '02_research_and_standards',
    '--actor', 'product_owner',
    '--artifact', 'docs/delivery/README.md',
  ]);
  const progress_before = read_yaml(progress_path);
  progress_before.phases['03_future_state_journeys_features'] = { status: 'blocked' };
  progress_before.project.current_phase = '02_research_and_standards';
  write_yaml(progress_path, progress_before);
  const approval_id = progress_before.approvals.find((item) => item.scope.ref === '02_research_and_standards').id;
  run_cli(temp_dir, [
    'phase', 'not-applicable',
    '--phase', '02_research_and_standards',
    '--actor', 'product_owner',
    '--reason', 'not needed',
    '--exception-artifact', 'docs/delivery/exceptions/research-na.md',
    '--approval', approval_id,
  ]);
  const progress = read_yaml(path.join(temp_dir, 'docs/delivery/progress.yaml'));
  assert.equal(progress.phases['02_research_and_standards'].status, 'not_applicable');
  assert.equal(progress.phases['02_research_and_standards'].exception_approval_id, approval_id);
});

test('future-state approval gates on journey markdown without handoff media', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-hard-future-state-gate-'));
  run_cli(temp_dir, ['init']);
  seed_phase_03_governance(temp_dir);
  const progress_path = path.join(temp_dir, 'docs/delivery/progress.yaml');
  const registry_path = path.join(temp_dir, 'docs/delivery/registry.yaml');
  const approval_artifact = path.join(temp_dir, 'docs/delivery/README.md');
  const future_state_path = path.join(temp_dir, 'docs/delivery/future-state/future-state-spec.yaml');
  const journey_markdown_path = path.join(temp_dir, 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/journey-spec.md');
  fs.mkdirSync(path.dirname(journey_markdown_path), { recursive: true });
  fs.writeFileSync(approval_artifact, '# readme\n');
  fs.writeFileSync(journey_markdown_path, '# journey markdown\n');

  const progress = read_yaml(progress_path);
  progress.phases['00_project_setup'] = { status: 'approved', approval_id: 'APR-001' };
  progress.phases['02_research_and_standards'] = { status: 'approved', approval_id: 'APR-002' };
  progress.phases['01_discovery_current_state'] = { status: 'approved', approval_id: 'APR-003' };
  progress.phases['03_future_state_journeys_features'] = { status: 'in_progress' };
  progress.project.current_phase = '03_future_state_journeys_features';
  progress.interview = complete_interview_state();
  progress.app_surfaces = {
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
  };
  write_yaml(progress_path, progress);
  write_yaml(registry_path, {
    version: 2,
    journeys: {
      'Journey-001': { title: 'Journey 001', status: 'in_progress', feature_ids: [] },
    },
    features: {},
  });

  run_cli(temp_dir, [
    'evidence', 'add',
    '--path', 'docs/delivery/future-state/future-state-spec.yaml',
    '--type', 'approval_file',
    '--phase', '03_future_state_journeys_features',
    '--artifact-role', 'future_state_spec',
  ]);
  run_cli(temp_dir, [
    'evidence', 'add',
    '--path', 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/journey-spec.md',
    '--type', 'journey_markdown',
    '--journey', 'Journey-001',
    '--phase', '03_future_state_journeys_features',
  ]);
  run_cli(temp_dir, [
    'approve',
    '--phase', '03_future_state_journeys_features',
    '--actor', 'product_owner',
    '--artifact', 'docs/delivery/README.md',
  ]);

  const approved_progress = read_yaml(progress_path);
  assert.equal(approved_progress.phases['03_future_state_journeys_features'].status, 'approved');
});

test('enforcement installer uses packaged workflow template and managed headers', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-hard-enforce-'));
  fs.mkdirSync(path.join(temp_dir, '.git/hooks'), { recursive: true });
  assert.equal(fs.readFileSync(workflow_template_path, 'utf8'), load_workflow_template());
  install_repo_enforcement(temp_dir, { dry_run: false, pre_commit: true });
  const workflow_path = path.join(temp_dir, '.github/workflows/delivery-os-validate.yml');
  const hook_path = path.join(temp_dir, '.git/hooks/pre-commit');
  assert.equal(is_managed_enforcement_file(workflow_path), true);
  assert.equal(is_managed_enforcement_file(hook_path), true);
  const hook = fs.readFileSync(hook_path, 'utf8');
  assert.match(hook, /exit 1/);
});

test('enforcement installer refuses unmanaged hook overwrite and non-git pre-commit install', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-hard-enforce-conflict-'));
  const hook_path = path.join(temp_dir, '.git/hooks/pre-commit');
  fs.mkdirSync(path.dirname(hook_path), { recursive: true });
  fs.writeFileSync(hook_path, '#!/bin/sh\necho custom\n');
  let threw = false;
  try {
    install_repo_enforcement(temp_dir, { pre_commit: true });
  } catch (error) {
    threw = true;
    assert.match(error.message, /unmanaged enforcement file/i);
  }
  assert.equal(threw, true);
  const non_git_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-hard-enforce-nogit-'));
  threw = false;
  try {
    install_repo_enforcement(non_git_dir, { pre_commit: true });
  } catch (error) {
    threw = true;
    assert.match(error.message, /git repository/i);
  }
  assert.equal(threw, true);
});

test('assert_client_facing_signoff_ready requires evidence when obtained is claimed', () => {
  const result = assert_client_facing_signoff_ready({ evidence: [] }, '08_prototype_approval', true);
  assert.equal(result.ok, false);
});

test('validate_invalidation_create accepts existing artifact and known phase', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-hard-inv-validate-'));
  const artifact_path = path.join(temp_dir, 'docs/change.md');
  fs.mkdirSync(path.dirname(artifact_path), { recursive: true });
  fs.writeFileSync(artifact_path, '# change\n');
  const result = validate_invalidation_create({ journeys: {}, features: {} }, { journeys: {}, features: {} }, temp_dir, {
    upstream_artifact: 'docs/change.md',
    scope_type: 'phase',
    scope_refs: ['00_project_setup'],
  });
  assert.equal(result.valid, true);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { approval_is_approved } from '../../src/lib/governance/approvals.mjs';
import {
  read_audit_events,
  validate_audit_coverage,
} from '../../src/lib/governance/audit.mjs';
import { create_evidence_record } from '../../src/lib/governance/evidence.mjs';
import { PHASES } from '../../src/lib/governance/phases.mjs';
import {
  build_replacement_approval_transaction,
} from '../../src/lib/governance/replacement_approval.mjs';
import { read_yaml } from '../../src/lib/schema/loader.mjs';
import { phase_can_advance } from '../../src/lib/schema/validate.mjs';
import { populate_complete_interview } from '../fixtures/helpers/validation_fixtures.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const cli_path = path.join(package_root, 'src/cli/delivery-os.mjs');

function run_cli(cwd, args) {
  return execFileSync('node', [cli_path, ...args], { cwd, encoding: 'utf8' });
}

function write_file(root_path, relative_path, contents) {
  const absolute_path = path.join(root_path, relative_path);
  fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
  fs.writeFileSync(absolute_path, contents);
  return absolute_path;
}

function confirmed_interview() {
  return {
    status: 'complete',
    domains: ['approvals'],
    questions: [{
      id: 'Q-001',
      domain: 'approvals',
      prompt: 'Who approves replacement decisions?',
      answer_state: 'confirmed',
      answer: 'The product owner approves replacement decisions after remediation.',
    }],
  };
}

function gate_progress(invalidations) {
  return {
    project: {
      current_phase: '00_project_setup',
      adapter_locked: false,
    },
    phases: Object.fromEntries(PHASES.map((phase_id) => [
      phase_id,
      { status: phase_id === '00_project_setup' ? 'in_progress' : 'blocked' },
    ])),
    interview: confirmed_interview(),
    evidence: [],
    invalidations,
    app_surfaces: { records: [] },
  };
}

function invalidation(id, phase_id) {
  return {
    id,
    upstream_artifact: 'docs/change.md',
    affected_scope: { type: 'phase', refs: [phase_id] },
    reason: 'changed',
    created_at: '2026-01-01T00:00:00.000Z',
    resolved: false,
    remediation_evidence_ids: [],
    replacement_approval_ids: [],
  };
}

function transaction_fixture({ phase_id = '00_project_setup', evidence_phase = phase_id } = {}) {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-replacement-'));
  const remediation_path = 'docs/delivery/evidence/remediation.md';
  const artifact_path = 'docs/delivery/approvals/replacement.md';
  write_file(root_path, remediation_path, '# remediation\n');
  write_file(root_path, artifact_path, '# replacement approval\n');

  const evidence = create_evidence_record({
    evidence_records: [],
    type: 'approval_file',
    file_path: remediation_path,
    root_path,
    scope: { phase: evidence_phase },
  });
  evidence.captured_at = '2026-01-02T00:00:00.000Z';

  const progress = {
    project: { current_phase: phase_id, adapter_locked: false },
    phases: Object.fromEntries(PHASES.map((candidate_phase) => [
      candidate_phase,
      { status: candidate_phase === phase_id ? 'in_progress' : 'blocked' },
    ])),
    approvals: [],
    evidence: [evidence],
    invalidations: [invalidation('INV-001', phase_id)],
  };

  return {
    root_path,
    remediation_path,
    artifact_path,
    evidence,
    progress,
  };
}

test('approve --replacement-for atomically approves, resolves, and audits', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-replacement-cli-'));
  run_cli(temp_dir, ['init']);
  const progress_path = path.join(temp_dir, 'docs/delivery/progress.yaml');
  populate_complete_interview(progress_path);

  write_file(temp_dir, 'docs/change.md', '# changed upstream\n');
  write_file(temp_dir, 'docs/delivery/evidence/remediation.md', '# remediated\n');
  run_cli(temp_dir, [
    'invalidate',
    '--from-phase', '00_project_setup',
    '--artifact', 'docs/change.md',
    '--reason', 'replacement test',
  ]);
  run_cli(temp_dir, [
    'evidence', 'add',
    '--path', 'docs/delivery/evidence/remediation.md',
    '--type', 'approval_file',
    '--phase', '00_project_setup',
  ]);

  const output = run_cli(temp_dir, [
    'approve',
    '--phase', '00_project_setup',
    '--actor', 'product_owner',
    '--artifact', 'docs/delivery/evidence/remediation.md',
    '--replacement-for', 'INV-001',
    '--evidence', 'EVD-001',
  ]);

  const progress = read_yaml(progress_path);
  const target = progress.invalidations.find((record) => record.id === 'INV-001');
  const approval = progress.approvals.find((record) => record.id === target.replacement_approval_ids[0]);
  const events = read_audit_events(temp_dir);

  assert.match(output, /recorded replacement approval .* resolved INV-001/);
  assert.equal(target.resolved, true);
  assert.deepEqual(target.remediation_evidence_ids, ['EVD-001']);
  assert.equal(approval.approval_source, 'invalidation_replacement');
  assert.equal(approval_is_approved(approval), true);
  assert.equal(progress.phases['00_project_setup'].status, 'approved');
  assert.ok(events.some((event) => event.action === 'approve' && event.ref === approval.id));
  assert.ok(events.some((event) => event.action === 'invalidate_resolve' && event.ref === 'INV-001'));
  assert.deepEqual(validate_audit_coverage(progress, temp_dir), []);
});

test('replacement validation exempts only its target invalidation', () => {
  const progress = gate_progress([invalidation('INV-001', '00_project_setup')]);
  const normal_gate = phase_can_advance(progress, '00_project_setup');
  const replacement_gate = phase_can_advance(progress, '00_project_setup', {
    replacement_validation: {
      invalidation_id: 'INV-001',
      scope_type: 'phase',
      scope_ref: '00_project_setup',
    },
  });

  assert.equal(normal_gate.allowed, false);
  assert.match(normal_gate.reason, /unresolved invalidations/i);
  assert.equal(replacement_gate.allowed, true, replacement_gate.reason);
});

test('an independent downstream invalidation does not block target replacement approval', () => {
  const progress = gate_progress([
    invalidation('INV-001', '00_project_setup'),
    invalidation('INV-002', '02_research_and_standards'),
  ]);
  const gate = phase_can_advance(progress, '00_project_setup', {
    replacement_validation: {
      invalidation_id: 'INV-001',
      scope_type: 'phase',
      scope_ref: '00_project_setup',
    },
  });

  assert.equal(gate.allowed, true, gate.reason);

  const fixture = transaction_fixture();
  fixture.progress.invalidations.push(invalidation('INV-002', '02_research_and_standards'));
  const result = build_replacement_approval_transaction({
    progress: fixture.progress,
    invalidation_id: 'INV-001',
    remediation_evidence_ids: [fixture.evidence.id],
    scope_type: 'phase',
    scope_ref: '00_project_setup',
    actor: 'product_owner',
    artifact_paths: [fixture.artifact_path],
    root_path: fixture.root_path,
  });
  assert.equal(result.ok, true, result.error);
  assert.equal(result.invalidation.id, 'INV-001');
  assert.equal(result.invalidation.resolved, true);
  assert.equal(result.progress.invalidations.find((item) => item.id === 'INV-002').resolved, false);
  assert.equal(fixture.progress.invalidations[0].resolved, false);
  assert.equal(fixture.progress.approvals.length, 0);
});

test('same-scope and upstream invalidations block replacement in deterministic order', () => {
  const fixture = transaction_fixture({ phase_id: '02_research_and_standards' });
  fixture.progress.invalidations.push(
    invalidation('INV-009', '02_research_and_standards'),
    invalidation('INV-003', '01_discovery_current_state'),
    invalidation('INV-002', '01_discovery_current_state'),
    invalidation('INV-010', '03_future_state_journeys_features'),
  );

  const result = build_replacement_approval_transaction({
    progress: fixture.progress,
    invalidation_id: 'INV-001',
    remediation_evidence_ids: [fixture.evidence.id],
    scope_type: 'phase',
    scope_ref: '02_research_and_standards',
    actor: 'product_owner',
    artifact_paths: [fixture.artifact_path],
    root_path: fixture.root_path,
  });

  assert.equal(result.ok, false);
  assert.match(
    result.error,
    /unresolved invalidations remain: INV-002, INV-003, INV-009/i,
  );
  assert.doesNotMatch(result.error, /INV-010/);
  assert.equal(fixture.progress.approvals.length, 0);
  assert.ok(fixture.progress.invalidations.every((item) => item.resolved === false));
});

test('stale remediation evidence cannot create replacement approval state', () => {
  const fixture = transaction_fixture();
  fixture.evidence.captured_at = '2025-12-31T23:59:59.000Z';
  const result = build_replacement_approval_transaction({
    progress: fixture.progress,
    invalidation_id: 'INV-001',
    remediation_evidence_ids: [fixture.evidence.id],
    scope_type: 'phase',
    scope_ref: '00_project_setup',
    actor: 'product_owner',
    artifact_paths: [fixture.artifact_path],
    root_path: fixture.root_path,
  });

  assert.equal(result.ok, false);
  assert.match(result.error, /captured before invalidation/i);
  assert.equal(fixture.progress.approvals.length, 0);
  assert.equal(fixture.progress.phases['00_project_setup'].status, 'in_progress');
  assert.equal(fixture.progress.invalidations[0].resolved, false);
});

test('remediation evidence scope must match replacement phase', () => {
  const fixture = transaction_fixture({ evidence_phase: '02_research_and_standards' });
  const result = build_replacement_approval_transaction({
    progress: fixture.progress,
    invalidation_id: 'INV-001',
    remediation_evidence_ids: [fixture.evidence.id],
    scope_type: 'phase',
    scope_ref: '00_project_setup',
    actor: 'product_owner',
    artifact_paths: [fixture.artifact_path],
    root_path: fixture.root_path,
  });

  assert.equal(result.ok, false);
  assert.match(result.error, /must be scoped to phase 00_project_setup/i);
  assert.equal(fixture.progress.approvals.length, 0);
  assert.equal(fixture.progress.phases['00_project_setup'].status, 'in_progress');
  assert.equal(fixture.progress.invalidations[0].resolved, false);
});

test('client-facing replacement approval preserves Frame.io and PO chat signoff gates', () => {
  const fixture = transaction_fixture({ phase_id: '07_prototype_visual_ux_review' });
  const phase_index = PHASES.indexOf('07_prototype_visual_ux_review');
  for (const upstream_phase of PHASES.slice(0, phase_index)) {
    fixture.progress.phases[upstream_phase] = { status: 'approved' };
  }
  fixture.progress.interview = confirmed_interview();
  fixture.progress.app_surfaces = {
    records: [{
      id: 'SURF-001',
      type: 'page',
      name: 'Prototype review',
      source_ref: 'resources/js/pages/Prototype.vue',
      disposition: 'journey',
      journey_id: 'Journey-001',
    }],
  };
  fixture.progress.evidence.push(
    {
      id: 'EVD-002',
      type: 'screenshot',
      scope: {
        phase: '07_prototype_visual_ux_review',
        viewport: 'desktop',
        artifact_role: 'prototype_visual_review',
      },
    },
    {
      id: 'EVD-003',
      type: 'screenshot',
      scope: {
        phase: '07_prototype_visual_ux_review',
        viewport: 'mobile',
        artifact_role: 'prototype_visual_review',
      },
    },
    {
      id: 'EVD-004',
      type: 'accessibility_report',
      scope: {
        phase: '07_prototype_visual_ux_review',
        artifact_role: 'prototype_accessibility_review',
      },
    },
  );

  const phase_gate = phase_can_advance(
    fixture.progress,
    '07_prototype_visual_ux_review',
    {
      config: { adapters: { frameio: { enabled: true } } },
      require_evidence_for_approval: true,
      replacement_validation: {
        invalidation_id: 'INV-001',
        scope_type: 'phase',
        scope_ref: '07_prototype_visual_ux_review',
      },
    },
  );
  assert.equal(phase_gate.allowed, false);
  assert.match(phase_gate.reason, /missing required Frame\.io evidence type frameio_review/i);

  const result = build_replacement_approval_transaction({
    progress: fixture.progress,
    invalidation_id: 'INV-001',
    remediation_evidence_ids: [fixture.evidence.id],
    scope_type: 'phase',
    scope_ref: '07_prototype_visual_ux_review',
    actor: 'product_owner',
    artifact_paths: [fixture.artifact_path],
    root_path: fixture.root_path,
    stakeholder_obtained: true,
  });

  assert.equal(result.ok, false);
  assert.match(result.error, /missing po_chat_audit evidence/i);
  assert.equal(fixture.progress.approvals.length, 0);
  assert.equal(fixture.progress.phases['07_prototype_visual_ux_review'].status, 'in_progress');
  assert.equal(fixture.progress.invalidations[0].resolved, false);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import YAML from 'yaml';
import {
  assess_design_rationale_health,
  build_design_rationale_remediation_steps,
} from '../../src/lib/governance/design_rationale_health.mjs';
import {
  render_design_rationale_section,
} from '../../src/lib/governance/design_rationale.mjs';
import {
  sync_review_design_rationale,
} from '../../src/lib/governance/design_rationale_review.mjs';
import { compute_delivery_brief } from '../../src/lib/brief/compute_brief.mjs';

const sample_journey_rationale = {
  artifact_role: 'design_rationale',
  scope_type: 'journey',
  scope_id: 'Journey-001',
  status: 'accepted',
  primary_role_ids: ['office_staff'],
  visual_identity_standard_id: 'std-brand-colors',
  because: [
    {
      pillar: 'official_documentation',
      standard_id: 'std-wcag-22-aa',
      statement_da: 'Kontrast følger WCAG 2.2 AA.',
    },
    {
      pillar: 'user_role',
      role_id: 'office_staff',
      statement_da: 'Kontorpersonalet skal håndtere sagen uden support.',
    },
    {
      pillar: 'visual_identity',
      standard_id: 'std-brand-colors',
      statement_da: 'Primær CTA bruger brand.primary.',
    },
  ],
  official_doc_refs: [
    {
      source_type: 'industry_standard',
      source_url: 'https://www.w3.org/TR/WCAG22/',
      standard_id: 'std-wcag-22-aa',
      implementation_rule: 'Pass WCAG checklist.',
    },
  ],
};

const research_fixtures = {
  'design-standards-decision.yaml': {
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
  },
  'standards-snapshot.yaml': {
    standards: [
      { standard_id: 'std-wcag-22-aa', topic: 'WCAG 2.2 AA' },
      { standard_id: 'std-brand-colors', topic: 'Brandfarver' },
    ],
  },
  'role-registry.yaml': {
    artifact_role: 'role_registry',
    phase_id: '02_research_and_standards',
    generated_at: '2026-07-12T10:00:00.000Z',
    context_of_use_standard_id: 'std-wcag-22-aa',
    roles: [{
      role_id: 'office_staff',
      label_da: 'Kontorpersonale',
      goals: ['Håndtere sager'],
      constraints: ['Dansk UI-tekst'],
    }],
  },
  'visual-identity-spec.yaml': {
    artifact_role: 'visual_identity_spec',
    phase_id: '02_research_and_standards',
    generated_at: '2026-07-12T10:00:00.000Z',
    source_type: 'extracted',
    design_tokens_path: 'docs/delivery/research/design-tokens.json',
    summary_da: 'Test brand tokens.',
    brand_standards: [{
      standard_id: 'std-brand-colors',
      topic: 'Brandfarver',
      implementation_rule: 'Use brand.primary for primary CTA.',
    }],
  },
};

function write_research_files(root_path) {
  const research_dir = path.join(root_path, 'docs/delivery/research');
  fs.mkdirSync(research_dir, { recursive: true });
  for (const [filename, document] of Object.entries(research_fixtures)) {
    fs.writeFileSync(path.join(research_dir, filename), YAML.stringify(document));
  }
  fs.writeFileSync(
    path.join(research_dir, 'design-tokens.json'),
    JSON.stringify({ 'brand.primary': '#0055aa' }, null, 2),
  );
}

function write_journey_fixture(root_path, options = {}) {
  const journey_dir = path.join(root_path, 'docs/delivery/journeys/Journey-001-checkout/review');
  const internal_dir = path.join(root_path, 'docs/delivery/journeys/Journey-001-checkout/internal');
  fs.mkdirSync(journey_dir, { recursive: true });
  fs.mkdirSync(internal_dir, { recursive: true });
  fs.writeFileSync(
    path.join(internal_dir, 'design-rationale.yaml'),
    YAML.stringify(sample_journey_rationale),
  );
  const client_content = options.client_content ?? '# Journey\n\n## Official documentation\n\n- WCAG\n';
  fs.writeFileSync(path.join(journey_dir, 'journey-client.da.md'), client_content);
}

function write_registry(root_path) {
  fs.mkdirSync(path.join(root_path, 'docs/delivery'), { recursive: true });
  fs.writeFileSync(path.join(root_path, 'docs/delivery/registry.yaml'), YAML.stringify({
    journeys: { 'Journey-001': { title: 'Checkout' } },
    features: {},
  }));
}

function write_progress(root_path) {
  fs.writeFileSync(path.join(root_path, 'docs/delivery/progress.yaml'), YAML.stringify({
    project: { current_phase: '08_prototype_approval' },
    phases: {
      '03_future_state_journeys_features': { status: 'approved' },
      '08_prototype_approval': { status: 'in_progress' },
    },
    evidence: [{
      id: 'ev-journey-rationale',
      type: 'journey_design_rationale',
      path: 'docs/delivery/journeys/Journey-001-checkout/internal/design-rationale.yaml',
      scope: { journey_id: 'Journey-001' },
      hash: 'placeholder',
      captured_at: '2026-07-12T10:00:00.000Z',
    }],
  }));
}

test('assess_design_rationale_health returns ok when gate is inactive', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-rationale-health-off-'));
  const result = assess_design_rationale_health(root_path, {
    progress: { phases: {} },
    registry: { journeys: {}, features: {} },
  });
  assert.equal(result.gate_active, false);
  assert.equal(result.status, 'ok');
});

test('assess_design_rationale_health detects review markdown drift', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-rationale-health-drift-'));
  write_research_files(root_path);
  write_registry(root_path);
  write_progress(root_path);
  write_journey_fixture(root_path);

  const progress = YAML.parse(fs.readFileSync(path.join(root_path, 'docs/delivery/progress.yaml'), 'utf8'));
  const registry = YAML.parse(fs.readFileSync(path.join(root_path, 'docs/delivery/registry.yaml'), 'utf8'));
  const result = assess_design_rationale_health(root_path, { progress, registry });

  assert.equal(result.gate_active, true);
  assert.equal(result.status, 'needs_sync');
  assert.ok(result.drift_files.some((entry) => entry.path.includes('journey-client.da.md')));
  assert.ok(result.remediation_steps.some((step) => step.includes('sync review-official-docs')));
});

test('sync_review_design_rationale resolves journey review markdown drift', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-rationale-sync-'));
  write_research_files(root_path);
  write_registry(root_path);
  write_progress(root_path);
  write_journey_fixture(root_path);

  const sync_result = sync_review_design_rationale(root_path);
  const progress = YAML.parse(fs.readFileSync(path.join(root_path, 'docs/delivery/progress.yaml'), 'utf8'));
  const registry = YAML.parse(fs.readFileSync(path.join(root_path, 'docs/delivery/registry.yaml'), 'utf8'));
  const health_result = assess_design_rationale_health(root_path, { progress, registry });

  assert.equal(sync_result.ok, true, sync_result.errors.join('; '));
  assert.deepEqual(sync_result.journey_client_updated, [
    'docs/delivery/journeys/Journey-001-checkout/review/journey-client.da.md',
  ]);
  assert.equal(health_result.status, 'ok');
  assert.equal(health_result.drift_files.length, 0);
});

test('assess_design_rationale_health returns ok when review markdown matches rationale', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-rationale-health-ok-'));
  write_research_files(root_path);
  write_registry(root_path);
  write_progress(root_path);

  const context = {
    role_registry_doc: research_fixtures['role-registry.yaml'],
    standards_snapshot_doc: research_fixtures['standards-snapshot.yaml'],
  };
  const rationale_section = render_design_rationale_section(sample_journey_rationale, 'da', context).join('\n');
  write_journey_fixture(root_path, {
    client_content: `# Journey\n\n${rationale_section}\n## Official documentation\n\n- WCAG\n`,
  });

  const progress = YAML.parse(fs.readFileSync(path.join(root_path, 'docs/delivery/progress.yaml'), 'utf8'));
  const registry = YAML.parse(fs.readFileSync(path.join(root_path, 'docs/delivery/registry.yaml'), 'utf8'));
  const result = assess_design_rationale_health(root_path, { progress, registry });

  assert.equal(result.status, 'ok');
  assert.equal(result.drift_files.length, 0);
});

test('build_design_rationale_remediation_steps includes locale generation by default', () => {
  const steps = build_design_rationale_remediation_steps();
  assert.ok(steps.some((step) => step.includes('journey-client-locales')));
  assert.ok(steps.some((step) => step.includes('sync review-official-docs')));
  assert.ok(steps.some((step) => step.includes('delivery:validate')));
});

test('compute_delivery_brief includes design_rationale block when gate is active', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-brief-rationale-'));
  write_research_files(root_path);
  write_registry(root_path);
  write_progress(root_path);
  write_journey_fixture(root_path);
  fs.mkdirSync(path.join(root_path, '.cursor/agents'), { recursive: true });
  fs.writeFileSync(
    path.join(root_path, '.cursor/agents/delivery-orchestrator.md'),
    '# delivery-orchestrator\n',
  );
  fs.writeFileSync(
    path.join(root_path, '.cursor/agents/delivery-interview.md'),
    '# delivery-interview\n',
  );
  fs.writeFileSync(
    path.join(root_path, '.cursor/agents/delivery-approval.md'),
    '# delivery-approval\n',
  );
  fs.writeFileSync(
    path.join(root_path, '.cursor/agents/delivery-verifier.md'),
    '# delivery-verifier\n',
  );

  const progress = YAML.parse(fs.readFileSync(path.join(root_path, 'docs/delivery/progress.yaml'), 'utf8'));
  const registry = YAML.parse(fs.readFileSync(path.join(root_path, 'docs/delivery/registry.yaml'), 'utf8'));
  const brief = compute_delivery_brief({
    project_root: root_path,
    progress,
    registry,
    config: null,
    project_name: 'test-project',
    frameio_doctor: null,
    legacy_map_exists: false,
    legacy_needs_classification: false,
  });

  assert.ok(brief.design_rationale);
  assert.equal(brief.design_rationale.gate_active, true);
  assert.equal(brief.design_rationale.status, 'needs_sync');
  assert.match(
    brief.work_plan[0],
    /^Delegation preflight:/,
    JSON.stringify(brief.delegation.delegation_blockers),
  );
  const delegation_index = brief.work_plan.findIndex(
    (step) => /Invoke the Cursor custom subagent/i.test(step),
  );
  const remediation_indices = brief.work_plan
    .map((step, index) => (
      step.startsWith('Specialist-owned design rationale remediation:')
        ? index
        : -1
    ))
    .filter((index) => index >= 0);
  assert.ok(delegation_index > 0);
  assert.ok(remediation_indices.length > 0);
  assert.ok(remediation_indices.every((index) => index > delegation_index));
  assert.ok(brief.work_plan
    .slice(0, delegation_index + 1)
    .every((step) => !/Design rationale remediation|journey-client-locales|sync review-official-docs/i.test(step)));
  assert.ok(brief.blockers.some((blocker) => blocker.kind === 'design_rationale_drift'));
});

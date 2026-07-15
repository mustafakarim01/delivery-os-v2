import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import YAML from 'yaml';
import {
  assess_design_constitution_gate,
  validate_design_constitution_decision,
  validate_design_constitution_red_team,
  validate_screen_specs,
} from '../../src/lib/governance/design_constitution.mjs';

const split_layout = { is_split: true };

function write_yaml(absolute_path, document) {
  fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
  fs.writeFileSync(absolute_path, YAML.stringify(document));
}

function base_progress(phase_id = '08_prototype_approval') {
  return {
    project: { current_phase: phase_id },
    interview: {
      status: 'complete',
      domains: ['design_constitution'],
      questions: [
        {
          id: 'Q-032',
          domain: 'design_constitution',
          prompt: 'Primary action on lead detail?',
          answer_state: 'confirmed',
          answer: 'Log contact when kontaktet; schedule visit when planlagt.',
        },
      ],
    },
  };
}

test('validate_screen_specs fails when required screen specs are missing', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-constitution-screens-'));
  const config = { constitution: { required_screen_ids: ['lead_list'] } };
  const result = validate_screen_specs(root_path, { layout: split_layout, config });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /missing screen spec for lead_list/.test(error)));
});

test('validate_screen_specs skips required ids when constitution config is empty', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-constitution-skip-'));
  const result = validate_screen_specs(root_path, { layout: split_layout, config: { constitution: { required_screen_ids: [] } } });
  assert.equal(result.valid, true);
  assert.equal(result.skipped, true);
});

test('validate_screen_specs passes with golden lead_detail fixture', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-constitution-golden-'));
  const fixture_path = path.resolve('tests/fixtures/design_constitution');
  for (const entry of fs.readdirSync(fixture_path).filter((name) => name.endsWith('.yaml'))) {
    const target = path.join(
      root_path,
      'docs/delivery/machine/design/screens',
      entry,
    );
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(path.join(fixture_path, entry), target);
  }

  const result = validate_screen_specs(root_path, { layout: split_layout, config: { constitution: { required_screen_ids: ['lead_list', 'lead_detail', 'schedule_visit_modal', 'technician_task_detail', 'awaiting_parts_flow', 'offer_reference'] } } });
  assert.equal(result.valid, true, result.errors?.join('; '));
});

test('validate_design_constitution_red_team blocks open blocking findings', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-constitution-redteam-'));
  write_yaml(path.join(root_path, 'docs/delivery/machine/reviews/design-constitution-red-team.yaml'), {
    artifact_role: 'design_constitution_red_team',
    phase_id: '08_prototype_approval',
    reviewed_at: '2026-07-12T12:00:00.000Z',
    most_serious_weakness: 'Duplicate schedule CTAs compete for attention.',
    gate_decision: 'changes_required',
    findings: [
      {
        finding_id: 'DC-RT-001',
        issue: 'Duplicate schedule CTAs on lead detail.',
        severity: 'blocking',
        evidence_class: 'convention',
        constitution_section: '§5',
        status: 'open',
      },
    ],
  });

  const result = validate_design_constitution_red_team(root_path, { layout: split_layout });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /open blocking finding/.test(error)));
});

test('assess_design_constitution_gate is inactive before phase 06', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-constitution-inactive-'));
  const gate = assess_design_constitution_gate(
    { project: { current_phase: '06_prototype_build' }, interview: { questions: [] } },
    root_path,
  );
  assert.equal(gate.active, false);
  assert.equal(gate.valid, true);
});

test('assess_design_constitution_gate fails when interview domain incomplete', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-constitution-interview-'));
  const gate = assess_design_constitution_gate(
    {
      project: { current_phase: '08_prototype_approval' },
      interview: { domains: ['design_constitution'], questions: [] },
    },
    root_path,
    { layout: split_layout },
  );
  assert.equal(gate.active, true);
  assert.equal(gate.valid, false);
  assert.ok(gate.errors.some((error) => /interview domain is incomplete/.test(error)));
});

test('validate_design_constitution_decision validates schema document', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-constitution-decision-'));
  write_yaml(path.join(root_path, 'docs/delivery/machine/research/design-constitution-decision.yaml'), {
    artifact_role: 'design_constitution_decision',
    phase_id: '07_prototype_visual_ux_review',
    decided_at: '2026-07-12T12:00:00.000Z',
    approved_by_role: 'product_owner',
    visual_direction: {
      desired_qualities: ['calm', 'precise', 'capable'],
      avoid_qualities: ['playful', 'luxurious', 'card-soup'],
      information_density: 'dense_operational',
      emotional_tone: 'confident and practical',
    },
    platform_convention: 'Tailwind + Inertia Vue + BHS component patterns',
    interview_answers: {
      'Q-032': 'Log contact when kontaktet; schedule when planlagt.',
    },
    success_criteria: ['Time-to-schedule under 60 seconds for qualified leads'],
    usability_test_tasks: [
      {
        task_id: 'UT-001',
        description: 'Schedule visit without duplicate CTA confusion',
        target_user: 'office_staff',
        success_threshold: 'Completes in under 60s with zero mis-clicks',
      },
    ],
  });

  const result = validate_design_constitution_decision(root_path, { layout: split_layout });
  assert.equal(result.valid, true, result.errors?.join('; '));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import YAML from 'yaml';
import { load_design_standards_decision, validate_design_standards_decision } from '../../src/lib/governance/design_standards.mjs';

test('load_design_standards_decision returns defaults when file is missing', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-design-defaults-'));
  const result = load_design_standards_decision(root_path);
  assert.equal(result.ok, true);
  assert.equal(result.found, false);
  assert.equal(result.enforcement.rubric_min_score_prototype, 90);
});

test('validate_design_standards_decision validates schema when file exists', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-design-valid-'));
  const decision_path = path.join(root_path, 'docs/delivery/research/design-standards-decision.yaml');
  fs.mkdirSync(path.dirname(decision_path), { recursive: true });
  fs.writeFileSync(decision_path, YAML.stringify({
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
    interview_answers: {
      'Q-001': 'WCAG 2.2 AA floor confirmed.',
    },
  }));

  const result = validate_design_standards_decision(root_path);
  assert.equal(result.valid, true, result.errors?.join('; '));
  assert.equal(result.document.design_authority, 'official_standards_and_stack_docs');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import YAML from 'yaml';
import { validate_visual_identity_spec } from '../../src/lib/governance/visual_identity.mjs';

test('validate_visual_identity_spec fails when decision exists but spec missing', () => {
  const temp_root = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-visual-identity-'));
  const machine_root = path.join(temp_root, 'docs/delivery/machine');
  fs.mkdirSync(path.join(machine_root, 'research'), { recursive: true });
  fs.writeFileSync(path.join(machine_root, 'progress.yaml'), 'version: 2\n', 'utf8');
  fs.writeFileSync(
    path.join(machine_root, 'research/design-standards-decision.yaml'),
    YAML.stringify({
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
    }),
    'utf8',
  );

  const result = validate_visual_identity_spec(temp_root);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /visual-identity-spec/.test(error)));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import YAML from 'yaml';
import { validate_design_token_compliance } from '../../src/lib/governance/design_token_compliance.mjs';

function write_minimal_project(root_path) {
  const docs_root = path.join(root_path, 'docs/delivery');
  fs.mkdirSync(path.join(docs_root, 'research'), { recursive: true });
  fs.mkdirSync(path.join(root_path, 'resources/css'), { recursive: true });
  fs.writeFileSync(path.join(root_path, 'delivery.config.yaml'), YAML.stringify({
    delivery_os: { version: '2.6.0', source: 'local', install_mode: 'synced' },
    project: { name: 'test', type: 'web_app' },
    stack: {},
    standards: {
      official_docs_required: true,
      accessibility_target: 'wcag_2_2_aa',
      visual_review_required: true,
      refactor_review_required: true,
      education_briefs_required: true,
    },
    adapters: {},
    design_enforcement: {
      theme_css_path: 'resources/css/app.css',
      fail_on_hardcoded_palette: true,
    },
  }), 'utf8');
  fs.writeFileSync(
    path.join(docs_root, 'research/design-standards-decision.yaml'),
    YAML.stringify({
      artifact_role: 'design_standards_decision',
      phase_id: '02_research_and_standards',
      decided_at: '2026-07-12T10:00:00.000Z',
      design_authority: 'official_standards_and_stack_docs',
      enforcement: { rubric_min_score_prototype: 90 },
      interview_answers: { 'Q-001': 'yes' },
    }),
    'utf8',
  );
  fs.writeFileSync(
    path.join(docs_root, 'research/visual-identity-spec.yaml'),
    YAML.stringify({
      artifact_role: 'visual_identity_spec',
      phase_id: '02_research_and_standards',
      design_tokens_path: 'docs/delivery/research/design-tokens.json',
      summary_en: 'Test',
    }),
    'utf8',
  );
  fs.writeFileSync(
    path.join(docs_root, 'research/design-tokens.json'),
    JSON.stringify({
      brand: {
        primary: { $value: '#0B3D2E', $type: 'color' },
        secondary: { $value: '#F4A118', $type: 'color' },
      },
      font: {
        family: { sans: { $value: 'Inter, system-ui, sans-serif', $type: 'fontFamily' } },
      },
    }),
    'utf8',
  );
  fs.writeFileSync(
    path.join(root_path, 'resources/css/app.css'),
    ':root { --primary: hsl(0 0% 9%); --secondary: hsl(0 0% 92.1%); --font-sans: Instrument Sans, sans-serif; }',
    'utf8',
  );
}

test('validate_design_token_compliance blocks phase 07 projects with generic shadcn theme CSS', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-approve-ci-'));
  write_minimal_project(root_path);

  const progress = {
    project: { current_phase: '07_prototype_visual_ux_review' },
    phases: {
      '07_prototype_visual_ux_review': { status: 'in_progress' },
    },
  };

  const result = validate_design_token_compliance(progress, root_path);
  assert.equal(result.valid, false);
  assert.equal(result.brand_token_compliance, 'fail');
  assert.ok(result.errors.some((error) => error.includes('design_token_compliance')));
});

test('validate_progress_document surfaces design_token_compliance errors during ci validation', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-validate-ci-token-'));
  write_minimal_project(root_path);

  const result = validate_design_token_compliance({
    project: { current_phase: '07_prototype_visual_ux_review' },
    phases: { '07_prototype_visual_ux_review': { status: 'in_progress' } },
  }, root_path);

  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes('design_token_compliance')));
});

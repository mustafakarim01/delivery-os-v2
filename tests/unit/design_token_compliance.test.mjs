import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import YAML from 'yaml';
import {
  assess_design_token_compliance,
  colors_match,
  parse_css_color,
} from '../../src/lib/governance/design_token_compliance.mjs';

function write_design_project(root_path, { css_primary, css_secondary, css_font, vue_content = '' }) {
  const machine_root = path.join(root_path, 'docs/delivery/machine');
  fs.mkdirSync(path.join(machine_root, 'research'), { recursive: true });
  fs.mkdirSync(path.join(root_path, 'resources/css'), { recursive: true });
  fs.mkdirSync(path.join(root_path, 'resources/js/pages'), { recursive: true });

  fs.writeFileSync(path.join(machine_root, 'progress.yaml'), 'version: 2\n', 'utf8');
  fs.writeFileSync(
    path.join(machine_root, 'research/design-standards-decision.yaml'),
    YAML.stringify({
      artifact_role: 'design_standards_decision',
      phase_id: '02_research_and_standards',
      decided_at: '2026-07-12T10:00:00.000Z',
      design_authority: 'official_standards_and_stack_docs',
      enforcement: {
        rubric_min_score_prototype: 90,
        fail_on_gate_changes_required: true,
      },
      interview_answers: { 'Q-001': 'yes' },
    }),
    'utf8',
  );
  fs.writeFileSync(
    path.join(machine_root, 'research/visual-identity-spec.yaml'),
    YAML.stringify({
      artifact_role: 'visual_identity_spec',
      phase_id: '02_research_and_standards',
      design_tokens_path: 'docs/delivery/machine/research/design-tokens.json',
      summary_en: 'Brand test project',
    }),
    'utf8',
  );
  fs.writeFileSync(
    path.join(machine_root, 'research/design-tokens.json'),
    JSON.stringify({
      brand: {
        primary: { $value: '#0B3D2E', $type: 'color' },
        secondary: { $value: '#F4A118', $type: 'color' },
      },
      font: {
        family: {
          sans: { $value: 'Inter, system-ui, sans-serif', $type: 'fontFamily' },
        },
      },
    }, null, 2),
    'utf8',
  );
  fs.writeFileSync(
    path.join(root_path, 'resources/css/app.css'),
    `:root {
  --primary: ${css_primary};
  --secondary: ${css_secondary};
  --font-sans: ${css_font};
}
`,
    'utf8',
  );
  if (vue_content) {
    fs.writeFileSync(path.join(root_path, 'resources/js/pages/Queue.vue'), vue_content, 'utf8');
  }
  if (vue_content) {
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
        scan_implementation_paths: ['resources/js/pages/Queue.vue'],
      },
    }), 'utf8');
  }
}

test('parse_css_color supports hex and hsl', () => {
  assert.deepEqual(parse_css_color('#0B3D2E'), { r: 11, g: 61, b: 46 });
  assert.deepEqual(parse_css_color('hsl(0 0% 9%)'), { r: 23, g: 23, b: 23 });
  assert.ok(colors_match('#0B3D2E', '#0B3D2E'));
});

test('assess_design_token_compliance passes when theme CSS matches tokens', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-token-pass-'));
  write_design_project(root_path, {
    css_primary: '#0B3D2E',
    css_secondary: '#F4A118',
    css_font: 'Inter, system-ui, sans-serif',
  });

  const result = assess_design_token_compliance(root_path);
  assert.equal(result.valid, true, result.errors.join('; '));
  assert.equal(result.brand_token_compliance, 'pass');
});

test('assess_design_token_compliance fails on generic shadcn primary color', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-token-fail-'));
  write_design_project(root_path, {
    css_primary: 'hsl(0 0% 9%)',
    css_secondary: 'hsl(0 0% 92.1%)',
    css_font: 'Instrument Sans, ui-sans-serif, system-ui, sans-serif',
    vue_content: '<template><span class="bg-emerald-100 text-emerald-900">Due</span></template>',
  });

  const result = assess_design_token_compliance(root_path);
  assert.equal(result.valid, false);
  assert.equal(result.brand_token_compliance, 'fail');
  assert.ok(result.errors.some((error) => /brand\.primary color mismatch/.test(error)));
  assert.ok(result.errors.some((error) => /hardcoded Tailwind palette/.test(error)));
});

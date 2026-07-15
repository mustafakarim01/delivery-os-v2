import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import YAML from 'yaml';
import { validate_wcag_aa } from '../../src/lib/accessibility/validate_wcag_aa.mjs';

function write_yaml(file_path, doc) {
  fs.mkdirSync(path.dirname(file_path), { recursive: true });
  fs.writeFileSync(file_path, YAML.stringify(doc));
}

test('validate_wcag_aa passes complete accessibility-review.yaml with progress evidence', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-wcag-pass-'));
  write_yaml(path.join(temp_dir, 'docs/delivery/evidence/accessibility-review.yaml'), {
    version: 1,
    phase: '07_prototype_visual_ux_review',
    checklist: {
      text_alternatives: true,
      color_contrast: true,
      keyboard_accessible: true,
      focus_visible: true,
      responsive_reflow: true,
      form_labels: true,
    },
  });
  write_yaml(path.join(temp_dir, 'docs/delivery/progress.yaml'), {
    evidence: [{
      id: 'EVD-001',
      type: 'accessibility_report',
      path: 'docs/delivery/evidence/accessibility-review.yaml',
      scope: { phase: '07_prototype_visual_ux_review' },
    }],
  });

  const result = validate_wcag_aa({ project_root: temp_dir });
  assert.equal(result.ok, true);
});

test('validate_wcag_aa fails incomplete checklist fixture', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-wcag-fail-'));
  write_yaml(path.join(temp_dir, 'docs/delivery/evidence/accessibility-review.yaml'), {
    phase: '07_prototype_visual_ux_review',
    checklist: {
      text_alternatives: true,
      color_contrast: false,
      keyboard_accessible: true,
      focus_visible: true,
      responsive_reflow: true,
      form_labels: true,
    },
  });
  write_yaml(path.join(temp_dir, 'docs/delivery/progress.yaml'), {
    evidence: [{
      id: 'EVD-001',
      type: 'accessibility_report',
      path: 'docs/delivery/evidence/accessibility-review.yaml',
      scope: { phase: '07_prototype_visual_ux_review' },
    }],
  });

  const result = validate_wcag_aa({ project_root: temp_dir });
  assert.equal(result.ok, false);
  assert.match(result.errors.join('\n'), /color_contrast/);
});

test('validate_wcag_aa fails when accessibility_report evidence missing', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-wcag-no-evidence-'));
  write_yaml(path.join(temp_dir, 'docs/delivery/evidence/accessibility-review.yaml'), {
    phase: '07_prototype_visual_ux_review',
    checklist: {
      text_alternatives: true,
      color_contrast: true,
      keyboard_accessible: true,
      focus_visible: true,
      responsive_reflow: true,
      form_labels: true,
    },
  });
  write_yaml(path.join(temp_dir, 'docs/delivery/progress.yaml'), { evidence: [] });

  const result = validate_wcag_aa({ project_root: temp_dir });
  assert.equal(result.ok, false);
  assert.match(result.errors.join('\n'), /accessibility_report/);
});

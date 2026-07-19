#!/usr/bin/env node
// @delivery-os/managed version=3.0.0
/**
 * Validate scoped WCAG 2.2 AA checklist completion and accessibility evidence registration.
 *
 * Usage:
 *   node validate_wcag_aa.mjs [--project-root <path>] [--review-path <path>] [--checklist-path <path>] [--phase <phase_id>] [--no-progress-check]
 */
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

const args = process.argv.slice(2);

function get_flag(name) {
  const index = args.indexOf(name);
  if (index === -1) return null;
  return args[index + 1] || null;
}

const WCAG_CHECKLIST_ITEMS = [
  { key: 'text_alternatives', label: 'Text alternatives for non-text content' },
  { key: 'color_contrast', label: 'Color contrast minimum 4.5:1 for normal text' },
  { key: 'keyboard_accessible', label: 'Keyboard accessible controls' },
  { key: 'focus_visible', label: 'Focus visible' },
  { key: 'responsive_reflow', label: 'Responsive reflow without horizontal scroll at 320px' },
  { key: 'form_labels', label: 'Form labels and error identification' },
];

function parse_checklist_markdown(content) {
  const completed = {};
  for (const item of WCAG_CHECKLIST_ITEMS) {
    const pattern = new RegExp(`- \\[x\\] ${item.label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i');
    completed[item.key] = pattern.test(content);
  }
  return completed;
}

function validate_checklist_completion(checklist) {
  const missing = WCAG_CHECKLIST_ITEMS
    .filter((item) => !checklist[item.key])
    .map((item) => item.key);
  return { ok: missing.length === 0, missing };
}

function load_accessibility_review_yaml(file_path) {
  const doc = YAML.parse(fs.readFileSync(file_path, 'utf8')) || {};
  const checklist = doc.checklist || doc.criteria || {};
  return {
    phase: doc.phase || null,
    checklist: Object.fromEntries(
      WCAG_CHECKLIST_ITEMS.map((item) => [item.key, Boolean(checklist[item.key])]),
    ),
  };
}

function find_accessibility_evidence(progress_doc, phase_id) {
  const evidence = Array.isArray(progress_doc?.evidence) ? progress_doc.evidence : [];
  return evidence.filter((item) => item.type === 'accessibility_report'
    && (!phase_id || item.scope?.phase === phase_id));
}

function validate_wcag_aa({
  project_root,
  review_path = null,
  checklist_path = null,
  phase_id = '07_prototype_visual_ux_review',
  require_progress_evidence = true,
}) {
  const errors = [];
  const review_file = review_path || path.join(project_root, 'docs/delivery/evidence/accessibility-review.yaml');
  const checklist_file = checklist_path || path.join(project_root, '.cursor/skills/delivery-ui-ux-review/references/wcag-aa-checklist.md');

  let checklist = null;
  if (review_path || fs.existsSync(review_file)) {
    const loaded = load_accessibility_review_yaml(review_path || review_file);
    checklist = loaded.checklist;
    if (loaded.phase && loaded.phase !== phase_id) {
      errors.push(`accessibility review phase mismatch: expected ${phase_id}, got ${loaded.phase}`);
    }
  } else if (checklist_path || fs.existsSync(checklist_file)) {
    checklist = parse_checklist_markdown(fs.readFileSync(checklist_file, 'utf8'));
  } else {
    errors.push(`missing accessibility review at ${review_file} and checklist at ${checklist_file}`);
  }

  if (checklist) {
    const result = validate_checklist_completion(checklist);
    if (!result.ok) {
      errors.push(`incomplete WCAG checklist items: ${result.missing.join(', ')}`);
    }
  }

  if (require_progress_evidence) {
    const progress_path = path.join(project_root, 'docs/delivery/progress.yaml');
    if (!fs.existsSync(progress_path)) {
      errors.push(`missing progress.yaml at ${progress_path}`);
    } else {
      const progress_doc = YAML.parse(fs.readFileSync(progress_path, 'utf8')) || {};
      const matches = find_accessibility_evidence(progress_doc, phase_id);
      if (matches.length === 0) {
        errors.push(`no accessibility_report evidence registered in progress.yaml for phase ${phase_id}`);
      }
    }
  }

  return { ok: errors.length === 0, errors };
}

const project_root = get_flag('--project-root') || process.cwd();
const review_path = get_flag('--review-path');
const checklist_path = get_flag('--checklist-path');
const phase_id = get_flag('--phase') || '07_prototype_visual_ux_review';
const require_progress_evidence = !args.includes('--no-progress-check');

const result = validate_wcag_aa({
  project_root,
  review_path: review_path ? path.resolve(review_path) : null,
  checklist_path: checklist_path ? path.resolve(checklist_path) : null,
  phase_id,
  require_progress_evidence,
});

if (!result.ok) {
  for (const error of result.errors) {
    console.error(`wcag-aa: ${error}`);
  }
  process.exit(1);
}

console.log(`wcag-aa: pass (${phase_id})`);

import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { resolve_repo_path } from '../utils/paths.mjs';
import { validate_document } from '../schema/loader.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';

const DEFAULT_ENFORCEMENT = {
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
};

export function design_standards_decision_rel(layout) {
  if (layout?.is_split) {
    return 'docs/delivery/machine/research/design-standards-decision.yaml';
  }
  return 'docs/delivery/research/design-standards-decision.yaml';
}

export function load_design_standards_decision(root_path, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const decision_rel = design_standards_decision_rel(layout);
  const absolute_path = resolve_repo_path(root_path, decision_rel);
  if (!fs.existsSync(absolute_path)) {
    return {
      ok: true,
      found: false,
      document: null,
      enforcement: { ...DEFAULT_ENFORCEMENT },
      absolute_path,
    };
  }

  let document;
  try {
    document = YAML.parse(fs.readFileSync(absolute_path, 'utf8'));
  } catch (error) {
    return { ok: false, found: true, error: `failed to parse ${decision_rel}: ${error.message}` };
  }

  const schema_result = validate_document('delivery-design-standards-decision.schema.json', document);
  if (!schema_result.valid) {
    return {
      ok: false,
      found: true,
      error: `${decision_rel} failed schema: ${schema_result.errors[0]}`,
    };
  }

  return {
    ok: true,
    found: true,
    document,
    enforcement: { ...DEFAULT_ENFORCEMENT, ...(document.enforcement || {}) },
    absolute_path,
  };
}

export function validate_design_standards_decision(root_path, options = {}) {
  const result = load_design_standards_decision(root_path, options);
  if (!result.ok) {
    return { valid: false, errors: [result.error] };
  }
  return { valid: true, errors: [], enforcement: result.enforcement, document: result.document };
}

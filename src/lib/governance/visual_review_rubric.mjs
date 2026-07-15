import fs from 'node:fs';
import YAML from 'yaml';
import { resolve_repo_path } from '../utils/paths.mjs';
import { list_journey_ids } from './journey_artifacts.mjs';
import { list_boundary_journey_ids } from './media_package.mjs';
import { validate_document } from '../schema/loader.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { load_design_standards_decision } from './design_standards.mjs';
import { assess_design_token_compliance } from './design_token_compliance.mjs';
import {
  find_layout_capture_status,
  load_layout_capture_report,
  load_prototype_state_matrix,
} from './layout_capture_probe.mjs';

const VISUAL_REVIEW_PHASES = new Set([
  '07_prototype_visual_ux_review',
  '12_production_visual_ux_review',
]);

const MAJOR_SEVERITIES = new Set(['major', 'critical']);

function visual_review_rubric_rel(options = {}) {
  if (options.layout?.visual_review_rubric_rel) return options.layout.visual_review_rubric_rel;
  if (options.root_path) {
    const layout = detect_layout_from_disk(options.root_path, options.config);
    return layout.visual_review_rubric_rel;
  }
  return 'docs/delivery/reviews/visual-review-rubric.yaml';
}

function load_visual_review_rubric(root_path, options = {}) {
  const rubric_rel = visual_review_rubric_rel({ ...options, root_path });
  const absolute_path = resolve_repo_path(root_path, rubric_rel);
  if (!fs.existsSync(absolute_path)) {
    return { ok: false, error: `missing ${rubric_rel}` };
  }

  let document;
  try {
    document = YAML.parse(fs.readFileSync(absolute_path, 'utf8'));
  } catch (error) {
    return { ok: false, error: `failed to parse ${rubric_rel}: ${error.message}` };
  }

  const schema_result = validate_document('delivery-visual-review-rubric.schema.json', document);
  if (!schema_result.valid) {
    return {
      ok: false,
      error: `${rubric_rel} failed schema: ${schema_result.errors[0]}`,
    };
  }

  return { ok: true, document, absolute_path };
}

function validate_rubric_gate(document, current_phase, enforcement, root_path, options = {}) {
  const errors = [];

  const brand_token_compliance = document.brand_token_compliance;
  if (!['pass', 'fail'].includes(brand_token_compliance)) {
    errors.push('visual-review-rubric.yaml must set brand_token_compliance to pass or fail');
  } else if (brand_token_compliance === 'fail') {
    errors.push('visual-review-rubric.yaml brand_token_compliance must be pass before phase approval');
  } else if (root_path) {
    const token_result = assess_design_token_compliance(root_path, options);
    if (token_result.required && token_result.brand_token_compliance === 'fail') {
      errors.push('visual-review-rubric.yaml brand_token_compliance is pass but design token compliance failed in code');
    }
  }

  const visual_consistency = document?.score?.visual_consistency;
  if (typeof visual_consistency === 'number' && visual_consistency >= 15 && brand_token_compliance === 'fail') {
    errors.push('visual-review-rubric.yaml visual_consistency cannot be >= 15 when brand_token_compliance is fail');
  }

  for (const review of document.journey_reviews || []) {
    if (!review.evidence_ref) {
      errors.push(`${review.journey_id}/${review.viewport}/${review.state_id} missing journey_reviews.evidence_ref`);
      continue;
    }
    const evidence_abs = resolve_repo_path(root_path, review.evidence_ref);
    if (!fs.existsSync(evidence_abs)) {
      errors.push(`${review.journey_id} evidence_ref missing file ${review.evidence_ref}`);
    }
  }

  if (!enforcement?.fail_on_gate_changes_required && enforcement?.rubric_min_score_prototype == null) {
    return errors;
  }

  if (enforcement?.fail_on_gate_changes_required && document.gate_decision === 'changes_required') {
    errors.push('visual-review-rubric.yaml gate_decision must be pass before phase approval');
  }

  const min_score = current_phase === '12_production_visual_ux_review'
    ? enforcement?.rubric_min_score_production
    : enforcement?.rubric_min_score_prototype;
  const total = document?.score?.total;
  if (typeof min_score === 'number' && typeof total === 'number' && total < min_score) {
    errors.push(`visual-review-rubric.yaml score.total ${total} is below minimum ${min_score} for ${current_phase}`);
  }

  if (enforcement?.require_standard_id_on_major_findings) {
    for (const review of document.journey_reviews || []) {
      for (const finding of review.findings || []) {
        if (MAJOR_SEVERITIES.has(finding.severity) && !finding.standard_id) {
          errors.push(
            `${review.journey_id} finding "${finding.issue}" missing standard_id for ${finding.severity} severity`,
          );
        }
      }
    }
  }

  return errors;
}

function validate_state_matrix_rubric_alignment(document, registry, root_path, enforcement, options = {}) {
  const errors = [];
  if (!enforcement?.require_state_matrix_rubric_coverage || !root_path) {
    return errors;
  }

  const matrix_result = load_prototype_state_matrix(root_path, options);
  if (!matrix_result.ok) {
    errors.push(matrix_result.error);
    return errors;
  }

  const boundary_journey_ids = new Set(list_boundary_journey_ids(registry, options.progress));
  const desktop_counts = new Map();
  const mobile_counts = new Map();
  const required_counts = new Map();

  for (const review of document.journey_reviews || []) {
    if (review.viewport === 'desktop') {
      desktop_counts.set(review.journey_id, (desktop_counts.get(review.journey_id) || 0) + 1);
    }
    if (review.viewport === 'mobile') {
      mobile_counts.set(review.journey_id, (mobile_counts.get(review.journey_id) || 0) + 1);
    }
  }

  for (const state of matrix_result.document.states || []) {
    if (!state.journey_id || !state.viewport) continue;
    const counts = required_counts.get(state.journey_id) || { desktop: 0, mobile: 0, tablet: 0 };
    counts[state.viewport] = (counts[state.viewport] || 0) + 1;
    required_counts.set(state.journey_id, counts);
  }

  for (const [journey_id, required] of required_counts.entries()) {
    if (boundary_journey_ids.has(journey_id)) continue;

    const desktop_required = required.desktop || 0;
    const mobile_required = required.mobile || 0;
    const desktop_reviewed = desktop_counts.get(journey_id) || 0;
    const mobile_reviewed = mobile_counts.get(journey_id) || 0;

    if (desktop_reviewed < desktop_required) {
      errors.push(`visual-review-rubric.yaml has ${desktop_reviewed} desktop reviews for ${journey_id}; prototype-state-matrix requires ${desktop_required}`);
    }
    if (mobile_reviewed < mobile_required) {
      errors.push(`visual-review-rubric.yaml has ${mobile_reviewed} mobile reviews for ${journey_id}; prototype-state-matrix requires ${mobile_required}`);
    }
  }

  const responsive_behavior = document?.score?.responsive_behavior;
  if (typeof responsive_behavior === 'number' && responsive_behavior >= 15) {
    for (const journey_id of Object.keys(registry?.journeys || {})) {
      if (boundary_journey_ids.has(journey_id)) continue;
      const desktop_count = desktop_counts.get(journey_id) || 0;
      const mobile_count = mobile_counts.get(journey_id) || 0;
      if (mobile_count < desktop_count) {
        errors.push(`visual-review-rubric.yaml responsive_behavior ${responsive_behavior} requires mobile rubric coverage for ${journey_id} (${mobile_count} mobile vs ${desktop_count} desktop)`);
      }
    }
  }

  return errors;
}

function validate_rubric_layout_report_consistency(document, root_path, options = {}) {
  const errors = [];
  if (!root_path) return errors;

  const layout_reports = new Map();
  for (const review of document.journey_reviews || []) {
    if (!layout_reports.has(review.journey_id)) {
      const report_result = load_layout_capture_report(root_path, review.journey_id, options);
      layout_reports.set(review.journey_id, report_result.ok ? report_result.document : null);
    }
    const report_document = layout_reports.get(review.journey_id);
    if (!report_document) continue;

    const layout_status = find_layout_capture_status(report_document, review.state_id, review.viewport);
    if (layout_status === 'fail' && review.status === 'pass' && (review.findings || []).length === 0) {
      errors.push(`${review.journey_id}/${review.viewport}/${review.state_id} cannot be pass with empty findings when layout capture report failed`);
    }
  }

  return errors;
}

function validate_rubric_gate_consistency(document) {
  const errors = [];
  if (document.gate_decision !== 'pass') {
    return errors;
  }

  for (const review of document.journey_reviews || []) {
    if (['changes_required', 'blocked'].includes(review.status)) {
      errors.push(`visual-review-rubric.yaml gate_decision pass conflicts with ${review.journey_id}/${review.viewport}/${review.state_id} status ${review.status}`);
    }
  }

  return errors;
}

const SCORE_DIMENSION_MAX = {
  visual_consistency: 20,
  interaction_clarity: 20,
  accessibility: 20,
  responsive_behavior: 20,
  copy_quality: 20,
};

function validate_rubric_honesty(document, current_phase) {
  const errors = [];
  const score = document?.score || {};
  const dimension_below_max = Object.entries(SCORE_DIMENSION_MAX).some(
    ([dimension, max_value]) => typeof score[dimension] === 'number' && score[dimension] < max_value,
  );
  const all_findings = (document.journey_reviews || []).flatMap((review) => review.findings || []);

  if (dimension_below_max && all_findings.length === 0) {
    errors.push('visual-review-rubric.yaml requires non-empty findings when any score dimension is below maximum');
  }

  if (document.gate_decision === 'pass' && current_phase === '12_production_visual_ux_review') {
    const has_standard_cited_finding = all_findings.some((finding) => finding.standard_id);
    if (!has_standard_cited_finding) {
      errors.push('visual-review-rubric.yaml production pass requires at least one finding with standard_id');
    }
  }

  return errors;
}

export function validate_visual_review_rubric_coverage(progress, registry, root_path, options = {}) {
  const errors = [];
  if (!registry || !root_path) {
    return { valid: true, errors };
  }

  const current_phase = progress?.project?.current_phase;
  if (!VISUAL_REVIEW_PHASES.has(current_phase)) {
    return { valid: true, errors };
  }

  const phase_status = progress?.phases?.[current_phase]?.status;
  if (!['in_progress', 'changes_required', 'approved'].includes(phase_status)) {
    return { valid: true, errors };
  }

  const rubric_result = load_visual_review_rubric(root_path, options);
  if (!rubric_result.ok) {
    errors.push(rubric_result.error);
    return { valid: false, errors };
  }

  if (rubric_result.document.phase_id !== current_phase) {
    errors.push(
      `visual-review-rubric.yaml phase_id ${rubric_result.document.phase_id} must match current phase ${current_phase}`,
    );
  }

  errors.push(...validate_rubric_honesty(rubric_result.document, current_phase));

  const journey_ids = list_journey_ids(progress, registry);
  const boundary_journey_ids = new Set(list_boundary_journey_ids(registry, progress));
  const reviewed_journey_ids = new Set(
    (rubric_result.document.journey_reviews || []).map((entry) => entry.journey_id),
  );

  for (const journey_id of journey_ids) {
    if (!reviewed_journey_ids.has(journey_id)) {
      errors.push(`visual-review-rubric.yaml missing journey_reviews entry for ${journey_id}`);
      continue;
    }

    if (boundary_journey_ids.has(journey_id)) {
      const boundary_entries = (rubric_result.document.journey_reviews || []).filter(
        (entry) => entry.journey_id === journey_id,
      );
      const has_boundary_review = boundary_entries.some((entry) => entry.status === 'boundary_review');
      if (!has_boundary_review) {
        errors.push(`${journey_id} is a boundary journey and must have status boundary_review in visual-review-rubric.yaml`);
      }
    }
  }

  const decision_result = load_design_standards_decision(root_path, options);
  errors.push(...validate_rubric_gate(
    rubric_result.document,
    current_phase,
    decision_result.enforcement,
    root_path,
    options,
  ));
  errors.push(...validate_state_matrix_rubric_alignment(
    rubric_result.document,
    registry,
    root_path,
    decision_result.enforcement,
    { ...options, progress },
  ));
  errors.push(...validate_rubric_layout_report_consistency(
    rubric_result.document,
    root_path,
    options,
  ));
  errors.push(...validate_rubric_gate_consistency(rubric_result.document));

  return { valid: errors.length === 0, errors };
}

import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { resolve_repo_path } from '../utils/paths.mjs';
import { validate_document } from '../schema/loader.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { required_domain_gaps } from './interview.mjs';

export const EVIDENCE_CLASSES = new Set([
  'requirement',
  'standard',
  'convention',
  'research_finding',
  'usability_principle',
  'hypothesis',
  'visual_preference',
]);

export const CONSTITUTION_GATE_PHASES = new Set([
  '07_prototype_visual_ux_review',
  '08_prototype_approval',
]);

export const DEFAULT_REQUIRED_SCREEN_IDS = [
  'lead_list',
  'lead_detail',
  'schedule_visit_modal',
  'technician_task_detail',
  'awaiting_parts_flow',
  'offer_reference',
];

/** @deprecated use resolve_required_screen_ids */
export const REQUIRED_SCREEN_IDS = DEFAULT_REQUIRED_SCREEN_IDS;

export function resolve_required_screen_ids(config = null) {
  const configured = config?.constitution?.required_screen_ids;
  if (Array.isArray(configured) && configured.length > 0) {
    return configured.map((screen_id) => String(screen_id).trim()).filter(Boolean);
  }
  return [];
}

export function resolve_constitution_enforcement(config = null) {
  const min_score = config?.constitution?.min_constitution_score;
  return {
    ...DEFAULT_ENFORCEMENT,
    min_constitution_score: typeof min_score === 'number' ? min_score : DEFAULT_ENFORCEMENT.min_constitution_score,
  };
}

const DEFAULT_ENFORCEMENT = {
  require_interview_domain: true,
  require_decision_artifact: true,
  require_screen_specs: true,
  require_red_team: true,
  fail_on_blocking_findings: true,
  min_constitution_score: 60,
};

export function design_constitution_decision_rel(layout) {
  if (layout?.is_split) {
    return 'docs/delivery/machine/research/design-constitution-decision.yaml';
  }
  return 'docs/delivery/research/design-constitution-decision.yaml';
}

export function design_constitution_red_team_rel(layout) {
  if (layout?.is_split) {
    return 'docs/delivery/machine/reviews/design-constitution-red-team.yaml';
  }
  return 'docs/delivery/reviews/design-constitution-red-team.yaml';
}

export function screen_specs_dir_rel(layout) {
  if (layout?.is_split) {
    return 'docs/delivery/machine/design/screens';
  }
  return 'docs/delivery/design/screens';
}

function read_yaml_document(absolute_path, schema_name, label) {
  if (!fs.existsSync(absolute_path)) {
    return { ok: false, found: false, error: `missing ${label}` };
  }

  let document;
  try {
    document = YAML.parse(fs.readFileSync(absolute_path, 'utf8'));
  } catch (error) {
    return { ok: false, found: true, error: `failed to parse ${label}: ${error.message}` };
  }

  const schema_result = validate_document(schema_name, document);
  if (!schema_result.valid) {
    return {
      ok: false,
      found: true,
      error: `${label} failed schema: ${schema_result.errors[0]}`,
    };
  }

  return { ok: true, found: true, document, absolute_path };
}

export function load_design_constitution_decision(root_path, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const decision_rel = design_constitution_decision_rel(layout);
  const absolute_path = resolve_repo_path(root_path, decision_rel);
  const result = read_yaml_document(
    absolute_path,
    'delivery-design-constitution-decision.schema.json',
    decision_rel,
  );
  if (!result.ok) {
    return { ...result, enforcement: { ...DEFAULT_ENFORCEMENT } };
  }
  return {
    ...result,
    enforcement: { ...DEFAULT_ENFORCEMENT },
  };
}

export function load_design_constitution_red_team(root_path, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const red_team_rel = design_constitution_red_team_rel(layout);
  const absolute_path = resolve_repo_path(root_path, red_team_rel);
  return read_yaml_document(
    absolute_path,
    'delivery-design-constitution-red-team.schema.json',
    red_team_rel,
  );
}

export function list_screen_specs(root_path, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const screens_dir = resolve_repo_path(root_path, screen_specs_dir_rel(layout));
  if (!fs.existsSync(screens_dir)) {
    return { ok: false, specs: [], error: `missing ${screen_specs_dir_rel(layout)}` };
  }

  const specs = [];
  const errors = [];
  for (const entry of fs.readdirSync(screens_dir).filter((name) => name.endsWith('.yaml'))) {
    const absolute_path = path.join(screens_dir, entry);
    const result = read_yaml_document(
      absolute_path,
      'delivery-screen-spec.schema.json',
      path.join(screen_specs_dir_rel(layout), entry),
    );
    if (!result.ok) {
      errors.push(result.error);
      continue;
    }
    specs.push(result.document);
  }

  return { ok: errors.length === 0, specs, errors };
}

function validate_screen_spec_decisions(spec) {
  const errors = [];
  for (const decision of spec.decisions || []) {
    if (!EVIDENCE_CLASSES.has(decision.evidence_class)) {
      errors.push(`${spec.screen_id} decision missing valid evidence_class`);
    }
    if (decision.evidence_class === 'hypothesis' && !decision.validation_plan) {
      errors.push(`${spec.screen_id} hypothesis "${decision.decision}" requires validation_plan`);
    }
  }
  return errors;
}

export function validate_screen_specs(root_path, options = {}) {
  const list_result = list_screen_specs(root_path, options);
  const specs = list_result.specs || [];
  const errors = [...(list_result.errors || [])];
  if (!list_result.ok && list_result.error) {
    errors.push(list_result.error);
  }

  const required_screen_ids = resolve_required_screen_ids(options.config);
  if (!required_screen_ids.length) {
    return { valid: true, errors: [], specs, skipped: true };
  }

  const found_ids = new Set(specs.map((spec) => spec.screen_id));
  for (const screen_id of required_screen_ids) {
    if (!found_ids.has(screen_id)) {
      errors.push(`missing screen spec for ${screen_id}`);
    }
  }

  for (const spec of specs) {
    if (!spec.primary_purpose || !spec.primary_action || !spec.dangerous_action) {
      errors.push(`${spec.screen_id} must define primary_purpose, primary_action, and dangerous_action`);
    }
    errors.push(...validate_screen_spec_decisions(spec));
  }

  return { valid: errors.length === 0, errors, specs };
}

function constitution_gate_requires_screen_specs(config = null) {
  return resolve_required_screen_ids(config).length > 0;
}

export function validate_design_constitution_red_team(root_path, options = {}) {
  const result = load_design_constitution_red_team(root_path, options);
  if (!result.ok) {
    return { valid: false, errors: [result.error] };
  }

  const errors = [];
  const enforcement = { ...DEFAULT_ENFORCEMENT, ...(options.enforcement || {}) };
  const document = result.document;

  if (enforcement.fail_on_blocking_findings) {
    const open_blocking = (document.findings || []).filter(
      (finding) => finding.severity === 'blocking' && finding.status !== 'resolved',
    );
    if (open_blocking.length) {
      errors.push(`design constitution red-team has ${open_blocking.length} open blocking finding(s)`);
    }
  }

  if (document.gate_decision === 'changes_required' || document.gate_decision === 'blocked') {
    errors.push(`design constitution red-team gate_decision is ${document.gate_decision}`);
  }

  const min_score = enforcement.min_constitution_score;
  const total = document?.score?.total;
  if (typeof min_score === 'number' && typeof total === 'number' && total < min_score) {
    errors.push(`design constitution score ${total} is below minimum ${min_score}`);
  }

  for (const finding of document.findings || []) {
    if (finding.evidence_class === 'hypothesis' && finding.status === 'open' && !finding.validation_plan) {
      errors.push(`${finding.finding_id} hypothesis finding requires validation_plan`);
    }
  }

  return { valid: errors.length === 0, errors, document };
}

export function assess_design_constitution_gate(progress, root_path, options = {}) {
  const errors = [];
  const current_phase = progress?.project?.current_phase;
  if (!CONSTITUTION_GATE_PHASES.has(current_phase)) {
    return { active: false, valid: true, errors: [], blockers: [] };
  }

  const enforcement = resolve_constitution_enforcement(options.config);
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);

  if (enforcement.require_interview_domain) {
    const gaps = required_domain_gaps(progress?.interview, options.interview_domains);
    if (gaps.includes('design_constitution')) {
      errors.push('design_constitution interview domain is incomplete');
    }
  }

  if (enforcement.require_decision_artifact) {
    const decision_result = load_design_constitution_decision(root_path, { layout, config: options.config });
    if (!decision_result.ok) {
      errors.push(decision_result.error);
    }
  }

  if (enforcement.require_screen_specs && constitution_gate_requires_screen_specs(options.config)) {
    const screen_result = validate_screen_specs(root_path, { layout, config: options.config });
    if (!screen_result.valid) {
      errors.push(...screen_result.errors);
    }
  }

  if (enforcement.require_red_team) {
    const red_team_result = validate_design_constitution_red_team(root_path, {
      layout,
      config: options.config,
      enforcement,
    });
    if (!red_team_result.valid) {
      errors.push(...red_team_result.errors);
    }
  }

  return {
    active: true,
    valid: errors.length === 0,
    errors,
    blockers: errors,
  };
}

export function validate_design_constitution_decision(root_path, options = {}) {
  const result = load_design_constitution_decision(root_path, options);
  if (!result.ok) {
    return { valid: false, errors: [result.error] };
  }
  return { valid: true, errors: [], document: result.document };
}

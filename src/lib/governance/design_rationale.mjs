import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { validate_document } from '../schema/loader.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { evidence_for_feature } from './feature_artifacts.mjs';
import { evidence_for_journey } from './journey_artifacts.mjs';
import { load_design_standards_decision } from './design_standards.mjs';
import { load_role_registry, load_visual_identity_spec } from './visual_identity.mjs';
import { list_feature_ids } from './feature_artifacts.mjs';
import { list_journey_ids } from './journey_artifacts.mjs';

const REQUIRED_PILLARS = new Set(['official_documentation', 'user_role', 'visual_identity']);

const PILLAR_HEADINGS = {
  da: {
    section: 'Hvorfor dette design giver mening',
    intro: 'Dette design giver mening fordi:',
    official_documentation: 'Officiel dokumentation',
    user_role: 'Bruger og rolle',
    visual_identity: 'Visuel identitet',
  },
  en: {
    section: 'Why this design makes sense',
    intro: 'This design makes sense because:',
    official_documentation: 'Official documentation',
    user_role: 'User and role',
    visual_identity: 'Visual identity',
  },
};

function has_non_empty_string(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function read_yaml_file(absolute_path) {
  if (!fs.existsSync(absolute_path)) return null;
  try {
    return YAML.parse(fs.readFileSync(absolute_path, 'utf8'));
  } catch {
    return null;
  }
}

function load_standards_snapshot(root_path, layout) {
  const snapshot_rel = layout.standards_snapshot_rel;
  const snapshot_abs = resolve_repo_path(root_path, snapshot_rel);
  return read_yaml_file(snapshot_abs);
}

function snapshot_standard_id(standard) {
  return standard?.standard_id || standard?.id || null;
}

function standard_ids_from_snapshot(snapshot_doc) {
  return new Set(
    (snapshot_doc?.standards || [])
      .map((entry) => snapshot_standard_id(entry))
      .filter(Boolean),
  );
}

function standard_topic_for_id(snapshot_doc, standard_id) {
  const standard = (snapshot_doc?.standards || []).find(
    (entry) => snapshot_standard_id(entry) === standard_id,
  );
  return standard?.topic || standard?.area || standard_id;
}

export function resolve_design_rationale_abs(root_path, layout_rel_path) {
  const primary_abs = resolve_repo_path(root_path, layout_rel_path);
  if (fs.existsSync(primary_abs)) return primary_abs;
  const internal_abs = path.join(path.dirname(primary_abs), 'internal', 'design-rationale.yaml');
  if (fs.existsSync(internal_abs)) return internal_abs;
  return primary_abs;
}

export function resolve_machine_artifact_abs(root_path, layout_rel_path, filename) {
  const primary_abs = resolve_repo_path(root_path, layout_rel_path);
  if (fs.existsSync(primary_abs)) return primary_abs;
  const internal_abs = path.join(path.dirname(primary_abs), 'internal', filename);
  if (fs.existsSync(internal_abs)) return internal_abs;
  return primary_abs;
}

function role_label_for_id(role_registry_doc, role_id, locale = 'da') {
  const role = (role_registry_doc?.roles || []).find((entry) => entry.role_id === role_id);
  if (!role) return role_id;
  if (locale === 'da') return role.label_da || role.label_en || role_id;
  return role.label_en || role.label_da || role_id;
}

export function validate_design_rationale_document(doc, context = {}) {
  const errors = [];
  const label = context.label || 'design_rationale';

  const schema_result = validate_document('delivery-design-rationale.schema.json', doc);
  if (!schema_result.valid) {
    errors.push(`${label} failed schema: ${schema_result.errors[0]}`);
    return { valid: false, errors };
  }

  const pillars = new Set((doc.because || []).map((entry) => entry.pillar));
  for (const pillar of REQUIRED_PILLARS) {
    if (!pillars.has(pillar)) {
      errors.push(`${label} missing because pillar ${pillar}`);
    }
  }

  for (const [index, entry] of (doc.because || []).entries()) {
    if (entry.pillar === 'official_documentation' && !has_non_empty_string(entry.standard_id)) {
      errors.push(`${label} because[${index}] official_documentation missing standard_id`);
    }
    if (entry.pillar === 'user_role' && !has_non_empty_string(entry.role_id)) {
      errors.push(`${label} because[${index}] user_role missing role_id`);
    }
    if (entry.pillar === 'visual_identity' && !has_non_empty_string(entry.standard_id)) {
      errors.push(`${label} because[${index}] visual_identity missing standard_id`);
    }
  }

  const standard_ids = context.standard_ids || new Set();
  for (const role_id of doc.primary_role_ids || []) {
    if (context.role_ids && !context.role_ids.has(role_id)) {
      errors.push(`${label} primary_role_ids references unknown role ${role_id}`);
    }
  }
  for (const entry of doc.because || []) {
    if (entry.standard_id && standard_ids.size && !standard_ids.has(entry.standard_id)) {
      errors.push(`${label} because references unknown standard_id ${entry.standard_id}`);
    }
    if (entry.role_id && context.role_ids && !context.role_ids.has(entry.role_id)) {
      errors.push(`${label} because references unknown role_id ${entry.role_id}`);
    }
  }
  if (doc.visual_identity_standard_id && standard_ids.size && !standard_ids.has(doc.visual_identity_standard_id)) {
    errors.push(`${label} visual_identity_standard_id ${doc.visual_identity_standard_id} not in standards-snapshot`);
  }

  return { valid: errors.length === 0, errors };
}

export function load_design_rationale_file(absolute_path, options = {}) {
  const resolved = options.root_path && options.layout_rel_path
    ? resolve_design_rationale_abs(options.root_path, options.layout_rel_path)
    : absolute_path;
  if (!fs.existsSync(resolved)) return { ok: true, found: false, document: null };
  try {
    const document = YAML.parse(fs.readFileSync(resolved, 'utf8'));
    return { ok: true, found: true, document, absolute_path: resolved };
  } catch (error) {
    return { ok: false, found: true, error: `failed to parse design rationale: ${error.message}` };
  }
}

/**
 * @param {object} doc
 * @param {'da' | 'en'} locale
 * @param {{ role_registry_doc?: object, standards_snapshot_doc?: object }} context
 */
export function render_design_rationale_section(doc, locale = 'da', context = {}) {
  if (!doc?.because?.length) return [];
  const labels = PILLAR_HEADINGS[locale] || PILLAR_HEADINGS.da;
  const lines = [
    `## ${labels.section}`,
    '',
    labels.intro,
    '',
  ];

  for (const entry of doc.because) {
    const statement = locale === 'en'
      ? (entry.statement_en || entry.statement_da || '')
      : (entry.statement_da || entry.statement_en || '');
    const pillar_label = labels[entry.pillar] || entry.pillar;
    let detail = statement;
    if (entry.pillar === 'official_documentation' && entry.standard_id) {
      const topic = standard_topic_for_id(context.standards_snapshot_doc, entry.standard_id);
      detail = `${topic} — ${statement} (${entry.standard_id})`;
    }
    if (entry.pillar === 'user_role' && entry.role_id) {
      const role_label = role_label_for_id(context.role_registry_doc, entry.role_id, locale);
      detail = `${role_label} — ${statement}`;
    }
    if (entry.pillar === 'visual_identity' && entry.standard_id) {
      const topic = standard_topic_for_id(context.standards_snapshot_doc, entry.standard_id);
      detail = `${topic} — ${statement}`;
    }
    lines.push(`- **${pillar_label}:** ${detail}`);
  }

  lines.push('');
  return lines;
}

/**
 * @param {object} doc
 * @param {{ feature_id?: string, feature_title?: string, journey_id?: string, journey_title?: string, kind?: 'feature' | 'journey' }} meta
 * @param {'da' | 'en'} locale
 * @param {{ role_registry_doc?: object, standards_snapshot_doc?: object }} context
 */
export function render_design_rationale_markdown(doc, meta = {}, locale = 'da', context = {}) {
  const kind = meta.kind || (meta.journey_id && !meta.feature_id ? 'journey' : 'feature');
  const subject = kind === 'journey'
    ? (meta.journey_title || meta.journey_id || 'Journey')
    : (meta.feature_title || meta.feature_id || 'Feature');
  const labels = PILLAR_HEADINGS[locale] || PILLAR_HEADINGS.da;
  const lines = [
    `# ${labels.section} — ${subject}`,
    '',
    ...render_design_rationale_section(doc, locale, context),
  ];
  if (has_non_empty_string(doc?.ai_guidance) && locale === 'en') {
    lines.push('## AI guidance', '', doc.ai_guidance, '');
  }
  return lines.join('\n').trimEnd() + '\n';
}

export function design_rationale_gate_required(root_path, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const decision = load_design_standards_decision(root_path, { layout, config: options.config });
  return decision.found;
}

export function validate_design_rationales(progress, registry, options = {}) {
  const errors = [];
  if (!options.root_path) return { valid: true, errors: [], required: false };
  if (!design_rationale_gate_required(options.root_path, options)) {
    return { valid: true, errors: [], required: false };
  }

  const layout = options.layout || detect_layout_from_disk(options.root_path, options.config ?? null);
  const standards_snapshot_doc = load_standards_snapshot(options.root_path, layout);
  const standard_ids = standard_ids_from_snapshot(standards_snapshot_doc);
  const role_registry_result = load_role_registry(options.root_path, { layout, config: options.config });
  const role_ids = new Set((role_registry_result.document?.roles || []).map((role) => role.role_id));
  const context = {
    standard_ids,
    role_ids,
    role_registry_doc: role_registry_result.document,
    standards_snapshot_doc,
  };

  const journey_ids = list_journey_ids(progress, registry);
  for (const journey_id of journey_ids) {
    const journey = registry?.journeys?.[journey_id];
    const rationale_rel = layout.journey_design_rationale_rel(journey_id, journey?.title);
    const load_result = load_design_rationale_file(null, { root_path: options.root_path, layout_rel_path: rationale_rel });
    if (!load_result.found) {
      const evidence_matches = evidence_for_journey(progress.evidence, journey_id, 'journey_design_rationale');
      if (!evidence_matches.length) {
        errors.push(`journey ${journey_id} missing design-rationale.yaml and journey_design_rationale evidence`);
      }
      continue;
    }
    if (!load_result.ok) {
      errors.push(load_result.error);
      continue;
    }
    const validation = validate_design_rationale_document(load_result.document, {
      ...context,
      label: `journey ${journey_id} design rationale`,
    });
    if (!validation.valid) errors.push(...validation.errors);
    if (load_result.document.scope_id !== journey_id) {
      errors.push(`journey ${journey_id} design rationale scope_id mismatch`);
    }
  }

  const feature_ids = list_feature_ids(progress, registry);
  for (const feature_id of feature_ids) {
    const feature = registry?.features?.[feature_id];
    const rationale_rel = layout.feature_design_rationale_rel(feature_id, feature?.title);
    const load_result = load_design_rationale_file(null, { root_path: options.root_path, layout_rel_path: rationale_rel });
    if (!load_result.found) {
      const evidence_matches = evidence_for_feature(progress.evidence, feature_id, 'feature_design_rationale');
      if (!evidence_matches.length) {
        errors.push(`feature ${feature_id} missing design-rationale.yaml and feature_design_rationale evidence`);
      }
      continue;
    }
    if (!load_result.ok) {
      errors.push(load_result.error);
      continue;
    }
    const validation = validate_design_rationale_document(load_result.document, {
      ...context,
      label: `feature ${feature_id} design rationale`,
    });
    if (!validation.valid) errors.push(...validation.errors);
    if (load_result.document.scope_id !== feature_id) {
      errors.push(`feature ${feature_id} design rationale scope_id mismatch`);
    }
  }

  return { valid: errors.length === 0, errors, required: true };
}

export function load_journey_design_rationale(root_path, journey_id, title, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const rationale_rel = layout.journey_design_rationale_rel(journey_id, title);
  return load_design_rationale_file(null, { root_path, layout_rel_path: rationale_rel });
}

export function load_feature_design_rationale(root_path, feature_id, title, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const rationale_rel = layout.feature_design_rationale_rel(feature_id, title);
  return load_design_rationale_file(null, { root_path, layout_rel_path: rationale_rel });
}

export function build_design_rationale_context(root_path, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  return {
    role_registry_doc: load_role_registry(root_path, { layout, config: options.config }).document,
    standards_snapshot_doc: load_standards_snapshot(root_path, layout),
  };
}

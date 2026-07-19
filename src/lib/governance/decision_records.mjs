import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import YAML from 'yaml';
import { validate_document } from '../schema/loader.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import {
  build_authority_validation_context,
  validate_authority_ref_list,
} from './authority_refs.mjs';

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

function sha256_file(absolute_path) {
  const content = fs.readFileSync(absolute_path);
  return `sha256:${crypto.createHash('sha256').update(content).digest('hex')}`;
}

export function next_decision_id(registry_doc) {
  const numbers = (registry_doc?.decisions || [])
    .map((entry) => Number.parseInt(String(entry.decision_id).replace('DEC-', ''), 10))
    .filter((value) => Number.isFinite(value));
  const next = numbers.length ? Math.max(...numbers) + 1 : 1;
  return `DEC-${String(next).padStart(3, '0')}`;
}

export function decision_registry_rel(layout) {
  if (layout?.is_split) {
    return `${layout.machine_root}/decisions/decision-registry.yaml`;
  }
  return 'docs/delivery/decisions/decision-registry.yaml';
}

export function decision_record_rel(decision_id, slug = null) {
  const directory = slug || decision_id.toLowerCase();
  return `docs/delivery/decisions/${directory}/internal/decision-record.yaml`;
}

export function decision_record_rel_for_layout(layout, decision_id, slug = null) {
  const directory = slug || decision_id.toLowerCase();
  if (layout?.is_split) {
    return `${layout.machine_root}/decisions/${directory}/decision-record.yaml`;
  }
  return `docs/delivery/decisions/${directory}/internal/decision-record.yaml`;
}

export function load_decision_registry(root_path, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const registry_path = resolve_repo_path(root_path, decision_registry_rel(layout));
  if (!fs.existsSync(registry_path)) {
    return { found: false, document: { artifact_role: 'decision_registry', generated_at: new Date().toISOString(), decisions: [] }, absolute_path: registry_path, layout };
  }
  const document = read_yaml_file(registry_path);
  return { found: true, document, absolute_path: registry_path, layout };
}

export function save_decision_registry(root_path, document, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const registry_path = resolve_repo_path(root_path, decision_registry_rel(layout));
  fs.mkdirSync(path.dirname(registry_path), { recursive: true });
  document.generated_at = new Date().toISOString();
  fs.writeFileSync(registry_path, YAML.stringify(document));
  return registry_path;
}

export function load_decision_record(root_path, decision_id, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const registry = load_decision_registry(root_path, { layout, config: options.config });
  const entry = (registry.document?.decisions || []).find((item) => item.decision_id === decision_id);
  const record_rel = entry?.path || decision_record_rel_for_layout(layout, decision_id);
  const record_path = resolve_repo_path(root_path, record_rel);
  if (!fs.existsSync(record_path)) {
    return { found: false, document: null, absolute_path: record_path, layout };
  }
  return { found: true, document: read_yaml_file(record_path), absolute_path: record_path, layout, registry_entry: entry };
}

export function validate_decision_record_document(doc, context = {}) {
  const errors = [];
  const label = context.label || `decision ${doc?.decision_id || 'unknown'}`;

  const schema_result = validate_document('delivery-decision-record.schema.json', doc);
  if (!schema_result.valid) {
    errors.push(`${label} failed schema: ${schema_result.errors[0]}`);
    return { valid: false, errors };
  }

  if (!Array.isArray(doc.alternatives) || doc.alternatives.length < 1) {
    errors.push(`${label} requires at least one rejected alternative`);
  }

  const authority_context = {
    ...build_authority_validation_context(context.root_path, {
      standards_snapshot: context.standards_snapshot,
      progress: context.progress,
    }),
    category: doc.category,
  };
  errors.push(...validate_authority_ref_list(doc.authority_refs, label, authority_context));

  if (doc.status === 'accepted') {
    if (!has_non_empty_string(doc.approver)) {
      errors.push(`${label} accepted decision missing approver`);
    }
    if (!has_non_empty_string(doc.approved_at)) {
      errors.push(`${label} accepted decision missing approved_at`);
    }
  }

  return { valid: errors.length === 0, errors };
}

export function validate_decision_registry_document(doc, context = {}) {
  const errors = [];
  const schema_result = validate_document('delivery-decision-registry.schema.json', doc);
  if (!schema_result.valid) {
    errors.push(`decision registry failed schema: ${schema_result.errors[0]}`);
    return { valid: false, errors };
  }

  const seen_ids = new Set();
  for (const entry of doc.decisions || []) {
    if (seen_ids.has(entry.decision_id)) {
      errors.push(`decision registry duplicate decision_id ${entry.decision_id}`);
    }
    seen_ids.add(entry.decision_id);
    const record = load_decision_record(context.root_path, entry.decision_id, {
      layout: context.layout,
      config: context.config,
    });
    if (!record.found) {
      errors.push(`decision registry references missing record ${entry.decision_id} at ${entry.path}`);
      continue;
    }
    const validation = validate_decision_record_document(record.document, {
      ...context,
      label: `decision ${entry.decision_id}`,
    });
    if (!validation.valid) errors.push(...validation.errors);
    if (record.document.status !== entry.status) {
      errors.push(`decision registry status mismatch for ${entry.decision_id}`);
    }
  }

  return { valid: errors.length === 0, errors };
}

export function validate_decision_coverage(progress, registry, options = {}) {
  const errors = [];
  if (!options.root_path) return { valid: true, errors: [], required: false };

  const config = options.config || {};
  if (config?.standards?.decision_authority_required === false) {
    return { valid: true, errors: [], required: false };
  }

  const layout = options.layout || detect_layout_from_disk(options.root_path, config);
  const registry_result = load_decision_registry(options.root_path, { layout, config });
  const standards_snapshot_path = resolve_repo_path(options.root_path, layout.standards_snapshot_rel);
  const standards_snapshot = read_yaml_file(standards_snapshot_path);

  const registry_validation = validate_decision_registry_document(registry_result.document, {
    root_path: options.root_path,
    layout,
    config,
    standards_snapshot,
    progress,
  });
  if (!registry_validation.valid) errors.push(...registry_validation.errors);

  const accepted_decisions = new Map();
  for (const entry of registry_result.document?.decisions || []) {
    if (entry.status === 'accepted') {
      accepted_decisions.set(entry.decision_id, entry);
    }
  }

  const implementation_trace_path = resolve_repo_path(options.root_path, layout.implementation_trace_rel);
  const implementation_trace = read_yaml_file(implementation_trace_path);
  const implementation_phase_status = progress?.phases?.['10_implementation']?.status
    || progress?.phases?.['09_implementation_planning']?.status;
  const implementation_trace_enforced = ['approved', 'in_progress'].includes(implementation_phase_status);
  if (implementation_trace_enforced && implementation_trace?.trace_rows?.length) {
    for (const [index, row] of implementation_trace.trace_rows.entries()) {
      const decision_ids = row.decision_ids || [];
      if (!decision_ids.length) {
        errors.push(`implementation trace row ${index + 1} (${row.feature_id || 'unknown'}) missing decision_ids`);
        continue;
      }
      for (const decision_id of decision_ids) {
        if (!accepted_decisions.has(decision_id)) {
          errors.push(`implementation trace row ${index + 1} references non-accepted decision ${decision_id}`);
        }
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    required: true,
    accepted_count: accepted_decisions.size,
  };
}

export function create_decision_record({
  root_path,
  category,
  scope_type,
  scope_refs,
  decision,
  context,
  alternatives,
  rationale,
  consequences,
  authority_refs,
  owner,
  slug = null,
  options = {},
}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const registry_result = load_decision_registry(root_path, { layout, config: options.config });
  const registry_doc = registry_result.document;
  const decision_id = next_decision_id(registry_doc);
  const now = new Date().toISOString();
  const record_rel = decision_record_rel_for_layout(layout, decision_id, slug);
  const record_path = resolve_repo_path(root_path, record_rel);

  const record = {
    artifact_role: 'decision_record',
    decision_id,
    category,
    scope_type,
    scope_refs,
    status: 'proposed',
    decision,
    context,
    alternatives,
    rationale,
    consequences,
    authority_refs,
    owner,
    revision: 1,
    created_at: now,
    updated_at: now,
  };

  fs.mkdirSync(path.dirname(record_path), { recursive: true });
  fs.writeFileSync(record_path, YAML.stringify(record));

  registry_doc.decisions = registry_doc.decisions || [];
  registry_doc.decisions.push({
    decision_id,
    category,
    scope_type,
    scope_refs,
    status: 'proposed',
    path: record_rel,
  });
  save_decision_registry(root_path, registry_doc, { layout, config: options.config });

  return { decision_id, record, record_path, registry_path: registry_result.absolute_path };
}

export function accept_decision_record({
  root_path,
  decision_id,
  approver,
  options = {},
}) {
  const record_result = load_decision_record(root_path, decision_id, options);
  if (!record_result.found) {
    return { ok: false, error: `decision ${decision_id} not found` };
  }
  const layout = record_result.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const standards_snapshot_path = resolve_repo_path(root_path, layout.standards_snapshot_rel);
  const standards_snapshot = read_yaml_file(standards_snapshot_path);
  const record = record_result.document;
  if (record.status === 'accepted') {
    return { ok: false, error: `decision ${decision_id} is already accepted` };
  }
  if (record.status === 'superseded') {
    return { ok: false, error: `decision ${decision_id} is superseded` };
  }

  const validation = validate_decision_record_document({
    ...record,
    status: 'accepted',
    approver,
    approved_at: new Date().toISOString(),
  }, {
    root_path,
    layout: record_result.layout,
    config: options.config,
    progress: options.progress,
    standards_snapshot,
  });
  if (!validation.valid) {
    return { ok: false, error: validation.errors[0], errors: validation.errors };
  }

  record.status = 'accepted';
  record.approver = approver;
  record.approved_at = new Date().toISOString();
  record.updated_at = new Date().toISOString();
  fs.writeFileSync(record_result.absolute_path, YAML.stringify(record));

  const registry_result = load_decision_registry(root_path, { layout: record_result.layout, config: options.config });
  const entry = (registry_result.document.decisions || []).find((item) => item.decision_id === decision_id);
  if (entry) entry.status = 'accepted';
  save_decision_registry(root_path, registry_result.document, { layout: record_result.layout, config: options.config });

  return { ok: true, record, record_path: record_result.absolute_path };
}

export function supersede_decision_record({
  root_path,
  previous_decision_id,
  next_record_input,
  options = {},
}) {
  const previous_result = load_decision_record(root_path, previous_decision_id, options);
  if (!previous_result.found) {
    return { ok: false, error: `decision ${previous_decision_id} not found` };
  }

  const previous_hash = sha256_file(previous_result.absolute_path);
  const created = create_decision_record({
    root_path,
    ...next_record_input,
    options,
  });

  const next_record = created.record;
  next_record.lineage = {
    status: 'supersedes',
    previous_decision_id,
    previous_hash,
    compatibility: [`Supersedes ${previous_decision_id}`],
  };
  next_record.revision = (previous_result.document.revision || 1) + 1;
  fs.writeFileSync(created.record_path, YAML.stringify(next_record));

  const previous_record = previous_result.document;
  previous_record.status = 'superseded';
  previous_record.updated_at = new Date().toISOString();
  fs.writeFileSync(previous_result.absolute_path, YAML.stringify(previous_record));

  const registry_result = load_decision_registry(root_path, { layout: previous_result.layout, config: options.config });
  const previous_entry = (registry_result.document.decisions || []).find((item) => item.decision_id === previous_decision_id);
  if (previous_entry) previous_entry.status = 'superseded';
  save_decision_registry(root_path, registry_result.document, { layout: previous_result.layout, config: options.config });

  return { ok: true, previous_decision_id, next_decision_id: created.decision_id, record: next_record };
}

export function audit_decision_records(root_path, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const registry_result = load_decision_registry(root_path, { layout, config: options.config });
  const issues = [];
  const decisions = [];

  for (const entry of registry_result.document?.decisions || []) {
    const record_result = load_decision_record(root_path, entry.decision_id, { layout, config: options.config });
    const item = {
      decision_id: entry.decision_id,
      status: entry.status,
      category: entry.category,
      scope_type: entry.scope_type,
      found: record_result.found,
      issues: [],
    };
    if (!record_result.found) {
      item.issues.push('missing record file');
    } else {
      const validation = validate_decision_record_document(record_result.document, {
        root_path,
        layout,
        config: options.config,
        progress: options.progress,
        label: `decision ${entry.decision_id}`,
      });
      if (!validation.valid) item.issues.push(...validation.errors);
    }
    if (item.issues.length) issues.push(...item.issues.map((issue) => `${entry.decision_id}: ${issue}`));
    decisions.push(item);
  }

  return {
    ok: issues.length === 0,
    decision_count: decisions.length,
    accepted_count: decisions.filter((item) => item.status === 'accepted').length,
    issues,
    decisions,
  };
}

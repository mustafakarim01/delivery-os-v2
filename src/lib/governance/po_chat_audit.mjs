import fs from 'node:fs';
import { parse as parse_yaml } from 'yaml';
import { resolve_repo_path } from '../utils/paths.mjs';
import { validate_document } from '../schema/loader.mjs';
import { CLIENT_FACING_PHASES } from './phase_evidence.mjs';

const PO_CHAT_AUDIT_TYPE = 'po_chat_audit';
const YAML_EXTENSIONS = new Set(['.yaml', '.yml']);

function has_non_empty_string(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

export function load_po_chat_audit_document(root_path, file_path) {
  const absolute_path = resolve_repo_path(root_path, file_path);
  if (!fs.existsSync(absolute_path)) {
    return { ok: false, error: `po_chat_audit file missing: ${file_path}` };
  }

  const extension = absolute_path.slice(absolute_path.lastIndexOf('.')).toLowerCase();
  if (!YAML_EXTENSIONS.has(extension)) {
    return { ok: false, error: `po_chat_audit must be YAML (${file_path})` };
  }

  let document;
  try {
    document = parse_yaml(fs.readFileSync(absolute_path, 'utf8'));
  } catch (error) {
    return { ok: false, error: `failed to parse po_chat_audit ${file_path}: ${error.message}` };
  }

  const schema_result = validate_document('delivery-po-chat-audit.schema.json', document);
  if (!schema_result.valid) {
    return {
      ok: false,
      error: `po_chat_audit ${file_path} failed schema: ${schema_result.errors[0]}`,
    };
  }

  return { ok: true, document, absolute_path };
}

export function po_chat_audit_covers_phase(document, phase_id) {
  const scope = document?.confirmation_scope || {};
  if (scope.phase_id === phase_id) return true;
  return false;
}

export function po_chat_audit_records_for_phase(progress, phase_id) {
  return (progress?.evidence || []).filter(
    (record) => record.type === PO_CHAT_AUDIT_TYPE && record.scope?.phase === phase_id,
  );
}

export function po_chat_audit_gate_errors(progress, root_path, phase_id) {
  const errors = [];
  if (!CLIENT_FACING_PHASES.has(phase_id)) return errors;

  const records = po_chat_audit_records_for_phase(progress, phase_id);
  if (!records.length) {
    errors.push(`phase ${phase_id} missing po_chat_audit evidence for product-owner chat confirmation`);
    return errors;
  }

  let valid_record_found = false;
  for (const record of records) {
    const loaded = load_po_chat_audit_document(root_path, record.path);
    if (!loaded.ok) {
      errors.push(`phase ${phase_id} ${loaded.error}`);
      continue;
    }
    if (!po_chat_audit_covers_phase(loaded.document, phase_id)) {
      errors.push(`phase ${phase_id} po_chat_audit ${record.path} confirmation_scope.phase_id must match ${phase_id}`);
      continue;
    }
    valid_record_found = true;
  }

  if (!valid_record_found) {
    errors.push(`phase ${phase_id} requires at least one valid po_chat_audit scoped to the phase`);
  }

  return errors;
}

export function frameio_reconciliation_po_chat_audit_errors(progress, root_path, phase_id) {
  const errors = [];
  const reconciliation_records = (progress?.evidence || []).filter(
    (record) => record.type === 'feedback_reconciliation' && record.scope?.phase === phase_id,
  );

  for (const record of reconciliation_records) {
    const needs_chat_audit = record.scope?.po_explicit_approval === true
      || record.scope?.review_closed === true
      || record.scope?.client_signoff_obtained === true;
    if (!needs_chat_audit) continue;
    errors.push(...po_chat_audit_gate_errors(progress, root_path, phase_id));
    break;
  }

  return errors;
}

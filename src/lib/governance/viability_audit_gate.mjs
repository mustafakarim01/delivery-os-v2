import fs from 'node:fs';
import { parse as parse_yaml } from 'yaml';
import { resolve_repo_path } from '../utils/paths.mjs';
import { validate_document } from '../schema/loader.mjs';

const VIABILITY_AUDIT_REPORT_TYPE = 'viability_audit_report';
const VIABILITY_GATED_PHASES = new Set([
  '12_production_visual_ux_review',
  '13_client_handoff',
]);
const BLOCKING_SEVERITIES = new Set(['P0', 'P1']);
const YAML_EXTENSIONS = new Set(['.yaml', '.yml']);

export function load_viability_audit_report(root_path, file_path) {
  const absolute_path = resolve_repo_path(root_path, file_path);
  if (!fs.existsSync(absolute_path)) {
    return { ok: false, error: `viability_audit_report file missing: ${file_path}` };
  }

  const extension = absolute_path.slice(absolute_path.lastIndexOf('.')).toLowerCase();
  if (!YAML_EXTENSIONS.has(extension)) {
    return { ok: false, error: `viability_audit_report must be YAML (${file_path})` };
  }

  let document;
  try {
    document = parse_yaml(fs.readFileSync(absolute_path, 'utf8'));
  } catch (error) {
    return { ok: false, error: `failed to parse viability_audit_report ${file_path}: ${error.message}` };
  }

  const schema_result = validate_document('delivery-viability-audit-report.schema.json', document);
  if (!schema_result.valid) {
    return {
      ok: false,
      error: `viability_audit_report ${file_path} failed schema: ${schema_result.errors[0]}`,
    };
  }

  return { ok: true, document, absolute_path };
}

export function viability_audit_report_records_for_phase(progress, phase_id) {
  return (progress?.evidence || []).filter(
    (record) => record.type === VIABILITY_AUDIT_REPORT_TYPE && record.scope?.phase === phase_id,
  );
}

export function open_blocking_findings(document) {
  return (document?.findings || []).filter(
    (finding) => finding.status === 'open' && BLOCKING_SEVERITIES.has(finding.severity),
  );
}

export function viability_audit_gate_errors(progress, root_path, phase_id) {
  const errors = [];
  if (!VIABILITY_GATED_PHASES.has(phase_id)) return errors;

  const records = viability_audit_report_records_for_phase(progress, phase_id);
  if (!records.length) {
    errors.push(`phase ${phase_id} missing viability_audit_report evidence`);
    return errors;
  }

  let valid_report_found = false;
  for (const record of records) {
    const loaded = load_viability_audit_report(root_path, record.path);
    if (!loaded.ok) {
      errors.push(`phase ${phase_id} ${loaded.error}`);
      continue;
    }

    const { document } = loaded;
    if (document.verdict === 'fail') {
      errors.push(`phase ${phase_id} viability_audit_report ${record.path} verdict is fail`);
      continue;
    }

    const blocking = open_blocking_findings(document);
    if (blocking.length) {
      errors.push(
        `phase ${phase_id} viability_audit_report ${record.path} has open ${blocking.length} P0/P1 finding(s)`,
      );
      continue;
    }

    valid_report_found = true;
  }

  if (!valid_report_found) {
    errors.push(`phase ${phase_id} requires at least one valid viability_audit_report with pass/conditionally_shippable and no open P0/P1 findings`);
  }

  return errors;
}

export function should_require_viability_audit_report(phase_id) {
  return VIABILITY_GATED_PHASES.has(phase_id);
}

import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { resolve_repo_path } from '../utils/paths.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { append_audit_event } from './audit.mjs';

function read_jsonl_lines(absolute_path) {
  if (!fs.existsSync(absolute_path)) return [];
  return fs.readFileSync(absolute_path, 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      try {
        return JSON.parse(line);
      } catch {
        return null;
      }
    })
    .filter(Boolean);
}

export function delegation_audit_rel(layout) {
  if (layout?.audit_events_rel) return layout.audit_events_rel;
  if (layout?.is_split) return `${layout.machine_root}/audit/events.jsonl`;
  return 'docs/delivery/audit/events.jsonl';
}

export function record_delegation_audit({
  root_path,
  actor = 'delivery-router',
  contract_hash,
  specialist_id,
  verifier_id,
  specialist_invoked = false,
  verifier_invoked = false,
  parent_mutated_before_delegation = false,
  completion_claimed = false,
  task_execution_id = null,
  notes = null,
  options = {},
}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const audit_path = resolve_repo_path(root_path, delegation_audit_rel(layout));
  const self_attested_only = Boolean(specialist_invoked) && !task_execution_id;
  const record = {
    event_type: 'delegation_audit',
    actor,
    at: new Date().toISOString(),
    contract_hash,
    specialist_id,
    verifier_id,
    specialist_invoked: Boolean(specialist_invoked) && Boolean(task_execution_id),
    verifier_invoked,
    parent_mutated_before_delegation,
    completion_claimed,
    task_execution_id,
    self_attested_only,
    delegation_complete: Boolean(specialist_invoked)
      && Boolean(task_execution_id)
      && Boolean(verifier_invoked)
      && !parent_mutated_before_delegation
      && !self_attested_only,
    notes,
  };
  const canonical_record = append_audit_event(root_path, {
    ...record,
    action: 'delegation_audit',
    timestamp: undefined,
  });
  return { ok: true, record: canonical_record, audit_path };
}

export function validate_delegation_audit_chain({
  root_path,
  contract_hash,
  options = {},
}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const audit_path = resolve_repo_path(root_path, delegation_audit_rel(layout));
  const events = read_jsonl_lines(audit_path)
    .filter((event) => event.event_type === 'delegation_audit')
    .filter((event) => event.contract_hash === contract_hash);

  if (!events.length) {
    return {
      valid: false,
      errors: [`No delegation audit events found for contract ${contract_hash}`],
    };
  }

  const latest = events[events.length - 1];
  const errors = [];
  if (latest.specialist_invoked && !latest.task_execution_id) {
    errors.push('Delegation audit lacks runtime evidence for the claimed specialist invocation');
  }
  if (latest.self_attested_only) {
    errors.push('Delegation audit is self-attested and cannot prove specialist execution');
  }
  if (latest.completion_claimed && !latest.delegation_complete) {
    errors.push('Completion claimed without complete specialist→verifier chain');
  }

  return {
    valid: errors.length === 0,
    errors,
    latest,
  };
}

export function load_delegation_audit_manifest(root_path, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const audit_path = resolve_repo_path(root_path, delegation_audit_rel(layout));
  const events = read_jsonl_lines(audit_path).filter((event) => event.event_type === 'delegation_audit');
  return {
    audit_path,
    events,
    latest: events.length ? events[events.length - 1] : null,
  };
}

export function write_delegation_audit_yaml(root_path, audit_record, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const rel = layout?.is_split
    ? `${layout.machine_root}/audit/delegation-audit-latest.yaml`
    : 'docs/delivery/audit/delegation-audit-latest.yaml';
  const absolute_path = resolve_repo_path(root_path, rel);
  fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
  const document = {
    artifact_role: 'delegation_audit_latest',
    generated_at: new Date().toISOString(),
    ...audit_record,
  };
  fs.writeFileSync(absolute_path, YAML.stringify(document));
  return absolute_path;
}

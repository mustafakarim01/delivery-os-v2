/**
 * Verifier and subagentStop receipt artifacts (correlation evidence).
 * Authority: DEC-007, NIST AU-9/AU-10, Cursor Hooks subagentStop (observational).
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import YAML from 'yaml';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';

function sha256_object(value) {
  return `sha256:${crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex')}`;
}

function now_iso() {
  return new Date().toISOString();
}

export function runtime_dir_rel(layout) {
  if (layout?.is_split) return `${layout.machine_root}/runtime`;
  return 'docs/delivery/runtime';
}

export function verifier_receipt_rel(layout) {
  return `${runtime_dir_rel(layout)}/verifier-receipt-latest.yaml`;
}

export function subagent_stop_receipt_rel(layout) {
  return `${runtime_dir_rel(layout)}/latest-subagent-stop.json`;
}

export function verifier_receipt_history_rel(layout) {
  return `${runtime_dir_rel(layout)}/receipts/verifier-receipts.jsonl`;
}

export function subagent_stop_receipt_history_rel(layout) {
  return `${runtime_dir_rel(layout)}/receipts/subagent-stop-receipts.jsonl`;
}

function append_receipt_history(root_path, relative, body) {
  const absolute_path = resolve_repo_path(root_path, relative);
  fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
  fs.appendFileSync(absolute_path, `${JSON.stringify(body)}\n`);
  return absolute_path;
}

export function record_subagent_stop_receipt({ root_path, input, options = {} }) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const relative = subagent_stop_receipt_rel(layout);
  const absolute_path = resolve_repo_path(root_path, relative);
  const body = {
    artifact_role: 'subagent_stop_receipt',
    at: now_iso(),
    status: input?.status || input?.error || 'stopped',
    subagent_type: input?.subagent_type || input?.agent_type || null,
    subagent_id: input?.subagent_id || input?.agent_id || null,
    auth_kind: 'correlation_evidence',
  };
  body.digest = sha256_object(body);
  const history_path = append_receipt_history(
    root_path,
    subagent_stop_receipt_history_rel(layout),
    body,
  );
  fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
  fs.writeFileSync(absolute_path, JSON.stringify(body, null, 2));
  return { absolute_path, relative, history_path, receipt: body };
}

export function record_verifier_receipt({
  root_path,
  contract_hash,
  specialist_result_hash,
  verifier_task_execution_id,
  specialist_task_execution_id = null,
  lease_id = null,
  status = 'pass',
  notes = null,
  options = {},
}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const relative = verifier_receipt_rel(layout);
  const absolute_path = resolve_repo_path(root_path, relative);
  const body = {
    artifact_role: 'verifier_receipt',
    at: now_iso(),
    contract_hash: contract_hash || null,
    specialist_result_hash: specialist_result_hash || null,
    specialist_task_execution_id,
    verifier_task_execution_id,
    lease_id,
    status,
    readonly: true,
    notes,
    auth_kind: 'correlation_evidence',
  };
  body.digest = sha256_object({
    artifact_role: body.artifact_role,
    at: body.at,
    contract_hash: body.contract_hash,
    specialist_result_hash: body.specialist_result_hash,
    specialist_task_execution_id: body.specialist_task_execution_id,
    verifier_task_execution_id: body.verifier_task_execution_id,
    lease_id: body.lease_id,
    status: body.status,
    readonly: body.readonly,
    notes: body.notes,
    auth_kind: body.auth_kind,
  });
  const history_path = append_receipt_history(
    root_path,
    verifier_receipt_history_rel(layout),
    body,
  );
  fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
  fs.writeFileSync(absolute_path, YAML.stringify(body));
  return { absolute_path, relative, history_path, receipt: body };
}

export function load_verifier_receipt(root_path, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const relative = verifier_receipt_rel(layout);
  const absolute_path = resolve_repo_path(root_path, relative);
  if (!fs.existsSync(absolute_path)) {
    return { found: false, receipt: null, absolute_path, relative };
  }
  return {
    found: true,
    receipt: YAML.parse(fs.readFileSync(absolute_path, 'utf8')),
    absolute_path,
    relative,
  };
}

export function validate_verifier_receipt_for_contract({
  root_path,
  contract_hash,
  specialist_result_hash = null,
  options = {},
}) {
  const loaded = load_verifier_receipt(root_path, options);
  const errors = [];
  if (!loaded.found) {
    errors.push('verifier receipt missing; delivery-verifier must run before completion claims');
    return { valid: false, errors, receipt: null };
  }
  const receipt = loaded.receipt;
  if (contract_hash && receipt.contract_hash && receipt.contract_hash !== contract_hash) {
    errors.push('verifier receipt contract_hash does not match active delegation contract');
  }
  if (receipt.readonly !== true) {
    errors.push('verifier receipt must record readonly: true');
  }
  if (receipt.status !== 'pass') {
    errors.push(`verifier receipt status is ${receipt.status}`);
  }
  if (specialist_result_hash
    && receipt.specialist_result_hash
    && receipt.specialist_result_hash !== specialist_result_hash) {
    errors.push('verifier receipt specialist_result_hash mismatch');
  }
  if (receipt.verifier_task_execution_id
    && receipt.specialist_task_execution_id
    && receipt.verifier_task_execution_id === receipt.specialist_task_execution_id) {
    errors.push('verifier cannot share specialist execution identity');
  }
  return { valid: errors.length === 0, errors, receipt };
}

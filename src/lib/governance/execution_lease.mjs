/**
 * Specialist execution leases bound to observed Task events + brief contract hashes.
 * Authority: DEC-007, NIST FIPS 180-4, JSON Schema 2020-12, OWASP Authorization.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import YAML from 'yaml';
import { validate_document } from '../schema/loader.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';

const DEFAULT_TTL_MS = 4 * 60 * 60 * 1000;

function sha256_object(value) {
  return `sha256:${crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex')}`;
}

function now_iso() {
  return new Date().toISOString();
}

export function leases_log_rel(layout) {
  if (layout?.is_split) return `${layout.machine_root}/runtime/execution-leases.jsonl`;
  return 'docs/delivery/runtime/execution-leases.jsonl';
}

export function active_lease_rel(layout) {
  if (layout?.is_split) return `${layout.machine_root}/runtime/active-lease.yaml`;
  return 'docs/delivery/runtime/active-lease.yaml';
}

export function active_leases_dir_rel(layout) {
  if (layout?.is_split) return `${layout.machine_root}/runtime/active-leases`;
  return 'docs/delivery/runtime/active-leases';
}

export function lease_reservations_dir_rel(layout) {
  if (layout?.is_split) return `${layout.machine_root}/runtime/lease-reservations`;
  return 'docs/delivery/runtime/lease-reservations';
}

function lease_file_name(lease_id) {
  return `${crypto.createHash('sha256').update(String(lease_id)).digest('hex')}.yaml`;
}

function active_lease_path(root_path, layout, lease_id) {
  return resolve_repo_path(
    root_path,
    `${active_leases_dir_rel(layout)}/${lease_file_name(lease_id)}`,
  );
}

function reservation_path(root_path, layout, lease_id) {
  return resolve_repo_path(
    root_path,
    `${lease_reservations_dir_rel(layout)}/${lease_file_name(lease_id)}`,
  );
}

function read_jsonl(absolute_path) {
  if (!fs.existsSync(absolute_path)) return [];
  return fs.readFileSync(absolute_path, 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => JSON.parse(line));
}

function append_jsonl(absolute_path, record) {
  fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
  fs.appendFileSync(absolute_path, `${JSON.stringify(record)}\n`);
}

export function canonical_lease_body(lease) {
  const {
    artifact_role,
    lease_id,
    status,
    contract_hash,
    specialist_id,
    phase_id,
    objective,
    task_execution_id,
    parent_session_ref,
    allowed_commands,
    allowed_path_globs,
    verifier_required,
    reserved_at = null,
    issued_at,
    activated_at = null,
    expires_at,
    revoked_at = null,
    nonce,
    auth_kind = 'correlation_evidence',
  } = lease;
  return {
    artifact_role,
    lease_id,
    status,
    contract_hash,
    specialist_id,
    phase_id,
    objective,
    task_execution_id,
    parent_session_ref,
    allowed_commands,
    allowed_path_globs,
    verifier_required,
    reserved_at,
    issued_at,
    activated_at,
    expires_at,
    revoked_at,
    nonce,
    auth_kind,
  };
}

export function issue_execution_lease({
  root_path,
  contract_hash,
  specialist_id,
  phase_id = null,
  objective,
  task_execution_id,
  parent_session_ref,
  allowed_commands,
  allowed_path_globs = ['docs/delivery/**', 'phases/**'],
  verifier_required = true,
  ttl_ms = DEFAULT_TTL_MS,
  options = {},
}) {
  if (!contract_hash?.startsWith('sha256:')) {
    return { ok: false, error: 'contract_hash must be sha256:...' };
  }
  if (!specialist_id || !task_execution_id || !parent_session_ref || !objective) {
    return { ok: false, error: 'specialist_id, task_execution_id, parent_session_ref, and objective are required' };
  }
  if (!Array.isArray(allowed_commands) || allowed_commands.length === 0) {
    return { ok: false, error: 'allowed_commands is required' };
  }

  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const issued_at = now_iso();
  const expires_at = new Date(Date.now() + ttl_ms).toISOString();
  const nonce = crypto.randomBytes(16).toString('hex');
  const lease_id = `LEASE-${Date.now()}-${nonce.slice(0, 8)}`;
  const body = {
    artifact_role: 'execution_lease',
    lease_id,
    status: 'active',
    contract_hash,
    specialist_id,
    phase_id,
    objective,
    task_execution_id: normalize_task_execution_id(task_execution_id),
    parent_session_ref,
    allowed_commands: [...new Set(allowed_commands)].sort(),
    allowed_path_globs: [...new Set(allowed_path_globs)].sort(),
    verifier_required: Boolean(verifier_required),
    reserved_at: null,
    issued_at,
    activated_at: issued_at,
    expires_at,
    revoked_at: null,
    nonce,
    auth_kind: 'correlation_evidence',
  };
  const digest = sha256_object(canonical_lease_body(body));
  const lease = { ...body, digest };

  const schema = validate_document('execution-lease.schema.json', lease);
  if (!schema.valid) {
    return { ok: false, error: schema.errors.join('; ') };
  }

  const log_path = resolve_repo_path(root_path, leases_log_rel(layout));
  append_jsonl(log_path, { event_type: 'lease_issue', at: issued_at, lease });
  const active_path = resolve_repo_path(root_path, active_lease_rel(layout));
  fs.mkdirSync(path.dirname(active_path), { recursive: true });
  fs.writeFileSync(active_path, YAML.stringify(lease));
  const scoped_active_path = active_lease_path(root_path, layout, lease.lease_id);
  fs.mkdirSync(path.dirname(scoped_active_path), { recursive: true });
  fs.writeFileSync(scoped_active_path, YAML.stringify(lease));

  return { ok: true, lease, log_path, active_path: scoped_active_path };
}

export function reserve_execution_lease({
  root_path,
  contract_hash,
  specialist_id,
  phase_id = null,
  objective,
  task_execution_id,
  parent_session_ref,
  allowed_commands,
  allowed_path_globs = ['docs/delivery/**', 'phases/**'],
  verifier_required = true,
  ttl_ms = DEFAULT_TTL_MS,
  options = {},
}) {
  if (!contract_hash?.startsWith('sha256:')) {
    return { ok: false, error: 'contract_hash must be sha256:...' };
  }
  if (!specialist_id || !task_execution_id || !parent_session_ref || !objective) {
    return { ok: false, error: 'specialist_id, task_execution_id, parent_session_ref, and objective are required' };
  }
  if (!Array.isArray(allowed_commands) || allowed_commands.length === 0) {
    return { ok: false, error: 'allowed_commands is required' };
  }

  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  revoke_stale_reservations({
    root_path,
    options: { ...options, layout },
    reason: 'expired_before_new_reservation',
  });
  const reserved_at = now_iso();
  const nonce = crypto.randomBytes(16).toString('hex');
  const lease_id = `LEASE-${Date.now()}-${nonce.slice(0, 8)}`;
  const body = {
    artifact_role: 'execution_lease',
    lease_id,
    status: 'reserved',
    contract_hash,
    specialist_id,
    phase_id,
    objective,
    task_execution_id: normalize_task_execution_id(task_execution_id),
    parent_session_ref,
    allowed_commands: [...new Set(allowed_commands)].sort(),
    allowed_path_globs: [...new Set(allowed_path_globs)].sort(),
    verifier_required: Boolean(verifier_required),
    reserved_at,
    issued_at: reserved_at,
    activated_at: null,
    expires_at: new Date(Date.now() + ttl_ms).toISOString(),
    revoked_at: null,
    nonce,
    auth_kind: 'correlation_evidence',
  };
  const lease = { ...body, digest: sha256_object(canonical_lease_body(body)) };
  const schema = validate_document('execution-lease.schema.json', lease);
  if (!schema.valid) return { ok: false, error: schema.errors.join('; ') };

  const absolute_path = reservation_path(root_path, layout, lease_id);
  fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
  fs.writeFileSync(absolute_path, YAML.stringify(lease));
  const log_path = resolve_repo_path(root_path, leases_log_rel(layout));
  append_jsonl(log_path, { event_type: 'lease_reserve', at: reserved_at, lease });
  return { ok: true, lease, reservation_path: absolute_path, log_path };
}

export function find_lease_reservation({
  root_path,
  lease_id = null,
  task_execution_id = null,
  options = {},
}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  if (lease_id) {
    const pending_path = reservation_path(root_path, layout, lease_id);
    if (fs.existsSync(pending_path)) {
      return {
        found: true,
        lease: YAML.parse(fs.readFileSync(pending_path, 'utf8')),
        absolute_path: pending_path,
        layout,
      };
    }
  }
  if (task_execution_id) {
    const reservations_dir = resolve_repo_path(root_path, lease_reservations_dir_rel(layout));
    if (fs.existsSync(reservations_dir)) {
      for (const entry of fs.readdirSync(reservations_dir)) {
        const candidate = path.join(reservations_dir, entry);
        try {
          const lease = YAML.parse(fs.readFileSync(candidate, 'utf8'));
          if (
            lease.status === 'reserved'
            && normalize_task_execution_id(lease.task_execution_id)
              === normalize_task_execution_id(task_execution_id)
          ) {
            return { found: true, lease, absolute_path: candidate, layout };
          }
        } catch {
          // Skip malformed reservation files; scoped paths remain authoritative.
        }
      }
    }
  }
  return { found: false, lease: null, absolute_path: null, layout };
}

export function revoke_stale_reservations({
  root_path,
  options = {},
  now = Date.now(),
  reason = 'stale_reservation_cleanup',
}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const reservations_dir = resolve_repo_path(root_path, lease_reservations_dir_rel(layout));
  if (!fs.existsSync(reservations_dir)) {
    return { ok: true, revoked: [] };
  }
  const revoked = [];
  for (const entry of fs.readdirSync(reservations_dir)) {
    const absolute_path = path.join(reservations_dir, entry);
    try {
      const lease = YAML.parse(fs.readFileSync(absolute_path, 'utf8'));
      if (lease.status !== 'reserved') continue;
      if (Date.parse(lease.expires_at) > now) continue;
      const result = revoke_execution_lease({
        root_path,
        lease_id: lease.lease_id,
        reason,
        options: { ...options, layout },
      });
      if (result.ok) revoked.push(lease.lease_id);
    } catch {
      // Ignore unreadable reservation files during cleanup.
    }
  }
  return { ok: true, revoked };
}

export function activate_execution_lease({
  root_path,
  lease_id,
  task_execution_id,
  parent_session_ref = null,
  options = {},
}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  let found = find_lease_reservation({
    root_path,
    lease_id,
    task_execution_id: null,
    options: { ...options, layout },
  });
  if (!found.found && task_execution_id) {
    found = find_lease_reservation({
      root_path,
      lease_id: null,
      task_execution_id,
      options: { ...options, layout },
    });
  }
  if (!found.found) {
    return { ok: false, error: `lease reservation ${lease_id || task_execution_id} not found` };
  }
  const pending_path = found.absolute_path;
  const pending = found.lease;
  if (pending.status !== 'reserved') {
    return { ok: false, error: `lease reservation status is ${pending.status}` };
  }
  if (normalize_task_execution_id(pending.task_execution_id)
    !== normalize_task_execution_id(task_execution_id)) {
    return { ok: false, error: 'reservation task_execution_id does not match activation task_execution_id' };
  }
  const resolved_lease_id = pending.lease_id;
  const pending_parent = String(pending.parent_session_ref || '');
  const provided_parent = String(parent_session_ref || '');
  const pending_is_cold = pending_parent.startsWith('cold-start:');
  const provided_is_cold = provided_parent.startsWith('cold-start:');
  if (
    provided_parent
    && pending_parent
    && !pending_is_cold
    && !provided_is_cold
    && pending_parent !== provided_parent
  ) {
    return { ok: false, error: 'reservation parent_session_ref does not match subagentStart session' };
  }
  if (Date.parse(pending.expires_at) <= Date.now()) {
    return { ok: false, error: 'lease reservation expired before subagentStart' };
  }

  const activated_at = now_iso();
  const resolved_parent = pending_is_cold && provided_parent && !provided_is_cold
    ? provided_parent
    : pending.parent_session_ref;
  const active = {
    ...pending,
    parent_session_ref: resolved_parent,
    status: 'active',
    activated_at,
  };
  active.digest = sha256_object(canonical_lease_body(active));
  const scoped_active_path = active_lease_path(root_path, layout, resolved_lease_id);
  fs.mkdirSync(path.dirname(scoped_active_path), { recursive: true });
  fs.writeFileSync(scoped_active_path, YAML.stringify(active));
  const latest_path = resolve_repo_path(root_path, active_lease_rel(layout));
  fs.mkdirSync(path.dirname(latest_path), { recursive: true });
  fs.writeFileSync(latest_path, YAML.stringify(active));
  fs.unlinkSync(pending_path);
  const log_path = resolve_repo_path(root_path, leases_log_rel(layout));
  append_jsonl(log_path, {
    event_type: 'lease_activate',
    at: activated_at,
    lease_id: resolved_lease_id,
    task_execution_id: active.task_execution_id,
    digest: active.digest,
  });
  return { ok: true, lease: active, active_path: scoped_active_path, log_path };
}

export function load_active_lease(root_path, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  let active_path = options.lease_id
    ? active_lease_path(root_path, layout, options.lease_id)
    : resolve_repo_path(root_path, active_lease_rel(layout));
  if (!fs.existsSync(active_path) && options.task_execution_id) {
    const active_dir = resolve_repo_path(root_path, active_leases_dir_rel(layout));
    if (fs.existsSync(active_dir)) {
      const match = fs.readdirSync(active_dir)
        .map((entry) => path.join(active_dir, entry))
        .find((candidate) => {
          try {
            const lease = YAML.parse(fs.readFileSync(candidate, 'utf8'));
            return normalize_task_execution_id(lease.task_execution_id)
              === normalize_task_execution_id(options.task_execution_id);
          } catch {
            return false;
          }
        });
      if (match) active_path = match;
    }
  }
  if (!fs.existsSync(active_path)) {
    return { found: false, lease: null, absolute_path: active_path };
  }
  const lease = YAML.parse(fs.readFileSync(active_path, 'utf8'));
  return { found: true, lease, absolute_path: active_path, layout };
}

export function normalize_task_execution_id(value) {
  return String(value || '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function refresh_lease_status(lease, now = Date.now()) {
  if (!lease) return { lease: null, status: 'missing' };
  if (lease.status === 'revoked' || lease.status === 'consumed' || lease.status === 'suspended') {
    return { lease, status: lease.status };
  }
  if (Date.parse(lease.expires_at) <= now) {
    return { lease: { ...lease, status: 'expired' }, status: 'expired' };
  }
  return { lease, status: lease.status || 'active' };
}

function persist_lease_transition({
  root_path,
  loaded,
  next_status,
  event_type,
  reason,
  options = {},
}) {
  const transitioned = {
    ...loaded.lease,
    status: next_status,
    revoked_at: ['revoked', 'consumed', 'suspended'].includes(next_status)
      ? now_iso()
      : loaded.lease.revoked_at || null,
  };
  transitioned.digest = sha256_object(canonical_lease_body(transitioned));
  fs.writeFileSync(loaded.absolute_path, YAML.stringify(transitioned));
  const latest_path = resolve_repo_path(
    root_path,
    active_lease_rel(loaded.layout || detect_layout_from_disk(root_path, options.config ?? null)),
  );
  if (fs.existsSync(latest_path)) {
    try {
      const latest = YAML.parse(fs.readFileSync(latest_path, 'utf8'));
      if (latest.lease_id === transitioned.lease_id) {
        fs.writeFileSync(latest_path, YAML.stringify(transitioned));
      }
    } catch {
      // The scoped lease remains authoritative if the compatibility pointer is malformed.
    }
  }
  const layout = loaded.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const log_path = resolve_repo_path(root_path, leases_log_rel(layout));
  append_jsonl(log_path, {
    event_type,
    at: now_iso(),
    lease_id: transitioned.lease_id,
    reason,
    digest: transitioned.digest,
    task_execution_id: transitioned.task_execution_id,
  });
  return { ok: true, lease: transitioned };
}

export function consume_execution_lease({
  root_path,
  lease_id = null,
  task_execution_id = null,
  reason = 'subagent_stop',
  options = {},
}) {
  const loaded = load_active_lease(root_path, {
    ...options,
    lease_id,
    task_execution_id,
  });
  if (!loaded.found) {
    return { ok: false, error: 'no active lease to consume' };
  }
  if (lease_id && loaded.lease.lease_id !== lease_id) {
    return { ok: false, error: `active lease ${loaded.lease.lease_id} does not match ${lease_id}` };
  }
  let consume_reason = reason;
  if (task_execution_id) {
    const expected = normalize_task_execution_id(loaded.lease.task_execution_id);
    const actual = normalize_task_execution_id(task_execution_id);
    if (expected !== actual) {
      // Still consume so parents cannot reuse a finished specialist identity.
      consume_reason = `${reason}:task_id_mismatch`;
    }
  }
  return persist_lease_transition({
    root_path,
    loaded,
    next_status: 'consumed',
    event_type: 'lease_consume',
    reason: consume_reason,
    options,
  });
}

export function suspend_execution_lease({
  root_path,
  lease_id = null,
  reason = 'awaiting_resume',
  options = {},
}) {
  const loaded = load_active_lease(root_path, { ...options, lease_id });
  if (!loaded.found) {
    return { ok: false, error: 'no active lease to suspend' };
  }
  if (lease_id && loaded.lease.lease_id !== lease_id) {
    return { ok: false, error: `active lease ${loaded.lease.lease_id} does not match ${lease_id}` };
  }
  return persist_lease_transition({
    root_path,
    loaded,
    next_status: 'suspended',
    event_type: 'lease_suspend',
    reason,
    options,
  });
}

export function revoke_execution_lease({
  root_path,
  lease_id,
  reason = 'revoked',
  options = {},
}) {
  let loaded = load_active_lease(root_path, { ...options, lease_id });
  if (!loaded.found) {
    const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
    const pending_path = reservation_path(root_path, layout, lease_id);
    if (fs.existsSync(pending_path)) {
      loaded = {
        found: true,
        lease: YAML.parse(fs.readFileSync(pending_path, 'utf8')),
        absolute_path: pending_path,
        layout,
      };
    }
  }
  if (!loaded.found || loaded.lease.lease_id !== lease_id) {
    return { ok: false, error: `active lease ${lease_id} not found` };
  }
  return persist_lease_transition({
    root_path,
    loaded,
    next_status: 'revoked',
    event_type: 'lease_revoke',
    reason,
    options,
  });
}

export function validate_lease_for_command({
  lease,
  command_name,
  contract_hash,
  specialist_id = null,
  task_execution_id = null,
  target_paths = [],
  now = Date.now(),
}) {
  const errors = [];
  if (!lease) {
    return { valid: false, errors: ['active execution lease is required for agent mutations'] };
  }
  const refreshed = refresh_lease_status(lease, now);
  if (refreshed.status !== 'active') {
    errors.push(`execution lease status is ${refreshed.status}`);
  }
  if (contract_hash && lease.contract_hash !== contract_hash) {
    errors.push('execution lease contract_hash does not match active brief contract');
  }
  if (specialist_id && lease.specialist_id !== specialist_id) {
    errors.push(`execution lease specialist_id ${lease.specialist_id} does not match ${specialist_id}`);
  }
  if (!task_execution_id) {
    errors.push('DELIVERY_OS_TASK_EXECUTION_ID is required and must match the active lease');
  } else if (
    normalize_task_execution_id(lease.task_execution_id)
    !== normalize_task_execution_id(task_execution_id)
  ) {
    errors.push('execution lease task_execution_id does not match the live specialist task identity');
  }
  if (!Array.isArray(lease.allowed_commands) || !lease.allowed_commands.includes(command_name)) {
    errors.push(`command ${command_name} is not allowed by the execution lease`);
  }
  const expected_digest = sha256_object(canonical_lease_body(lease));
  if (lease.digest !== expected_digest) {
    errors.push('execution lease digest mismatch');
  }
  for (const target_path of target_paths || []) {
    if (!path_allowed_by_globs(target_path, lease.allowed_path_globs || [])) {
      errors.push(`path ${target_path} is outside lease allowed_path_globs`);
    }
  }
  return { valid: errors.length === 0, errors, lease: refreshed.lease };
}

export function path_allowed_by_globs(target_path, globs) {
  const normalized = String(target_path || '').replace(/\\/g, '/').replace(/^\.\//, '');
  for (const glob of globs || []) {
    if (glob.endsWith('/**')) {
      const prefix = glob.slice(0, -3);
      if (normalized === prefix || normalized.startsWith(`${prefix}/`)) return true;
      continue;
    }
    if (glob.endsWith('/*')) {
      const prefix = glob.slice(0, -2);
      if (normalized.startsWith(`${prefix}/`) && !normalized.slice(prefix.length + 1).includes('/')) {
        return true;
      }
      continue;
    }
    if (normalized === glob) return true;
  }
  return false;
}

export function list_execution_leases(root_path, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const log_path = resolve_repo_path(root_path, leases_log_rel(layout));
  return read_jsonl(log_path);
}

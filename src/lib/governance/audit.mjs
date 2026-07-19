import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import YAML from 'yaml';
import { mkdirp } from '../utils/fs.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';

export function audit_log_path(repo_root, config = null) {
  const layout = detect_layout_from_disk(repo_root, config);
  return path.join(repo_root, layout.audit_events_rel);
}

function sha256_hex(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function audit_migration_root(repo_root) {
  const layout = detect_layout_from_disk(repo_root, null);
  const parent = layout.is_split
    ? path.join(repo_root, layout.machine_root, 'audit', 'immutable')
    : path.join(repo_root, 'docs', 'delivery', 'audit', 'immutable');
  return path.join(parent, 'legacy-audit-chain-migration');
}

function canonical_digest(record) {
  const { record_digest: _ignored, ...digest_body } = record;
  return `sha256:${sha256_hex(JSON.stringify(digest_body))}`;
}

function historical_segment_requires_anchor(events) {
  if (!events.length) return false;
  const existing_anchor = [...events].reverse().find((event) => (
    event.action === 'audit_legacy_segment_anchor'
  ));
  if (existing_anchor) {
    const anchor_index = events.indexOf(existing_anchor);
    return events.slice(anchor_index).some((event, index, segment) => (
      event.record_digest !== canonical_digest(event)
        || (index > 0
          && event.previous_record_digest !== segment[index - 1].record_digest)
    ));
  }
  return events.some((event) => !event.record_digest)
    || events.some((event, index) => (
      index > 0
        && event.record_digest
        && events[index - 1].record_digest
        && event.previous_record_digest !== events[index - 1].record_digest
    ));
}

function create_migration_anchor(repo_root, events, log_content) {
  const migration_root = audit_migration_root(repo_root);
  const layout = detect_layout_from_disk(repo_root, null);
  const local_runtime_root = layout.is_split
    ? path.join(repo_root, layout.machine_root, 'runtime', 'cursor-audit')
    : path.join(repo_root, 'docs', 'delivery', 'runtime', 'cursor-audit');
  const key_path = path.join(local_runtime_root, 'keys', 'audit-migration-ed25519.pem');
  const manifest_path = path.join(migration_root, 'manifest.yaml');
  mkdirp(migration_root);
  mkdirp(path.dirname(key_path));
  let private_key;
  let public_key;
  if (fs.existsSync(key_path)) {
    private_key = crypto.createPrivateKey(fs.readFileSync(key_path));
    public_key = crypto.createPublicKey(private_key);
  } else {
    const generated = crypto.generateKeyPairSync('ed25519');
    private_key = generated.privateKey;
    public_key = generated.publicKey;
    fs.writeFileSync(
      key_path,
      private_key.export({ type: 'pkcs8', format: 'pem' }),
      { mode: 0o600 },
    );
  }
  const historical_digest = `sha256:${sha256_hex(log_content)}`;
  const signature = crypto.sign(
    null,
    Buffer.from(historical_digest),
    private_key,
  ).toString('base64');
  const manifest = {
    artifact_role: 'audit_legacy_segment_migration',
    generated_at: new Date().toISOString(),
    historical_record_count: events.length,
    historical_segment_digest: historical_digest,
    signature_algorithm: 'ed25519',
    signature,
    public_key_pem: public_key.export({ type: 'spki', format: 'pem' }),
    assurance: 'local_signature_tamper_evident_not_external_anchor',
    migration_rule: 'Records before this anchor remain immutable historical evidence and are not represented as originally chained.',
  };
  const manifest_digest = `sha256:${sha256_hex(YAML.stringify(manifest))}`;
  fs.writeFileSync(manifest_path, YAML.stringify({ ...manifest, manifest_digest }));
  return {
    action: 'audit_legacy_segment_anchor',
    actor: 'delivery-os',
    ref: historical_digest,
    historical_record_count: events.length,
    historical_segment_digest: historical_digest,
    migration_manifest: path.relative(repo_root, manifest_path).replaceAll(path.sep, '/'),
    migration_manifest_digest: manifest_digest,
    tamper_assurance: 'tamper_evident',
  };
}

function build_canonical_record(event, sequence_number, previous_record_digest = null) {
  const record = {
    ...event,
    schema_version: 1,
    id: event.id || `AUD-${Date.now()}-${sequence_number}`,
    timestamp: event.timestamp || new Date().toISOString(),
    sequence_number,
    previous_record_digest,
    execution_mode: event.execution_mode || process.env.DELIVERY_OS_EXECUTION_MODE || null,
    contract_hash: event.contract_hash || null,
    specialist_run_ref: event.specialist_run_ref || null,
    verifier_run_ref: event.verifier_run_ref || null,
  };
  record.record_digest = canonical_digest(record);
  return record;
}

export function append_audit_event(repo_root, event) {
  const log_path = audit_log_path(repo_root);
  mkdirp(path.dirname(log_path));
  const prior_events = read_audit_events(repo_root);
  let previous = prior_events.at(-1) || null;
  if (historical_segment_requires_anchor(prior_events)) {
    const log_content = fs.existsSync(log_path) ? fs.readFileSync(log_path, 'utf8') : '';
    const anchor_body = create_migration_anchor(repo_root, prior_events, log_content);
    const anchor = build_canonical_record(
      anchor_body,
      Number(previous?.sequence_number || prior_events.length) + 1,
      null,
    );
    fs.appendFileSync(log_path, `${JSON.stringify(anchor)}\n`);
    previous = anchor;
  }
  const sequence_number = Number(previous?.sequence_number || prior_events.length) + 1;
  const record = build_canonical_record(
    event,
    sequence_number,
    previous?.record_digest || null,
  );
  fs.appendFileSync(log_path, `${JSON.stringify(record)}\n`);
  return record;
}

export function read_audit_events(repo_root) {
  const log_path = audit_log_path(repo_root);
  if (!fs.existsSync(log_path)) return [];
  return fs.readFileSync(log_path, 'utf8')
    .split('\n')
    .filter(Boolean)
    .map((line) => JSON.parse(line));
}

export function find_audit_events(events, { action, ref } = {}) {
  return events.filter((event) => {
    if (action && event.action !== action) return false;
    if (ref && event.ref !== ref) return false;
    return true;
  });
}

export function validate_audit_chain(repo_root) {
  const errors = [];
  const events = read_audit_events(repo_root);
  const anchor_index = events.findLastIndex((event) => (
    event.action === 'audit_legacy_segment_anchor'
  ));
  const canonical_events = anchor_index >= 0 ? events.slice(anchor_index) : events;
  if (events.length && anchor_index < 0 && events.some((event) => !event.record_digest)) {
    errors.push('audit contains an unanchored legacy segment');
    return errors;
  }
  let previous_digest = null;
  let expected_sequence = canonical_events[0]?.sequence_number || null;
  for (const event of canonical_events) {
    if (!event.record_digest) {
      errors.push(`canonical audit record lacks digest: ${event.id || event.event_type || 'unknown'}`);
      continue;
    }
    if (event.sequence_number !== expected_sequence) {
      errors.push(`audit sequence gap: expected ${expected_sequence}, found ${event.sequence_number}`);
    }
    if ((event.previous_record_digest || null) !== previous_digest) {
      errors.push(`audit chain break at ${event.id}: previous_record_digest mismatch`);
    }
    if (canonical_digest(event) !== event.record_digest) {
      errors.push(`audit record digest mismatch for ${event.id}`);
    }
    previous_digest = event.record_digest;
    expected_sequence = Number(event.sequence_number) + 1;
  }
  return errors;
}

export function validate_audit_coverage(progress, repo_root) {
  const errors = [];
  const events = read_audit_events(repo_root);
  errors.push(...validate_audit_chain(repo_root));
  for (const approval of progress.approvals || []) {
    const matches = find_audit_events(events, { action: 'approve', ref: approval.id });
    if (!matches.length) errors.push(`missing audit event for approval ${approval.id}`);
  }
  for (const invalidation of progress.invalidations || []) {
    const create_matches = find_audit_events(events, { ref: invalidation.id })
      .filter((event) => event.action === 'invalidate' || event.action === 'invalidate_from_phase');
    if (!create_matches.length) errors.push(`missing audit event for invalidation ${invalidation.id}`);
    if (invalidation.resolved) {
      const resolve_matches = find_audit_events(events, { action: 'invalidate_resolve', ref: invalidation.id });
      if (!resolve_matches.length) errors.push(`missing audit event for invalidation resolve ${invalidation.id}`);
    }
  }
  return errors;
}

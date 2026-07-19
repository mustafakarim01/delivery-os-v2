import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import YAML from 'yaml';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { validate_document } from '../schema/loader.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';

const DEFAULT_BLOB_THRESHOLD = 64 * 1024;
const DEFAULT_LOCK_TIMEOUT_MS = 5000;
const metadata_only_keys = new Set([
  'conversation_id',
  'generation_id',
  'hook_event_name',
  'runtime_kind',
  'model',
  'model_id',
  'model_params',
  'workspace_roots',
  'tool_name',
  'tool_use_id',
  'status',
  'cursor_version',
]);
const SECRET_KEY_PATTERN = /(?:authorization|cookie|password|passwd|secret|token|api[_-]?key|private[_-]?key|client[_-]?secret|access[_-]?key)/i;
const SECRET_VALUE_PATTERNS = [
  /\bBearer\s+[A-Za-z0-9._~+/-]+=*/gi,
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----[\s\S]*?-----END (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/g,
  /\b(?:sk|pk)_(?:live|test)_[A-Za-z0-9_-]{12,}\b/g,
  /\bgh[opusr]_[A-Za-z0-9]{20,}\b/g,
  /(["']?(?:password|passwd|secret|token|api[_-]?key)["']?\s*[:=]\s*)[^\s,;]+/gi,
];

function sha256(value) {
  return `sha256:${crypto.createHash('sha256').update(value).digest('hex')}`;
}

function stable_json(value) {
  if (Array.isArray(value)) return `[${value.map(stable_json).join(',')}]`;
  if (value && typeof value === 'object') {
    return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stable_json(value[key])}`).join(',')}}`;
  }
  return JSON.stringify(value);
}

function safe_segment(value) {
  return String(value || 'unknown')
    .replace(/[^A-Za-z0-9._-]+/g, '_')
    .slice(0, 180) || 'unknown';
}

export function cursor_audit_paths(root_path, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const machine_root = layout.is_split ? layout.machine_root : 'docs/delivery';
  const raw_rel = `${machine_root}/runtime/cursor-audit`;
  const manifests_rel = `${machine_root}/audit/cursor-sessions`;
  return {
    layout,
    root_abs: fs.realpathSync(root_path),
    raw_rel,
    manifests_rel,
    raw_abs: resolve_repo_path(root_path, raw_rel),
    manifests_abs: resolve_repo_path(root_path, manifests_rel),
  };
}

function redact_string(value, custom_patterns = []) {
  let output = value;
  let count = 0;
  for (const pattern of [...SECRET_VALUE_PATTERNS, ...custom_patterns]) {
    output = output.replace(pattern, (match, prefix = '') => {
      count += 1;
      return prefix ? `${prefix}[REDACTED]` : '[REDACTED]';
    });
  }
  return { value: output, count };
}

export function redact_cursor_payload(value, options = {}, key_name = '') {
  if (SECRET_KEY_PATTERN.test(key_name)) {
    return { value: '[REDACTED]', redaction_count: 1 };
  }
  if (typeof value === 'string') {
    const custom_patterns = (options.custom_patterns || []).map((pattern) => (
      pattern instanceof RegExp ? pattern : new RegExp(pattern, 'gi')
    ));
    const redacted = redact_string(value, custom_patterns);
    return { value: redacted.value, redaction_count: redacted.count };
  }
  if (Array.isArray(value)) {
    let redaction_count = 0;
    const next = value.map((entry) => {
      const result = redact_cursor_payload(entry, options);
      redaction_count += result.redaction_count;
      return result.value;
    });
    return { value: next, redaction_count };
  }
  if (value && typeof value === 'object') {
    let redaction_count = 0;
    const next = {};
    for (const [key, entry] of Object.entries(value)) {
      const result = redact_cursor_payload(entry, options, key);
      redaction_count += result.redaction_count;
      next[key] = result.value;
    }
    return { value: next, redaction_count };
  }
  return { value, redaction_count: 0 };
}

export function cursor_audit_payload(input, capture_content = 'full_local') {
  if (capture_content !== 'metadata_only') return input;
  return Object.fromEntries(
    Object.entries(input).filter(([key]) => metadata_only_keys.has(key)),
  );
}

function write_blob(raw_abs, content, content_type) {
  const content_buffer = Buffer.isBuffer(content) ? content : Buffer.from(String(content));
  const digest = sha256(content_buffer);
  const file_name = `${digest.slice('sha256:'.length)}.gz`;
  const blob_path = path.join(raw_abs, 'blobs', file_name);
  if (!fs.existsSync(blob_path)) {
    fs.mkdirSync(path.dirname(blob_path), { recursive: true, mode: 0o700 });
    const temp_path = `${blob_path}.${process.pid}.tmp`;
    fs.writeFileSync(temp_path, zlib.gzipSync(content_buffer), { mode: 0o600 });
    fs.renameSync(temp_path, blob_path);
  }
  return {
    artifact_role: 'cursor_audit_blob',
    digest,
    encoding: 'gzip',
    content_type,
    byte_length: content_buffer.length,
    relative_path: path.relative(raw_abs, blob_path).replaceAll(path.sep, '/'),
  };
}

function externalize_large_values(value, raw_abs, threshold, depth = 0) {
  if (typeof value === 'string' && Buffer.byteLength(value) > threshold) {
    return write_blob(raw_abs, value, 'text/plain');
  }
  if (Array.isArray(value)) {
    return value.map((entry) => externalize_large_values(entry, raw_abs, threshold, depth + 1));
  }
  if (value && typeof value === 'object') {
    const serialized = stable_json(value);
    if (depth > 0 && Buffer.byteLength(serialized) > threshold * 4) {
      return write_blob(raw_abs, serialized, 'application/json');
    }
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [
        key,
        externalize_large_values(entry, raw_abs, threshold, depth + 1),
      ]),
    );
  }
  return value;
}

function acquire_lock(lock_path, timeout_ms = DEFAULT_LOCK_TIMEOUT_MS) {
  fs.mkdirSync(path.dirname(lock_path), { recursive: true, mode: 0o700 });
  const started_at = Date.now();
  while (Date.now() - started_at < timeout_ms) {
    try {
      const descriptor = fs.openSync(lock_path, 'wx', 0o600);
      fs.writeFileSync(descriptor, `${process.pid}\n${new Date().toISOString()}\n`);
      return descriptor;
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
      try {
        const stat = fs.statSync(lock_path);
        if (Date.now() - stat.mtimeMs > timeout_ms * 2) fs.unlinkSync(lock_path);
      } catch {
        // Another process may have released the lock between stat and unlink.
      }
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 20);
    }
  }
  throw new Error(`cursor audit lock timeout: ${lock_path}`);
}

function release_lock(lock_path, descriptor) {
  try {
    fs.closeSync(descriptor);
  } finally {
    try {
      fs.unlinkSync(lock_path);
    } catch {
      // A stale-lock cleanup may already have removed it.
    }
  }
}

function read_events(ledger_path) {
  if (!fs.existsSync(ledger_path)) return [];
  return fs.readFileSync(ledger_path, 'utf8')
    .split('\n')
    .filter(Boolean)
    .map((line) => JSON.parse(line));
}

function runtime_kind(input) {
  const explicit = String(
    input.runtime_kind
      || process.env.DELIVERY_OS_RUNTIME_MODE
      || '',
  ).toLowerCase();
  if (explicit.includes('cloud')) return 'cloud';
  if (explicit.includes('acp')) return 'acp';
  if (explicit.includes('cli')) return 'cli';
  if (explicit.includes('remote') || process.env.CURSOR_CODE_REMOTE === 'true') return 'remote';
  if (explicit.includes('desktop') || input.session_id || input.conversation_id) return 'desktop';
  return 'unknown';
}

function session_identity(input) {
  return String(
    input.conversation_id
      || input.session_id
      || input.parent_conversation_id
      || input.generation_id
      || `workspace-${sha256((input.workspace_roots || []).join('|')).slice(7, 19)}`,
  );
}

function git_state(root_path) {
  const result = spawnSync('git', ['status', '--porcelain=v1', '-z'], {
    cwd: root_path,
    encoding: 'utf8',
  });
  if (result.status !== 0) {
    return { available: false, error: String(result.stderr || 'git status failed').trim() };
  }
  const entries = String(result.stdout || '').split('\0').filter(Boolean);
  return {
    available: true,
    digest: sha256(entries.sort().join('\0')),
    changed_files: entries.map((entry) => entry.slice(3)).sort(),
  };
}

function transcript_snapshot(input, paths, options) {
  const transcript_path = Object.prototype.hasOwnProperty.call(input, 'transcript_path')
    ? input.transcript_path
    : (process.env.CURSOR_TRANSCRIPT_PATH || null);
  if (!transcript_path) return { status: 'unavailable', reason: 'transcript_path_null' };
  if (!options.capture_transcripts) return { status: 'disabled_by_policy', source_path: transcript_path };
  try {
    const resolved_transcript_path = fs.realpathSync(transcript_path);
    const relative_path = path.relative(paths.root_abs, resolved_transcript_path);
    if (relative_path.startsWith('..') || path.isAbsolute(relative_path)) {
      return {
        status: 'blocked_by_policy',
        source_path: transcript_path,
        reason: 'transcript_path_outside_project',
      };
    }
    const raw = fs.readFileSync(resolved_transcript_path, 'utf8');
    const redacted = redact_cursor_payload(raw, options.redaction || {});
    const blob = write_blob(paths.raw_abs, redacted.value, 'application/x-ndjson');
    return {
      status: 'captured',
      source_path: transcript_path,
      blob,
      redaction_count: redacted.redaction_count,
    };
  } catch (error) {
    return {
      status: 'unavailable',
      source_path: transcript_path,
      reason: error.code || error.message,
    };
  }
}

export function append_cursor_audit_event(root_path, input, options = {}) {
  const paths = cursor_audit_paths(root_path, options);
  fs.mkdirSync(paths.raw_abs, { recursive: true, mode: 0o700 });
  const conversation_id = session_identity(input);
  const session_name = safe_segment(conversation_id);
  const sessions_dir = path.join(paths.raw_abs, 'sessions');
  const ledger_path = path.join(sessions_dir, `${session_name}.jsonl`);
  const lock_path = path.join(paths.raw_abs, 'locks', `${session_name}.lock`);
  const lock_descriptor = acquire_lock(lock_path, options.lock_timeout_ms);
  try {
    const events = read_events(ledger_path);
    const prior = events.at(-1) || null;
    const captured_input = cursor_audit_payload(input, options.capture_content);
    const redacted = redact_cursor_payload(captured_input, options.redaction || {});
    const hook_event_name = String(input.hook_event_name || options.event_name || 'unknown');
    const git_snapshot = git_state(root_path);
    const changed_files = Array.isArray(git_snapshot.changed_files)
      ? git_snapshot.changed_files
      : [];
    const retained_git_state = options.capture_content === 'metadata_only'
      ? {
        branch: git_snapshot.branch,
        head: git_snapshot.head,
        dirty: git_snapshot.dirty,
        changed_file_count: changed_files.length,
        changed_files_digest: sha256(stable_json(changed_files)),
      }
      : git_snapshot;
    const evidence_payload = ['sessionStart', 'stop', 'sessionEnd'].includes(hook_event_name)
      ? { ...redacted.value, delivery_os_git_state: retained_git_state }
      : redacted.value;
    const payload = externalize_large_values(
      evidence_payload,
      paths.raw_abs,
      options.blob_threshold_bytes || DEFAULT_BLOB_THRESHOLD,
    );
    const observed_at = new Date().toISOString();
    const should_snapshot = ['afterAgentResponse', 'stop', 'sessionEnd'].includes(hook_event_name);
    const transcript = should_snapshot
      ? transcript_snapshot(input, paths, {
        ...options,
        capture_transcripts: options.capture_transcripts !== false,
      })
      : null;
    const body = {
      schema_version: 1,
      event_id: `CAE-${Date.now()}-${crypto.randomBytes(6).toString('hex')}`,
      observed_at,
      sequence_number: (prior?.sequence_number || 0) + 1,
      conversation_id,
      generation_id: input.generation_id || null,
      hook_event_name,
      runtime_kind: runtime_kind(input),
      model: input.model || null,
      model_id: input.model_id || null,
      model_params: Array.isArray(input.model_params) ? input.model_params : [],
      cursor_version: input.cursor_version || process.env.CURSOR_VERSION || null,
      user_email: options.capture_content === 'metadata_only'
        ? null
        : (input.user_email || process.env.CURSOR_USER_EMAIL || null),
      workspace_roots: options.capture_content === 'metadata_only'
        ? []
        : (input.workspace_roots || [root_path]),
      payload,
      payload_digest: sha256(stable_json(payload)),
      previous_record_digest: prior?.record_digest || null,
      transcript,
      redaction_count: redacted.redaction_count + (transcript?.redaction_count || 0),
    };
    const record_digest = sha256(stable_json(body));
    const record = { ...body, record_digest };
    const schema = validate_document('cursor-audit-event.schema.json', record);
    if (!schema.valid) throw new Error(schema.errors.join('; '));
    fs.mkdirSync(sessions_dir, { recursive: true, mode: 0o700 });
    const descriptor = fs.openSync(ledger_path, 'a', 0o600);
    try {
      fs.writeSync(descriptor, `${JSON.stringify(record)}\n`);
      fs.fsyncSync(descriptor);
    } finally {
      fs.closeSync(descriptor);
    }
    return { ok: true, record, ledger_path, paths };
  } finally {
    release_lock(lock_path, lock_descriptor);
  }
}

export function load_cursor_audit_session(root_path, conversation_id, options = {}) {
  const paths = cursor_audit_paths(root_path, options);
  const ledger_path = path.join(
    paths.raw_abs,
    'sessions',
    `${safe_segment(conversation_id)}.jsonl`,
  );
  return { events: read_events(ledger_path), ledger_path, paths };
}

export function list_cursor_audit_sessions(root_path, options = {}) {
  const paths = cursor_audit_paths(root_path, options);
  const sessions_dir = path.join(paths.raw_abs, 'sessions');
  if (!fs.existsSync(sessions_dir)) return [];
  return fs.readdirSync(sessions_dir)
    .filter((entry) => entry.endsWith('.jsonl'))
    .map((entry) => {
      const ledger_path = path.join(sessions_dir, entry);
      const events = read_events(ledger_path);
      return {
        conversation_id: events[0]?.conversation_id || entry.replace(/\.jsonl$/, ''),
        ledger_path,
        event_count: events.length,
        last_event_at: events.at(-1)?.observed_at || null,
        terminal_digest: events.at(-1)?.record_digest || null,
      };
    })
    .sort((left, right) => String(right.last_event_at).localeCompare(String(left.last_event_at)));
}

export function verify_cursor_audit_chain(events) {
  const errors = [];
  let previous_digest = null;
  for (let index = 0; index < events.length; index += 1) {
    const event = events[index];
    if (event.sequence_number !== index + 1) {
      errors.push(`sequence gap at ${event.event_id}: expected ${index + 1}`);
    }
    if ((event.previous_record_digest || null) !== previous_digest) {
      errors.push(`chain break at ${event.event_id}: previous digest mismatch`);
    }
    const { record_digest, ...body } = event;
    if (sha256(stable_json(body)) !== record_digest) {
      errors.push(`record digest mismatch at ${event.event_id}`);
    }
    if (sha256(stable_json(event.payload)) !== event.payload_digest) {
      errors.push(`payload digest mismatch at ${event.event_id}`);
    }
    const schema = validate_document('cursor-audit-event.schema.json', event);
    if (!schema.valid) errors.push(...schema.errors.map((error) => `${event.event_id}: ${error}`));
    previous_digest = event.record_digest || null;
  }
  return { valid: errors.length === 0, errors, terminal_digest: previous_digest };
}

export function write_cursor_audit_manifest(root_path, manifest, options = {}) {
  const paths = cursor_audit_paths(root_path, options);
  const schema = validate_document('cursor-audit-session.schema.json', manifest);
  if (!schema.valid) return { ok: false, errors: schema.errors };
  fs.mkdirSync(paths.manifests_abs, { recursive: true });
  const manifest_path = path.join(
    paths.manifests_abs,
    `${safe_segment(manifest.conversation_id)}.yaml`,
  );
  const temp_path = `${manifest_path}.${process.pid}.tmp`;
  fs.writeFileSync(temp_path, YAML.stringify(manifest), { mode: 0o600 });
  fs.renameSync(temp_path, manifest_path);
  return { ok: true, manifest_path };
}

export function purge_cursor_audit(root_path, before_date, options = {}) {
  const cutoff = Date.parse(before_date);
  if (!Number.isFinite(cutoff)) throw new Error(`invalid purge date: ${before_date}`);
  const paths = cursor_audit_paths(root_path, options);
  const removed = [];
  for (const session of list_cursor_audit_sessions(root_path, options)) {
    if (!session.last_event_at || Date.parse(session.last_event_at) >= cutoff) continue;
    fs.unlinkSync(session.ledger_path);
    removed.push(session.conversation_id);
  }
  return { ok: true, removed, host: os.hostname() };
}

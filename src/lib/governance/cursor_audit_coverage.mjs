import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import zlib from 'node:zlib';
import {
  list_cursor_audit_sessions,
  load_cursor_audit_session,
  verify_cursor_audit_chain,
  write_cursor_audit_manifest,
} from './cursor_audit.mjs';
import { append_audit_event, read_audit_events } from './audit.mjs';

const RUNTIME_CONTRACTS = {
  desktop: {
    required_any: [['sessionStart'], ['stop', 'sessionEnd']],
    blind_spots: [
      'Desktop AskQuestion/HITL has no separately documented hook event.',
      'Local hash chains are tamper-evident, not tamper-proof without an external anchor.',
    ],
  },
  cli: {
    required_any: [['sessionStart'], ['stop', 'sessionEnd']],
    blind_spots: [
      'Client-specific ACP rendering and transport internals are not exposed by Cursor hooks.',
      'Local hash chains are tamper-evident, not tamper-proof without an external anchor.',
    ],
  },
  acp: {
    required_any: [['stop', 'sessionEnd']],
    blind_spots: [
      'ACP client UI behavior outside cursor/ask_question is not exposed by Cursor hooks.',
      'Local hash chains are tamper-evident, not tamper-proof without an external anchor.',
    ],
  },
  cloud: {
    required_any: [['stop']],
    blind_spots: [
      'Cloud Agents can perform early read-only work before hooks load.',
      'Cloud Agents do not expose sessionStart, sessionEnd, MCP, Tab, or workspaceOpen hooks.',
      'Local hash chains are tamper-evident, not tamper-proof without an external anchor.',
    ],
  },
  remote: {
    required_any: [['sessionStart'], ['stop', 'sessionEnd']],
    blind_spots: [
      'Remote-host activity outside the Cursor hook process is not observable.',
      'Local hash chains are tamper-evident, not tamper-proof without an external anchor.',
    ],
  },
  unknown: {
    required_any: [['stop', 'sessionEnd']],
    blind_spots: [
      'Runtime was not identified, so expected hook coverage cannot be proven.',
      'Local hash chains are tamper-evident, not tamper-proof without an external anchor.',
    ],
  },
};

const PAIR_DEFINITIONS = [
  ['preToolUse', ['postToolUse', 'postToolUseFailure'], 'tool'],
  ['beforeShellExecution', ['afterShellExecution'], 'shell'],
  ['beforeMCPExecution', ['afterMCPExecution'], 'mcp'],
  ['subagentStart', ['subagentStop'], 'subagent'],
];

function stable_operation_id(event) {
  const payload = event.payload || {};
  const value = payload.tool_use_id
    || payload.tool_call_id
    || payload.call_id
    || payload.subagent_id
    || payload.task_execution_id
    || null;
  return value ? String(value) : null;
}

function operation_id(event, kind) {
  return stable_operation_id(event)
    || `${kind}:${event.generation_id || 'generation-unknown'}:${event.sequence_number}`;
}

function pair_operations(events) {
  const starts = new Map();
  const pairs = [];
  const unmatched = [];
  for (const [before_name, after_names, kind] of PAIR_DEFINITIONS) {
    for (const event of events) {
      if (event.hook_event_name === before_name) {
        const id = operation_id(event, kind);
        starts.set(`${kind}:${id}`, { event, kind, id });
        continue;
      }
      if (!after_names.includes(event.hook_event_name)) continue;
      const stable_id = stable_operation_id(event);
      const fallback_start = [...starts.values()].find((entry) => entry.kind === kind);
      const id = stable_id || fallback_start?.id || operation_id(event, kind);
      const key = `${kind}:${id}`;
      const start = starts.get(key);
      if (!start) {
        unmatched.push({
          kind,
          operation_id: id,
          reason: 'terminal_without_start',
          event_id: event.event_id,
        });
        continue;
      }
      pairs.push({
        kind,
        operation_id: id,
        start_event_id: start.event.event_id,
        terminal_event_id: event.event_id,
        status: event.hook_event_name.endsWith('Failure') ? 'failure' : 'success',
      });
      starts.delete(key);
    }
  }
  for (const pending of starts.values()) {
    unmatched.push({
      kind: pending.kind,
      operation_id: pending.id,
      reason: 'start_without_terminal',
      event_id: pending.event.event_id,
    });
  }
  return { pairs, unmatched };
}

function collect_file_changes(events) {
  const changed = new Set();
  for (const event of events) {
    if (!['afterFileEdit', 'afterTabFileEdit'].includes(event.hook_event_name)) continue;
    const payload = event.payload || {};
    for (const candidate of [
      payload.file_path,
      payload.path,
      ...(payload.modified_files || []),
    ]) {
      if (typeof candidate === 'string') changed.add(candidate.replaceAll('\\', '/'));
    }
  }
  return [...changed].sort();
}

function relative_file(root_path, file_path) {
  if (!path.isAbsolute(file_path)) return file_path.replace(/^\.\//, '');
  return path.relative(root_path, file_path).replaceAll(path.sep, '/');
}

function reconcile_git(events, root_path) {
  const start = events.find((event) => event.hook_event_name === 'sessionStart');
  const terminal = [...events].reverse().find((event) => (
    ['sessionEnd', 'stop'].includes(event.hook_event_name)
  ));
  const start_files = new Set(start?.payload?.delivery_os_git_state?.changed_files || []);
  const final_files = new Set(terminal?.payload?.delivery_os_git_state?.changed_files || []);
  const baseline_available = start?.payload?.delivery_os_git_state?.available === true;
  const final_available = terminal?.payload?.delivery_os_git_state?.available === true;
  const observed = new Set(collect_file_changes(events).map((entry) => relative_file(root_path, entry)));
  const introduced = baseline_available && final_available
    ? [...final_files].filter((entry) => !start_files.has(entry))
    : [];
  return {
    baseline_available,
    final_available,
    observed_file_changes: [...observed].sort(),
    initial_git_digest: start?.payload?.delivery_os_git_state?.digest || null,
    final_git_digest: terminal?.payload?.delivery_os_git_state?.digest || null,
    unexplained_file_changes: introduced.filter((entry) => !observed.has(entry)).sort(),
  };
}

function transcript_status(events) {
  const snapshots = events.map((event) => event.transcript).filter(Boolean);
  if (snapshots.some((snapshot) => snapshot.status === 'captured')) return 'captured';
  if (snapshots.some((snapshot) => snapshot.status === 'disabled_by_policy')) {
    return 'disabled_by_policy';
  }
  return 'unavailable';
}

function runtime_contract(runtime_kind) {
  return RUNTIME_CONTRACTS[runtime_kind] || RUNTIME_CONTRACTS.unknown;
}

export function compute_cursor_audit_coverage(root_path, events) {
  const chain = verify_cursor_audit_chain(events);
  const runtime_kind = events.at(-1)?.runtime_kind || events[0]?.runtime_kind || 'unknown';
  const contract = runtime_contract(runtime_kind);
  const event_names = new Set(events.map((event) => event.hook_event_name));
  const missing_events = [];
  let satisfied_requirements = 0;
  for (const alternatives of contract.required_any) {
    if (alternatives.some((event_name) => event_names.has(event_name))) {
      satisfied_requirements += 1;
    } else {
      missing_events.push(alternatives.join('|'));
    }
  }
  const operations = pair_operations(events);
  const git = reconcile_git(events, root_path);
  const terminal_present = event_names.has('stop') || event_names.has('sessionEnd');
  if (runtime_kind !== 'cloud' && !git.baseline_available) {
    missing_events.push('git_baseline_unavailable');
  }
  if (terminal_present && !git.final_available) missing_events.push('git_final_state_unavailable');
  const total_checks = contract.required_any.length + operations.pairs.length + operations.unmatched.length + 2;
  const passed_checks = satisfied_requirements + operations.pairs.length
    + (chain.valid ? 1 : 0)
    + (git.unexplained_file_changes.length === 0 ? 1 : 0);
  const observable_coverage_percent = total_checks
    ? Number(((passed_checks / total_checks) * 100).toFixed(2))
    : 0;
  const observable_complete = chain.valid
    && terminal_present
    && missing_events.length === 0
    && operations.unmatched.length === 0
    && git.unexplained_file_changes.length === 0;
  return {
    artifact_role: 'cursor_audit_session',
    schema_version: 1,
    conversation_id: events[0]?.conversation_id || 'unknown',
    generated_at: new Date().toISOString(),
    event_count: events.length,
    first_event_at: events[0]?.observed_at || null,
    last_event_at: events.at(-1)?.observed_at || null,
    terminal_digest: chain.terminal_digest,
    tamper_assurance: 'tamper_evident',
    observable_complete,
    observable_coverage_percent,
    runtime_kind,
    models: [...new Set(events.map((event) => event.model || event.model_id).filter(Boolean))],
    transcript_status: transcript_status(events),
    missing_events: [...missing_events, ...chain.errors],
    known_blind_spots: contract.blind_spots,
    unmatched_operations: operations.unmatched,
    unexplained_file_changes: git.unexplained_file_changes,
    operation_pairs: operations.pairs,
    observed_file_changes: git.observed_file_changes,
    initial_git_digest: git.initial_git_digest,
    final_git_digest: git.final_git_digest,
  };
}

export function cursor_audit_timeline(events) {
  return events.map((event) => ({
    sequence_number: event.sequence_number,
    observed_at: event.observed_at,
    hook_event_name: event.hook_event_name,
    generation_id: event.generation_id,
    model: event.model || event.model_id || null,
    operation_id: operation_id(event, event.hook_event_name),
    status: event.payload?.status || event.payload?.reason || null,
    files: [
      event.payload?.file_path,
      ...(event.payload?.modified_files || []),
    ].filter(Boolean),
  }));
}

export function close_cursor_audit_session(root_path, conversation_id, options = {}) {
  const { events } = load_cursor_audit_session(root_path, conversation_id, options);
  if (!events.length) return { ok: false, errors: [`unknown audit session: ${conversation_id}`] };
  const coverage = compute_cursor_audit_coverage(root_path, events);
  const {
    operation_pairs: _operation_pairs,
    observed_file_changes: _observed_file_changes,
    initial_git_digest: _initial_git_digest,
    final_git_digest: _final_git_digest,
    ...manifest
  } = coverage;
  const written = write_cursor_audit_manifest(root_path, manifest, options);
  if (!written.ok) return written;
  const prior_anchor = read_audit_events(root_path).find((event) => (
    event.action === 'cursor_audit_session_anchor'
      && event.ref === conversation_id
      && event.terminal_digest === coverage.terminal_digest
  ));
  const anchor = prior_anchor || append_audit_event(root_path, {
    action: 'cursor_audit_session_anchor',
    actor: 'cursor-audit',
    ref: conversation_id,
    terminal_digest: coverage.terminal_digest,
    observable_complete: coverage.observable_complete,
    observable_coverage_percent: coverage.observable_coverage_percent,
    tamper_assurance: 'tamper_evident',
  });
  return { ok: true, coverage, manifest_path: written.manifest_path, anchor };
}

export function summarize_cursor_audit(root_path, options = {}) {
  return list_cursor_audit_sessions(root_path, options).map((session) => {
    const { events } = load_cursor_audit_session(root_path, session.conversation_id, options);
    return compute_cursor_audit_coverage(root_path, events);
  });
}

export function verify_cursor_audit_blobs(root_path, events, options = {}) {
  const { paths } = load_cursor_audit_session(
    root_path,
    events[0]?.conversation_id || 'unknown',
    options,
  );
  const errors = [];
  function visit(value) {
    if (Array.isArray(value)) return value.forEach(visit);
    if (!value || typeof value !== 'object') return;
    if (value.artifact_role === 'cursor_audit_blob') {
      const blob_path = path.join(paths.raw_abs, value.relative_path || '');
      if (!fs.existsSync(blob_path)) {
        errors.push(`missing blob ${value.digest}`);
      } else {
        try {
          const content = zlib.gunzipSync(fs.readFileSync(blob_path));
          const digest = `sha256:${crypto.createHash('sha256').update(content).digest('hex')}`;
          if (digest !== value.digest) errors.push(`blob digest mismatch ${value.digest}`);
        } catch (error) {
          errors.push(`unreadable blob ${value.digest}: ${error.message}`);
        }
      }
      return;
    }
    Object.values(value).forEach(visit);
  }
  events.forEach(visit);
  return { valid: errors.length === 0, errors };
}

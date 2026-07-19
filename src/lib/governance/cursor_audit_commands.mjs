import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  list_cursor_audit_sessions,
  load_cursor_audit_session,
  purge_cursor_audit,
  verify_cursor_audit_chain,
} from './cursor_audit.mjs';
import {
  compute_cursor_audit_coverage,
  cursor_audit_timeline,
  verify_cursor_audit_blobs,
} from './cursor_audit_coverage.mjs';
import {
  list_active_projects,
  load_workspace_registry,
} from '../workspace/registry.mjs';

function flag_value(args, flag_name) {
  const index = args.indexOf(flag_name);
  return index >= 0 ? args[index + 1] || null : null;
}

function print_result(result, as_json) {
  if (as_json) {
    console.log(JSON.stringify(result, null, 2));
    return;
  }
  if (Array.isArray(result)) {
    for (const entry of result) {
      console.log([
        entry.conversation_id,
        `${entry.observable_coverage_percent}%`,
        entry.observable_complete ? 'observable_complete' : 'gaps',
        entry.transcript_status,
        entry.last_event_at || 'no-events',
      ].join('  '));
      for (const gap of entry.missing_events || []) console.log(`  missing: ${gap}`);
      for (const blind_spot of entry.known_blind_spots || []) {
        console.log(`  blind spot: ${blind_spot}`);
      }
    }
    return;
  }
  console.log(JSON.stringify(result, null, 2));
}

export function cursor_audit_status_command(root_path, args = []) {
  const as_json = args.includes('--json');
  const sessions = list_cursor_audit_sessions(root_path).map((session) => {
    const { events } = load_cursor_audit_session(root_path, session.conversation_id);
    return compute_cursor_audit_coverage(root_path, events);
  });
  print_result(sessions, as_json);
  return sessions;
}

export function cursor_audit_timeline_command(root_path, args = []) {
  const conversation_id = flag_value(args, '--session');
  if (!conversation_id) {
    throw new Error('usage: delivery-os cursor-audit timeline --session <id> [--json]');
  }
  const { events } = load_cursor_audit_session(root_path, conversation_id);
  if (!events.length) throw new Error(`unknown cursor audit session: ${conversation_id}`);
  const timeline = cursor_audit_timeline(events);
  if (args.includes('--json')) console.log(JSON.stringify(timeline, null, 2));
  else {
    for (const entry of timeline) {
      console.log([
        String(entry.sequence_number).padStart(4, '0'),
        entry.observed_at,
        entry.hook_event_name,
        entry.model || '',
        entry.status || '',
        entry.files.join(','),
      ].join('  ').trimEnd());
    }
  }
  return timeline;
}

export function cursor_audit_verify_command(root_path, args = []) {
  const results = list_cursor_audit_sessions(root_path).map((session) => {
    const { events } = load_cursor_audit_session(root_path, session.conversation_id);
    const chain = verify_cursor_audit_chain(events);
    const blobs = verify_cursor_audit_blobs(root_path, events);
    const coverage = compute_cursor_audit_coverage(root_path, events);
    return {
      conversation_id: session.conversation_id,
      valid: chain.valid && blobs.valid,
      observable_complete: coverage.observable_complete,
      chain,
      blobs,
      coverage,
    };
  });
  const report = {
    valid: results.every((entry) => entry.valid),
    verified_at: new Date().toISOString(),
    sessions: results,
  };
  print_result(report, args.includes('--json'));
  return report;
}

export function cursor_audit_purge_command(root_path, args = []) {
  const before_date = flag_value(args, '--before');
  if (!before_date) throw new Error('usage: delivery-os cursor-audit purge --before <date>');
  const result = purge_cursor_audit(root_path, before_date);
  console.log(JSON.stringify(result, null, 2));
  return result;
}

export function cursor_audit_workspace_command(args = []) {
  const registry = load_workspace_registry();
  const projects = list_active_projects(registry).map((project) => {
    const sessions = list_cursor_audit_sessions(project.path).map((session) => {
      const { events } = load_cursor_audit_session(project.path, session.conversation_id);
      const coverage = compute_cursor_audit_coverage(project.path, events);
      return {
        conversation_id: coverage.conversation_id,
        event_count: coverage.event_count,
        last_event_at: coverage.last_event_at,
        observable_complete: coverage.observable_complete,
        observable_coverage_percent: coverage.observable_coverage_percent,
        known_blind_spots: coverage.known_blind_spots,
        project_manifest_pointer: path.relative(
          project.path,
          session.ledger_path,
        ).replaceAll(path.sep, '/'),
      };
    });
    return {
      name: project.name,
      path: project.path,
      sessions,
    };
  });
  const index = {
    artifact_role: 'cursor_audit_workspace_index',
    generated_at: new Date().toISOString(),
    raw_content_centralized: false,
    projects,
  };
  const index_path = process.env.DELIVERY_OS_CURSOR_AUDIT_INDEX_PATH
    || path.join(os.homedir(), '.delivery-os', 'cursor-audit', 'index.json');
  fs.mkdirSync(path.dirname(index_path), { recursive: true, mode: 0o700 });
  const temp_path = `${index_path}.${process.pid}.tmp`;
  fs.writeFileSync(temp_path, `${JSON.stringify(index, null, 2)}\n`, { mode: 0o600 });
  fs.renameSync(temp_path, index_path);
  const result = { ...index, index_path };
  print_result(result, args.includes('--json'));
  return result;
}

export function cursor_audit_command(root_path, subcommand, args = []) {
  if (subcommand === 'status') return cursor_audit_status_command(root_path, args);
  if (subcommand === 'timeline') return cursor_audit_timeline_command(root_path, args);
  if (subcommand === 'verify') return cursor_audit_verify_command(root_path, args);
  if (subcommand === 'purge') return cursor_audit_purge_command(root_path, args);
  if (subcommand === 'workspace') return cursor_audit_workspace_command(args);
  throw new Error('usage: delivery-os cursor-audit status|timeline|verify|workspace|purge');
}

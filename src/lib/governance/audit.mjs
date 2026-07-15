import fs from 'node:fs';
import path from 'node:path';
import { mkdirp } from '../utils/fs.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';

export function audit_log_path(repo_root, config = null) {
  const layout = detect_layout_from_disk(repo_root, config);
  return path.join(repo_root, layout.audit_events_rel);
}

export function append_audit_event(repo_root, event) {
  const log_path = audit_log_path(repo_root);
  mkdirp(path.dirname(log_path));
  const record = {
    id: `AUD-${Date.now()}`,
    timestamp: new Date().toISOString(),
    ...event,
  };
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

export function validate_audit_coverage(progress, repo_root) {
  const errors = [];
  const events = read_audit_events(repo_root);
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

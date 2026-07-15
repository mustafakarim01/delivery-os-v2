import fs from 'node:fs';
import path from 'node:path';
import { exists, list_files, mkdirp } from '../utils/fs.mjs';
import { create_evidence_record } from '../governance/evidence.mjs';

export function register_browser_snapshot({ progress, root_path, file_path, scope = {} }) {
  const record = create_evidence_record({
    evidence_records: progress.evidence,
    type: 'browser_snapshot',
    file_path,
    root_path,
    scope,
    adapter: 'browser_evidence',
  });
  progress.evidence.push(record);
  return record;
}

export function register_test_result({ progress, root_path, file_path, scope = {} }) {
  const record = create_evidence_record({
    evidence_records: progress.evidence,
    type: 'test_result',
    file_path,
    root_path,
    scope,
    adapter: 'github',
  });
  progress.evidence.push(record);
  return record;
}

export function register_browser_evidence({ progress, root_path, file_path, scope = {}, type = null }) {
  const inferred_type = type
    || (file_path.endsWith('.webm') || file_path.endsWith('.mp4') ? 'recording' : 'screenshot');
  const record = create_evidence_record({
    evidence_records: progress.evidence,
    type: inferred_type,
    file_path,
    root_path,
    scope,
    adapter: 'browser_evidence',
  });
  progress.evidence.push(record);
  return record;
}

export function register_approval_file({ progress, root_path, file_path, scope = {} }) {
  const record = create_evidence_record({
    evidence_records: progress.evidence,
    type: 'approval_file',
    file_path,
    root_path,
    scope,
    adapter: 'approval_files',
  });
  progress.evidence.push(record);
  return record;
}

export function register_github_check({ progress, root_path, file_path, scope = {} }) {
  const record = create_evidence_record({
    evidence_records: progress.evidence,
    type: 'github_check',
    file_path,
    root_path,
    scope,
    adapter: 'github',
  });
  progress.evidence.push(record);
  return record;
}

export function register_external_feedback({ progress, root_path, file_path, scope = {}, provider }) {
  const record = create_evidence_record({
    evidence_records: progress.evidence,
    type: 'external_feedback',
    file_path,
    root_path,
    scope: { ...scope, provider },
    adapter: 'external_feedback',
  });
  progress.evidence.push(record);
  return record;
}

export function ensure_evidence_root(root_path) {
  const evidence_root = path.join(root_path, 'docs', 'delivery', 'evidence');
  mkdirp(evidence_root);
  return evidence_root;
}

export function list_local_evidence(root_path) {
  const evidence_root = path.join(root_path, 'docs', 'delivery', 'evidence');
  if (!exists(evidence_root)) return [];
  return list_files(evidence_root);
}

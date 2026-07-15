import crypto from 'node:crypto';
import fs from 'node:fs';
import { normalize_repo_path, resolve_repo_path } from '../utils/paths.mjs';
import { clean_scope } from '../utils/sanitize.mjs';

const LOCAL_ONLY_MEDIA_TYPES = new Set(['journey_pdf', 'walkthrough_video']);

function has_non_empty_string(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function normalize_validation_mode(options = {}) {
  const mode = String(options.validation_mode || 'local').toLowerCase();
  return mode === 'ci' ? 'ci' : 'local';
}

function missing_local_media_is_valid_in_ci(record, options = {}) {
  if (normalize_validation_mode(options) !== 'ci') return false;
  if (!LOCAL_ONLY_MEDIA_TYPES.has(record?.type)) return false;
  const scope = record?.scope || {};
  if (scope.storage_policy !== 'local_only') return false;
  if (!has_non_empty_string(scope.regeneration_instructions)) return false;
  return /^sha256:/.test(String(record?.hash || ''));
}

export function next_evidence_id(evidence_records) {
  const numbers = (evidence_records || [])
    .map((record) => Number.parseInt(String(record.id).replace('EVD-', ''), 10))
    .filter((value) => Number.isFinite(value));
  const next = numbers.length ? Math.max(...numbers) + 1 : 1;
  return `EVD-${String(next).padStart(3, '0')}`;
}

export function create_evidence_record({
  evidence_records,
  type,
  file_path,
  root_path,
  scope = {},
  adapter = 'local',
}) {
  const relative_path = normalize_repo_path(root_path, file_path);
  const absolute_path = resolve_repo_path(root_path, relative_path);
  const content = fs.readFileSync(absolute_path);
  const hash = `sha256:${crypto.createHash('sha256').update(content).digest('hex')}`;

  return {
    id: next_evidence_id(evidence_records),
    type,
    path: relative_path,
    hash,
    captured_at: new Date().toISOString(),
    scope: clean_scope(scope),
    adapter,
  };
}

export function revalidate_evidence_hashes(progress, root_path, options = {}) {
  const errors = [];
  for (const record of progress.evidence || []) {
    const absolute = resolve_repo_path(root_path, record.path);
    if (!fs.existsSync(absolute)) {
      if (missing_local_media_is_valid_in_ci(record, options)) continue;
      errors.push(`evidence ${record.id} missing file ${record.path}`);
      continue;
    }
    const current = create_evidence_record({
      evidence_records: [],
      type: record.type,
      file_path: record.path,
      root_path,
      scope: record.scope,
      adapter: record.adapter,
    });
    if (current.hash !== record.hash) errors.push(`evidence ${record.id} stale hash for ${record.path}`);
  }
  return errors;
}

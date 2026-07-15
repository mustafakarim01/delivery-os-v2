import fs from 'node:fs';

import {
  comment_grading_gate_errors,
  load_comment_eval_case,
} from './frameio_comment_eval.mjs';
import {
  frameio_version_is_after,
  load_frameio_manifest,
  load_reconciliation_document,
  reconciliation_artifact_path_errors,
  reconciliation_pending_comment_errors,
  validate_frameio_version_bump_media_freshness,
} from './frameio_reconciliation.mjs';
import { validate_frameio_manifest_package } from '../governance/media_package.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';

function has_non_empty_string(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

export function validate_frameio_reupload_readiness({
  root_path,
  reconciliation_path,
  prior_manifest = null,
  next_manifest = null,
  prior_manifest_path = null,
  next_manifest_path = null,
  phase_id = null,
}) {
  const errors = [];

  errors.push(...reconciliation_artifact_path_errors(reconciliation_path, phase_id));

  const loaded = load_reconciliation_document(root_path, reconciliation_path);
  if (!loaded.ok) {
    errors.push(loaded.error);
    return { valid: false, errors };
  }

  const reconciliation_document = loaded.document;
  errors.push(...reconciliation_pending_comment_errors({
    reconciliation_document,
    reconciliation_scope: { reconciled: true },
    phase_id,
  }));

  const comments = Array.isArray(reconciliation_document?.comments)
    ? reconciliation_document.comments
    : [];

  for (const comment of comments) {
    if (comment?.processing_status !== 'implemented') continue;

    const comment_id = comment?.frameio_comment_id || comment?.comment_thread_id || comment?.thread_id;
    const eval_case_loaded = comment_id
      ? load_comment_eval_case(root_path, comment_id)
      : { ok: false, document: null };

    errors.push(...comment_grading_gate_errors({
      comment,
      root_path,
      eval_case: eval_case_loaded.ok ? eval_case_loaded.document : null,
    }).map((error) => (phase_id && !error.startsWith('phase ') ? `phase ${phase_id} ${error}` : error)));
  }

  let resolved_prior_manifest = prior_manifest;
  if (!resolved_prior_manifest && has_non_empty_string(prior_manifest_path)) {
    const prior_loaded = load_frameio_manifest(root_path, prior_manifest_path);
    if (prior_loaded.ok) {
      resolved_prior_manifest = prior_loaded.manifest;
    } else {
      errors.push(prior_loaded.error);
    }
  }

  let resolved_next_manifest = next_manifest;
  if (!resolved_next_manifest && has_non_empty_string(next_manifest_path)) {
    const next_loaded = load_frameio_manifest(root_path, next_manifest_path);
    if (next_loaded.ok) {
      resolved_next_manifest = next_loaded.manifest;
    } else {
      errors.push(next_loaded.error);
    }
  }

  if (resolved_prior_manifest && resolved_next_manifest) {
    errors.push(...validate_frameio_version_bump_media_freshness({
      current_manifest: resolved_next_manifest,
      prior_manifest: resolved_prior_manifest,
      reconciliation_document,
      phase_id: phase_id || 'frameio_reupload',
    }));
  }

  if (has_non_empty_string(next_manifest_path)) {
    const package_result = validate_frameio_manifest_package(next_manifest_path, root_path);
    if (!package_result.valid) {
      errors.push(...package_result.errors);
    }
  }

  return { valid: errors.length === 0, errors };
}

export function should_run_frameio_reupload_gate({
  prior_version_id,
  next_version_id,
}) {
  if (!has_non_empty_string(prior_version_id) || !has_non_empty_string(next_version_id)) {
    return false;
  }
  return frameio_version_is_after(next_version_id, prior_version_id);
}

export function latest_feedback_reconciliation_path(progress, phase_id) {
  const records = (progress?.evidence || []).filter(
    (record) => record.type === 'feedback_reconciliation' && record.scope?.phase === phase_id,
  );
  if (!records.length) return null;

  const sorted = [...records].sort((left, right) => {
    const left_time = Date.parse(left.captured_at || left.updated_at || 0);
    const right_time = Date.parse(right.captured_at || right.updated_at || 0);
    return right_time - left_time;
  });

  return sorted[0]?.path || null;
}

export function resolve_reconciliation_yaml_path(root_path, reconciliation_path) {
  if (!has_non_empty_string(reconciliation_path)) return null;
  const absolute_path = resolve_repo_path(root_path, reconciliation_path);
  return fs.existsSync(absolute_path) ? reconciliation_path : null;
}

import { create_evidence_record } from '../governance/evidence.mjs';
import { detect_layout_from_disk } from '../governance/delivery_layout.mjs';
import { CLIENT_FACING_PHASES } from '../governance/phase_evidence.mjs';
import { clean_scope } from '../utils/sanitize.mjs';
import {
  frameio_version_is_after,
  load_frameio_manifest,
  load_reconciliation_document,
  reconciliation_artifact_path_errors,
  reconciliation_carry_forward_errors,
  reconciliation_comment_targeting_errors,
  reconciliation_pending_comment_errors,
  reconciliation_yaml_progress_sync_errors,
  review_closure_implemented_comments_errors,
  validate_comment_fix_visual_proof,
  validate_frameio_version_bump_media_freshness,
} from './frameio_reconciliation.mjs';
import { frameio_reconciliation_po_chat_audit_errors } from '../governance/po_chat_audit.mjs';
import {
  load_live_comments_snapshot,
  validate_comment_eval_grading,
  validate_live_comment_parity,
} from './frameio_comment_eval.mjs';
import path from 'node:path';

export const FRAMEIO_MANIFEST_DIR = 'docs/delivery/evidence/frameio-manifests';
export const FRAMEIO_RECONCILIATION_DIR = 'docs/delivery/evidence/frameio-comment-reconciliation';
export const FRAMEIO_PO_REVIEW_PHASES = new Set([
  '07_prototype_visual_ux_review',
]);
export const FRAMEIO_FULL_CLOSURE_PHASES = new Set([
  '08_prototype_approval',
  '12_production_visual_ux_review',
  '13_client_handoff',
]);
export const FRAMEIO_REQUIRED_REVIEW_SCOPE_FIELDS = [
  'review_url',
  'frameio_review_id',
  'frameio_asset_id',
  'frameio_version_id',
];

function normalize_contract_path(file_path) {
  if (typeof file_path !== 'string') return '';
  const normalized = file_path.replaceAll('\\', '/').replace(/^\.\/+/, '');
  return path.posix.normalize(normalized);
}

function has_non_empty_string(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function evidence_sort_score(record) {
  const captured_time = Date.parse(record?.captured_at || '');
  if (Number.isFinite(captured_time)) return captured_time;
  const numeric_id = Number.parseInt(String(record?.id || '').replace('EVD-', ''), 10);
  if (Number.isFinite(numeric_id)) return numeric_id;
  return 0;
}

function pick_latest_record(records) {
  if (!Array.isArray(records) || !records.length) return null;
  return [...records].sort((left, right) => evidence_sort_score(right) - evidence_sort_score(left))[0];
}

export function is_canonical_frameio_manifest_path(file_path, manifest_dir = FRAMEIO_MANIFEST_DIR) {
  const normalized = normalize_contract_path(file_path);
  if (!normalized || normalized.startsWith('../') || normalized === '..') return false;
  const expected_dir = normalize_contract_path(manifest_dir);
  return normalized.startsWith(`${expected_dir}/`) && normalized.endsWith('.json');
}

export function current_phase_frameio_review(progress, phase_id) {
  const phase_reviews = (progress?.evidence || []).filter(
    (record) => record.type === 'frameio_review' && record.scope?.phase === phase_id,
  );
  return pick_latest_record(phase_reviews);
}

export function prior_phase_frameio_review(progress, phase_id, current_review = null) {
  const phase_reviews = (progress?.evidence || []).filter(
    (record) => record.type === 'frameio_review' && record.scope?.phase === phase_id,
  );
  const sorted_reviews = [...phase_reviews].sort((left, right) => evidence_sort_score(right) - evidence_sort_score(left));
  if (!sorted_reviews.length) return null;
  if (!current_review) return sorted_reviews[1] ?? null;

  const current_index = sorted_reviews.findIndex((record) => record.id === current_review.id);
  if (current_index >= 0) {
    return sorted_reviews[current_index + 1] ?? null;
  }

  const current_version = current_review?.scope?.frameio_version_id;
  return sorted_reviews.find((record) => {
    if (record.id === current_review.id) return false;
    const prior_version = record?.scope?.frameio_version_id;
    return has_non_empty_string(current_version)
      && has_non_empty_string(prior_version)
      && frameio_version_is_after(current_version, prior_version);
  }) ?? sorted_reviews[1] ?? null;
}

function reconciliation_matches_review(reconciliation_record, review_record) {
  return reconciliation_record?.scope?.frameio_review_id === review_record?.scope?.frameio_review_id
    && reconciliation_record?.scope?.frameio_asset_id === review_record?.scope?.frameio_asset_id
    && reconciliation_record?.scope?.frameio_version_id === review_record?.scope?.frameio_version_id;
}

export function frameio_review_contract_errors(record, phase_id = null, options = {}) {
  const errors = [];
  const effective_phase = phase_id || record?.scope?.phase || 'unknown';
  const manifest_dir = options.manifest_dir || FRAMEIO_MANIFEST_DIR;

  if (!is_canonical_frameio_manifest_path(record?.path, manifest_dir)) {
    errors.push(`phase ${effective_phase} frameio_review must use canonical manifest path ${manifest_dir}/*.json`);
  }

  for (const field_name of FRAMEIO_REQUIRED_REVIEW_SCOPE_FIELDS) {
    if (!has_non_empty_string(record?.scope?.[field_name])) {
      errors.push(`phase ${effective_phase} frameio_review missing required metadata ${field_name}`);
    }
  }

  const comment_thread_ids = record?.scope?.comment_thread_ids;
  if (!Array.isArray(comment_thread_ids)) {
    errors.push(`phase ${effective_phase} frameio_review comment_thread_ids must be an array from live Frame.io verification`);
  }
  if (typeof record?.scope?.comment_count !== 'number') {
    errors.push(`phase ${effective_phase} frameio_review comment_count must be recorded from live Frame.io verification`);
  }
  if (!has_non_empty_string(record?.scope?.frameio_live_verified_at)) {
    errors.push(`phase ${effective_phase} frameio_review missing frameio_live_verified_at`);
  }
  if (!has_non_empty_string(record?.scope?.verification_source)) {
    errors.push(`phase ${effective_phase} frameio_review missing verification_source`);
  }
  if (Array.isArray(comment_thread_ids)
    && typeof record?.scope?.comment_count === 'number'
    && comment_thread_ids.length !== record.scope.comment_count) {
    errors.push(`phase ${effective_phase} frameio_review comment_thread_ids length must match comment_count`);
  }

  return errors;
}

export function feedback_reconciliation_contract_errors(record, phase_id = null, options = {}) {
  const errors = [];
  const effective_phase = phase_id || record?.scope?.phase || 'unknown';
  const linked_review = options.linked_review || null;
  const comment_count = typeof record?.scope?.comment_count === 'number'
    ? record.scope.comment_count
    : (typeof linked_review?.scope?.comment_count === 'number' ? linked_review.scope.comment_count : null);

  for (const field_name of ['frameio_review_id', 'frameio_asset_id', 'frameio_version_id']) {
    if (!has_non_empty_string(record?.scope?.[field_name])) {
      errors.push(`phase ${effective_phase} feedback_reconciliation missing review linkage ${field_name}`);
    }
  }

  if (typeof record?.scope?.reconciled !== 'boolean') {
    errors.push(`phase ${effective_phase} feedback_reconciliation must set reconciled as true/false`);
  }

  if (typeof record?.scope?.review_closed !== 'boolean') {
    errors.push(`phase ${effective_phase} feedback_reconciliation must set review_closed as true/false`);
  }

  if (!Array.isArray(record?.scope?.reconciled_comment_thread_ids)) {
    errors.push(`phase ${effective_phase} feedback_reconciliation reconciled_comment_thread_ids must be an array`);
  }

  if (!Array.isArray(record?.scope?.unresolved_comment_ids)) {
    errors.push(`phase ${effective_phase} feedback_reconciliation unresolved_comment_ids must be an array`);
  }

  if (typeof record?.scope?.client_signoff_obtained !== 'boolean') {
    errors.push(`phase ${effective_phase} feedback_reconciliation must set client_signoff_obtained as true/false`);
  }

  if (typeof record?.scope?.product_owner_signoff_obtained !== 'boolean') {
    errors.push(`phase ${effective_phase} feedback_reconciliation must set product_owner_signoff_obtained as true/false`);
  }

  if (FRAMEIO_PO_REVIEW_PHASES.has(effective_phase)) {
    if (record?.scope?.review_closed === true) {
      errors.push(`phase ${effective_phase} feedback_reconciliation must not set review_closed: true during PO visual review`);
    }
    if (record?.scope?.client_signoff_obtained === true) {
      errors.push(`phase ${effective_phase} feedback_reconciliation must not set client_signoff_obtained: true during PO visual review`);
    }
  }

  const signoff_requested = record?.scope?.review_closed === true
    || record?.scope?.client_signoff_obtained === true
    || record?.scope?.product_owner_signoff_obtained === true;
  const po_explicit_approval = record?.scope?.po_explicit_approval === true;
  const effective_comment_count = comment_count ?? (signoff_requested ? 0 : null);

  if (signoff_requested && effective_comment_count === 0 && !po_explicit_approval) {
    errors.push(
      `phase ${effective_phase} feedback_reconciliation cannot set signoff or review_closed with comment_count 0 without po_explicit_approval: true`,
    );
  }

  return errors;
}

export function frameio_adapter_contract() {
  return {
    id: 'frameio',
    required_fields: ['enabled', 'account_id', 'project_id'],
    optional_fields: ['review_link_policy', 'required_for_client_phases', 'webhook_path'],
    evidence_types: ['frameio_review', 'feedback_reconciliation'],
    description: 'First-class Frame.io review adapter with review links, asset/version metadata, and comment reconciliation.',
  };
}

export function is_frameio_enabled(config) {
  return Boolean(config?.adapters?.frameio?.enabled);
}

export function register_frameio_review({
  progress,
  root_path,
  file_path,
  phase,
  journey_id = null,
  review_url = null,
  frameio_review_id = null,
  frameio_asset_id = null,
  frameio_version_id = null,
  comment_thread_ids = [],
  comment_count = null,
  frameio_live_verified_at = null,
  verification_source = null,
}) {
  const record = create_evidence_record({
    evidence_records: progress.evidence,
    type: 'frameio_review',
    file_path,
    root_path,
    scope: clean_scope({
      phase,
      journey_id,
      review_url,
      frameio_review_id,
      frameio_asset_id,
      frameio_version_id,
      comment_thread_ids,
      comment_count,
      frameio_live_verified_at,
      verification_source,
      artifact_role: 'frameio_review',
    }),
    adapter: 'frameio',
  });
  progress.evidence.push(record);
  return record;
}

export function register_feedback_reconciliation({
  progress,
  root_path,
  file_path,
  phase,
  journey_id = null,
  frameio_review_id = null,
  frameio_asset_id = null,
  frameio_version_id = null,
  reconciled = false,
  review_closed = false,
  reconciled_comment_thread_ids = [],
  unresolved_comment_ids = [],
  client_signoff_obtained = false,
  product_owner_signoff_obtained = false,
  po_explicit_approval = false,
}) {
  const record = create_evidence_record({
    evidence_records: progress.evidence,
    type: 'feedback_reconciliation',
    file_path,
    root_path,
    scope: clean_scope({
      phase,
      journey_id,
      frameio_review_id,
      frameio_asset_id,
      frameio_version_id,
      reconciled,
      review_closed,
      reconciled_comment_thread_ids,
      unresolved_comment_ids,
      client_signoff_obtained,
      product_owner_signoff_obtained,
      po_explicit_approval,
      artifact_role: 'feedback_reconciliation',
    }),
    adapter: 'frameio',
  });
  progress.evidence.push(record);
  return record;
}

export function validate_frameio_gates(progress, config, phase_id, options = {}) {
  const errors = [];
  if (!is_frameio_enabled(config)) return { valid: true, errors };
  if (!CLIENT_FACING_PHASES.has(phase_id)) return { valid: true, errors };

  const layout = options.layout
    || (options.root_path ? detect_layout_from_disk(options.root_path, config) : detect_layout_from_disk('.', config));
  const manifest_dir = layout.frameio_manifest_dir_rel;

  const phase_evidence = (progress.evidence || []).filter((record) => record.scope?.phase === phase_id);
  const phase_reviews = phase_evidence.filter((record) => record.type === 'frameio_review');

  if (!phase_reviews.length) {
    errors.push(`phase ${phase_id} missing frameio_review evidence while Frame.io adapter is enabled`);
  } else {
    for (const review_record of phase_reviews) {
      errors.push(...frameio_review_contract_errors(review_record, phase_id, { manifest_dir }));
    }
  }

  const reconciliation = phase_evidence.filter((record) => record.type === 'feedback_reconciliation');
  if (!reconciliation.length) {
    errors.push(`phase ${phase_id} missing feedback_reconciliation evidence while Frame.io adapter is enabled`);
  } else {
    const current_review = current_phase_frameio_review(progress, phase_id);
    for (const reconciliation_record of reconciliation) {
      errors.push(...feedback_reconciliation_contract_errors(reconciliation_record, phase_id, {
        linked_review: reconciliation_matches_review(reconciliation_record, current_review) ? current_review : null,
      }));
    }

    const linked_reconciliation = reconciliation.filter((record) => reconciliation_matches_review(record, current_review));

    if (!linked_reconciliation.length) {
      errors.push(`phase ${phase_id} missing reconciliation linked to current Frame.io review/version`);
    } else {
      const latest_linked_reconciliation = pick_latest_record(linked_reconciliation);
      const comment_thread_ids = Array.isArray(current_review?.scope?.comment_thread_ids)
        ? [...new Set(current_review.scope.comment_thread_ids.filter(has_non_empty_string))]
        : [];
      const reconciled_comment_thread_ids = Array.isArray(latest_linked_reconciliation.scope?.reconciled_comment_thread_ids)
        ? latest_linked_reconciliation.scope.reconciled_comment_thread_ids.filter(has_non_empty_string)
        : [];
      const unresolved_comment_ids = Array.isArray(latest_linked_reconciliation.scope?.unresolved_comment_ids)
        ? latest_linked_reconciliation.scope.unresolved_comment_ids.filter(has_non_empty_string)
        : [];
      const accounted_comment_thread_ids = new Set([
        ...reconciled_comment_thread_ids,
        ...unresolved_comment_ids,
      ]);

      if (latest_linked_reconciliation.scope?.reconciled !== true) {
        errors.push(`phase ${phase_id} has unreconciled Frame.io feedback`);
      }
      if (comment_thread_ids.length) {
        const missing_thread_ids = comment_thread_ids.filter(
          (thread_id) => !accounted_comment_thread_ids.has(thread_id),
        );
        if (missing_thread_ids.length) {
          errors.push(`phase ${phase_id} reconciliation missing thread linkage for ${missing_thread_ids.join(', ')}`);
        }
      }
      if (unresolved_comment_ids.length > 0) {
        errors.push(`phase ${phase_id} has unresolved Frame.io comment threads`);
      }

      const reconciliation_artifact = load_reconciliation_document(options.root_path, latest_linked_reconciliation.path);
      errors.push(...reconciliation_artifact_path_errors(latest_linked_reconciliation.path, phase_id));
      if (!reconciliation_artifact.ok && has_non_empty_string(latest_linked_reconciliation.path)) {
        errors.push(`phase ${phase_id} ${reconciliation_artifact.error}`);
      } else if (reconciliation_artifact.document) {
        errors.push(...reconciliation_pending_comment_errors({
          reconciliation_document: reconciliation_artifact.document,
          reconciliation_scope: latest_linked_reconciliation.scope,
          phase_id,
        }));
        errors.push(...review_closure_implemented_comments_errors({
          reconciliation_document: reconciliation_artifact.document,
          reconciliation_scope: latest_linked_reconciliation.scope,
          phase_id,
        }));
        errors.push(...reconciliation_carry_forward_errors({
          reconciliation_document: reconciliation_artifact.document,
          reconciliation_scope: latest_linked_reconciliation.scope,
          current_review_scope: current_review?.scope,
          phase_id,
        }));
        errors.push(...reconciliation_yaml_progress_sync_errors({
          reconciliation_document: reconciliation_artifact.document,
          reconciliation_scope: latest_linked_reconciliation.scope,
          phase_id,
        }));
        errors.push(...reconciliation_comment_targeting_errors({
          root_path: options.root_path,
          reconciliation_document: reconciliation_artifact.document,
          phase_id,
        }));
        errors.push(...validate_comment_fix_visual_proof({
          root_path: options.root_path,
          reconciliation_document: reconciliation_artifact.document,
          phase_id,
        }));
        errors.push(...validate_comment_eval_grading({
          root_path: options.root_path,
          reconciliation_document: reconciliation_artifact.document,
          phase_id,
        }));

        const live_snapshot_loaded = load_live_comments_snapshot(options.root_path);
        if (live_snapshot_loaded.ok) {
          errors.push(...validate_live_comment_parity({
            reconciliation_document: reconciliation_artifact.document,
            live_snapshot: live_snapshot_loaded.snapshot,
          }).map((error) => `phase ${phase_id} ${error}`));
        }

        const prior_review = prior_phase_frameio_review(progress, phase_id, current_review);
        if (prior_review?.path && current_review?.path && options.root_path) {
          const current_manifest = load_frameio_manifest(options.root_path, current_review.path);
          const prior_manifest = load_frameio_manifest(options.root_path, prior_review.path);
          if (current_manifest.ok && prior_manifest.ok) {
            errors.push(...validate_frameio_version_bump_media_freshness({
              current_manifest: current_manifest.manifest,
              prior_manifest: prior_manifest.manifest,
              reconciliation_document: reconciliation_artifact.document,
              phase_id,
            }));
          }
        }
      }

      if (FRAMEIO_PO_REVIEW_PHASES.has(phase_id)) {
        if (latest_linked_reconciliation.scope?.review_closed === true) {
          errors.push(`phase ${phase_id} must not close Frame.io review during PO visual review`);
        }
        if (latest_linked_reconciliation.scope?.client_signoff_obtained === true) {
          errors.push(`phase ${phase_id} must not record client signoff during PO visual review`);
        }
      } else if (FRAMEIO_FULL_CLOSURE_PHASES.has(phase_id)) {
        if (latest_linked_reconciliation.scope?.review_closed !== true) {
          errors.push(`phase ${phase_id} missing explicit Frame.io review closure (review_closed: true)`);
        } else {
          if (latest_linked_reconciliation.scope?.client_signoff_obtained !== true) {
            errors.push(`phase ${phase_id} requires client_signoff_obtained: true before review closure`);
          }
          if (latest_linked_reconciliation.scope?.product_owner_signoff_obtained !== true) {
            errors.push(`phase ${phase_id} requires product_owner_signoff_obtained: true before review closure`);
          }
        }
      }
    }
  }

  if (options.root_path) {
    errors.push(...frameio_reconciliation_po_chat_audit_errors(progress, options.root_path, phase_id));
  }

  return { valid: errors.length === 0, errors };
}

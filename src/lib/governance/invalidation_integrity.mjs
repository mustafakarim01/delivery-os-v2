import fs from 'node:fs';
import { approval_is_approved, approval_is_valid, file_hash } from './approvals.mjs';
import { is_known_invalidation_scope_type } from './invalidation_scope.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';
import { get_unresolved_invalidations } from './invalidation_state.mjs';
import { is_valid_iso_timestamp, timestamp_is_after } from './temporal.mjs';

export function phase_still_blocked_by_invalidations(invalidations, phase_id, exclude_invalidation_id = null) {
  return scope_still_blocked_by_invalidations(
    invalidations,
    'phase',
    phase_id,
    exclude_invalidation_id,
  );
}

export function scope_still_blocked_by_invalidations(
  invalidations,
  scope_type,
  scope_ref,
  exclude_invalidation_id = null,
) {
  return get_unresolved_invalidations(invalidations).some((invalidation) => {
    if (exclude_invalidation_id && invalidation.id === exclude_invalidation_id) return false;
    if (invalidation.affected_scope?.type !== scope_type) return false;
    return (invalidation.affected_scope?.refs || []).includes(scope_ref);
  });
}

export function unblock_phases_after_resolve(progress, invalidation) {
  const scope_type = invalidation.affected_scope?.type;
  const refs = invalidation.affected_scope?.refs || [];

  if (scope_type === 'phase') {
    for (const scope_ref of refs) {
      if (phase_still_blocked_by_invalidations(progress.invalidations, scope_ref, invalidation.id)) continue;
      if (progress.phases?.[scope_ref]?.status === 'blocked') {
        progress.phases[scope_ref].status = 'in_progress';
      }
    }
    return;
  }

  if (scope_type === 'journey') {
    for (const scope_ref of refs) {
      if (scope_still_blocked_by_invalidations(progress.invalidations, 'journey', scope_ref, invalidation.id)) continue;
      if (progress.journeys?.[scope_ref]?.status === 'blocked') {
        progress.journeys[scope_ref].status = 'in_progress';
      }
    }
    return;
  }

  if (scope_type === 'feature') {
    for (const scope_ref of refs) {
      if (scope_still_blocked_by_invalidations(progress.invalidations, 'feature', scope_ref, invalidation.id)) continue;
      if (progress.features?.[scope_ref]?.status === 'blocked') {
        progress.features[scope_ref].status = 'in_progress';
      }
    }
  }
}

export function remediation_evidence_matches_scope(record, invalidation) {
  const affected = invalidation.affected_scope || {};
  const refs = affected.refs || [];
  if (!refs.length) return false;

  if (affected.type === 'phase') {
    return refs.includes(record.scope?.phase);
  }
  if (affected.type === 'journey') {
    return refs.includes(record.scope?.journey_id);
  }
  if (affected.type === 'feature') {
    return refs.includes(record.scope?.feature_id);
  }

  return false;
}

export function replacement_approval_matches_scope(approval, invalidation) {
  const affected = invalidation.affected_scope || {};
  const refs = affected.refs || [];
  if (!refs.includes(approval.scope?.ref)) return false;
  if (affected.type === 'phase') return approval.scope?.type === 'phase';
  if (affected.type === 'journey') return approval.scope?.type === 'journey';
  if (affected.type === 'feature') return approval.scope?.type === 'feature';
  return false;
}

export function remediation_evidence_is_temporally_valid(record, invalidation) {
  if (!is_valid_iso_timestamp(record.captured_at)) {
    return { ok: false, error: `remediation evidence ${record.id} requires a valid captured_at timestamp` };
  }
  if (!is_valid_iso_timestamp(invalidation.created_at)) {
    return { ok: false, error: `invalidation ${invalidation.id} has invalid created_at timestamp` };
  }
  if (!timestamp_is_after(record.captured_at, invalidation.created_at)) {
    return { ok: false, error: `remediation evidence ${record.id} was captured before invalidation ${invalidation.id}` };
  }
  return { ok: true };
}

export function replacement_approval_is_temporally_valid(approval, invalidation) {
  if (!is_valid_iso_timestamp(approval.approved_at)) {
    return { ok: false, error: `replacement approval ${approval.id} requires a valid approved_at timestamp` };
  }
  if (!is_valid_iso_timestamp(invalidation.created_at)) {
    return { ok: false, error: `invalidation ${invalidation.id} has invalid created_at timestamp` };
  }
  if (!timestamp_is_after(approval.approved_at, invalidation.created_at)) {
    return { ok: false, error: `replacement approval ${approval.id} predates invalidation ${invalidation.id}` };
  }
  return { ok: true };
}

export function remediation_evidence_is_valid(record, target, root_path) {
  if (!remediation_evidence_matches_scope(record, target)) {
    return { ok: false, error: `remediation evidence ${record.id} does not match affected scope` };
  }
  const temporal_check = remediation_evidence_is_temporally_valid(record, target);
  if (!temporal_check.ok) return temporal_check;
  if (root_path) {
    const absolute = resolve_repo_path(root_path, record.path);
    if (!fs.existsSync(absolute)) {
      return { ok: false, error: `remediation evidence file missing: ${record.path}` };
    }
    if (file_hash(absolute) !== record.hash) {
      return { ok: false, error: `remediation evidence ${record.id} has stale hash for ${record.path}` };
    }
  }
  return { ok: true };
}

export function resolve_invalidation_with_integrity(progress, invalidation_id, {
  remediation_evidence_ids = [],
  replacement_approval_ids = [],
  root_path = null,
} = {}) {
  const invalidations = progress.invalidations || [];
  const target = invalidations.find((item) => item.id === invalidation_id);
  if (!target) return { ok: false, error: `unknown invalidation ${invalidation_id}` };
  if (target.resolved) return { ok: false, error: `invalidation ${invalidation_id} is already resolved` };
  if (!is_known_invalidation_scope_type(target.affected_scope?.type)) {
    return { ok: false, error: `invalidation ${invalidation_id} has unsupported scope type ${target.affected_scope?.type}` };
  }
  if (!remediation_evidence_ids.length) {
    return { ok: false, error: 'remediation evidence is required to resolve invalidation' };
  }
  if (!replacement_approval_ids.length) {
    return { ok: false, error: 'replacement approval is required to resolve invalidation' };
  }

  const evidence_by_id = new Map((progress.evidence || []).map((item) => [item.id, item]));
  for (const evidence_id of remediation_evidence_ids) {
    const record = evidence_by_id.get(evidence_id);
    if (!record) {
      return { ok: false, error: `unknown remediation evidence ${evidence_id}` };
    }
    const evidence_check = remediation_evidence_is_valid(record, target, root_path);
    if (!evidence_check.ok) return evidence_check;
  }

  const approvals_by_id = new Map((progress.approvals || []).map((item) => [item.id, item]));
  for (const approval_id of replacement_approval_ids) {
    const approval = approvals_by_id.get(approval_id);
    if (!approval_is_valid(approval)) {
      return { ok: false, error: `invalid replacement approval ${approval_id}` };
    }
    if (!approval_is_approved(approval)) {
      return { ok: false, error: `replacement approval ${approval_id} must be approved` };
    }
    if (!replacement_approval_matches_scope(approval, target)) {
      return { ok: false, error: `replacement approval ${approval_id} does not match affected scope` };
    }
    const temporal_check = replacement_approval_is_temporally_valid(approval, target);
    if (!temporal_check.ok) return temporal_check;
  }

  target.resolved = true;
  target.resolved_at = new Date().toISOString();
  target.remediation_evidence_ids = remediation_evidence_ids;
  target.replacement_approval_ids = replacement_approval_ids;
  unblock_phases_after_resolve(progress, target);
  return { ok: true, invalidation: target };
}

import {
  approval_is_approved,
  approval_is_valid,
  assert_client_facing_signoff_ready,
  create_approval_record,
} from './approvals.mjs';
import {
  remediation_evidence_is_valid,
  resolve_invalidation_with_integrity,
} from './invalidation_integrity.mjs';
import { get_blocking_invalidations } from './invalidation_state.mjs';
import { CLIENT_FACING_PHASES } from './phase_evidence.mjs';
import { PHASES } from './phases.mjs';

function unique_ids(ids) {
  return [...new Set((ids || []).filter(Boolean))];
}

export function validate_replacement_approval_context({
  progress,
  invalidation_id,
  remediation_evidence_ids,
  scope_type,
  scope_ref,
  root_path,
}) {
  if (scope_type !== 'phase') {
    return { ok: false, error: 'replacement approvals require phase scope' };
  }
  if (!progress.phases?.[scope_ref]) {
    return { ok: false, error: `unknown phase state ${scope_ref}` };
  }

  const target = (progress.invalidations || []).find(
    (invalidation) => invalidation.id === invalidation_id,
  );
  if (!target) {
    return { ok: false, error: `unknown invalidation ${invalidation_id}` };
  }
  if (target.resolved) {
    return { ok: false, error: `invalidation ${invalidation_id} is already resolved` };
  }
  if (target.affected_scope?.type !== 'phase'
    || !(target.affected_scope?.refs || []).includes(scope_ref)) {
    return {
      ok: false,
      error: `invalidation ${invalidation_id} does not affect phase ${scope_ref}`,
    };
  }

  const replacement_context = {
    invalidation_id,
    scope_type,
    scope_ref,
  };
  const other_invalidations = get_blocking_invalidations(
    progress.invalidations,
    replacement_context,
  );
  if (other_invalidations.length) {
    return {
      ok: false,
      error: `unresolved invalidations remain: ${other_invalidations.map((item) => item.id).join(', ')}`,
    };
  }

  const evidence_ids = unique_ids(remediation_evidence_ids);
  if (!evidence_ids.length) {
    return {
      ok: false,
      error: `replacement approval for ${invalidation_id} requires phase-scoped remediation evidence`,
    };
  }

  const evidence_by_id = new Map((progress.evidence || []).map((record) => [record.id, record]));
  for (const evidence_id of evidence_ids) {
    const record = evidence_by_id.get(evidence_id);
    if (!record) {
      return { ok: false, error: `unknown remediation evidence ${evidence_id}` };
    }
    if (record.scope?.phase !== scope_ref) {
      return {
        ok: false,
        error: `remediation evidence ${evidence_id} must be scoped to phase ${scope_ref}`,
      };
    }
    const evidence_check = remediation_evidence_is_valid(record, target, root_path);
    if (!evidence_check.ok) {
      return evidence_check;
    }
  }

  return {
    ok: true,
    target,
    replacement_context,
    remediation_evidence_ids: evidence_ids,
  };
}

export function build_replacement_approval_transaction({
  progress,
  invalidation_id,
  remediation_evidence_ids,
  scope_type,
  scope_ref,
  actor,
  artifact_paths,
  root_path,
  notes = '',
  stakeholder_requested = false,
  stakeholder_obtained = false,
}) {
  const preflight = validate_replacement_approval_context({
    progress,
    invalidation_id,
    remediation_evidence_ids,
    scope_type,
    scope_ref,
    root_path,
  });
  if (!preflight.ok) {
    return preflight;
  }
  if (!actor) {
    return { ok: false, error: 'replacement approval requires an actor' };
  }
  if (!(artifact_paths || []).length) {
    return { ok: false, error: 'replacement approval requires at least one artifact' };
  }

  const signoff = assert_client_facing_signoff_ready(
    progress,
    scope_ref,
    stakeholder_obtained,
    root_path,
  );
  if (!signoff.ok) {
    return signoff;
  }

  const approval = create_approval_record({
    approvals: progress.approvals,
    scope_type,
    scope_ref,
    decision: 'approved',
    actor,
    actor_role: 'product_owner',
    approval_source: 'invalidation_replacement',
    artifact_paths,
    root_path,
    notes,
    stakeholder_prompt: {
      required: CLIENT_FACING_PHASES.has(scope_ref),
      requested: stakeholder_requested,
      obtained: stakeholder_obtained,
      notes,
    },
  });
  if (!approval_is_valid(approval) || !approval_is_approved(approval)) {
    return { ok: false, error: 'replacement approval record failed validation' };
  }

  const candidate_progress = structuredClone(progress);
  if (!Array.isArray(candidate_progress.approvals)) {
    candidate_progress.approvals = [];
  }
  candidate_progress.approvals.push(approval);
  candidate_progress.phases[scope_ref] = {
    ...candidate_progress.phases[scope_ref],
    status: 'approved',
    approved_at: approval.approved_at,
    approved_by: actor,
    approval_id: approval.id,
  };

  const phase_index = PHASES.indexOf(scope_ref);
  const next_phase = PHASES[phase_index + 1];
  if (next_phase && candidate_progress.phases[next_phase]?.status === 'blocked') {
    candidate_progress.phases[next_phase].status = 'in_progress';
    candidate_progress.project.current_phase = next_phase;
  }

  const resolution = resolve_invalidation_with_integrity(
    candidate_progress,
    invalidation_id,
    {
      remediation_evidence_ids: preflight.remediation_evidence_ids,
      replacement_approval_ids: [approval.id],
      root_path,
    },
  );
  if (!resolution.ok) {
    return resolution;
  }

  return {
    ok: true,
    progress: candidate_progress,
    approval,
    invalidation: resolution.invalidation,
    replacement_context: preflight.replacement_context,
    remediation_evidence_ids: preflight.remediation_evidence_ids,
  };
}

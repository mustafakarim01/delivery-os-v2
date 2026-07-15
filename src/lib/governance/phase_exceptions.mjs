import fs from 'node:fs';
import { approval_is_approved } from './approvals.mjs';
import { PHASES } from './phases.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';
import { find_audit_events, read_audit_events } from './audit.mjs';

export function validate_upstream_prerequisites(progress, phase_id) {
  const errors = [];
  const phase_index = PHASES.indexOf(phase_id);
  if (phase_index < 0) return { valid: false, errors: [`unknown phase ${phase_id}`] };

  for (let index = 0; index < phase_index; index += 1) {
    const upstream_phase = PHASES[index];
    const upstream_status = progress.phases?.[upstream_phase]?.status;
    if (!['approved', 'not_applicable'].includes(upstream_status)) {
      errors.push(`phase ${phase_id} cannot be not_applicable while upstream phase ${upstream_phase} is ${upstream_status}`);
    }
  }

  return { valid: errors.length === 0, errors };
}

export function validate_downstream_impact(progress, phase_id, options = {}) {
  if (options.allow_retroactive) {
    return { valid: true, errors: [] };
  }
  const errors = [];
  const phase_index = PHASES.indexOf(phase_id);
  if (phase_index < 0) return { valid: false, errors: [`unknown phase ${phase_id}`] };

  for (let index = phase_index + 1; index < PHASES.length; index += 1) {
    const downstream_phase = PHASES[index];
    const status = progress.phases?.[downstream_phase]?.status;
    if (['approved', 'in_progress'].includes(status)) {
      errors.push(`phase ${phase_id} cannot be marked not_applicable while downstream phase ${downstream_phase} is ${status}`);
    }
  }

  return { valid: errors.length === 0, errors };
}

export function validate_phase_metadata(progress) {
  const errors = [];
  for (const [phase_id, phase] of Object.entries(progress.phases || {})) {
    if (phase.status !== 'approved' && (phase.approval_id || phase.approved_at || phase.approved_by)) {
      errors.push(`phase ${phase_id} retains approval metadata but status is ${phase.status}`);
    }
    if (phase.status !== 'not_applicable' && (phase.exception_artifact || phase.exception_approval_id)) {
      errors.push(`phase ${phase_id} retains exception metadata but status is ${phase.status}`);
    }
  }
  return errors;
}

export function validate_not_applicable_phases(progress, root_path) {
  const errors = [];
  const events = read_audit_events(root_path);
  for (const [phase_id, phase] of Object.entries(progress.phases || {})) {
    if (phase.status !== 'not_applicable') continue;
    if (phase.approval_id || phase.approved_at || phase.approved_by) {
      errors.push(`phase ${phase_id} is not_applicable but retains stale approval metadata`);
    }
    if (!phase.exception_artifact) {
      errors.push(`phase ${phase_id} marked not_applicable without exception_artifact`);
      continue;
    }
    if (!phase.exception_approval_id) {
      errors.push(`phase ${phase_id} marked not_applicable without exception_approval_id`);
      continue;
    }
    const artifact_path = resolve_repo_path(root_path, phase.exception_artifact);
    if (!fs.existsSync(artifact_path)) {
      errors.push(`phase ${phase_id} exception artifact missing: ${phase.exception_artifact}`);
    }
    const approval = (progress.approvals || []).find((item) => item.id === phase.exception_approval_id);
    if (!approval_is_approved(approval)) {
      errors.push(`phase ${phase_id} exception approval ${phase.exception_approval_id} must be an approved product-owner approval`);
    } else if (approval.actor_role !== 'product_owner') {
      errors.push(`phase ${phase_id} exception approval ${phase.exception_approval_id} must have actor_role product_owner`);
    } else if (approval.scope?.ref !== phase_id) {
      errors.push(`phase ${phase_id} exception approval ${phase.exception_approval_id} does not match phase scope`);
    }
    const upstream = validate_upstream_prerequisites(progress, phase_id);
    if (!upstream.valid) errors.push(...upstream.errors);
    const impact = validate_downstream_impact(progress, phase_id, { allow_retroactive: true });
    if (!impact.valid) errors.push(...impact.errors);
    if (!find_audit_events(events, { action: 'phase_not_applicable', ref: phase_id }).length) {
      errors.push(`phase ${phase_id} missing audit event for not_applicable exception`);
    }
  }
  return errors;
}

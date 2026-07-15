import crypto from 'node:crypto';
import fs from 'node:fs';
import { execSync } from 'node:child_process';
import { normalize_repo_path, resolve_repo_path } from '../utils/paths.mjs';
import { CLIENT_FACING_PHASES } from './phase_evidence.mjs';
import { po_chat_audit_gate_errors } from './po_chat_audit.mjs';

export function file_hash(file_path) {
  const content = fs.readFileSync(file_path);
  return `sha256:${crypto.createHash('sha256').update(content).digest('hex')}`;
}

export function get_git_identity() {
  try {
    const name = execSync('git config user.name', { encoding: 'utf8' }).trim();
    const email = execSync('git config user.email', { encoding: 'utf8' }).trim();
    return { name, email };
  } catch {
    return { name: null, email: null };
  }
}

export function next_approval_id(approvals) {
  const numbers = (approvals || [])
    .map((approval) => Number.parseInt(String(approval.id).replace('APR-', ''), 10))
    .filter((value) => Number.isFinite(value));
  const next = numbers.length ? Math.max(...numbers) + 1 : 1;
  return `APR-${String(next).padStart(3, '0')}`;
}

export function create_approval_record({
  approvals,
  scope_type,
  scope_ref,
  decision,
  actor,
  actor_role = 'product_owner',
  approval_source = 'cli',
  artifact_paths,
  root_path,
  notes = '',
  stakeholder_prompt = null,
}) {
  const git_identity = get_git_identity();
  const artifacts = artifact_paths.map((artifact_path) => {
    const normalized_path = normalize_repo_path(root_path, artifact_path);
    return {
      path: normalized_path,
      hash: file_hash(resolve_repo_path(root_path, normalized_path)),
    };
  });

  const stakeholder = stakeholder_prompt || {
    required: CLIENT_FACING_PHASES.has(scope_ref),
    requested: false,
    obtained: false,
    notes: '',
  };

  return {
    id: next_approval_id(approvals),
    scope: { type: scope_type, ref: scope_ref },
    decision,
    actor,
    actor_role,
    approval_source,
    git_identity,
    stakeholder_prompt: stakeholder,
    approved_at: new Date().toISOString(),
    artifacts,
    notes,
  };
}

export function find_latest_approval(approvals, scope_type, scope_ref) {
  return [...(approvals || [])]
    .reverse()
    .find((approval) => approval.scope.type === scope_type && approval.scope.ref === scope_ref);
}

export function approval_is_valid(approval) {
  if (!approval) return false;
  if (!['approved', 'changes_required', 'rejected'].includes(approval.decision)) return false;
  if (!approval.actor || !approval.approved_at) return false;
  if (!approval.actor_role) return false;
  if (!Array.isArray(approval.artifacts) || !approval.artifacts.length) return false;
  return approval.artifacts.every((artifact) => artifact.path && /^sha256:/.test(artifact.hash));
}

export function approval_is_approved(approval) {
  return approval_is_valid(approval) && approval.decision === 'approved';
}

export function assert_client_facing_signoff_ready(progress, phase_id, stakeholder_obtained, root_path = null) {
  if (!CLIENT_FACING_PHASES.has(phase_id)) return { ok: true };
  if (!stakeholder_obtained) {
    return { ok: false, error: `client-facing phase ${phase_id} requires --stakeholder-obtained before product owner approval` };
  }
  if (!stakeholder_signoff_evidence_exists(progress, phase_id)) {
    return {
      ok: false,
      error: `client-facing phase ${phase_id} requires phase-scoped approval_file or external_feedback evidence before approval`,
    };
  }
  if (root_path) {
    const chat_audit_errors = po_chat_audit_gate_errors(progress, root_path, phase_id);
    if (chat_audit_errors.length) {
      return { ok: false, error: chat_audit_errors[0] };
    }
    return verify_stakeholder_signoff_evidence(progress, root_path, phase_id);
  }
  return { ok: true };
}

export function revalidate_approval_hashes(progress, root_path) {
  const errors = [];
  for (const approval of progress.approvals || []) {
    for (const artifact of approval.artifacts || []) {
      const absolute = resolve_repo_path(root_path, artifact.path);
      if (!fs.existsSync(absolute)) {
        errors.push(`approval ${approval.id} artifact missing: ${artifact.path}`);
        continue;
      }
      const current_hash = file_hash(absolute);
      if (current_hash !== artifact.hash) {
        errors.push(`approval ${approval.id} stale hash for ${artifact.path}`);
      }
    }
  }
  return errors;
}

export function stakeholder_signoff_evidence_exists(progress, phase_id) {
  const signoff_types = new Set(['approval_file', 'external_feedback']);
  return (progress.evidence || []).some(
    (record) => record.scope?.phase === phase_id && signoff_types.has(record.type),
  );
}

export function verify_stakeholder_signoff_evidence(progress, root_path, phase_id) {
  const signoff_types = new Set(['approval_file', 'external_feedback']);
  const records = (progress.evidence || []).filter(
    (record) => record.scope?.phase === phase_id && signoff_types.has(record.type),
  );
  if (!records.length) {
    return {
      ok: false,
      error: `client-facing phase ${phase_id} requires phase-scoped approval_file or external_feedback evidence before approval`,
    };
  }
  for (const record of records) {
    const absolute = resolve_repo_path(root_path, record.path);
    if (!fs.existsSync(absolute)) {
      return { ok: false, error: `signoff evidence file missing: ${record.path}` };
    }
    if (file_hash(absolute) !== record.hash) {
      return { ok: false, error: `stale signoff evidence hash for ${record.path}` };
    }
  }
  return { ok: true };
}

export function validate_stakeholder_prompts(progress) {
  const errors = [];
  for (const approval of progress.approvals || []) {
    if (!CLIENT_FACING_PHASES.has(approval.scope?.ref)) continue;
    const prompt = approval.stakeholder_prompt;
    if (!prompt) {
      errors.push(`approval ${approval.id} missing stakeholder prompt record for client-facing phase`);
      continue;
    }
    if (prompt.required && approval.decision === 'approved' && !prompt.obtained) {
      errors.push(`approval ${approval.id} approved without stakeholder signoff obtained`);
    }
    if (prompt.required && approval.decision === 'approved' && prompt.obtained) {
      if (!stakeholder_signoff_evidence_exists(progress, approval.scope.ref)) {
        errors.push(`approval ${approval.id} claims stakeholder signoff but lacks approval_file or external_feedback evidence for ${approval.scope.ref}`);
      }
    }
  }
  return errors;
}

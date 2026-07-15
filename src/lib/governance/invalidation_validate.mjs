import fs from 'node:fs';
import { approval_is_approved, approval_is_valid } from './approvals.mjs';
import {
  remediation_evidence_matches_scope,
  remediation_evidence_is_temporally_valid,
  replacement_approval_is_temporally_valid,
  replacement_approval_matches_scope,
} from './invalidation_integrity.mjs';
import { is_known_invalidation_scope_type } from './invalidation_scope.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';
import { file_hash } from './approvals.mjs';

export function validate_resolved_invalidations(progress, root_path) {
  const errors = [];
  const evidence_by_id = new Map((progress.evidence || []).map((item) => [item.id, item]));
  const approvals_by_id = new Map((progress.approvals || []).map((item) => [item.id, item]));

  for (const invalidation of progress.invalidations || []) {
    const scope_type = invalidation.affected_scope?.type;
    if (scope_type && !is_known_invalidation_scope_type(scope_type)) {
      errors.push(`invalidation ${invalidation.id} uses unsupported scope type ${scope_type}`);
    }

    if (!invalidation.resolved) continue;

    if (!invalidation.resolved_at) {
      errors.push(`invalidation ${invalidation.id} is resolved without resolved_at`);
    }
    if (!(invalidation.remediation_evidence_ids || []).length) {
      errors.push(`invalidation ${invalidation.id} is resolved without remediation evidence`);
    }
    if (!(invalidation.replacement_approval_ids || []).length) {
      errors.push(`invalidation ${invalidation.id} is resolved without replacement approvals`);
    }

    for (const evidence_id of invalidation.remediation_evidence_ids || []) {
      const record = evidence_by_id.get(evidence_id);
      if (!record) {
        errors.push(`invalidation ${invalidation.id} references unknown remediation evidence ${evidence_id}`);
        continue;
      }
      if (!remediation_evidence_matches_scope(record, invalidation)) {
        errors.push(`invalidation ${invalidation.id} remediation evidence ${evidence_id} does not match affected scope`);
      }
      const temporal_result = remediation_evidence_is_temporally_valid(record, invalidation);
      if (!temporal_result.ok) errors.push(`invalidation ${invalidation.id} ${temporal_result.error}`);
      if (root_path) {
        const absolute = resolve_repo_path(root_path, record.path);
        if (!fs.existsSync(absolute)) {
          errors.push(`invalidation ${invalidation.id} remediation evidence file missing: ${record.path}`);
        } else if (file_hash(absolute) !== record.hash) {
          errors.push(`invalidation ${invalidation.id} remediation evidence ${evidence_id} has stale hash`);
        }
      }
    }

    for (const approval_id of invalidation.replacement_approval_ids || []) {
      const approval = approvals_by_id.get(approval_id);
      if (!approval_is_valid(approval)) {
        errors.push(`invalidation ${invalidation.id} references invalid replacement approval ${approval_id}`);
        continue;
      }
      if (!approval_is_approved(approval)) {
        errors.push(`invalidation ${invalidation.id} replacement approval ${approval_id} must be approved`);
        continue;
      }
      if (!replacement_approval_matches_scope(approval, invalidation)) {
        errors.push(`invalidation ${invalidation.id} replacement approval ${approval_id} does not match affected scope`);
      }
      const temporal_result = replacement_approval_is_temporally_valid(approval, invalidation);
      if (!temporal_result.ok) errors.push(`invalidation ${invalidation.id} ${temporal_result.error}`);
    }
  }

  return errors;
}

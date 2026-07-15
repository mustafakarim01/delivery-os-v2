export {
  get_blocking_invalidations,
  get_unresolved_invalidations,
} from './invalidation_state.mjs';

export function next_invalidation_id(invalidations) {
  const numbers = (invalidations || [])
    .map((invalidation) => Number.parseInt(String(invalidation.id).replace('INV-', ''), 10))
    .filter((value) => Number.isFinite(value));
  const next = numbers.length ? Math.max(...numbers) + 1 : 1;
  return `INV-${String(next).padStart(3, '0')}`;
}

export { resolve_invalidation_with_integrity as resolve_invalidation } from './invalidation_integrity.mjs';

export function create_invalidation_record({
  invalidations,
  upstream_artifact,
  affected_scope_type,
  affected_scope_refs,
  reason,
}) {
  return {
    id: next_invalidation_id(invalidations),
    upstream_artifact,
    affected_scope: {
      type: affected_scope_type,
      refs: affected_scope_refs,
    },
    reason,
    created_at: new Date().toISOString(),
    resolved: false,
    remediation_evidence_ids: [],
    replacement_approval_ids: [],
  };
}

import { PHASES } from './phases.mjs';

export function get_unresolved_invalidations(invalidations) {
  return (invalidations || []).filter((invalidation) => !invalidation.resolved);
}

function invalidation_order(invalidation) {
  if (invalidation?.affected_scope?.type !== 'phase') return -1;
  const indices = (invalidation.affected_scope.refs || [])
    .map((phase_id) => PHASES.indexOf(phase_id))
    .filter((phase_index) => phase_index >= 0);
  return indices.length ? Math.min(...indices) : -1;
}

function compare_invalidations(left, right) {
  const order_difference = invalidation_order(left) - invalidation_order(right);
  if (order_difference !== 0) return order_difference;
  return String(left?.id || '').localeCompare(String(right?.id || ''));
}

export function get_blocking_invalidations(invalidations, replacement_context = null) {
  const unresolved = get_unresolved_invalidations(invalidations).sort(compare_invalidations);
  if (!replacement_context || replacement_context.scope_type !== 'phase') {
    return unresolved;
  }

  const target = unresolved.find(
    (invalidation) => invalidation.id === replacement_context.invalidation_id,
  );
  if (target?.affected_scope?.type !== replacement_context.scope_type) {
    return unresolved;
  }
  if (!(target.affected_scope?.refs || []).includes(replacement_context.scope_ref)) {
    return unresolved;
  }

  const target_index = PHASES.indexOf(replacement_context.scope_ref);
  if (target_index < 0) return unresolved;

  return unresolved.filter((invalidation) => {
    if (invalidation.id === target.id) return false;
    if (invalidation?.affected_scope?.type !== 'phase') return true;
    const refs = invalidation.affected_scope.refs || [];
    if (!refs.length) return true;
    return refs.some((phase_id) => {
      const phase_index = PHASES.indexOf(phase_id);
      return phase_index < 0 || phase_index <= target_index;
    });
  });
}

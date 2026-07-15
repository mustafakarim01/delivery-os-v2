export function get_unresolved_invalidations(invalidations) {
  return (invalidations || []).filter((invalidation) => !invalidation.resolved);
}

export function get_blocking_invalidations(invalidations, replacement_context = null) {
  const unresolved = get_unresolved_invalidations(invalidations);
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

  return unresolved.filter((invalidation) => invalidation.id !== target.id);
}

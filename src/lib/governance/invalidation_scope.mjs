export const INVALIDATION_SCOPE_TYPES = new Set(['phase', 'journey', 'feature']);

export function is_known_invalidation_scope_type(scope_type) {
  return INVALIDATION_SCOPE_TYPES.has(scope_type);
}

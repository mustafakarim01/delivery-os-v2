import fs from 'node:fs';
import { resolve_repo_path } from '../utils/paths.mjs';
import { is_known_phase } from './phases.mjs';
import { registry_has_feature, registry_has_journey, validate_registry_semantics } from './registry.mjs';

import { is_known_invalidation_scope_type } from './invalidation_scope.mjs';

export function validate_invalidation_create(progress, registry, root_path, {
  upstream_artifact,
  scope_type,
  scope_refs,
}) {
  const errors = [];
  if (!is_known_invalidation_scope_type(scope_type)) {
    errors.push(`unsupported invalidation scope type ${scope_type}`);
  }
  const absolute = resolve_repo_path(root_path, upstream_artifact);
  if (!fs.existsSync(absolute)) {
    errors.push(`upstream artifact missing: ${upstream_artifact}`);
  }
  const registry_semantics = validate_registry_semantics(registry);
  if (!registry_semantics.valid) {
    errors.push(`registry semantic validation failed: ${registry_semantics.errors[0]}`);
  }
  if (!scope_refs.length) {
    errors.push('at least one scope ref is required');
  }
  for (const scope_ref of scope_refs) {
    if (scope_type === 'phase' && !is_known_phase(scope_ref)) {
      errors.push(`unknown phase scope ref ${scope_ref}`);
    }
    if (scope_type === 'journey') {
      if (!registry_has_journey(registry, scope_ref)) errors.push(`unknown journey scope ref ${scope_ref}`);
    }
    if (scope_type === 'feature') {
      if (!registry_has_feature(registry, scope_ref)) errors.push(`unknown feature scope ref ${scope_ref}`);
    }
  }
  return { valid: errors.length === 0, errors };
}

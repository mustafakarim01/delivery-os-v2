import path from 'node:path';
import { validate_config_document } from '../schema/validate.mjs';
import { read_yaml } from '../schema/loader.mjs';
import { exists } from '../utils/fs.mjs';
import { DELIVERY_DIRS } from '../governance/phases.mjs';
import { validate_frameio_local_cache } from './frameio_local.mjs';
import { is_frameio_enabled } from '../adapters/frameio.mjs';

export function validate_setup_state({
  project_root,
  progress_path,
  registry_path,
  legacy_map_path,
  config_path,
  manifest_path,
}) {
  const errors = [];
  const warnings = [];

  if (!exists(progress_path)) errors.push('missing docs/delivery/progress.yaml');
  if (!exists(registry_path)) errors.push('missing docs/delivery/registry.yaml');
  if (!exists(legacy_map_path)) errors.push('missing docs/delivery/legacy-source-map.yaml');
  if (!exists(config_path)) errors.push('missing delivery.config.yaml');
  if (!exists(manifest_path)) warnings.push('missing .cursor/delivery-os-manifest.json (sync may not have run)');

  for (const dir_name of DELIVERY_DIRS) {
    if (!exists(path.join(project_root, 'docs', 'delivery', dir_name))) {
      errors.push(`missing docs/delivery/${dir_name}/`);
    }
  }

  let config = null;
  if (exists(config_path)) {
    config = read_yaml(config_path);
    const config_result = validate_config_document(config);
    if (!config_result.valid) errors.push(...config_result.errors.map((error) => `config ${error}`));
    if (is_frameio_enabled(config)) {
      const frameio_check = validate_frameio_local_cache(project_root, { frameio_enabled: true });
      if (!frameio_check.valid) errors.push(...frameio_check.errors);
    }
  }

  if (exists(progress_path)) {
    const progress = read_yaml(progress_path);
    if (!progress.project?.adapter_locked) {
      warnings.push('adapter is not locked yet');
    }
    if (!progress.interview?.questions?.length) {
      warnings.push('interview is not seeded yet');
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    setup_ready: errors.length === 0,
  };
}

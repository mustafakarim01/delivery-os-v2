import fs from 'node:fs';
import { validate_full_config } from './validate_config.mjs';
import { config_file_hash } from './config_hash.mjs';

export function validate_locked_config_integrity(progress, config_path, config) {
  const errors = [];
  if (!progress?.project?.adapter_locked) return errors;
  if (!config_path || !fs.existsSync(config_path)) {
    errors.push('adapter is locked but delivery.config.yaml is missing');
    return errors;
  }

  const full_config_result = validate_full_config(config);
  if (!full_config_result.valid) {
    errors.push(...full_config_result.errors.map((error) => `locked config ${error}`));
  }

  const current_hash = config_file_hash(config_path);
  const locked_hash = progress.project?.adapter_config_hash;
  if (!locked_hash) {
    errors.push('adapter is locked but adapter_config_hash is missing; re-run delivery-os adapter lock');
  } else if (locked_hash !== current_hash) {
    errors.push('delivery.config.yaml hash does not match locked adapter_config_hash');
  }

  return errors;
}

import { validate_adapter_config } from './contracts.mjs';
import { is_frameio_enabled } from './frameio.mjs';

const PLACEHOLDER_PREFIX_PATTERN = /^(replace-me|your-|example|todo)/i;
const PLACEHOLDER_SUBSTRINGS = [
  'replace-me',
  'your-org',
  'example.com',
  'example.org',
  '/todo',
  'todo-',
];

export function is_placeholder_value(value) {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (PLACEHOLDER_PREFIX_PATTERN.test(trimmed)) return true;
  const lower = trimmed.toLowerCase();
  return PLACEHOLDER_SUBSTRINGS.some((fragment) => lower.includes(fragment));
}

function should_skip_placeholder_path(path_segments, config) {
  if (path_segments[0] === 'adapters' && path_segments[1] === 'frameio' && !is_frameio_enabled(config)) {
    return true;
  }
  return false;
}

export function scan_config_for_placeholders(config, value = config, path_segments = []) {
  const errors = [];
  if (should_skip_placeholder_path(path_segments, config)) return errors;

  if (typeof value === 'string') {
    if (is_placeholder_value(value)) {
      errors.push(`config ${path_segments.join('.')} uses placeholder value "${value}"`);
    }
    return errors;
  }

  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      errors.push(...scan_config_for_placeholders(config, item, [...path_segments, String(index)]));
    });
    return errors;
  }

  if (value && typeof value === 'object') {
    for (const [key, nested_value] of Object.entries(value)) {
      errors.push(...scan_config_for_placeholders(config, nested_value, [...path_segments, key]));
    }
  }

  return errors;
}

export function validate_adapter_contracts(config) {
  const errors = [];
  const adapters = config?.adapters || {};

  for (const [adapter_id, adapter_config] of Object.entries(adapters)) {
    if (adapter_id === 'frameio' && !adapter_config?.enabled) continue;
    const result = validate_adapter_config(adapter_id, adapter_config);
    if (!result.valid) errors.push(...result.errors);
    for (const [field, value] of Object.entries(adapter_config || {})) {
      if (typeof value === 'string' && is_placeholder_value(value)) {
        errors.push(`adapter ${adapter_id}.${field} still uses placeholder value "${value}"`);
      }
    }
  }

  if (is_frameio_enabled(config)) {
    const frameio = adapters.frameio || {};
    for (const field of ['account_id', 'project_id']) {
      if (!frameio[field] || is_placeholder_value(frameio[field])) {
        errors.push(`frameio adapter requires real ${field} when enabled`);
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

export function validate_full_config(config) {
  const errors = [
    ...scan_config_for_placeholders(config),
    ...validate_adapter_contracts(config).errors,
  ];
  return { valid: errors.length === 0, errors };
}

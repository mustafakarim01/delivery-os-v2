import fs from 'node:fs';
import path from 'node:path';

export function normalize_registry(registry) {
  return {
    version: registry?.version ?? 2,
    journeys: registry?.journeys || {},
    features: registry?.features || {},
  };
}

export function slugify_title(title) {
  return String(title || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
}

export function journey_directory_name(journey_id, title) {
  const slug = slugify_title(title);
  return slug ? `${journey_id}-${slug}` : String(journey_id || '');
}

export function evidence_journey_directory_name(journey_id, title) {
  return journey_directory_name(journey_id, title);
}

export function feature_directory_name(feature_id, title) {
  const slug = slugify_title(title);
  return slug ? `${feature_id}-${slug}` : String(feature_id || '');
}

function directory_name_errors({ root_path, parent_dir, id, expected_name, label }) {
  if (!root_path || !id || !expected_name) return [];
  const absolute_parent = path.join(root_path, parent_dir);
  if (!fs.existsSync(absolute_parent)) return [];

  const current_names = fs.readdirSync(absolute_parent, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
  if (current_names.includes(expected_name)) return [];
  if (current_names.includes(id)) {
    return [`${label} ${id} directory must be ${parent_dir}/${expected_name}, not ${parent_dir}/${id}`];
  }
  const matching_prefix = current_names.find((name) => name.startsWith(`${id}-`));
  if (matching_prefix) {
    return [`${label} ${id} directory must be ${parent_dir}/${expected_name}, not ${parent_dir}/${matching_prefix}`];
  }
  return [`${label} ${id} missing directory ${parent_dir}/${expected_name}`];
}

export function registry_has_journey(registry, journey_id) {
  if (!journey_id) return false;
  return Boolean(normalize_registry(registry).journeys[journey_id]);
}

export function registry_has_feature(registry, feature_id) {
  if (!feature_id) return false;
  return Boolean(normalize_registry(registry).features[feature_id]);
}

const TRACE_ID_PATTERN = /^([A-Za-z]+)-(\d{3,})$/;

/**
 * @param {string} id
 * @param {string} prefix e.g. Journey, Feature, CJ
 * @returns {number | null}
 */
export function parse_trace_numeric_id(id, prefix) {
  if (typeof id !== 'string') return null;
  const match = id.match(TRACE_ID_PATTERN);
  if (!match || match[1] !== prefix) return null;
  const numeric = Number.parseInt(match[2], 10);
  return Number.isFinite(numeric) ? numeric : null;
}

/**
 * @param {string[]} ids
 * @param {string} prefix
 * @param {string} label
 * @returns {string[]}
 */
export function validate_contiguous_trace_ids(ids, prefix, label) {
  const errors = [];
  if (!ids.length) return errors;

  const numerics = [];
  for (const id of ids) {
    const numeric = parse_trace_numeric_id(id, prefix);
    if (numeric === null) {
      errors.push(`${label} id ${id} must match ${prefix}-NNN`);
      continue;
    }
    numerics.push(numeric);
  }
  if (errors.length) return errors;

  const sorted = [...new Set(numerics)].sort((left, right) => left - right);
  if (sorted[0] !== 1) {
    errors.push(`${label} IDs must be contiguous ${prefix}-001..${prefix}-NNN; expected to start at ${prefix}-001, found ${prefix}-${String(sorted[0]).padStart(3, '0')}`);
    return errors;
  }

  for (let index = 1; index < sorted.length; index += 1) {
    const expected = sorted[index - 1] + 1;
    if (sorted[index] !== expected) {
      const missing = `${prefix}-${String(expected).padStart(3, '0')}`;
      const after = `${prefix}-${String(sorted[index - 1]).padStart(3, '0')}`;
      errors.push(`${label} IDs must be contiguous ${prefix}-001..${prefix}-NNN; missing ${missing} after ${after}`);
      break;
    }
  }

  return errors;
}

export function validate_registry_semantics(registry) {
  const errors = [];
  const normalized_registry = normalize_registry(registry);
  const journeys = normalized_registry.journeys;
  const features = normalized_registry.features;

  errors.push(
    ...validate_contiguous_trace_ids(Object.keys(journeys), 'Journey', 'registry journey'),
  );
  errors.push(
    ...validate_contiguous_trace_ids(Object.keys(features), 'Feature', 'registry feature'),
  );

  const feature_ids_by_journey_id = new Map();
  for (const [feature_id, feature] of Object.entries(features)) {
    const journey_id = feature?.journey_id;
    if (!journey_id) {
      errors.push(`registry feature ${feature_id} missing journey_id`);
      continue;
    }
    if (!journeys[journey_id]) {
      errors.push(`registry feature ${feature_id} references unknown journey ${journey_id}`);
      continue;
    }
    if (!feature_ids_by_journey_id.has(journey_id)) feature_ids_by_journey_id.set(journey_id, new Set());
    feature_ids_by_journey_id.get(journey_id).add(feature_id);
  }

  for (const [journey_id, journey] of Object.entries(journeys)) {
    const feature_ids = Array.isArray(journey?.feature_ids) ? journey.feature_ids : [];
    const seen_feature_ids = new Set();
    for (const feature_id of feature_ids) {
      if (seen_feature_ids.has(feature_id)) {
        errors.push(`registry journey ${journey_id} contains duplicate feature_id ${feature_id}`);
        continue;
      }
      seen_feature_ids.add(feature_id);
      const feature = features[feature_id];
      if (!feature) {
        errors.push(`registry journey ${journey_id} references unknown feature ${feature_id}`);
        continue;
      }
      if (feature.journey_id !== journey_id) {
        errors.push(
          `registry journey ${journey_id} feature ${feature_id} points to ${feature.journey_id}`,
        );
      }
    }

    for (const feature_id of feature_ids_by_journey_id.get(journey_id) || []) {
      if (!seen_feature_ids.has(feature_id)) {
        errors.push(
          `registry journey ${journey_id} missing feature_ids entry for feature ${feature_id}`,
        );
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

export function validate_registry_directory_names(registry, root_path, options = {}) {
  const errors = [];
  const normalized_registry = normalize_registry(registry);
  const layout = options.layout || null;
  const is_split = Boolean(layout?.is_split);

  for (const [journey_id, journey] of Object.entries(normalized_registry.journeys)) {
    const expected_name = journey_directory_name(journey_id, journey?.title);
    if (is_split) {
      errors.push(...directory_name_errors({
        root_path,
        parent_dir: layout.journeys_review_parent_rel,
        id: journey_id,
        expected_name,
        label: 'registry journey review',
      }));
      errors.push(...directory_name_errors({
        root_path,
        parent_dir: layout.journeys_machine_parent_rel,
        id: journey_id,
        expected_name,
        label: 'registry journey machine',
      }));
    } else {
      errors.push(...directory_name_errors({
        root_path,
        parent_dir: 'docs/delivery/journeys',
        id: journey_id,
        expected_name,
        label: 'registry journey',
      }));
    }
  }
  for (const [feature_id, feature] of Object.entries(normalized_registry.features)) {
    const expected_name = feature_directory_name(feature_id, feature?.title);
    if (is_split) {
      errors.push(...directory_name_errors({
        root_path,
        parent_dir: layout.features_review_parent_rel,
        id: feature_id,
        expected_name,
        label: 'registry feature review',
      }));
      errors.push(...directory_name_errors({
        root_path,
        parent_dir: layout.features_machine_parent_rel,
        id: feature_id,
        expected_name,
        label: 'registry feature machine',
      }));
    } else {
      errors.push(...directory_name_errors({
        root_path,
        parent_dir: 'docs/delivery/features',
        id: feature_id,
        expected_name,
        label: 'registry feature',
      }));
    }
  }
  return { valid: errors.length === 0, errors };
}

import fs from 'node:fs';
import path from 'node:path';
import { validate_contiguous_trace_ids } from './registry.mjs';
import { validate_document } from '../schema/loader.mjs';
import { read_yaml } from '../schema/loader.mjs';

export const EXISTING_SYSTEMS_MAP_PATH = 'docs/delivery/discovery/existing-systems-map.yaml';
export const CRITICAL_JOURNEYS_PATH = 'docs/delivery/discovery/critical-journeys.yaml';

export function load_existing_systems_map(root_path) {
  const file_path = path.join(root_path, EXISTING_SYSTEMS_MAP_PATH);
  if (!fs.existsSync(file_path)) return null;
  return read_yaml(file_path);
}

export function load_critical_journeys(root_path) {
  const file_path = path.join(root_path, CRITICAL_JOURNEYS_PATH);
  if (!fs.existsSync(file_path)) return null;
  return read_yaml(file_path);
}

export function validate_existing_systems_map(document) {
  return validate_document('delivery-existing-systems-map.schema.json', document);
}

export function validate_critical_journeys(document) {
  return validate_document('delivery-critical-journeys.schema.json', document);
}

/**
 * @param {object} critical_journeys_doc
 * @returns {string[]}
 */
export function validate_critical_journeys_semantics(critical_journeys_doc) {
  const catalog = critical_journeys_doc?.critical_journeys || [];
  const ids = catalog.map((journey) => journey.id).filter(Boolean);
  return validate_contiguous_trace_ids(ids, 'CJ', 'critical journey');
}

export function validate_discovery_artifacts(root_path) {
  const errors = [];

  const systems_map = load_existing_systems_map(root_path);
  if (!systems_map) {
    errors.push(`missing ${EXISTING_SYSTEMS_MAP_PATH}`);
    return { valid: false, errors };
  }
  const systems_schema = validate_existing_systems_map(systems_map);
  if (!systems_schema.valid) {
    errors.push(...systems_schema.errors.map((error) => `existing-systems-map schema: ${error}`));
  }

  const critical_journeys = load_critical_journeys(root_path);
  if (!critical_journeys) {
    errors.push(`missing ${CRITICAL_JOURNEYS_PATH}`);
    return { valid: false, errors };
  }
  const journeys_schema = validate_critical_journeys(critical_journeys);
  if (!journeys_schema.valid) {
    errors.push(...journeys_schema.errors.map((error) => `critical-journeys schema: ${error}`));
  }
  errors.push(...validate_critical_journeys_semantics(critical_journeys).map((error) => `critical-journeys: ${error}`));

  if (systems_map && critical_journeys) {
    errors.push(...validate_discovery_semantics(systems_map, critical_journeys));
  }

  return { valid: errors.length === 0, errors };
}

export function validate_discovery_semantics(systems_map, critical_journeys) {
  const errors = [];
  const system_ids = new Set((systems_map.systems || []).map((system) => system.id));
  const catalog = critical_journeys.critical_journeys || [];

  if (!catalog.length) {
    errors.push('critical-journeys catalog must contain at least one journey');
  }

  for (const journey of catalog) {
    for (const system_id of journey.system_ids || []) {
      if (!system_ids.has(system_id)) {
        errors.push(`critical journey ${journey.id} references unknown system ${system_id}`);
      }
    }
    if (journey.has_onsite_steps) {
      const touchpoints = journey.physical_touchpoints || [];
      if (!touchpoints.length) {
        errors.push(`critical journey ${journey.id} has onsite steps but no physical_touchpoints`);
      }
    }
  }

  for (const system of systems_map.systems || []) {
    for (const cj_ref of system.critical_journey_refs || []) {
      if (!catalog.some((journey) => journey.id === cj_ref)) {
        errors.push(`system ${system.id} references unknown critical journey ${cj_ref}`);
      }
    }
  }

  return errors;
}

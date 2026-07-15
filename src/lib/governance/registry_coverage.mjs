import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { phase_index } from './phases.mjs';
import { load_critical_journeys } from './discovery_validation.mjs';
import { normalize_registry } from './registry.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';

const COVERAGE_START_PHASE = '03_future_state_journeys_features';
const ACTIVE_PHASE_STATUSES = new Set(['in_progress', 'approved']);

function non_empty_string(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

export function registry_coverage_required(progress) {
  for (const [phase_id, phase_state] of Object.entries(progress?.phases || {})) {
    if (phase_index(phase_id) < phase_index(COVERAGE_START_PHASE)) continue;
    if (ACTIVE_PHASE_STATUSES.has(phase_state?.status)) return true;
  }
  return false;
}

export function load_future_state_spec_document(root_path, options = {}) {
  if (!root_path) return null;
  const layout = options.layout || detect_layout_from_disk(root_path, options.config);
  const spec_rel = layout?.future_state_spec_rel || 'docs/delivery/future-state/future-state-spec.yaml';
  const spec_path = resolve_repo_path(root_path, spec_rel);
  if (!fs.existsSync(spec_path)) return null;
  try {
    return YAML.parse(fs.readFileSync(spec_path, 'utf8'));
  } catch {
    return null;
  }
}

export function validate_registry_coverage(progress, registry, options = {}) {
  const errors = [];
  if (!registry_coverage_required(progress)) {
    return { valid: true, errors };
  }

  const normalized = normalize_registry(registry);
  const registry_journey_ids = Object.keys(normalized.journeys || {});
  const registry_feature_ids = Object.keys(normalized.features || {});

  const critical_journeys_doc = options.critical_journeys
    || (options.root_path ? load_critical_journeys(options.root_path) : null);
  const critical_journeys = critical_journeys_doc?.critical_journeys || [];

  if (critical_journeys.length) {
    const critical_count = critical_journeys.filter(
      (item) => item.business_criticality !== 'important',
    ).length || critical_journeys.length;

    if (registry_journey_ids.length < critical_count) {
      errors.push(
        `registry has ${registry_journey_ids.length} journey(s) but critical-journeys catalog requires at least ${critical_count}`,
      );
    }

    for (const critical_journey of critical_journeys) {
      if (!non_empty_string(critical_journey.maps_to_journey_id)) {
        errors.push(`critical journey ${critical_journey.id} missing maps_to_journey_id`);
        continue;
      }
      if (!normalized.journeys?.[critical_journey.maps_to_journey_id]) {
        errors.push(
          `critical journey ${critical_journey.id} maps_to_journey_id ${critical_journey.maps_to_journey_id} missing from registry.yaml`,
        );
      }
    }
  }

  const future_state_spec = options.future_state_spec
    || (options.root_path ? load_future_state_spec_document(options.root_path, options) : null);

  if (options.root_path && registry_journey_ids.length && !future_state_spec) {
    errors.push('future-state-spec.yaml is required when registry journeys exist');
    return { valid: false, errors };
  }

  if (future_state_spec) {
    const journey_specs = future_state_spec.journey_specs || [];
    const feature_specs = future_state_spec.feature_specs || [];
    const spec_journey_ids = new Set(journey_specs.map((spec) => spec.journey_id).filter(Boolean));
    const spec_feature_ids = new Set(feature_specs.map((spec) => spec.feature_id).filter(Boolean));

    if (registry_journey_ids.length && !journey_specs.length) {
      errors.push('future-state-spec.yaml journey_specs must be non-empty when registry has journeys');
    }

    for (const journey_id of registry_journey_ids) {
      if (!spec_journey_ids.has(journey_id)) {
        errors.push(`registry journey ${journey_id} missing from future-state-spec.yaml journey_specs`);
      }
    }

    for (const feature_id of registry_feature_ids) {
      if (!spec_feature_ids.has(feature_id)) {
        errors.push(`registry feature ${feature_id} missing from future-state-spec.yaml feature_specs`);
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

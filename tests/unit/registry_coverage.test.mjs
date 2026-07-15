import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { validate_registry_coverage } from '../../src/lib/governance/registry_coverage.mjs';

const registry_one_journey = {
  version: 2,
  journeys: {
    'Journey-001': { title: 'Production order', status: 'in_progress', feature_ids: ['Feature-001'] },
  },
  features: {
    'Feature-001': { title: 'Guest inquiry', status: 'in_progress', journey_id: 'Journey-001' },
  },
};

const progress_phase_03 = {
  phases: {
    '03_future_state_journeys_features': { status: 'in_progress' },
  },
};

test('registry coverage rejects under-scoped registry vs critical journeys', () => {
  const critical_journeys = {
    critical_journeys: [
      { id: 'CJ-001', maps_to_journey_id: 'Journey-001', business_criticality: 'critical' },
      { id: 'CJ-002', maps_to_journey_id: 'Journey-002', business_criticality: 'critical' },
    ],
  };
  const result = validate_registry_coverage(progress_phase_03, registry_one_journey, {
    critical_journeys,
    future_state_spec: { journey_specs: [{ journey_id: 'Journey-001' }], feature_specs: [{ feature_id: 'Feature-001' }] },
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /registry has 1 journey/.test(error)));
});

test('registry coverage rejects empty future-state journey_specs', () => {
  const critical_journeys = {
    critical_journeys: [
      { id: 'CJ-001', maps_to_journey_id: 'Journey-001', business_criticality: 'critical' },
    ],
  };
  const result = validate_registry_coverage(progress_phase_03, registry_one_journey, {
    critical_journeys,
    future_state_spec: { journey_specs: [], feature_specs: [] },
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /journey_specs must be non-empty/.test(error)));
});

test('registry coverage passes aligned registry, critical journeys, and future-state spec', () => {
  const registry = {
    version: 2,
    journeys: {
      'Journey-001': { title: 'Production order', status: 'in_progress', feature_ids: ['Feature-001'] },
      'Journey-002': { title: 'Kitchen planning', status: 'in_progress', feature_ids: ['Feature-002'] },
    },
    features: {
      'Feature-001': { title: 'Guest inquiry', status: 'in_progress', journey_id: 'Journey-001' },
      'Feature-002': { title: 'Kitchen board', status: 'in_progress', journey_id: 'Journey-002' },
    },
  };
  const critical_journeys = {
    critical_journeys: [
      { id: 'CJ-001', maps_to_journey_id: 'Journey-001', business_criticality: 'critical' },
      { id: 'CJ-002', maps_to_journey_id: 'Journey-002', business_criticality: 'critical' },
    ],
  };
  const future_state_spec = {
    journey_specs: [
      { journey_id: 'Journey-001', happy_path: [{ step_id: 'step-001', feature_ids: ['Feature-001'] }] },
      { journey_id: 'Journey-002', happy_path: [{ step_id: 'step-001', feature_ids: ['Feature-002'] }] },
    ],
    feature_specs: [
      { feature_id: 'Feature-001', journey_id: 'Journey-001' },
      { feature_id: 'Feature-002', journey_id: 'Journey-002' },
    ],
  };
  const result = validate_registry_coverage(progress_phase_03, registry, {
    critical_journeys,
    future_state_spec,
  });
  assert.equal(result.valid, true, result.errors.join('; '));
});

test('registry coverage is inactive before phase 03', () => {
  const progress = {
    phases: {
      '01_discovery_current_state': { status: 'in_progress' },
    },
  };
  const result = validate_registry_coverage(progress, registry_one_journey, {
    critical_journeys: { critical_journeys: [{ id: 'CJ-001' }] },
  });
  assert.equal(result.valid, true);
});

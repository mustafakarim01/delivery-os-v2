import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { validate_discovery_artifacts, validate_discovery_semantics } from '../../src/lib/governance/discovery_validation.mjs';

test('discovery semantics require physical touchpoints for onsite journeys', () => {
  const systems_map = {
    version: 1,
    artifact_role: 'existing_systems_map',
    phase_id: '01_discovery_current_state',
    systems: [{ id: 'SYS-001', name: 'ERP', role: 'source_of_truth' }],
  };
  const critical_journeys = {
    version: 1,
    artifact_role: 'critical_journeys_catalog',
    phase_id: '01_discovery_current_state',
    critical_journeys: [{
      id: 'CJ-001',
      title: 'Dispatch',
      actor: 'Dispatcher',
      trigger: 'Order ready',
      system_ids: ['SYS-001'],
      has_onsite_steps: true,
      physical_touchpoints: [],
    }],
  };
  const errors = validate_discovery_semantics(systems_map, critical_journeys);
  assert.ok(errors.some((error) => /physical_touchpoints/.test(error)));
});

test('validate_discovery_artifacts passes with valid files on disk', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-discovery-'));
  const discovery_dir = path.join(temp_dir, 'docs/delivery/discovery');
  fs.mkdirSync(discovery_dir, { recursive: true });
  fs.writeFileSync(path.join(discovery_dir, 'existing-systems-map.yaml'), `
version: 1
artifact_role: existing_systems_map
phase_id: 01_discovery_current_state
systems:
  - id: SYS-001
    name: ERP
    role: source_of_truth
    critical_journey_refs: [CJ-001]
`);
  fs.writeFileSync(path.join(discovery_dir, 'critical-journeys.yaml'), `
version: 1
artifact_role: critical_journeys_catalog
phase_id: 01_discovery_current_state
critical_journeys:
  - id: CJ-001
    title: Dispatch
    actor: Dispatcher
    trigger: Order ready
    system_ids: [SYS-001]
    has_onsite_steps: true
    physical_touchpoints: [Warehouse floor]
`);
  const result = validate_discovery_artifacts(temp_dir);
  assert.equal(result.valid, true, result.errors.join('; '));
});

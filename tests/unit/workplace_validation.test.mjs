import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { compute_next_step } from '../../src/lib/governance/next_step.mjs';
import {
  migrate_progress_to_2_6_0,
  needs_phase_renumber_migration,
} from '../../src/lib/governance/migrate_phase_renumber.mjs';
import { PHASES } from '../../src/lib/governance/phases.mjs';
import {
  schedule_meeting,
  complete_meeting,
  confirm_journey_validation,
  validate_workplace_validation,
} from '../../src/lib/governance/workplace_validation.mjs';

test('phase pipeline includes workplace validation as phase 04', () => {
  assert.equal(PHASES[4], '04_workplace_journey_validation');
  assert.equal(PHASES.length, 14);
});

test('migrate_progress_to_2_6_0 renumbers legacy phase ids', () => {
  const legacy = {
    phases: {
      '05_prototype_planning': { status: 'approved', approval_id: 'APR-004' },
      '13_client_handoff': { status: 'blocked' },
    },
    project: { current_phase: '05_prototype_planning' },
    evidence: [{ scope: { phase: '05_prototype_planning' } }],
    delivery_os: { version: '2.5.1' },
  };
  assert.equal(needs_phase_renumber_migration(legacy), false);
  legacy.phases['04_prototype_planning'] = legacy.phases['05_prototype_planning'];
  delete legacy.phases['05_prototype_planning'];
  legacy.project.current_phase = '04_prototype_planning';
  legacy.evidence[0].scope.phase = '04_prototype_planning';
  assert.equal(needs_phase_renumber_migration(legacy), true);
  const migrated = migrate_progress_to_2_6_0(legacy);
  assert.equal(migrated.phases['05_prototype_planning'].status, 'approved');
  assert.equal(migrated.phases['04_workplace_journey_validation'].status, 'blocked');
  assert.equal(migrated.project.current_phase, '05_prototype_planning');
  assert.equal(migrated.evidence[0].scope.phase, '05_prototype_planning');
});

test('next step prompts workplace meeting after future state approval', () => {
  const next = compute_next_step({
    progress_exists: true,
    progress: {
      interview: {
        status: 'complete',
        domains: ['users_roles'],
        questions: [{
          id: 'Q-001',
          domain: 'users_roles',
          prompt: 'Who uses the system?',
          answer_state: 'confirmed',
          answer: 'Product owner and operations staff use the system daily.',
        }],
      },
      phases: {
        '00_project_setup': { status: 'approved' },
        '02_research_and_standards': { status: 'approved' },
        '01_discovery_current_state': { status: 'approved' },
        '03_future_state_journeys_features': { status: 'approved' },
        '04_workplace_journey_validation': { status: 'in_progress' },
        '05_prototype_planning': { status: 'blocked' },
      },
      invalidations: [],
    },
    legacy_map_exists: true,
    legacy_needs_classification: false,
    config_exists: true,
    adapter_locked: true,
    root_path: process.cwd(),
  });
  assert.match(next.title, /workplace meeting|workplace meeting|Conduct on-site/i);
});

test('workplace validation requires completed meeting and journey rows', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-workplace-'));
  const discovery_dir = path.join(temp_dir, 'docs/delivery/discovery');
  fs.mkdirSync(discovery_dir, { recursive: true });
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
    physical_touchpoints: [Warehouse floor]
`);
  fs.writeFileSync(path.join(discovery_dir, 'workplace-validation-meeting.md'), '# Notes\n');
  schedule_meeting(temp_dir, { scheduled_date: '2026-07-20', location: 'Client HQ' });
  confirm_journey_validation(temp_dir, {
    journey_id: 'Journey-001',
    critical_journey_ref: 'CJ-001',
    business_flow_confirmed: 'confirmed',
    physical_flow_confirmed: 'confirmed',
  });
  complete_meeting(temp_dir);
  const registry = {
    version: 2,
    journeys: { 'Journey-001': { title: 'Dispatch', feature_ids: [] } },
    features: {},
  };
  const result = validate_workplace_validation(temp_dir, registry);
  assert.equal(result.valid, true, result.errors.join('; '));
});

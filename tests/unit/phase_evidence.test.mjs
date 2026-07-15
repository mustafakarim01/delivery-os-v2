import test from 'node:test';
import assert from 'node:assert/strict';
import {
  collect_required_journey_artifact_types_for_approved_phases,
  get_required_journey_artifact_types,
  validate_phase_evidence,
} from '../../src/lib/governance/phase_evidence.mjs';

test('future-state phase rejects current-state lifecycle evidence', () => {
  const progress = {
    evidence: [
      {
        type: 'approval_file',
        scope: {
          phase: '03_future_state_journeys_features',
          artifact_role: 'current_state_capture',
        },
      },
    ],
  };
  const result = validate_phase_evidence(progress, '03_future_state_journeys_features');
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /future_state_spec/.test(error)));
});

test('future-state phase accepts matching lifecycle evidence role', () => {
  const progress = {
    evidence: [
      {
        type: 'approval_file',
        scope: {
          phase: '03_future_state_journeys_features',
          artifact_role: 'future_state_spec',
        },
      },
    ],
  };
  const result = validate_phase_evidence(progress, '03_future_state_journeys_features');
  assert.equal(result.valid, true, result.errors.join('; '));
});

test('collect_required_journey_artifact_types_for_approved_phases is phase-aware', () => {
  const progress = {
    phases: {
      '03_future_state_journeys_features': { status: 'approved' },
      '06_prototype_build': { status: 'approved' },
      '13_client_handoff': { status: 'approved' },
    },
  };
  const required_types = collect_required_journey_artifact_types_for_approved_phases(progress).sort();
  assert.deepEqual(required_types, [
    'journey_design_rationale',
    'journey_markdown',
    'journey_pdf',
    'journey_visual_flow',
    'walkthrough_video',
  ]);
});

test('journey artifact requirements only include handoff media at handoff', () => {
  assert.deepEqual(
    get_required_journey_artifact_types('03_future_state_journeys_features'),
    ['journey_markdown', 'journey_design_rationale'],
  );
  assert.deepEqual(
    get_required_journey_artifact_types('13_client_handoff'),
    ['journey_pdf', 'walkthrough_video'],
  );
  assert.deepEqual(get_required_journey_artifact_types('01_discovery_current_state'), []);
});

test('discovery phase requires existing systems and critical journeys evidence roles', () => {
  const progress = {
    evidence: [
      {
        type: 'browser_snapshot',
        scope: { phase: '01_discovery_current_state', artifact_role: 'current_state_capture' },
      },
      {
        type: 'approval_file',
        scope: { phase: '01_discovery_current_state', artifact_role: 'existing_systems_map' },
      },
      {
        type: 'approval_file',
        scope: { phase: '01_discovery_current_state', artifact_role: 'critical_journeys_catalog' },
      },
    ],
  };
  const result = validate_phase_evidence(progress, '01_discovery_current_state');
  assert.equal(result.valid, true, result.errors.join('; '));
});

test('implementation phase evidence is not blocked by missing education brief', () => {
  const progress = {
    evidence: [
      {
        type: 'test_result',
        scope: {
          phase: '10_implementation',
          artifact_role: 'implementation_execution',
        },
      },
      {
        type: 'github_check',
        scope: {
          phase: '10_implementation',
          artifact_role: 'implementation_execution',
        },
      },
    ],
  };
  const result = validate_phase_evidence(progress, '10_implementation');
  assert.equal(result.valid, true, result.errors.join('; '));
});

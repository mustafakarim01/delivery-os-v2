import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validate_contiguous_trace_ids,
} from '../../src/lib/governance/registry.mjs';
import {
  validate_critical_journeys_semantics,
} from '../../src/lib/governance/discovery_validation.mjs';

test('validate_contiguous_trace_ids passes for CJ-001 and CJ-002', () => {
  const errors = validate_contiguous_trace_ids(['CJ-001', 'CJ-002'], 'CJ', 'critical journey');
  assert.deepEqual(errors, []);
});

test('validate_contiguous_trace_ids fails on CJ gap after CJ-002', () => {
  const errors = validate_contiguous_trace_ids(['CJ-001', 'CJ-003'], 'CJ', 'critical journey');
  assert.equal(errors.length, 1);
  assert.match(errors[0], /missing CJ-002 after CJ-001/);
});

test('validate_critical_journeys_semantics rejects non-contiguous CJ IDs', () => {
  const errors = validate_critical_journeys_semantics({
    critical_journeys: [
      { id: 'CJ-001', title: 'First' },
      { id: 'CJ-003', title: 'Third' },
    ],
  });
  assert.equal(errors.length, 1);
  assert.match(errors[0], /missing CJ-002 after CJ-001/);
});

test('validate_critical_journeys_semantics passes for contiguous CJ IDs', () => {
  const errors = validate_critical_journeys_semantics({
    critical_journeys: [
      { id: 'CJ-001', title: 'First' },
      { id: 'CJ-002', title: 'Second' },
    ],
  });
  assert.deepEqual(errors, []);
});

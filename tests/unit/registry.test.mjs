import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  feature_directory_name,
  evidence_journey_directory_name,
  journey_directory_name,
  parse_trace_numeric_id,
  slugify_title,
  validate_contiguous_trace_ids,
  validate_registry_directory_names,
  validate_registry_semantics,
} from '../../src/lib/governance/registry.mjs';

test('slugify_title creates stable lowercase ascii slugs', () => {
  assert.equal(slugify_title('Lead inquiry to visit completion'), 'lead-inquiry-to-visit-completion');
  assert.equal(slugify_title('Post-close billing & invoice approval'), 'post-close-billing-and-invoice-approval');
  assert.equal(slugify_title('Warranty and garanti rework'), 'warranty-and-garanti-rework');
});

test('directory name helpers include id and human title slug', () => {
  assert.equal(
    journey_directory_name('Journey-001', 'Lead inquiry to visit completion'),
    'Journey-001-lead-inquiry-to-visit-completion',
  );
  assert.equal(
    feature_directory_name('Feature-001', 'Create case in Ordrestyring at handoff'),
    'Feature-001-create-case-in-ordrestyring-at-handoff',
  );
  assert.equal(
    evidence_journey_directory_name('Journey-001', 'Lead inquiry to visit completion'),
    'Journey-001-lead-inquiry-to-visit-completion',
  );
});

test('parse_trace_numeric_id extracts numeric suffix for known prefixes', () => {
  assert.equal(parse_trace_numeric_id('Journey-001', 'Journey'), 1);
  assert.equal(parse_trace_numeric_id('Feature-012', 'Feature'), 12);
  assert.equal(parse_trace_numeric_id('CJ-003', 'CJ'), 3);
  assert.equal(parse_trace_numeric_id('Journey-001', 'Feature'), null);
  assert.equal(parse_trace_numeric_id('SYS-001', 'Journey'), null);
});

test('validate_contiguous_trace_ids passes for Journey-001 and Journey-002', () => {
  const errors = validate_contiguous_trace_ids(['Journey-001', 'Journey-002'], 'Journey', 'registry journey');
  assert.deepEqual(errors, []);
});

test('validate_contiguous_trace_ids fails on gap after Journey-002', () => {
  const errors = validate_contiguous_trace_ids(['Journey-001', 'Journey-003'], 'Journey', 'registry journey');
  assert.equal(errors.length, 1);
  assert.match(errors[0], /missing Journey-002 after Journey-001/);
});

test('validate_contiguous_trace_ids fails when sequence does not start at 001', () => {
  const errors = validate_contiguous_trace_ids(['Journey-002'], 'Journey', 'registry journey');
  assert.equal(errors.length, 1);
  assert.match(errors[0], /expected to start at Journey-001/);
});

test('validate_registry_semantics rejects non-contiguous journey IDs', () => {
  const result = validate_registry_semantics({
    version: 2,
    journeys: {
      'Journey-001': { title: 'Journey 001', status: 'in_progress', feature_ids: ['Feature-001'] },
      'Journey-003': { title: 'Journey 003', status: 'in_progress', feature_ids: ['Feature-002'] },
    },
    features: {
      'Feature-001': { title: 'Feature 001', journey_id: 'Journey-001', status: 'in_progress' },
      'Feature-002': { title: 'Feature 002', journey_id: 'Journey-003', status: 'in_progress' },
    },
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /missing Journey-002 after Journey-001/.test(error)));
});

test('validate_registry_semantics rejects orphan feature journey references', () => {
  const result = validate_registry_semantics({
    version: 2,
    journeys: {},
    features: {
      'Feature-001': { title: 'Feature 001', journey_id: 'Journey-001', status: 'in_progress' },
    },
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /unknown journey Journey-001/.test(error)));
});

test('validate_registry_semantics rejects missing journey feature linkage', () => {
  const result = validate_registry_semantics({
    version: 2,
    journeys: {
      'Journey-001': { title: 'Journey 001', status: 'in_progress', feature_ids: [] },
    },
    features: {
      'Feature-001': { title: 'Feature 001', journey_id: 'Journey-001', status: 'in_progress' },
    },
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /missing feature_ids entry/.test(error)));
});

test('validate_registry_semantics passes with reciprocal journey-feature references', () => {
  const result = validate_registry_semantics({
    version: 2,
    journeys: {
      'Journey-001': { title: 'Journey 001', status: 'in_progress', feature_ids: ['Feature-001'] },
    },
    features: {
      'Feature-001': { title: 'Feature 001', journey_id: 'Journey-001', status: 'in_progress' },
    },
  });
  assert.equal(result.valid, true);
});

test('validate_registry_directory_names rejects number-only folders', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-registry-names-'));
  fs.mkdirSync(path.join(temp_dir, 'docs/delivery/journeys/Journey-001'), { recursive: true });
  fs.mkdirSync(path.join(temp_dir, 'docs/delivery/features/Feature-001'), { recursive: true });
  const result = validate_registry_directory_names({
    version: 2,
    journeys: {
      'Journey-001': { title: 'Lead inquiry to visit completion', status: 'in_progress', feature_ids: ['Feature-001'] },
    },
    features: {
      'Feature-001': { title: 'Create case in Ordrestyring at handoff', journey_id: 'Journey-001', status: 'in_progress' },
    },
  }, temp_dir);

  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /Journey-001-lead-inquiry-to-visit-completion/.test(error)));
  assert.ok(result.errors.some((error) => /Feature-001-create-case-in-ordrestyring-at-handoff/.test(error)));
});

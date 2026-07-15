import test from 'node:test';
import assert from 'node:assert/strict';
import { format_iso_source_status } from '../../scripts/validate-iso-source-claims.mjs';

test('ISO source status reports fully verified online availability only when all checks succeed', () => {
  const status = format_iso_source_status({
    skip_network: false,
    result: {
      warnings: [],
      online_checks: { attempted: 6, succeeded: 6, warnings: 0 },
    },
  });

  assert.equal(
    status,
    'validate:iso-sources ok (cache valid; online availability verified 6/6)',
  );
  assert.doesNotMatch(status, /ok \(online\)/);
});

test('ISO source status reports partially verified availability when checks are mixed', () => {
  const status = format_iso_source_status({
    skip_network: false,
    result: {
      warnings: ['first warning', 'second warning'],
      online_checks: { attempted: 6, succeeded: 4, warnings: 2 },
    },
  });

  assert.equal(
    status,
    'validate:iso-sources ok (cache valid; online availability partially verified 4/6; 2 warnings)',
  );
  assert.doesNotMatch(status, /ok \(online\)/);
});

test('ISO source status reports availability unverified when every online check warns or fails', () => {
  const status = format_iso_source_status({
    skip_network: false,
    result: {
      warnings: ['first warning', 'second warning', 'third warning'],
      online_checks: { attempted: 3, succeeded: 0, warnings: 3 },
    },
  });

  assert.equal(
    status,
    'validate:iso-sources ok (cache valid; online availability unverified; 0/3 checks succeeded; 3 warnings)',
  );
  assert.doesNotMatch(status, /ok \(online\)|availability verified/);
});

test('ISO source status distinguishes offline cache validation', () => {
  const status = format_iso_source_status({
    skip_network: true,
    result: {
      warnings: [],
      online_checks: { attempted: 0, succeeded: 0, warnings: 0 },
    },
  });

  assert.equal(
    status,
    'validate:iso-sources ok (cache valid; online availability not checked)',
  );
});

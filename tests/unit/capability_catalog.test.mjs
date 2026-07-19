import test from 'node:test';
import assert from 'node:assert/strict';
import {
  build_capability_catalog,
  catalog_coverage_errors,
} from '../../src/lib/governance/capability_catalog.mjs';
import { validate_document } from '../../src/lib/schema/loader.mjs';

test('capability catalog inventories active source, distribution, tests, and workflows', () => {
  const catalog = build_capability_catalog(process.cwd(), {
    generated_at: '2026-07-19T12:00:00.000Z',
  });
  const schema_result = validate_document('capability-catalog.schema.json', catalog);
  const paths = new Set(catalog.surfaces.map((surface) => surface.source_path));

  assert.equal(schema_result.valid, true, schema_result.errors.join('; '));
  assert.deepEqual(catalog_coverage_errors(catalog), []);
  assert.ok(paths.has('src/cli/delivery-os.mjs'));
  assert.ok(paths.has('packages/delivery-os-plugin/.cursor-plugin/plugin.json'));
  assert.ok(paths.has('tests/unit/capability_catalog.test.mjs'));
  assert.ok(paths.has('.github/workflows/delivery-os-validate.yml'));
  assert.equal(
    [...paths].some((relative_path) => relative_path.startsWith('.cursor/delivery-os-backup/')),
    false,
  );
  assert.equal(paths.has('.cursor/delivery-os-manifest.json'), false);
});

test('lease implementation is quarantined instead of represented as supported 3.x authority', () => {
  const catalog = build_capability_catalog(process.cwd(), {
    generated_at: '2026-07-19T12:00:00.000Z',
  });
  const lease_surface = catalog.surfaces.find(
    (surface) => surface.source_path === 'src/lib/governance/execution_lease.mjs',
  );

  assert.equal(lease_surface.disposition, 'quarantine');
  assert.equal(lease_surface.support_status, 'deprecated');
});

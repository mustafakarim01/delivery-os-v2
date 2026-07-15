import test from 'node:test';
import assert from 'node:assert/strict';
import { validate_app_surface_coverage } from '../../src/lib/governance/app_surface_coverage.mjs';

const registry = {
  journeys: {
    'Journey-001': { title: 'Lead intake', status: 'in_progress', feature_ids: [] },
  },
};

test('app-surface coverage is required before future-state work', () => {
  const progress = {
    phases: {
      '03_future_state_journeys_features': { status: 'in_progress' },
    },
  };

  const result = validate_app_surface_coverage(progress, registry);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /app surface coverage inventory is required/.test(error)));
});

test('app-surface coverage accepts journey and approved non-applicable dispositions', () => {
  const progress = {
    phases: {
      '03_future_state_journeys_features': { status: 'in_progress' },
    },
    app_surfaces: {
      records: [
        {
          id: 'SURF-001',
          type: 'route',
          name: 'Lead detail',
          source_ref: 'routes/web.php:/leads/{lead}',
          disposition: 'journey',
          journey_id: 'Journey-001',
        },
        {
          id: 'SURF-002',
          type: 'scheduled_task',
          name: 'Legacy billing sync',
          source_ref: 'app/Console/Kernel.php',
          disposition: 'non_applicable',
          rationale: 'Handled outside v1 scope.',
          approved_by_role: 'product_owner',
        },
      ],
    },
  };

  const result = validate_app_surface_coverage(progress, registry);
  assert.equal(result.valid, true, result.errors.join('; '));
});

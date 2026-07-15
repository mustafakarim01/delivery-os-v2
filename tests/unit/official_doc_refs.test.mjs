import test from 'node:test';
import assert from 'node:assert/strict';
import {
  is_docs_root_only_url,
  validate_official_doc_refs,
} from '../../src/lib/governance/official_doc_refs.mjs';

const standards_snapshot = {
  standards: [
    {
      standard_id: 'std-next-routing',
      source_url: 'https://nextjs.org/docs/app/building-your-application/data-fetching',
    },
  ],
};

const future_state_spec = {
  journey_specs: [
    {
      journey_id: 'Journey-001',
      official_doc_refs: [
        {
          source_type: 'official_docs',
          source_url: 'https://nextjs.org/docs/app/building-your-application/data-fetching',
          standard_id: 'std-next-routing',
          implementation_rule: 'Use server data fetching.',
        },
      ],
    },
  ],
  feature_specs: [
    {
      feature_id: 'Feature-001',
      official_doc_refs: [
        {
          source_type: 'official_docs',
          source_url: 'https://nextjs.org/docs/app/building-your-application/data-fetching',
          standard_id: 'std-next-routing',
          implementation_rule: 'Use server data fetching.',
        },
      ],
    },
  ],
};

test('official doc refs validation fails when refs are missing', () => {
  const result = validate_official_doc_refs(
    { evidence: [] },
    { features: {}, journeys: {} },
    {
      future_state_spec: { journey_specs: [{ journey_id: 'Journey-001' }], feature_specs: [] },
      standards_snapshot,
      config: { standards: { official_docs_required: true } },
    },
  );
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /missing official_doc_refs/.test(error)));
});

test('official doc refs validation passes with matching standards snapshot', () => {
  const result = validate_official_doc_refs(
    { evidence: [] },
    { features: {}, journeys: {} },
    {
      future_state_spec,
      standards_snapshot,
      config: { standards: { official_docs_required: true } },
    },
  );
  assert.equal(result.valid, true, result.errors.join('; '));
});

test('official doc refs validation is skipped when official docs not required', () => {
  const result = validate_official_doc_refs(
    { evidence: [] },
    { features: {}, journeys: {} },
    {
      future_state_spec: { journey_specs: [{ journey_id: 'Journey-001' }], feature_specs: [] },
      standards_snapshot,
      config: { standards: { official_docs_required: false } },
    },
  );
  assert.equal(result.valid, true);
});

test('is_docs_root_only_url detects Laravel docs root URLs', () => {
  assert.equal(is_docs_root_only_url('https://laravel.com/docs/13.x'), true);
  assert.equal(is_docs_root_only_url('https://laravel.com/docs/13.x/fortify'), false);
});

test('official doc refs validation rejects docs-root URLs on feature specs', () => {
  const result = validate_official_doc_refs(
    { evidence: [] },
    { features: {}, journeys: {} },
    {
      future_state_spec: {
        journey_specs: [],
        feature_specs: [
          {
            feature_id: 'Feature-001',
            official_doc_refs: [
              {
                source_type: 'official_docs',
                source_url: 'https://laravel.com/docs/13.x',
                standard_id: 'std-laravel-13',
                implementation_rule: 'Too broad.',
              },
            ],
          },
        ],
      },
      standards_snapshot: {
        standards: [
          {
            standard_id: 'std-laravel-13',
            source_url: 'https://laravel.com/docs/13.x',
          },
        ],
      },
      config: { standards: { official_docs_required: true } },
    },
  );
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /docs-root URL/.test(error)));
});

test('official doc refs validation accepts anchored subsection URLs', () => {
  const result = validate_official_doc_refs(
    { evidence: [] },
    { features: {}, journeys: {} },
    {
      future_state_spec: {
        journey_specs: [],
        feature_specs: [
          {
            feature_id: 'Feature-001',
            official_doc_refs: [
              {
                source_type: 'official_docs',
                source_url: 'https://laravel.com/docs/13.x/fortify#registration',
                standard_id: 'std-laravel-fortify',
                implementation_rule: 'Gate registration.',
              },
            ],
          },
        ],
      },
      standards_snapshot: {
        standards: [
          {
            standard_id: 'std-laravel-fortify',
            source_url: 'https://laravel.com/docs/13.x/fortify',
          },
        ],
      },
      config: { standards: { official_docs_required: true } },
    },
  );
  assert.equal(result.valid, true, result.errors.join('; '));
});

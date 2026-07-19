import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { validate_official_doc_refs } from '../../src/lib/governance/official_doc_refs.mjs';

test('official doc refs validation rejects cache path that does not exist on disk', () => {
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
                source_url: 'https://laravel.com/docs/13.x/routing',
                standard_id: 'std-laravel-routing-authorization',
                toolkit_cache_path: 'packages/official-docs/sources/laravel/missing-file.md',
                implementation_rule: 'Use explicit controllers.',
              },
            ],
          },
        ],
      },
      standards_snapshot: {
        standards: [
          {
            standard_id: 'std-laravel-routing-authorization',
            source_url: 'https://laravel.com/docs/13.x/routing',
          },
        ],
      },
      config: { standards: { official_docs_required: true } },
    },
  );
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /toolkit_cache_path missing on disk/.test(error)));
});

test('official doc refs validation accepts existing toolkit cache path', () => {
  const cache_path = 'packages/official-docs/sources/laravel/laravel-13-releases.md';
  if (!fs.existsSync(path.join(process.cwd(), cache_path))) {
    return;
  }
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
                source_url: 'https://laravel.com/docs/13.x/releases',
                standard_id: 'std-laravel-releases',
                toolkit_cache_path: cache_path,
                implementation_rule: 'Track supported Laravel release.',
              },
            ],
          },
        ],
      },
      standards_snapshot: {
        standards: [
          {
            standard_id: 'std-laravel-releases',
            source_url: 'https://laravel.com/docs/13.x/releases',
          },
        ],
      },
      config: { standards: { official_docs_required: true } },
    },
  );
  assert.equal(result.valid, true, result.errors.join('; '));
});

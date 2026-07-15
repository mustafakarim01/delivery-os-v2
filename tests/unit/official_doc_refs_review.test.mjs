import test from 'node:test';
import assert from 'node:assert/strict';
import {
  render_feature_official_doc_refs_markdown,
  render_standards_snapshot_markdown,
} from '../../src/lib/governance/official_doc_refs_review.mjs';

test('render_feature_official_doc_refs_markdown prefers topic headings', () => {
  const markdown = render_feature_official_doc_refs_markdown({
    official_doc_refs: [
      {
        topic: 'Fortify registration views',
        standard_id: 'std-laravel-fortify-registration',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/fortify#registration',
        retrieved_on: '2026-07-10',
        implementation_rule: 'Gate /register unless invitation code is present.',
      },
    ],
  }, {
    feature_id: 'Feature-001',
    feature_title: 'Invitation gated signup',
  });

  assert.match(markdown, /### Fortify registration views/);
  assert.match(markdown, /fortify#registration/);
  assert.doesNotMatch(markdown, /### std-laravel-fortify-registration/);
});

test('render_standards_snapshot_markdown lists project standards', () => {
  const markdown = render_standards_snapshot_markdown({
    project_context: { project_name: 'demo-app' },
    generated_at: '2026-07-10T12:00:00.000Z',
    standards: [
      {
        standard_id: 'std-pest-testing',
        topic: 'Pest feature and unit testing',
        source_type: 'official_docs',
        source_url: 'https://pestphp.com/',
        impacted_scope: ['Feature-010'],
        implementation_rule: 'Run php artisan test.',
      },
    ],
    open_questions: ['One open question'],
  });

  assert.match(markdown, /# Research standards snapshot/);
  assert.match(markdown, /## Pest feature and unit testing/);
  assert.match(markdown, /\*\*Used by:\*\* Feature-010/);
  assert.match(markdown, /One open question/);
});

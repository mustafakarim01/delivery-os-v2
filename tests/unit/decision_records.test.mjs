import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {
  validate_authority_ref,
  CATEGORY_AUTHORITY_ALLOWLIST,
} from '../../src/lib/governance/authority_refs.mjs';
import {
  create_decision_record,
  accept_decision_record,
  validate_decision_record_document,
  audit_decision_records,
} from '../../src/lib/governance/decision_records.mjs';

const standards_snapshot = {
  standards: [
    {
      standard_id: 'std-laravel-routing-authorization',
      source_url: 'https://laravel.com/docs/13.x/routing',
    },
    {
      standard_id: 'std-engineering-decision-fallback',
      source_url: 'docs/delivery/research/standards-snapshot.yaml',
    },
  ],
};

const valid_authority_ref = {
  authority_type: 'vendor_documentation',
  authority_id: 'std-laravel-routing-authorization',
  source_url: 'https://laravel.com/docs/13.x/routing#route-groups',
  toolkit_cache_path: 'packages/official-docs/sources/laravel/laravel-13-routing.md',
  version_scope: 'Laravel ^13',
  retrieved_on: '2026-07-15',
  topic: 'Routing',
  supported_claim: 'Routes must map to explicit controllers/actions.',
  refresh_trigger: 'Laravel upgrade',
};

test('authority ref rejects docs-root URLs for vendor documentation', () => {
  const result = validate_authority_ref({
    ...valid_authority_ref,
    source_url: 'https://laravel.com/docs/13.x',
  }, {
    label: 'test',
    standards_authority: new Map(standards_snapshot.standards.map((entry) => [entry.standard_id, entry])),
    category: 'architecture',
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /docs-root URL/.test(error)));
});

test('authority ref rejects category and authority type mismatch', () => {
  const result = validate_authority_ref({
    authority_type: 'vendor_documentation',
    authority_id: 'std-laravel-routing-authorization',
    source_url: 'https://laravel.com/docs/13.x/routing',
    toolkit_cache_path: 'packages/official-docs/sources/laravel/laravel-13-routing.md',
    retrieved_on: '2026-07-15',
    supported_claim: 'Business rule from vendor docs',
  }, {
    label: 'test',
    standards_authority: new Map(standards_snapshot.standards.map((entry) => [entry.standard_id, entry])),
    category: 'business_rule',
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /not allowed for decision category/.test(error)));
});

test('product owner judgment requires interview ref', () => {
  const result = validate_authority_ref({
    authority_type: 'product_owner_judgment',
    authority_id: 'po-tradeoff',
    source_url: 'interview:prototype_scope:Q-020',
    retrieved_on: '2026-07-15',
    supported_claim: 'Prototype scope excludes billing UI.',
  }, {
    label: 'test',
    category: 'deliberate_deviation',
    interview_ids: new Set(['Q-020']),
  });
  assert.equal(result.valid, false);
  assert.ok(
    result.errors.some((error) => /requires interview_ref|failed schema/.test(error)),
  );
});

test('decision record lifecycle create and accept', async () => {
  const temp_root = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-decision-'));
  fs.mkdirSync(path.join(temp_root, 'docs', 'delivery', 'decisions'), { recursive: true });
  fs.mkdirSync(path.join(temp_root, 'docs', 'delivery', 'research'), { recursive: true });
  fs.writeFileSync(
    path.join(temp_root, 'docs', 'delivery', 'research', 'standards-snapshot.yaml'),
    'standards:\n  - standard_id: std-laravel-routing-authorization\n    source_url: https://laravel.com/docs/13.x/routing\n',
  );

  const created = create_decision_record({
    root_path: temp_root,
    category: 'architecture',
    scope_type: 'project',
    scope_refs: ['demo-app'],
    decision: 'Use Laravel routing groups for team scoping.',
    context: 'All staff routes are team scoped.',
    alternatives: [{ label: 'Global routes', rejected_because: 'Breaks multi-team isolation.' }],
    rationale: 'Team scoping is required by confirmed workflow.',
    consequences: 'All new routes must include team prefix middleware.',
    authority_refs: [{
      authority_type: 'product_owner_judgment',
      authority_id: 'po-routing',
      source_url: 'interview:workflows:Q-005',
      interview_ref: 'Q-005',
      retrieved_on: '2026-07-15',
      supported_claim: 'Staff workflows are team scoped.',
    }],
    owner: 'product_owner',
  });

  const accepted = accept_decision_record({
    root_path: temp_root,
    decision_id: created.decision_id,
    approver: 'product_owner',
    options: {
      progress: {
        interview: {
          questions: [{ id: 'Q-005', answer_state: 'confirmed' }],
        },
      },
    },
  });
  assert.equal(accepted.ok, true);
  const audit = audit_decision_records(temp_root, {
    progress: {
      interview: {
        questions: [{ id: 'Q-005', answer_state: 'confirmed' }],
      },
    },
  });
  assert.equal(audit.ok, true, audit.issues.join('; '));
});

test('decision record schema requires alternatives', () => {
  const result = validate_decision_record_document({
    artifact_role: 'decision_record',
    decision_id: 'DEC-001',
    category: 'architecture',
    scope_type: 'project',
    scope_refs: ['demo'],
    status: 'proposed',
    decision: 'Choose Graph mail.',
    context: 'Shared mailbox workflow.',
    alternatives: [],
    rationale: 'Mailbox of record is M365.',
    consequences: 'Need Graph permissions.',
    authority_refs: [valid_authority_ref],
    owner: 'product_owner',
    created_at: '2026-07-15T12:00:00.000Z',
    updated_at: '2026-07-15T12:00:00.000Z',
  });
  assert.equal(result.valid, false);
});

test('category authority allowlist covers all decision categories', () => {
  const categories = [
    'business_rule',
    'architecture',
    'dependency',
    'data_security_privacy',
    'integration',
    'accessibility',
    'visual_foundation',
    'ui_pattern',
    'deliberate_deviation',
  ];
  for (const category of categories) {
    assert.ok(CATEGORY_AUTHORITY_ALLOWLIST[category], `missing allowlist for ${category}`);
  }
});

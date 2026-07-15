import test from 'node:test';
import assert from 'node:assert/strict';
import {
  render_design_rationale_section,
  validate_design_rationale_document,
} from '../../src/lib/governance/design_rationale.mjs';

const sample_doc = {
  artifact_role: 'design_rationale',
  scope_type: 'feature',
  scope_id: 'Feature-001',
  journey_id: 'Journey-001',
  status: 'accepted',
  primary_role_ids: ['office_staff'],
  visual_identity_standard_id: 'std-brand-colors',
  because: [
    {
      pillar: 'official_documentation',
      standard_id: 'std-wcag-22-aa',
      statement_da: 'Kontrast følger WCAG 2.2 AA.',
    },
    {
      pillar: 'user_role',
      role_id: 'office_staff',
      statement_da: 'Kontorpersonalet skal håndtere sagen uden support.',
    },
    {
      pillar: 'visual_identity',
      standard_id: 'std-brand-colors',
      statement_da: 'Primær CTA bruger brand.primary.',
    },
  ],
  official_doc_refs: [
    {
      source_type: 'industry_standard',
      source_url: 'https://www.w3.org/TR/WCAG22/',
      standard_id: 'std-wcag-22-aa',
      implementation_rule: 'Pass WCAG checklist.',
    },
  ],
};

test('validate_design_rationale_document requires three pillars', () => {
  const invalid = {
    ...sample_doc,
    because: sample_doc.because.filter((entry) => entry.pillar !== 'visual_identity'),
  };
  const result = validate_design_rationale_document(invalid, { label: 'test' });
  assert.equal(result.valid, false);
  assert.ok(result.errors.length > 0);
});

test('validate_design_rationale_document resolves standard and role ids', () => {
  const result = validate_design_rationale_document(sample_doc, {
    label: 'test',
    standard_ids: new Set(['std-wcag-22-aa', 'std-brand-colors']),
    role_ids: new Set(['office_staff']),
  });
  assert.equal(result.valid, true);
});

test('render_design_rationale_section outputs Danish headings', () => {
  const lines = render_design_rationale_section(sample_doc, 'da', {
    role_registry_doc: {
      roles: [{ role_id: 'office_staff', label_da: 'Kontorpersonale' }],
    },
    standards_snapshot_doc: {
      standards: [
        { standard_id: 'std-wcag-22-aa', topic: 'WCAG 2.2 AA' },
        { standard_id: 'std-brand-colors', topic: 'Brandfarver' },
      ],
    },
  });
  const markdown = lines.join('\n');
  assert.match(markdown, /Hvorfor dette design giver mening/);
  assert.match(markdown, /Officiel dokumentation/);
  assert.match(markdown, /Kontorpersonale/);
});

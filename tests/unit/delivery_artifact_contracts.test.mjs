import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { evidence_file_kind_errors } from '../../src/lib/governance/media_package.mjs';
import { validate_document } from '../../src/lib/schema/loader.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

const template_contracts = [
  {
    template_path: 'packages/templates/docs/delivery/research/standards-snapshot.yaml',
    schema_name: 'delivery-research-standards-snapshot.schema.json',
  },
  {
    template_path: 'packages/templates/docs/delivery/future-state/future-state-spec.yaml',
    schema_name: 'delivery-future-state-spec.schema.json',
  },
  {
    template_path: 'packages/templates/docs/delivery/prototype/prototype-plan.yaml',
    schema_name: 'delivery-prototype-plan.schema.json',
  },
  {
    template_path: 'packages/templates/docs/delivery/prototype/prototype-state-matrix.yaml',
    schema_name: 'delivery-prototype-state-matrix.schema.json',
  },
  {
    template_path: 'packages/templates/docs/delivery/reviews/visual-review-rubric.yaml',
    schema_name: 'delivery-visual-review-rubric.schema.json',
  },
  {
    template_path: 'packages/templates/docs/delivery/implementation/implementation-trace.yaml',
    schema_name: 'delivery-implementation-trace.schema.json',
  },
  {
    template_path: 'packages/templates/docs/delivery/reviews/refactor-technical-debt-review.yaml',
    schema_name: 'delivery-refactor-technical-debt-review.schema.json',
  },
  {
    template_path: 'packages/templates/docs/delivery/education/education-brief.yaml',
    schema_name: 'delivery-education-brief.schema.json',
  },
  {
    template_path: 'packages/templates/docs/delivery/handoff/client-handoff.yaml',
    schema_name: 'delivery-client-handoff.schema.json',
  },
];

for (const contract of template_contracts) {
  test(`template ${contract.template_path} validates against ${contract.schema_name}`, () => {
    const absolute_template_path = path.join(package_root, contract.template_path);
    const document = YAML.parse(fs.readFileSync(absolute_template_path, 'utf8'));
    const result = validate_document(contract.schema_name, document);
    assert.equal(result.valid, true, result.errors.join('; '));
  });
}

test('artifact role schema validation rejects invalid yaml contract', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-artifact-schema-invalid-'));
  const file_path = path.join(temp_dir, 'docs/delivery/prototype/prototype-plan.yaml');
  fs.mkdirSync(path.dirname(file_path), { recursive: true });
  fs.writeFileSync(file_path, 'artifact_role: prototype_plan\nphase_id: 05_prototype_planning\n');

  const errors = evidence_file_kind_errors({
    evidence_type: 'approval_file',
    file_path: 'docs/delivery/prototype/prototype-plan.yaml',
    absolute_path: file_path,
    scope: { artifact_role: 'prototype_plan' },
  });

  assert.ok(errors.some((error) => /failed delivery-prototype-plan\.schema\.json/.test(error)));
});

test('artifact role schema validation rejects markdown approval files for schema-backed roles', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-artifact-schema-markdown-'));
  const file_path = path.join(temp_dir, 'docs/delivery/future-state/future-state-spec.md');
  fs.mkdirSync(path.dirname(file_path), { recursive: true });
  fs.writeFileSync(file_path, '# Future State\n\nDraft notes.\n');

  const errors = evidence_file_kind_errors({
    evidence_type: 'approval_file',
    file_path: 'docs/delivery/future-state/future-state-spec.md',
    absolute_path: file_path,
    scope: { artifact_role: 'future_state_spec' },
  });

  assert.ok(errors.some((error) => /plain Markdown cannot satisfy schema-backed gate artifacts/.test(error)));
});

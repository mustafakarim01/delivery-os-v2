import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import YAML from 'yaml';
import { validate_document } from '../../src/lib/schema/loader.mjs';

const repo_root = path.resolve(import.meta.dirname, '../..');
const delivery_root = path.join(repo_root, 'docs/delivery');

function read_yaml(relative_path) {
  return YAML.parse(fs.readFileSync(path.join(repo_root, relative_path), 'utf8'));
}

function list_files(root_path) {
  if (!fs.existsSync(root_path)) return [];
  return fs.readdirSync(root_path, { withFileTypes: true }).flatMap((entry) => {
    const absolute_path = path.join(root_path, entry.name);
    return entry.isDirectory() ? list_files(absolute_path) : [absolute_path];
  });
}

test('phase 03 future-state contract validates with semantic lineage and internal policy refs', () => {
  const document = read_yaml('docs/delivery/future-state/future-state-spec.yaml');
  const result = validate_document('delivery-future-state-spec.schema.json', document);
  assert.deepEqual(result.errors, []);
  assert.equal(result.valid, true);
  assert.equal(document.contract_version, '3.0.0-draft.2');
  assert.equal(document.revision, 2);
  assert.match(document.lineage.previous_hash, /^sha256:[a-f0-9]{64}$/);
  assert.equal(document.journey_specs.length, 8);
  assert.equal(document.feature_specs.length, 24);
  assert.ok(document.feature_specs.some((feature) =>
    feature.official_doc_refs.some((ref) => ref.source_type === 'internal_policy')));
});

test('every feature has ten dimension-specific criteria and privacy authority', () => {
  const document = read_yaml('docs/delivery/future-state/future-state-spec.yaml');
  const required_dimensions = [
    'authorization',
    'input_validation',
    'browser_state',
    'accessibility',
    'privacy',
    'security',
    'performance',
    'resilience',
    'failure_recovery',
    'operations',
  ];
  for (const feature of document.feature_specs) {
    assert.equal(feature.acceptance_criteria.length, required_dimensions.length, feature.feature_id);
    for (const dimension of required_dimensions) {
      assert.ok(
        feature.acceptance_criteria.some((criterion) => criterion.includes(`[${dimension}]`)),
        `${feature.feature_id} missing ${dimension}`,
      );
    }
    assert.ok(
      feature.official_doc_refs.some((ref) => ref.standard_id === 'std-evidence-privacy'),
      `${feature.feature_id} missing std-evidence-privacy`,
    );
  }
});

test('journey paths are operationally distinct and fully mapped', () => {
  const document = read_yaml('docs/delivery/future-state/future-state-spec.yaml');
  const descriptions = new Set();
  for (const journey of document.journey_specs) {
    assert.ok(journey.preconditions.length >= 3, journey.journey_id);
    assert.ok(journey.happy_path.length >= 5, journey.journey_id);
    assert.ok(journey.alternate_paths.length >= 3, journey.journey_id);
    assert.ok(journey.actor_role_ids.length >= 2, journey.journey_id);
    for (const step of [
      ...journey.happy_path,
      ...journey.alternate_paths.flatMap((alternate) => alternate.steps),
    ]) {
      assert.ok(step.feature_ids.length >= 1, step.step_id);
      assert.equal(descriptions.has(step.description), false, `duplicate journey action: ${step.description}`);
      descriptions.add(step.description);
    }
  }
});

test('role registry contains explicit stable authority roles', () => {
  const registry = read_yaml('docs/delivery/research/role-registry.yaml');
  const role_ids = new Set(registry.roles.map((role) => role.role_id));
  for (const required_role of [
    'role_product_owner',
    'role_builder',
    'role_client_reviewer',
    'role_capability_adapter',
    'role_independent_verifier',
  ]) {
    assert.ok(role_ids.has(required_role), required_role);
  }
});

test('owner review artifacts are English-only and decision-first', () => {
  const review_files = list_files(path.join(delivery_root, 'journeys'))
    .filter((file_path) => file_path.includes(`${path.sep}review${path.sep}`));
  assert.equal(review_files.some((file_path) => file_path.endsWith('.da.md')), false);
  const owner_files = [
    ...review_files.filter((file_path) => file_path.endsWith('journey-client.en.md')),
    ...list_files(path.join(delivery_root, 'features'))
      .filter((file_path) => file_path.endsWith('feature-summary.md')),
  ];
  assert.equal(owner_files.length, 32);
  for (const file_path of owner_files) {
    const content = fs.readFileSync(file_path, 'utf8');
    assert.match(content, /Decision requested/i, file_path);
    assert.match(content, /Consequence/i, file_path);
    assert.match(content, /Tradeoff/i, file_path);
    assert.match(content, /Cost/i, file_path);
    assert.match(content, /Example/i, file_path);
    assert.match(content, /std-[a-z0-9-]+/, file_path);
  }
});

test('phase timestamps are valid UTC chronology and not future-dated', () => {
  const document = read_yaml('docs/delivery/future-state/future-state-spec.yaml');
  const generated_at = Date.parse(document.updated_at);
  const phase_02_approved_at = Date.parse('2026-07-15T12:11:25.684Z');
  assert.ok(generated_at > phase_02_approved_at);
  assert.ok(generated_at <= Date.now());
  assert.match(document.updated_at, /Z$/);
});

#!/usr/bin/env node
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { validate_document } from '../src/lib/schema/loader.mjs';
import { verify_proof_registry } from '../src/lib/governance/proof_registry.mjs';
import { verify_plugin_install } from '../src/lib/sync/install_plugin.mjs';
import {
  verify_v3_migration,
  verify_v3_migration_journal,
} from '../src/lib/governance/migrate_v3.mjs';
import { verify_state_mutation_receipts } from '../src/lib/governance/state_mutation.mjs';

const root_path = process.cwd();
const release_mode = process.argv.includes('--release');
const registry_path = path.join(
  root_path,
  'docs/delivery/architecture/v3/proof-registry.json',
);
const registry = JSON.parse(fs.readFileSync(registry_path, 'utf8'));
const schema_result = validate_document('proof-registry.schema.json', registry);
const proof_result = verify_proof_registry({ root_path, ...registry });
const plugin_result = verify_plugin_install(root_path);
const migration_result = verify_v3_migration(root_path);
const migration_journal_result = verify_v3_migration_journal(path.join(
  root_path,
  '.delivery-os/migrations/v3-evidence-reset/journal.jsonl',
));
const mutation_receipt_result = verify_state_mutation_receipts(root_path);
const runtime_matrix = YAML.parse(fs.readFileSync(
  path.join(root_path, 'docs/delivery/architecture/v3/runtime-acceptance-matrix.yaml'),
  'utf8',
));
const runtime_evidence = YAML.parse(fs.readFileSync(
  path.join(root_path, 'docs/delivery/architecture/v3/runtime-acceptance-evidence.yaml'),
  'utf8',
));
const runtime_observations = new Map(
  (runtime_evidence.observations || []).map((observation) => [
    observation.environment_id,
    observation,
  ]),
);
const runtime_matrix_errors = [];
const runtime_environment_ids = new Set();
function file_sha256(file_path) {
  return `sha256:${crypto.createHash('sha256').update(fs.readFileSync(file_path)).digest('hex')}`;
}

for (const environment of runtime_matrix.environments || []) {
  if (runtime_environment_ids.has(environment.environment_id)) {
    runtime_matrix_errors.push(`duplicate runtime matrix environment ${environment.environment_id}`);
  }
  runtime_environment_ids.add(environment.environment_id);
  if (!['passed', 'blocked'].includes(environment.status)) {
    runtime_matrix_errors.push(`invalid runtime matrix status for ${environment.environment_id}`);
  }
  const observation = runtime_observations.get(environment.environment_id);
  if (!observation) {
    runtime_matrix_errors.push(`missing runtime observation for ${environment.environment_id}`);
  } else if (environment.status === 'passed') {
    if (observation.outcome !== 'passed') {
      runtime_matrix_errors.push(`passed runtime environment lacks passed observation ${environment.environment_id}`);
    }
    if (!observation.artifact || !observation.artifact_sha256) {
      runtime_matrix_errors.push(`passed runtime environment lacks artifact hash ${environment.environment_id}`);
    } else {
      const artifact_path = path.join(root_path, observation.artifact);
      if (!fs.existsSync(artifact_path)) {
        runtime_matrix_errors.push(`passed runtime artifact missing ${environment.environment_id}`);
      } else if (file_sha256(artifact_path) !== observation.artifact_sha256) {
        runtime_matrix_errors.push(`passed runtime artifact hash mismatch ${environment.environment_id}`);
      }
    }
  }
}
for (const environment_id of runtime_observations.keys()) {
  if (!runtime_environment_ids.has(environment_id)) {
    runtime_matrix_errors.push(`orphan runtime observation ${environment_id}`);
  }
}
const integrity_errors = proof_result.errors.filter(
  (error) => !/runtime environment blocked|runtime acceptance is blocked/.test(error),
);
const blocked_claims = registry.claims.filter((claim) => claim.status !== 'verified');
const errors = [
  ...schema_result.errors,
  ...integrity_errors,
  ...plugin_result.errors,
  ...migration_result.errors,
  ...migration_journal_result.errors,
  ...mutation_receipt_result.errors,
  ...runtime_matrix_errors,
];

if (release_mode) {
  errors.push(...proof_result.errors.filter(
    (error) => /runtime environment blocked|runtime acceptance is blocked/.test(error),
  ));
  if (blocked_claims.length > 0) errors.push(`${blocked_claims.length} claim(s) remain blocked`);
  for (const environment of runtime_matrix.environments || []) {
    if (environment.support_status === 'required' && environment.status !== 'passed') {
      errors.push(`required runtime matrix environment blocked ${environment.environment_id}`);
    }
  }
}

const result = {
  valid: errors.length === 0,
  release_mode,
  errors,
  blocked_claims: blocked_claims.map((claim) => claim.claim_id),
  proof_summary: proof_result.summary,
  plugin: plugin_result,
  migration: migration_result,
  migration_journal: {
    valid: migration_journal_result.valid,
    errors: migration_journal_result.errors,
    events: migration_journal_result.events.length,
  },
  state_mutation_receipts: mutation_receipt_result,
  runtime_matrix: {
    release_status: runtime_matrix.release_status,
    environments: (runtime_matrix.environments || []).length,
    blocked_required: (runtime_matrix.environments || [])
      .filter((environment) => environment.support_status === 'required'
        && environment.status !== 'passed')
      .map((environment) => environment.environment_id),
  },
};
console.log(JSON.stringify(result, null, 2));
if (!result.valid) process.exit(1);

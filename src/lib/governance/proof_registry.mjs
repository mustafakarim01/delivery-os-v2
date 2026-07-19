import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { validate_document } from '../schema/loader.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';

export function sha256_file(file_path) {
  return `sha256:${crypto.createHash('sha256').update(fs.readFileSync(file_path)).digest('hex')}`;
}

function validate_collection(schema_name, entries, label) {
  const errors = [];
  for (const [index, entry] of entries.entries()) {
    const result = validate_document(schema_name, entry);
    if (!result.valid) {
      errors.push(`${label}[${index}] ${result.errors.join('; ')}`);
    }
  }
  return errors;
}

function verify_artifact(root_path, relative_path, expected_sha256, label) {
  let absolute_path;
  try {
    absolute_path = resolve_repo_path(root_path, relative_path);
  } catch (error) {
    return [`${label} path rejected: ${error.message}`];
  }
  if (!fs.existsSync(absolute_path)) return [`${label} missing: ${relative_path}`];
  if (sha256_file(absolute_path) !== expected_sha256) {
    return [`${label} hash mismatch: ${relative_path}`];
  }
  return [];
}

function duplicate_errors(entries, key, label) {
  const seen = new Map();
  const errors = [];
  for (const entry of entries) {
    const value = entry[key];
    if (!value) continue;
    if (seen.has(value)) {
      errors.push(`${label} duplicate ${key} ${value}`);
    } else {
      seen.set(value, entry);
    }
  }
  return errors;
}

function source_supports_claim(source, claim) {
  if (!source || source.status !== 'accepted' || source.fidelity !== 'full') return false;
  if (claim.claim_type === 'technical') {
    return ['vendor_documentation', 'industry_standard'].includes(source.authority_type);
  }
  if (claim.claim_type === 'business') {
    return ['confirmed_stakeholder', 'product_owner_judgment', 'user_research'].includes(source.authority_type);
  }
  return true;
}

export function verify_proof_registry({
  root_path,
  sources = [],
  claims = [],
  environments = [],
  receipts = [],
}) {
  const errors = [
    ...validate_collection('authority-source.schema.json', sources, 'sources'),
    ...validate_collection('implementation-claim.schema.json', claims, 'claims'),
    ...validate_collection('runtime-environment.schema.json', environments, 'environments'),
    ...validate_collection('evidence-receipt.schema.json', receipts, 'receipts'),
    ...duplicate_errors(sources, 'source_id', 'sources'),
    ...duplicate_errors(sources, 'cache_path', 'sources'),
    ...duplicate_errors(claims, 'claim_id', 'claims'),
    ...duplicate_errors(environments, 'environment_id', 'environments'),
    ...duplicate_errors(receipts, 'receipt_id', 'receipts'),
  ];

  const source_by_id = new Map(sources.map((source) => [source.source_id, source]));
  const environment_by_id = new Map(
    environments.map((environment) => [environment.environment_id, environment]),
  );

  for (const source of sources) {
    errors.push(
      ...verify_artifact(
        root_path,
        source.cache_path,
        source.content_sha256,
        `source ${source.source_id}`,
      ),
    );
  }

  for (const claim of claims) {
    const claim_errors = [];
    const supporting_sources = (claim.official_authority?.source_ids || [])
      .map((source_id) => source_by_id.get(source_id));
    if (!supporting_sources.some((source) => source_supports_claim(source, claim))) {
      claim_errors.push(`${claim.claim_id} has no accepted full-fidelity authority for ${claim.claim_type}`);
    }

    for (const code_trace of claim.code_trace || []) {
      claim_errors.push(
        ...verify_artifact(
          root_path,
          code_trace.path,
          code_trace.content_sha256,
          `${claim.claim_id} code trace`,
        ),
      );
    }

    for (const automated_test of claim.automated_tests || []) {
      if (automated_test.exit_code !== 0) {
        claim_errors.push(`${claim.claim_id} test failed: ${automated_test.path}`);
      }
      claim_errors.push(
        ...verify_artifact(
          root_path,
          automated_test.result_path,
          automated_test.result_sha256,
          `${claim.claim_id} test result`,
        ),
      );
    }

    for (const runtime_acceptance of claim.runtime_acceptance || []) {
      const environment = environment_by_id.get(runtime_acceptance.environment_id);
      if (!environment) {
        claim_errors.push(
          `${claim.claim_id} unknown runtime environment ${runtime_acceptance.environment_id}`,
        );
      } else if (environment.support_status === 'blocked') {
        claim_errors.push(
          `${claim.claim_id} runtime environment blocked ${runtime_acceptance.environment_id}`,
        );
      }
      if (runtime_acceptance.status !== 'pass') {
        claim_errors.push(
          `${claim.claim_id} runtime acceptance is ${runtime_acceptance.status}: ${runtime_acceptance.environment_id}`,
        );
      }
      claim_errors.push(
        ...verify_artifact(
          root_path,
          runtime_acceptance.evidence_path,
          runtime_acceptance.evidence_sha256,
          `${claim.claim_id} runtime evidence`,
        ),
      );
    }

    if (claim.status === 'verified' && (claim.blockers.length > 0 || claim_errors.length > 0)) {
      errors.push(`${claim.claim_id} cannot be verified`);
    }
    if (claim.status === 'verified' && claim.runtime_acceptance.length === 0) {
      errors.push(`${claim.claim_id} cannot be verified without runtime acceptance`);
    }
    errors.push(...claim_errors);
  }

  return {
    valid: errors.length === 0,
    errors,
    summary: {
      sources: sources.length,
      accepted_sources: sources.filter((source) => source.status === 'accepted').length,
      claims: claims.length,
      verified_claims: claims.filter((claim) => claim.status === 'verified').length,
      environments: environments.length,
      receipts: receipts.length,
    },
  };
}

export function load_proof_registry(root_path, registry_path) {
  const absolute_path = path.resolve(root_path, registry_path);
  return JSON.parse(fs.readFileSync(absolute_path, 'utf8'));
}

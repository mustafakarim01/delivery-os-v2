import fs from 'node:fs';
import YAML from 'yaml';
import { create_evidence_record } from './evidence.mjs';
import { validate_document } from '../schema/loader.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';
import { load_design_standards_decision } from './design_standards.mjs';

export const JOURNEY_REQUIRED_ARTIFACT_TYPES = [
  'journey_markdown',
  'journey_design_rationale',
  'journey_visual_flow',
  'journey_pdf',
  'walkthrough_video',
];

export const JOURNEY_ARTIFACT_ROLES = {
  journey_markdown: 'markdown_spec',
  journey_design_rationale: 'design_rationale',
  journey_visual_flow: 'visual_flow',
  journey_pdf: 'client_pdf',
  walkthrough_video: 'walkthrough_video',
};

export const JOURNEY_MEDIA_ARTIFACT_TYPES = new Set(['journey_pdf', 'walkthrough_video']);

function parse_structured_document(file_path) {
  try {
    const content = fs.readFileSync(file_path, 'utf8');
    if (file_path.endsWith('.json')) {
      return { ok: true, value: JSON.parse(content), error: null };
    }
    if (file_path.endsWith('.yaml') || file_path.endsWith('.yml')) {
      return { ok: true, value: YAML.parse(content), error: null };
    }
    return { ok: false, value: null, error: 'unsupported boundary template extension (use .json/.yaml/.yml)' };
  } catch (error) {
    return { ok: false, value: null, error: error instanceof Error ? error.message : String(error) };
  }
}

function has_non_empty_string(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function active_duplicate_media_waivers(progress, registry, errors) {
  const waivers = Array.isArray(progress?.policy_waivers) ? progress.policy_waivers : [];
  const active = [];

  for (const waiver of waivers) {
    if (waiver?.policy !== 'duplicate_journey_media') continue;
    if (waiver?.status && waiver.status !== 'active') continue;

    if (!has_non_empty_string(waiver.reason)) {
      errors.push(`policy waiver ${waiver.id || 'unknown'} missing reason`);
      continue;
    }
    if (!has_non_empty_string(waiver.reviewer)) {
      errors.push(`policy waiver ${waiver.id || 'unknown'} missing reviewer`);
      continue;
    }
    if (waiver.reviewer_role !== 'product_owner') {
      errors.push(`policy waiver ${waiver.id || 'unknown'} reviewer_role must be product_owner`);
      continue;
    }
    if (!has_non_empty_string(waiver.expiry_or_revalidation_condition)) {
      errors.push(`policy waiver ${waiver.id || 'unknown'} missing expiry_or_revalidation_condition`);
      continue;
    }
    if (!Array.isArray(waiver.audit_trail) || !waiver.audit_trail.length) {
      errors.push(`policy waiver ${waiver.id || 'unknown'} missing audit_trail`);
      continue;
    }

    if (registry) {
      for (const journey_id of waiver.journey_ids || []) {
        if (!registry?.journeys?.[journey_id]) {
          errors.push(`policy waiver ${waiver.id || 'unknown'} references unknown journey ${journey_id}`);
        }
      }
    }

    active.push(waiver);
  }

  return active;
}

function duplicate_media_is_waived(waivers, artifact_type, used_by_journeys) {
  const used_journey_ids = [...used_by_journeys];
  return waivers.some((waiver) => {
    const artifact_types = Array.isArray(waiver?.artifact_types) ? waiver.artifact_types : [];
    if (!artifact_types.includes(artifact_type)) return false;
    const waiver_journey_ids = new Set(Array.isArray(waiver?.journey_ids) ? waiver.journey_ids : []);
    return used_journey_ids.every((journey_id) => waiver_journey_ids.has(journey_id));
  });
}

function boundary_exception_state(progress, journey_id, options, cache, errors) {
  if (cache.has(journey_id)) return cache.get(journey_id);

  const metadata = progress?.journeys?.[journey_id]?.exception_metadata;
  if (!metadata) {
    const result = { valid: false, waived_artifact_types: new Set() };
    cache.set(journey_id, result);
    return result;
  }

  if (metadata.exception_type !== 'boundary_journey') {
    errors.push(`journey ${journey_id} exception metadata must set exception_type boundary_journey`);
    const result = { valid: false, waived_artifact_types: new Set() };
    cache.set(journey_id, result);
    return result;
  }
  if (!has_non_empty_string(metadata.rationale)) {
    errors.push(`journey ${journey_id} boundary exception missing rationale`);
  }
  if (metadata.approved_by_role !== 'product_owner') {
    errors.push(`journey ${journey_id} boundary exception approved_by_role must be product_owner`);
  }
  if (!has_non_empty_string(metadata.expiry_or_revalidation_condition)) {
    errors.push(`journey ${journey_id} boundary exception missing expiry_or_revalidation_condition`);
  }
  if (!Array.isArray(metadata.audit_trail) || !metadata.audit_trail.length) {
    errors.push(`journey ${journey_id} boundary exception missing audit_trail`);
  }

  if (!options.root_path || !has_non_empty_string(metadata.template_path)) {
    const result = { valid: false, waived_artifact_types: new Set() };
    cache.set(journey_id, result);
    return result;
  }

  const absolute_template_path = resolve_repo_path(options.root_path, metadata.template_path);
  if (!fs.existsSync(absolute_template_path)) {
    errors.push(`journey ${journey_id} boundary exception template missing: ${metadata.template_path}`);
    const result = { valid: false, waived_artifact_types: new Set() };
    cache.set(journey_id, result);
    return result;
  }

  const parse_result = parse_structured_document(absolute_template_path);
  if (!parse_result.ok) {
    errors.push(`journey ${journey_id} boundary exception template parse failed: ${parse_result.error}`);
    const result = { valid: false, waived_artifact_types: new Set() };
    cache.set(journey_id, result);
    return result;
  }

  const schema_result = validate_document('delivery-boundary-journey-exception.schema.json', parse_result.value);
  if (!schema_result.valid) {
    errors.push(`journey ${journey_id} boundary exception template failed schema: ${schema_result.errors[0]}`);
    const result = { valid: false, waived_artifact_types: new Set() };
    cache.set(journey_id, result);
    return result;
  }

  if (parse_result.value.journey_id !== journey_id) {
    errors.push(`journey ${journey_id} boundary exception template journey_id mismatch`);
  }
  if (parse_result.value.media_policy?.fake_media_allowed !== false) {
    errors.push(`journey ${journey_id} boundary exception must set media_policy.fake_media_allowed: false`);
  }
  if (parse_result.value.waiver_authority?.approved_by_role !== 'product_owner') {
    errors.push(`journey ${journey_id} boundary exception waiver_authority.approved_by_role must be product_owner`);
  }

  const waived_artifact_types = Array.isArray(metadata.waive_required_artifact_types)
    && metadata.waive_required_artifact_types.length
    ? metadata.waive_required_artifact_types
    : (Array.isArray(parse_result.value.waive_required_artifact_types)
      ? parse_result.value.waive_required_artifact_types
      : ['journey_pdf', 'walkthrough_video']);

  const result = {
    valid: true,
    waived_artifact_types: new Set(waived_artifact_types),
  };
  cache.set(journey_id, result);
  return result;
}

function boundary_exception_allows_missing_artifact(progress, journey_id, artifact_type, options, cache, errors) {
  if (!JOURNEY_MEDIA_ARTIFACT_TYPES.has(artifact_type)) return false;
  const exception_state = boundary_exception_state(progress, journey_id, options, cache, errors);
  if (!exception_state.valid) return false;
  return exception_state.waived_artifact_types.has(artifact_type);
}

export function list_journey_ids(progress, registry) {
  const ids = new Set([
    ...Object.keys(registry?.journeys || {}),
    ...Object.keys(progress?.journeys || {}),
  ]);
  return [...ids].sort();
}

export function evidence_for_journey(evidence_records, journey_id, type = null) {
  return (evidence_records || []).filter((record) => {
    if (record.scope?.journey_id !== journey_id) return false;
    if (type && record.type !== type) return false;
    return true;
  });
}

export function validate_journey_artifacts(progress, registry, options = {}) {
  const errors = [];
  const journey_ids = list_journey_ids(progress, registry);
  let configured_artifact_types = Array.isArray(options.required_artifact_types)
    && options.required_artifact_types.length
    ? options.required_artifact_types
    : JOURNEY_REQUIRED_ARTIFACT_TYPES;
  const design_decision = options.root_path
    ? load_design_standards_decision(options.root_path, options)
    : { found: false };
  if (!design_decision.found) {
    configured_artifact_types = configured_artifact_types.filter((type) => type !== 'journey_design_rationale');
  }
  const required_artifact_types = JOURNEY_REQUIRED_ARTIFACT_TYPES.filter(
    (artifact_type) => configured_artifact_types.includes(artifact_type),
  );
  const media_hash_usage = new Map();
  const seen_journey_media_hashes = new Set();
  const duplicate_media_waivers = active_duplicate_media_waivers(progress, registry, errors);
  const boundary_exception_cache = new Map();

  if (!journey_ids.length) {
    return { valid: true, errors: [] };
  }

  for (const journey_id of journey_ids) {
    for (const artifact_type of required_artifact_types) {
      const matches = evidence_for_journey(progress.evidence, journey_id, artifact_type);
      if (!matches.length) {
        if (boundary_exception_allows_missing_artifact(
          progress,
          journey_id,
          artifact_type,
          options,
          boundary_exception_cache,
          errors,
        )) {
          continue;
        }
        errors.push(`journey ${journey_id} missing required artifact ${artifact_type}`);
        continue;
      }
      if (options.root_path) {
        for (const record of matches) {
          if (!record.hash || !/^sha256:/.test(record.hash)) {
            errors.push(`journey ${journey_id} artifact ${artifact_type} missing valid hash`);
            continue;
          }

          if (JOURNEY_MEDIA_ARTIFACT_TYPES.has(artifact_type)) {
            const per_journey_key = `${journey_id}:${artifact_type}:${record.hash}`;
            if (seen_journey_media_hashes.has(per_journey_key)) {
              errors.push(`journey ${journey_id} artifact ${artifact_type} has duplicate media hash ${record.hash}`);
            } else {
              seen_journey_media_hashes.add(per_journey_key);
            }

            const cross_journey_key = `${artifact_type}:${record.hash}`;
            const used_by_journeys = media_hash_usage.get(cross_journey_key) || new Set();
            used_by_journeys.add(journey_id);
            media_hash_usage.set(cross_journey_key, used_by_journeys);
          }
        }
      }
    }
  }

  for (const [hash_key, used_by_journeys] of media_hash_usage.entries()) {
    if (used_by_journeys.size < 2) continue;
    const [artifact_type, media_hash] = hash_key.split(':sha256:');
    if (duplicate_media_is_waived(duplicate_media_waivers, artifact_type, used_by_journeys)) continue;
    errors.push(
      `journey media hash sha256:${media_hash} is reused across journeys for ${artifact_type}: ${[...used_by_journeys].sort().join(', ')}`,
    );
  }

  return { valid: errors.length === 0, errors };
}

export function register_journey_artifact({
  progress,
  root_path,
  journey_id,
  artifact_type,
  file_path,
  phase = null,
  metadata = {},
}) {
  if (!JOURNEY_REQUIRED_ARTIFACT_TYPES.includes(artifact_type)) {
    throw new Error(`unsupported journey artifact type ${artifact_type}`);
  }

  const record = create_evidence_record({
    evidence_records: progress.evidence,
    type: artifact_type,
    file_path,
    root_path,
    scope: {
      journey_id,
      phase,
      artifact_role: JOURNEY_ARTIFACT_ROLES[artifact_type],
      ...metadata,
    },
    adapter: 'journey_artifacts',
  });
  progress.evidence.push(record);
  return record;
}

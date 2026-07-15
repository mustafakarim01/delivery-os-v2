import { create_evidence_record } from './evidence.mjs';
import { load_design_standards_decision } from './design_standards.mjs';

export const FEATURE_REQUIRED_ARTIFACT_TYPES = [
  'feature_markdown',
  'feature_official_doc_refs',
  'feature_design_rationale',
  'feature_review_summary',
];

export const FEATURE_PHASE_REQUIRED_ARTIFACT_TYPES = [
  'feature_markdown',
  'feature_official_doc_refs',
  'feature_design_rationale',
];

export const FEATURE_ARTIFACT_ROLES = {
  feature_markdown: 'markdown_spec',
  feature_official_doc_refs: 'official_doc_refs',
  feature_design_rationale: 'design_rationale',
  feature_review_summary: 'review_summary',
};

export function list_feature_ids(progress, registry) {
  const ids = new Set([
    ...Object.keys(registry?.features || {}),
    ...Object.keys(progress?.features || {}),
  ]);
  return [...ids].sort();
}

export function evidence_for_feature(evidence_records, feature_id, type = null) {
  return (evidence_records || []).filter((record) => {
    if (record.scope?.feature_id !== feature_id) return false;
    if (type && record.type !== type) return false;
    return true;
  });
}

export function validate_feature_artifacts(progress, registry, options = {}) {
  const errors = [];
  const feature_ids = list_feature_ids(progress, registry);
  let configured_artifact_types = Array.isArray(options.required_artifact_types)
    && options.required_artifact_types.length
    ? options.required_artifact_types
    : FEATURE_REQUIRED_ARTIFACT_TYPES;
  const design_decision = options.root_path
    ? load_design_standards_decision(options.root_path, options)
    : { found: false };
  if (!design_decision.found) {
    configured_artifact_types = configured_artifact_types.filter((type) => type !== 'feature_design_rationale');
  }
  const required_artifact_types = FEATURE_REQUIRED_ARTIFACT_TYPES.filter(
    (artifact_type) => configured_artifact_types.includes(artifact_type),
  );

  if (!feature_ids.length) {
    return { valid: true, errors: [] };
  }

  for (const feature_id of feature_ids) {
    for (const artifact_type of required_artifact_types) {
      const matches = evidence_for_feature(progress.evidence, feature_id, artifact_type);
      if (!matches.length) {
        errors.push(`feature ${feature_id} missing required artifact ${artifact_type}`);
        continue;
      }
      if (options.root_path) {
        for (const record of matches) {
          if (!record.hash || !/^sha256:/.test(record.hash)) {
            errors.push(`feature ${feature_id} artifact ${artifact_type} missing valid hash`);
          }
        }
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

export function register_feature_artifact({
  progress,
  root_path,
  feature_id,
  artifact_type,
  file_path,
  phase = null,
  metadata = {},
}) {
  if (!FEATURE_REQUIRED_ARTIFACT_TYPES.includes(artifact_type)) {
    throw new Error(`unsupported feature artifact type ${artifact_type}`);
  }

  const record = create_evidence_record({
    evidence_records: progress.evidence,
    type: artifact_type,
    file_path,
    root_path,
    scope: {
      feature_id,
      phase,
      artifact_role: FEATURE_ARTIFACT_ROLES[artifact_type],
      ...metadata,
    },
    adapter: 'feature_artifacts',
  });
  progress.evidence.push(record);
  return record;
}

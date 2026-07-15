import { list_journey_ids } from './journey_artifacts.mjs';
import { JOURNEY_MEDIA_ARTIFACT_TYPES } from './journey_artifacts.mjs';

export function handoff_requires_full_journey_media(config) {
  if (config?.handoff?.require_full_journey_media === false) return false;
  return config?.handoff?.require_full_journey_media !== false;
}

function evidence_for_journey(evidence_records, journey_id, artifact_type) {
  return (evidence_records || []).filter(
    (record) => record.scope?.journey_id === journey_id && record.type === artifact_type,
  );
}

export function validate_full_journey_media_required(progress, registry, config, options = {}) {
  const errors = [];
  if (!handoff_requires_full_journey_media(config)) {
    return { valid: true, errors };
  }

  const phase_id = options.phase_id || progress?.project?.current_phase;
  if (phase_id !== '13_client_handoff') {
    return { valid: true, errors };
  }

  const journey_ids = list_journey_ids(progress, registry);
  for (const journey_id of journey_ids) {
    for (const artifact_type of [...JOURNEY_MEDIA_ARTIFACT_TYPES]) {
      const matches = evidence_for_journey(progress.evidence, journey_id, artifact_type);
      if (!matches.length) {
        errors.push(
          `handoff.require_full_journey_media: journey ${journey_id} missing required ${artifact_type} (boundary waivers not allowed)`,
        );
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

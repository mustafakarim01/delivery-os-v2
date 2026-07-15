import { phase_index } from './phases.mjs';

export const APP_SURFACE_TYPES = Object.freeze([
  'route',
  'page',
  'form',
  'controller_action',
  'command',
  'job',
  'queue',
  'scheduled_task',
  'notification',
  'email',
  'admin_action',
  'integration',
  'background_sync',
  'generated_doc',
  'pdf',
  'video',
  'media',
  'frameio_flow',
]);

const COVERAGE_START_PHASE = '03_future_state_journeys_features';
const ACTIVE_PHASE_STATUSES = new Set(['in_progress', 'approved']);
const COVERAGE_DISPOSITIONS = new Set(['journey', 'non_applicable', 'boundary_exception']);

function non_empty_string(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function app_surface_coverage_required(progress) {
  for (const [phase_id, phase_state] of Object.entries(progress?.phases || {})) {
    if (phase_index(phase_id) < phase_index(COVERAGE_START_PHASE)) continue;
    if (ACTIVE_PHASE_STATUSES.has(phase_state?.status)) return true;
  }
  return false;
}

function validate_surface_record(record, index, registry) {
  const errors = [];
  const label = record?.id || `app_surfaces.records[${index}]`;

  if (!non_empty_string(record?.id)) errors.push(`app surface ${label} missing id`);
  if (!APP_SURFACE_TYPES.includes(record?.type)) {
    errors.push(`app surface ${label} has unsupported type ${record?.type || 'missing'}`);
  }
  if (!non_empty_string(record?.name)) errors.push(`app surface ${label} missing name`);
  if (!non_empty_string(record?.source_ref)) errors.push(`app surface ${label} missing source_ref`);
  if (!COVERAGE_DISPOSITIONS.has(record?.disposition)) {
    errors.push(`app surface ${label} must set disposition journey|non_applicable|boundary_exception`);
    return errors;
  }

  if (record.disposition === 'journey') {
    if (!non_empty_string(record.journey_id)) {
      errors.push(`app surface ${label} maps to journey but is missing journey_id`);
    } else if (registry && !registry?.journeys?.[record.journey_id]) {
      errors.push(`app surface ${label} references unknown journey ${record.journey_id}`);
    }
  }

  if (record.disposition === 'non_applicable') {
    if (!non_empty_string(record.rationale)) {
      errors.push(`app surface ${label} non_applicable disposition requires rationale`);
    }
    if (record.approved_by_role !== 'product_owner') {
      errors.push(`app surface ${label} non_applicable disposition requires approved_by_role product_owner`);
    }
  }

  if (record.disposition === 'boundary_exception') {
    if (!non_empty_string(record.exception_artifact)) {
      errors.push(`app surface ${label} boundary_exception disposition requires exception_artifact`);
    }
    if (!non_empty_string(record.approval_id)) {
      errors.push(`app surface ${label} boundary_exception disposition requires approval_id`);
    }
  }

  return errors;
}

export function validate_app_surface_coverage(progress, registry = null) {
  const errors = [];
  if (!app_surface_coverage_required(progress)) return { valid: true, errors };

  const records = progress?.app_surfaces?.records;
  if (!Array.isArray(records) || !records.length) {
    return {
      valid: false,
      errors: [
        'app surface coverage inventory is required before future-state/prototype/client-facing work',
      ],
    };
  }

  records.forEach((record, index) => {
    errors.push(...validate_surface_record(record, index, registry));
  });

  return { valid: errors.length === 0, errors };
}

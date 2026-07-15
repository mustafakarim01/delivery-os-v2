import fs from 'node:fs';
import path from 'node:path';
import { validate_document } from '../schema/loader.mjs';
import { read_yaml, write_yaml } from '../schema/loader.mjs';
import { load_critical_journeys } from './discovery_validation.mjs';
import { normalize_registry } from './registry.mjs';

export const WORKPLACE_VALIDATION_PATH = 'docs/delivery/discovery/workplace-validation.yaml';
export const WORKPLACE_MEETING_NOTES_PATH = 'docs/delivery/discovery/workplace-validation-meeting.md';

export function load_workplace_validation(root_path) {
  const file_path = path.join(root_path, WORKPLACE_VALIDATION_PATH);
  if (!fs.existsSync(file_path)) return null;
  return read_yaml(file_path);
}

export function save_workplace_validation(root_path, document) {
  const file_path = path.join(root_path, WORKPLACE_VALIDATION_PATH);
  fs.mkdirSync(path.dirname(file_path), { recursive: true });
  write_yaml(file_path, document);
  return file_path;
}

export function create_empty_workplace_validation(location = 'Client workplace') {
  return {
    version: 1,
    artifact_role: 'workplace_validation_meeting',
    phase_id: '04_workplace_journey_validation',
    prepared_at: new Date().toISOString(),
    meeting: {
      status: 'pending_scheduled',
      scheduled_date: null,
      location,
      attendees: [],
    },
    journey_validations: [],
    coverage_summary: {
      all_critical_journeys_mapped: false,
      unmapped_critical_journeys: [],
    },
  };
}

export function validate_workplace_validation_document(document) {
  return validate_document('delivery-workplace-validation.schema.json', document);
}

export function meeting_is_completed(workplace_validation) {
  return workplace_validation?.meeting?.status === 'completed';
}

export function meeting_needs_scheduling(workplace_validation) {
  const status = workplace_validation?.meeting?.status;
  return !status || status === 'pending_scheduled';
}

function critical_journey_refs_for_row(row) {
  const refs = Array.isArray(row?.critical_journey_refs) ? row.critical_journey_refs : [];
  if (row?.critical_journey_ref) refs.push(row.critical_journey_ref);
  return [...new Set(refs.filter(Boolean))];
}

export function workplace_validation_is_complete(workplace_validation, registry, critical_journeys_doc) {
  if (!workplace_validation) return false;
  if (!meeting_is_completed(workplace_validation)) return false;

  const registry_journey_ids = Object.keys(normalize_registry(registry).journeys || {});
  if (!registry_journey_ids.length) return false;

  const validations = workplace_validation.journey_validations || [];
  for (const journey_id of registry_journey_ids) {
    const row = validations.find((item) => item.journey_id === journey_id);
    if (!row) return false;
    if (!row.business_flow_confirmed || !row.physical_flow_confirmed) {
      if (!(row.gaps?.length)) return false;
    }
  }

  const critical_ids = (critical_journeys_doc?.critical_journeys || []).map((item) => item.id);
  const mapped_refs = new Set();
  for (const row of validations) {
    for (const ref of critical_journey_refs_for_row(row)) mapped_refs.add(ref);
  }
  const unmapped = critical_ids.filter((id) => !mapped_refs.has(id));
  if (unmapped.length) return false;
  if (!workplace_validation.coverage_summary?.all_critical_journeys_mapped) return false;

  return true;
}

export function validate_workplace_validation(root_path, registry) {
  const errors = [];
  const workplace_validation = load_workplace_validation(root_path);
  if (!workplace_validation) {
    errors.push(`missing ${WORKPLACE_VALIDATION_PATH}`);
    return { valid: false, errors };
  }

  const schema_result = validate_workplace_validation_document(workplace_validation);
  if (!schema_result.valid) {
    errors.push(...schema_result.errors.map((error) => `workplace-validation schema: ${error}`));
  }

  const meeting_notes_path = path.join(root_path, WORKPLACE_MEETING_NOTES_PATH);
  if (!fs.existsSync(meeting_notes_path)) {
    errors.push(`missing ${WORKPLACE_MEETING_NOTES_PATH}`);
  }

  const critical_journeys = load_critical_journeys(root_path);
  if (!critical_journeys) {
    errors.push('missing critical-journeys catalog required for workplace validation');
    return { valid: false, errors };
  }

  errors.push(...validate_workplace_semantics(workplace_validation, registry, critical_journeys));

  return { valid: errors.length === 0, errors };
}

export function validate_workplace_semantics(workplace_validation, registry, critical_journeys) {
  const errors = [];
  const registry_journey_ids = Object.keys(normalize_registry(registry).journeys || {});
  const validations = workplace_validation.journey_validations || [];

  if (workplace_validation.meeting?.status === 'completed') {
    for (const journey_id of registry_journey_ids) {
      const row = validations.find((item) => item.journey_id === journey_id);
      if (!row) {
        errors.push(`workplace validation missing row for registry journey ${journey_id}`);
        continue;
      }
      if (!row.business_flow_confirmed && !(row.gaps?.length)) {
        errors.push(`journey ${journey_id} business flow not confirmed and no gaps documented`);
      }
      if (!row.physical_flow_confirmed && !(row.gaps?.length)) {
        errors.push(`journey ${journey_id} physical flow not confirmed and no gaps documented`);
      }
    }

    const critical_ids = (critical_journeys.critical_journeys || []).map((item) => item.id);
    const mapped_refs = new Set();
    for (const row of validations) {
      for (const ref of critical_journey_refs_for_row(row)) mapped_refs.add(ref);
    }
    const duplicate_refs = [];
    const ref_counts = new Map();
    for (const row of validations) {
      for (const ref of critical_journey_refs_for_row(row)) {
        ref_counts.set(ref, (ref_counts.get(ref) || 0) + 1);
      }
    }
    for (const [ref, count] of ref_counts.entries()) {
      if (count > 1) duplicate_refs.push(ref);
    }
    if (duplicate_refs.length) {
      errors.push(`critical journey refs mapped to multiple registry journeys: ${duplicate_refs.join(', ')}`);
    }
    const unmapped = critical_ids.filter((id) => !mapped_refs.has(id));
    if (unmapped.length) {
      errors.push(`unmapped critical journeys after workplace validation: ${unmapped.join(', ')}`);
    }
    if (!workplace_validation.coverage_summary?.all_critical_journeys_mapped) {
      errors.push('coverage_summary.all_critical_journeys_mapped must be true when meeting is completed');
    }
  }

  return errors;
}

export function build_meeting_prompt(workplace_validation) {
  const location = workplace_validation?.meeting?.location || 'the client workplace';
  const status = workplace_validation?.meeting?.status || 'pending_scheduled';

  if (status === 'pending_scheduled') {
    return {
      title: 'Schedule on-site workplace meeting',
      why: 'Future-state journeys are drafted. Before prototype planning, conduct an on-site meeting at the client workplace to confirm business flow and physical flow coverage.',
      action: `Schedule a meeting at ${location}. Bring docs/delivery/discovery/critical-journeys.yaml and future-state journey drafts. Run: delivery-os workplace-validation meeting schedule --date YYYY-MM-DD --location "${location}"`,
    };
  }

  if (status === 'scheduled') {
    return {
      title: 'Conduct on-site workplace meeting',
      why: `Meeting is scheduled for ${workplace_validation.meeting.scheduled_date || 'the planned date'}. Walk business and physical flows against every future-state journey.`,
      action: 'Conduct the onsite meeting, record notes in workplace-validation-meeting.md, confirm each journey, then run: delivery-os workplace-validation meeting complete',
    };
  }

  return null;
}

export function schedule_meeting(root_path, { scheduled_date, location, attendees = [] }) {
  let document = load_workplace_validation(root_path) || create_empty_workplace_validation(location);
  document.meeting = {
    ...document.meeting,
    status: 'scheduled',
    scheduled_date,
    location: location || document.meeting.location,
    attendees: attendees.length ? attendees : document.meeting.attendees,
  };
  document.prepared_at = new Date().toISOString();
  save_workplace_validation(root_path, document);
  return document;
}

export function complete_meeting(root_path) {
  const document = load_workplace_validation(root_path);
  if (!document) throw new Error(`missing ${WORKPLACE_VALIDATION_PATH}`);
  document.meeting.status = 'completed';
  document.prepared_at = new Date().toISOString();
  save_workplace_validation(root_path, document);
  return document;
}

export function confirm_journey_validation(root_path, {
  journey_id,
  critical_journey_ref = null,
  critical_journey_refs = [],
  business_flow_confirmed,
  physical_flow_confirmed,
  gaps = [],
  notes = '',
}) {
  const document = load_workplace_validation(root_path) || create_empty_workplace_validation();
  const existing_index = document.journey_validations.findIndex((item) => item.journey_id === journey_id);
  const refs = [...new Set([
    ...critical_journey_refs,
    ...(critical_journey_ref ? [critical_journey_ref] : []),
  ].filter(Boolean))];
  const row = {
    journey_id,
    ...(refs.length === 1 ? { critical_journey_ref: refs[0] } : {}),
    ...(refs.length ? { critical_journey_refs: refs } : {}),
    business_flow_confirmed: business_flow_confirmed === true || business_flow_confirmed === 'confirmed',
    physical_flow_confirmed: physical_flow_confirmed === true || physical_flow_confirmed === 'confirmed',
    gaps: gaps.length ? gaps : [],
    notes,
  };
  if (existing_index >= 0) document.journey_validations[existing_index] = row;
  else document.journey_validations.push(row);

  const critical_journeys = load_critical_journeys(root_path);
  if (critical_journeys) {
    const critical_ids = (critical_journeys.critical_journeys || []).map((item) => item.id);
    const mapped_refs = new Set();
    for (const validation_row of document.journey_validations) {
      for (const ref of critical_journey_refs_for_row(validation_row)) mapped_refs.add(ref);
    }
    const unmapped = critical_ids.filter((id) => !mapped_refs.has(id));
    document.coverage_summary = {
      all_critical_journeys_mapped: unmapped.length === 0,
      unmapped_critical_journeys: unmapped,
    };
  }

  document.prepared_at = new Date().toISOString();
  save_workplace_validation(root_path, document);
  return document;
}

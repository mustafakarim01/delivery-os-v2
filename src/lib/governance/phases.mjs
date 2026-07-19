export const DELIVERY_OS_VERSION = '3.0.0';

export const PHASES = [
  '00_project_setup',
  '01_discovery_current_state',
  '02_research_and_standards',
  '03_future_state_journeys_features',
  '04_workplace_journey_validation',
  '05_prototype_planning',
  '06_prototype_build',
  '07_prototype_visual_ux_review',
  '08_prototype_approval',
  '09_implementation_planning',
  '10_implementation',
  '11_refactor_and_code_quality_review',
  '12_production_visual_ux_review',
  '13_client_handoff',
];

export const PHASE_LABELS = {
  '00_project_setup': 'Project setup',
  '01_discovery_current_state': 'Discovery current state',
  '02_research_and_standards': 'Research and standards',
  '03_future_state_journeys_features': 'Future state journeys and features',
  '04_workplace_journey_validation': 'Workplace journey validation',
  '05_prototype_planning': 'Prototype planning',
  '06_prototype_build': 'Prototype build',
  '07_prototype_visual_ux_review': 'Prototype visual UX review',
  '08_prototype_approval': 'Prototype approval',
  '09_implementation_planning': 'Implementation planning',
  '10_implementation': 'Implementation',
  '11_refactor_and_code_quality_review': 'Refactor and code quality review',
  '12_production_visual_ux_review': 'Production visual UX review',
  '13_client_handoff': 'Client handoff',
};

/** @deprecated Old phase IDs before v2.6.0 renumber — use for migration only. */
export const LEGACY_PHASE_RENUMBER_MAP = {
  '02_research_and_standards': '02_research_and_standards',
  '01_discovery_current_state': '01_discovery_current_state',
  '04_prototype_planning': '05_prototype_planning',
  '05_prototype_build': '06_prototype_build',
  '06_prototype_visual_ux_review': '07_prototype_visual_ux_review',
  '07_prototype_approval': '08_prototype_approval',
  '08_implementation_planning': '09_implementation_planning',
  '09_implementation': '10_implementation',
  '10_refactor_and_code_quality_review': '11_refactor_and_code_quality_review',
  '11_production_visual_ux_review': '12_production_visual_ux_review',
  '12_client_handoff': '13_client_handoff',
};

export const VALID_PHASE_STATUSES = new Set([
  'blocked',
  'in_progress',
  'approved',
  'not_applicable',
  'changes_required',
]);

export const ANSWER_STATES = new Set([
  'unanswered',
  'confirmed',
  'disputed',
  'unknown',
  'not_applicable',
]);

export const BLOCKING_ANSWER_STATES = new Set(['unanswered', 'unknown', 'disputed']);

export const DELIVERY_DIRS = [
  'research',
  'journeys',
  'features',
  'evidence',
  'approvals',
  'audit',
  'education',
  'issues',
  'decisions',
  'handoff',
  'discovery',
];

export function is_known_phase(phase_id) {
  return PHASES.includes(phase_id);
}

export function phase_index(phase_id) {
  return PHASES.indexOf(phase_id);
}

export function is_downstream_phase(phase_id, upstream_phase_id) {
  return phase_index(phase_id) > phase_index(upstream_phase_id);
}

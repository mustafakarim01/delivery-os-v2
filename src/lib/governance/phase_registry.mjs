import { PHASES, PHASE_LABELS } from './phases.mjs';

/** Repository-root relative path to the phase map (human navigation). */
export const PHASES_ROOT_REL = 'phases';

/** @deprecated Legacy path before phases moved to repo root. */
export const LEGACY_PHASES_ROOT_REL = 'docs/delivery/phases';

/** Canonical phase metadata for docs, interview gates, and validation. */
export const PHASE_SPECIALIST_SKILLS = {
  '00_project_setup': 'delivery-orchestrator',
  '01_discovery_current_state': 'delivery-discovery',
  '02_research_and_standards': 'delivery-research-standards',
  '03_future_state_journeys_features': 'delivery-future-state',
  '04_workplace_journey_validation': 'delivery-workplace-validation',
  '05_prototype_planning': 'delivery-prototype',
  '06_prototype_build': 'delivery-prototype',
  '07_prototype_visual_ux_review': 'delivery-ui-ux-review',
  '08_prototype_approval': 'delivery-approval',
  '09_implementation_planning': 'delivery-implementation',
  '10_implementation': 'delivery-implementation',
  '11_refactor_and_code_quality_review': 'delivery-refactor-quality',
  '12_production_visual_ux_review': 'delivery-ui-ux-review',
  '13_client_handoff': 'delivery-handoff',
};

export const PHASE_DOC_RELATIVE = (phase_id) => `${PHASES_ROOT_REL}/${phase_id}`;

export function phases_master_readme_rel() {
  return `${PHASES_ROOT_REL}/README.md`;
}

export function phases_research_review_rel() {
  return `${PHASES_ROOT_REL}/OFFICIAL_DOC_RESEARCH_REVIEW.md`;
}

export function list_phase_doc_paths() {
  return PHASES.map((phase_id) => ({
    phase_id,
    label: PHASE_LABELS[phase_id],
    readme: `${PHASE_DOC_RELATIVE(phase_id)}/README.md`,
    manifest: `${PHASE_DOC_RELATIVE(phase_id)}/official-doc-manifest.yaml`,
    interview_gate: `${PHASE_DOC_RELATIVE(phase_id)}/interview-gate.yaml`,
    ai_commands: `${PHASE_DOC_RELATIVE(phase_id)}/ai-commands.md`,
    skill: PHASE_SPECIALIST_SKILLS[phase_id],
  }));
}

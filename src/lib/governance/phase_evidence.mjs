export const CLIENT_FACING_PHASES = new Set([
  '07_prototype_visual_ux_review',
  '08_prototype_approval',
  '12_production_visual_ux_review',
  '13_client_handoff',
]);

export const PHASE_REQUIRED_EVIDENCE = {
  '01_discovery_current_state': {
    evidence_requirements: [
      {
        requirement_id: 'current_state_capture',
        types: ['browser_snapshot', 'screenshot', 'recording'],
        artifact_roles: ['current_state_capture'],
      },
      {
        requirement_id: 'existing_systems_map',
        types: ['approval_file'],
        artifact_roles: ['existing_systems_map'],
      },
      {
        requirement_id: 'critical_journeys_catalog',
        types: ['approval_file'],
        artifact_roles: ['critical_journeys_catalog'],
      },
    ],
  },
  '02_research_and_standards': {
    evidence_requirements: [
      {
        requirement_id: 'research_standards_snapshot',
        types: ['approval_file', 'browser_snapshot'],
        artifact_roles: ['research_standards_snapshot'],
      },
    ],
  },
  '03_future_state_journeys_features': {
    evidence_requirements: [
      {
        requirement_id: 'future_state_spec',
        types: ['approval_file'],
        artifact_roles: ['future_state_spec'],
      },
    ],
    required_journey_artifact_types: ['journey_markdown', 'journey_design_rationale'],
    required_feature_artifact_types: ['feature_markdown', 'feature_official_doc_refs', 'feature_design_rationale'],
  },
  '04_workplace_journey_validation': {
    evidence_requirements: [
      {
        requirement_id: 'workplace_validation_meeting',
        types: ['approval_file'],
        artifact_roles: ['workplace_validation_meeting'],
      },
    ],
  },
  '05_prototype_planning': {
    evidence_requirements: [
      {
        requirement_id: 'prototype_plan',
        types: ['approval_file'],
        artifact_roles: ['prototype_plan'],
      },
    ],
  },
  '06_prototype_build': {
    evidence_requirements: [
      {
        requirement_id: 'prototype_build_capture',
        types: ['browser_snapshot', 'screenshot', 'recording'],
        artifact_roles: ['prototype_build_capture'],
      },
    ],
    required_journey_artifact_types: ['journey_visual_flow'],
  },
  '07_prototype_visual_ux_review': {
    evidence_requirements: [
      {
        requirement_id: 'prototype_visual_review_desktop',
        types: ['screenshot', 'browser_snapshot'],
        artifact_roles: ['prototype_visual_review'],
        viewport: 'desktop',
      },
      {
        requirement_id: 'prototype_visual_review_mobile',
        types: ['screenshot', 'browser_snapshot'],
        artifact_roles: ['prototype_visual_review'],
        viewport: 'mobile',
      },
      {
        requirement_id: 'prototype_accessibility_review',
        types: ['accessibility_report'],
        artifact_roles: ['prototype_visual_review', 'prototype_accessibility_review'],
      },
    ],
  },
  '08_prototype_approval': {
    evidence_requirements: [
      {
        requirement_id: 'prototype_client_review',
        types: ['approval_file', 'external_feedback'],
        artifact_roles: ['prototype_client_review'],
      },
    ],
  },
  '09_implementation_planning': {
    evidence_requirements: [
      {
        requirement_id: 'implementation_plan',
        types: ['approval_file'],
        artifact_roles: ['implementation_plan'],
      },
    ],
  },
  '10_implementation': {
    evidence_requirements: [
      {
        requirement_id: 'implementation_test_result',
        types: ['test_result'],
        artifact_roles: ['implementation_execution'],
      },
      {
        requirement_id: 'implementation_github_check',
        types: ['github_check'],
        artifact_roles: ['implementation_execution'],
      },
    ],
  },
  '11_refactor_and_code_quality_review': {
    evidence_requirements: [
      {
        requirement_id: 'refactor_quality_test_result',
        types: ['test_result'],
        artifact_roles: ['refactor_quality_review'],
      },
      {
        requirement_id: 'refactor_quality_github_check',
        types: ['github_check'],
        artifact_roles: ['refactor_quality_review'],
      },
    ],
  },
  '12_production_visual_ux_review': {
    evidence_requirements: [
      {
        requirement_id: 'production_visual_review_desktop',
        types: ['screenshot', 'browser_snapshot'],
        artifact_roles: ['production_visual_review'],
        viewport: 'desktop',
      },
      {
        requirement_id: 'production_visual_review_mobile',
        types: ['screenshot', 'browser_snapshot'],
        artifact_roles: ['production_visual_review'],
        viewport: 'mobile',
      },
      {
        requirement_id: 'production_accessibility_review',
        types: ['accessibility_report'],
        artifact_roles: ['production_visual_review', 'production_accessibility_review'],
      },
    ],
  },
  '13_client_handoff': {
    evidence_requirements: [
      {
        requirement_id: 'client_handoff_package',
        types: ['approval_file'],
        artifact_roles: ['client_handoff_package'],
      },
      {
        requirement_id: 'client_handoff_signoff',
        types: ['approval_file', 'external_feedback'],
        artifact_roles: ['client_handoff_signoff'],
      },
    ],
    required_journey_artifact_types: ['journey_pdf', 'walkthrough_video'],
  },
};

export function get_required_evidence_config(phase_id) {
  return PHASE_REQUIRED_EVIDENCE[phase_id] || null;
}

export function get_required_journey_artifact_types(phase_id) {
  const config_data = get_required_evidence_config(phase_id);
  return config_data?.required_journey_artifact_types || [];
}

export function get_required_feature_artifact_types(phase_id) {
  const config_data = get_required_evidence_config(phase_id);
  return config_data?.required_feature_artifact_types || [];
}

export function collect_required_journey_artifact_types_for_approved_phases(progress) {
  const required_types = new Set();
  for (const [phase_id, phase_state] of Object.entries(progress?.phases || {})) {
    if (phase_state?.status !== 'approved') continue;
    for (const artifact_type of get_required_journey_artifact_types(phase_id)) {
      required_types.add(artifact_type);
    }
  }
  return [...required_types];
}

export function collect_required_feature_artifact_types_for_approved_phases(progress) {
  const required_types = new Set();
  for (const [phase_id, phase_state] of Object.entries(progress?.phases || {})) {
    if (phase_state?.status !== 'approved') continue;
    for (const artifact_type of get_required_feature_artifact_types(phase_id)) {
      required_types.add(artifact_type);
    }
  }
  return [...required_types];
}

export function evidence_for_phase(evidence_records, phase_id) {
  return (evidence_records || []).filter((record) => record.scope?.phase === phase_id);
}

function evidence_matches_requirement(record, requirement) {
  if (requirement.types?.length && !requirement.types.includes(record.type)) return false;
  if (requirement.artifact_roles?.length) {
    if (!requirement.artifact_roles.includes(record.scope?.artifact_role)) return false;
  }
  if (requirement.viewport && record.scope?.viewport !== requirement.viewport) return false;
  return true;
}

function requirement_hint(requirement) {
  const hint_parts = [];
  if (requirement.types?.length) hint_parts.push(`types=${requirement.types.join('|')}`);
  if (requirement.artifact_roles?.length) hint_parts.push(`artifact_role=${requirement.artifact_roles.join('|')}`);
  if (requirement.viewport) hint_parts.push(`viewport=${requirement.viewport}`);
  return hint_parts.length ? ` (${hint_parts.join(', ')})` : '';
}

export function validate_phase_evidence(progress, phase_id, config = null) {
  const config_data = get_required_evidence_config(phase_id);
  const errors = [];
  const phase_evidence = evidence_for_phase(progress.evidence, phase_id);
  if (config_data) {
    for (const requirement of config_data.evidence_requirements || []) {
      const minimum_count = requirement.minimum_count || 1;
      const matches = phase_evidence.filter((record) => evidence_matches_requirement(record, requirement));
      if (matches.length < minimum_count) {
        errors.push(
          `phase ${phase_id} missing ${requirement.requirement_id}${requirement_hint(requirement)}`,
        );
      }
    }
  }

  if (config?.adapters?.frameio?.enabled && CLIENT_FACING_PHASES.has(phase_id)) {
    const frameio_types = ['frameio_review', 'feedback_reconciliation'];
    for (const required_type of frameio_types) {
      if (!phase_evidence.some((record) => record.type === required_type)) {
        errors.push(`phase ${phase_id} missing required Frame.io evidence type ${required_type}`);
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

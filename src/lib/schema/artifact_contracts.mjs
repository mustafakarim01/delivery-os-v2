export const ARTIFACT_ROLE_CONTRACTS = Object.freeze({
  research_standards_snapshot: {
    schema_name: 'delivery-research-standards-snapshot.schema.json',
    structured: true,
  },
  visual_identity_spec: {
    schema_name: 'delivery-visual-identity-spec.schema.json',
    structured: true,
  },
  role_registry: {
    schema_name: 'delivery-role-registry.schema.json',
    structured: true,
  },
  design_rationale: {
    schema_name: 'delivery-design-rationale.schema.json',
    structured: true,
  },
  decision_record: {
    schema_name: 'delivery-decision-record.schema.json',
    structured: true,
  },
  decision_registry: {
    schema_name: 'delivery-decision-registry.schema.json',
    structured: true,
  },
  design_standards_decision: {
    schema_name: 'delivery-design-standards-decision.schema.json',
    structured: true,
  },
  design_constitution_decision: {
    schema_name: 'delivery-design-constitution-decision.schema.json',
    structured: true,
  },
  screen_spec: {
    schema_name: 'delivery-screen-spec.schema.json',
    structured: true,
  },
  design_constitution_red_team: {
    schema_name: 'delivery-design-constitution-red-team.schema.json',
    structured: true,
  },
  current_state_capture: {
    schema_name: null,
    structured: false,
  },
  existing_systems_map: {
    schema_name: 'delivery-existing-systems-map.schema.json',
    structured: true,
  },
  critical_journeys_catalog: {
    schema_name: 'delivery-critical-journeys.schema.json',
    structured: true,
  },
  workplace_validation_meeting: {
    schema_name: 'delivery-workplace-validation.schema.json',
    structured: true,
  },
  future_state_spec: {
    schema_name: 'delivery-future-state-spec.schema.json',
    structured: true,
  },
  prototype_plan: {
    schema_name: 'delivery-prototype-plan.schema.json',
    structured: true,
  },
  prototype_state_matrix: {
    schema_name: 'delivery-prototype-state-matrix.schema.json',
    structured: true,
  },
  prototype_build_capture: {
    schema_name: null,
    structured: false,
  },
  layout_capture_report: {
    schema_name: 'delivery-layout-capture-report.schema.json',
    structured: true,
  },
  prototype_visual_review: {
    schema_name: 'delivery-visual-review-rubric.schema.json',
    structured: true,
  },
  prototype_accessibility_review: {
    schema_name: null,
    structured: false,
  },
  prototype_client_review: {
    schema_name: null,
    structured: false,
  },
  production_visual_review: {
    schema_name: 'delivery-visual-review-rubric.schema.json',
    structured: true,
  },
  production_accessibility_review: {
    schema_name: null,
    structured: false,
  },
  implementation_plan: {
    schema_name: 'delivery-implementation-trace.schema.json',
    structured: true,
  },
  implementation_execution: {
    schema_name: 'delivery-implementation-trace.schema.json',
    structured: true,
  },
  implementation_trace: {
    schema_name: 'delivery-implementation-trace.schema.json',
    structured: true,
  },
  refactor_quality_review: {
    schema_name: 'delivery-refactor-technical-debt-review.schema.json',
    structured: true,
  },
  technical_debt_review: {
    schema_name: 'delivery-refactor-technical-debt-review.schema.json',
    structured: true,
  },
  education_brief: {
    schema_name: 'delivery-education-brief.schema.json',
    structured: true,
  },
  boundary_journey_exception: {
    schema_name: 'delivery-boundary-journey-exception.schema.json',
    structured: true,
  },
  policy_waiver: {
    schema_name: 'delivery-policy-waiver.schema.json',
    structured: true,
  },
  frameio_review: {
    schema_name: null,
    structured: false,
  },
  feedback_reconciliation: {
    schema_name: null,
    structured: false,
  },
  client_handoff_package: {
    schema_name: 'delivery-client-handoff.schema.json',
    structured: true,
  },
  client_handoff_signoff: {
    schema_name: 'delivery-client-handoff.schema.json',
    structured: true,
  },
});

export const ARTIFACT_ROLE_SCHEMA_NAMES = Object.freeze(
  Object.fromEntries(
    Object.entries(ARTIFACT_ROLE_CONTRACTS)
      .filter(([, contract]) => contract.schema_name)
      .map(([role, contract]) => [role, contract.schema_name]),
  ),
);

export function artifact_role_contract(artifact_role) {
  const normalized_role = String(artifact_role || '').trim();
  if (!normalized_role) return null;
  return ARTIFACT_ROLE_CONTRACTS[normalized_role] || null;
}

export function is_known_artifact_role(artifact_role) {
  return Boolean(artifact_role_contract(artifact_role));
}

export function schema_backed_artifact_roles() {
  return Object.entries(ARTIFACT_ROLE_CONTRACTS)
    .filter(([, contract]) => contract.schema_name)
    .map(([role]) => role)
    .sort();
}

export function schema_name_for_artifact_role(artifact_role) {
  return artifact_role_contract(artifact_role)?.schema_name || null;
}

import { get_blocking_questions, interview_is_complete, validate_interview_state, interview_complete_for_phase, get_blocking_questions_for_phase, interview_status_for_phase } from '../governance/interview.mjs';
import { get_blocking_invalidations } from '../governance/invalidations.mjs';
import {
  approval_is_valid,
  revalidate_approval_hashes,
  validate_stakeholder_prompts,
} from '../governance/approvals.mjs';
import {
  collect_required_journey_artifact_types_for_approved_phases,
  collect_required_feature_artifact_types_for_approved_phases,
  get_required_journey_artifact_types,
  get_required_feature_artifact_types,
  validate_phase_evidence,
} from '../governance/phase_evidence.mjs';
import { validate_journey_artifacts } from '../governance/journey_artifacts.mjs';
import { validate_feature_artifacts } from '../governance/feature_artifacts.mjs';
import { validate_journey_feature_coverage } from '../governance/journey_feature_coverage.mjs';
import { validate_official_doc_refs } from '../governance/official_doc_refs.mjs';
import {
  validate_evidence_file_kinds,
  validate_frameio_manifest_covers_registry,
  validate_frameio_manifest_package,
  validate_journey_media_quality,
} from '../governance/media_package.mjs';
import { validate_walkthrough_content } from '../governance/qa_walkthrough_content.mjs';
import { validate_walkthrough_recording } from '../governance/qa_walkthrough_recording.mjs';
import { validate_stakeholder_walkthrough_signoffs } from '../governance/qa_stakeholder_walkthrough_signoff.mjs';
import { validate_frameio_gates } from '../adapters/frameio.mjs';
import { validate_audit_coverage } from '../governance/audit.mjs';
import { validate_not_applicable_phases, validate_phase_metadata } from '../governance/phase_exceptions.mjs';
import { validate_phase_docs } from '../governance/phase_docs.mjs';
import { validate_resolved_invalidations } from '../governance/invalidation_validate.mjs';
import {
  validate_registry_directory_names,
  validate_registry_semantics,
} from '../governance/registry.mjs';
import { validate_app_surface_coverage } from '../governance/app_surface_coverage.mjs';
import { validate_registry_coverage, registry_coverage_required } from '../governance/registry_coverage.mjs';
import { validate_open_issue_gate } from '../governance/open_issue_gate.mjs';
import { validate_app_surface_scan } from '../governance/app_surface_scan.mjs';
import { validate_visual_review_rubric_coverage } from '../governance/visual_review_rubric.mjs';
import { validate_design_standards_decision } from '../governance/design_standards.mjs';
import { assess_design_constitution_gate } from '../governance/design_constitution.mjs';
import { validate_wcag_aa } from '../accessibility/validate_wcag_aa.mjs';
import { load_design_standards_decision } from '../governance/design_standards.mjs';
import { validate_visual_identity_spec } from '../governance/visual_identity.mjs';
import { validate_design_token_compliance } from '../governance/design_token_compliance.mjs';
import { qa_journey_review_packages } from '../governance/qa_journey_review_packages.mjs';
import { qa_visual_evidence, should_run_visual_evidence_qa } from '../governance/qa_visual_evidence.mjs';
import { qa_layout_capture, should_run_layout_capture_qa } from '../governance/qa_layout_capture.mjs';
import { validate_design_rationales } from '../governance/design_rationale.mjs';
import { validate_decision_coverage } from '../governance/decision_records.mjs';
import { validate_discovery_artifacts } from '../governance/discovery_validation.mjs';
import {
  load_workplace_validation,
  validate_workplace_validation,
  workplace_validation_is_complete,
} from '../governance/workplace_validation.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';
import { validate_document } from '../schema/loader.mjs';
import { CLIENT_FACING_PHASES } from '../governance/phase_evidence.mjs';
import { po_chat_audit_gate_errors } from '../governance/po_chat_audit.mjs';
import { viability_audit_gate_errors } from '../governance/viability_audit_gate.mjs';
import { validate_full_journey_media_required } from '../governance/handoff_media.mjs';
import { PHASES, VALID_PHASE_STATUSES, is_known_phase } from '../governance/phases.mjs';
import { detect_layout_from_disk } from '../governance/delivery_layout.mjs';

export { is_known_phase };

const JOURNEY_REVIEW_QA_PHASES = new Set([
  '07_prototype_visual_ux_review',
  '08_prototype_approval',
  '12_production_visual_ux_review',
  '13_client_handoff',
]);

const VISUAL_EVIDENCE_APPROVAL_PHASES = new Set([
  '07_prototype_visual_ux_review',
  '12_production_visual_ux_review',
]);

export function validate_progress_document(progress, options = {}) {
  const errors = [];
  const validation_mode = String(options.validation_mode || 'local').toLowerCase() === 'ci' ? 'ci' : 'local';
  const schema_result = validate_document('progress.schema.json', progress);
  if (!schema_result.valid) errors.push(...schema_result.errors.map((error) => `schema: ${error}`));

  const extra_phase_ids = Object.keys(progress.phases || {}).filter((phase_id) => !is_known_phase(phase_id));
  if (extra_phase_ids.length) errors.push(`unknown phase ids: ${extra_phase_ids.join(', ')}`);

  for (const phase_id of PHASES) {
    const phase = progress.phases?.[phase_id];
    if (!phase) {
      errors.push(`missing phase ${phase_id}`);
      continue;
    }
    if (!VALID_PHASE_STATUSES.has(phase.status)) {
      errors.push(`invalid status for ${phase_id}: ${phase.status}`);
    }
    if (phase.status === 'approved' && !phase.approval_id) {
      errors.push(`phase ${phase_id} is approved without approval_id`);
    }
  }

  if (progress.project?.current_phase && !is_known_phase(progress.project.current_phase)) {
    errors.push(`unknown current_phase ${progress.project.current_phase}`);
  }

  const current_phase = progress.project?.current_phase;
  if (current_phase && is_known_phase(current_phase)) {
    const phase_blocking = get_blocking_questions_for_phase(
      progress.interview,
      current_phase,
      options.interview_domains,
    );
    if (phase_blocking.length) {
      errors.push(
        `phase ${current_phase} interview blocked: ${phase_blocking.length} unanswered/unknown/disputed question(s)`,
      );
    }
    if (!interview_complete_for_phase(progress.interview, current_phase, options.interview_domains)) {
      const phase_domains = options.interview_domains?.domains?.filter(
        (domain) => domain.phase_id === current_phase && domain.required !== false,
      ) || [];
      if (phase_domains.length) {
        errors.push(`phase ${current_phase} interview gate incomplete`);
      }
    }
  }
  errors.push(...validate_interview_state(progress.interview, {
    domains_doc: options.interview_domains,
    enforce_required_domain_completion: false,
  }));

  const unresolved = get_blocking_invalidations(
    progress.invalidations,
    options.replacement_validation,
  );
  if (unresolved.length) {
    errors.push(`unresolved invalidations: ${unresolved.map((item) => item.id).join(', ')}`);
  }

  for (const phase_id of PHASES) {
    const phase = progress.phases?.[phase_id];
    if (phase?.status === 'approved') {
      const approval = (progress.approvals || []).find((item) => item.id === phase.approval_id);
      if (!approval_is_valid(approval)) {
        errors.push(`phase ${phase_id} approval record is invalid or missing`);
      }
      const evidence_result = validate_phase_evidence(progress, phase_id, options.config);
      if (!evidence_result.valid) errors.push(...evidence_result.errors);
      const frameio_result = validate_frameio_gates(progress, options.config, phase_id, {
        root_path: options.root_path,
        layout: options.layout,
      });
      if (!frameio_result.valid) errors.push(...frameio_result.errors);
    }
  }

  if (options.registry) {
    if (options.root_path && !options.layout) {
      options.layout = detect_layout_from_disk(options.root_path, options.config);
    }
    const registry_semantics = validate_registry_semantics(options.registry);
    if (!registry_semantics.valid) errors.push(...registry_semantics.errors);
    if (options.root_path) {
      const directory_names = validate_registry_directory_names(options.registry, options.root_path, {
        layout: options.layout,
      });
      if (!directory_names.valid) errors.push(...directory_names.errors);
    }
    const app_surface_result = validate_app_surface_coverage(progress, options.registry);
    if (!app_surface_result.valid) errors.push(...app_surface_result.errors);
    const registry_coverage_result = validate_registry_coverage(progress, options.registry, {
      root_path: options.root_path,
      layout: options.layout,
      config: options.config,
    });
    if (!registry_coverage_result.valid) errors.push(...registry_coverage_result.errors);
    const required_journey_artifact_types = collect_required_journey_artifact_types_for_approved_phases(progress);
    if (required_journey_artifact_types.length) {
      const journey_result = validate_journey_artifacts(progress, options.registry, {
        root_path: options.root_path,
        required_artifact_types: required_journey_artifact_types,
      });
      if (!journey_result.valid) errors.push(...journey_result.errors);
    }
    const required_feature_artifact_types = collect_required_feature_artifact_types_for_approved_phases(progress);
    if (required_feature_artifact_types.length) {
      const feature_result = validate_feature_artifacts(progress, options.registry, {
        root_path: options.root_path,
        required_artifact_types: required_feature_artifact_types,
      });
      if (!feature_result.valid) errors.push(...feature_result.errors);
    }
    const coverage_result = validate_journey_feature_coverage(progress, options.registry, {
      root_path: options.root_path,
    });
    if (!coverage_result.valid) errors.push(...coverage_result.errors);
    const official_doc_result = validate_official_doc_refs(progress, options.registry, {
      root_path: options.root_path,
      config: options.config,
    });
    if (!official_doc_result.valid) errors.push(...official_doc_result.errors);

    const decision_coverage_result = validate_decision_coverage(progress, options.registry, {
      root_path: options.root_path,
      config: options.config,
      layout: options.layout,
    });
    if (!decision_coverage_result.valid) errors.push(...decision_coverage_result.errors);

    const design_rationale_phases = new Set([
      '03_future_state_journeys_features',
      '07_prototype_visual_ux_review',
      '12_production_visual_ux_review',
    ]);
    const design_rationale_phase_active = Object.entries(progress.phases || {}).some(
      ([phase_id, phase_state]) => design_rationale_phases.has(phase_id)
        && ['approved', 'in_progress'].includes(phase_state?.status),
    );
    if (options.root_path && design_rationale_phase_active) {
      const visual_identity_result = validate_visual_identity_spec(options.root_path, {
        layout: options.layout,
        config: options.config,
      });
      if (!visual_identity_result.valid) errors.push(...visual_identity_result.errors);
      const design_rationale_result = validate_design_rationales(progress, options.registry, {
        root_path: options.root_path,
        layout: options.layout,
        config: options.config,
      });
      if (!design_rationale_result.valid) errors.push(...design_rationale_result.errors);
    }
  }

  if (options.require_interview_complete_for_discovery) {
    const discovery_status = progress.phases?.['01_discovery_current_state']?.status;
    if (['approved', 'in_progress'].includes(discovery_status)
      && !interview_complete_for_phase(progress.interview, '01_discovery_current_state', options.interview_domains)) {
      errors.push('discovery cannot proceed while phase 01 interview gate is incomplete');
    }
  }

  if (options.root_path) {
    const issue_gate_result = validate_open_issue_gate(progress, options.root_path, {
      layout: options.layout,
      config: options.config,
    });
    if (!issue_gate_result.valid) errors.push(...issue_gate_result.errors);

    const discovery_phase_status = progress.phases?.['01_discovery_current_state']?.status;
    if (discovery_phase_status === 'approved') {
      const discovery_result = validate_discovery_artifacts(options.root_path);
      if (!discovery_result.valid) errors.push(...discovery_result.errors);
    }

    const workplace_phase_status = progress.phases?.['04_workplace_journey_validation']?.status;
    if (['approved', 'in_progress'].includes(workplace_phase_status) && options.registry) {
      const workplace_result = validate_workplace_validation(options.root_path, options.registry);
      if (!workplace_result.valid) errors.push(...workplace_result.errors);
    }

    if (options.registry && registry_coverage_required(progress)) {
      const scan_result = validate_app_surface_scan(progress, options.root_path, options.registry, {
        layout: options.layout,
        config: options.config,
      });
      if (!scan_result.valid) errors.push(...scan_result.errors);
    }
  }

  if (options.root_path) {
    const phase_docs_result = validate_phase_docs(options.root_path);
    if (!phase_docs_result.valid) errors.push(...phase_docs_result.errors);

    const evidence_kind_result = validate_evidence_file_kinds(progress, options.root_path, { validation_mode });
    if (!evidence_kind_result.valid) errors.push(...evidence_kind_result.errors);
    errors.push(...revalidate_approval_hashes(progress, options.root_path));
    errors.push(...validate_stakeholder_prompts(progress));
    errors.push(...validate_phase_metadata(progress));
    errors.push(...validate_not_applicable_phases(progress, options.root_path));
    errors.push(...validate_resolved_invalidations(progress, options.root_path));
    const media_quality_result = validate_journey_media_quality(progress, options.root_path, { validation_mode });
    if (!media_quality_result.valid) errors.push(...media_quality_result.errors);
    const walkthrough_content_result = validate_walkthrough_content(options.root_path, {
      config: options.config,
      layout: options.layout,
      progress_doc: progress,
    });
    if (!walkthrough_content_result.valid) errors.push(...walkthrough_content_result.errors);
    const walkthrough_recording_result = validate_walkthrough_recording(options.root_path, {
      config: options.config,
      layout: options.layout,
      progress_doc: progress,
    });
    if (!walkthrough_recording_result.valid) errors.push(...walkthrough_recording_result.errors);
    const walkthrough_signoff_result = validate_stakeholder_walkthrough_signoffs(options.root_path, {
      config: options.config,
      layout: options.layout,
    });
    if (!walkthrough_signoff_result.valid) errors.push(...walkthrough_signoff_result.errors);
    if (options.registry) {
      const rubric_coverage_result = validate_visual_review_rubric_coverage(
        progress,
        options.registry,
        options.root_path,
        {
          layout: options.layout,
          config: options.config,
        },
      );
      if (!rubric_coverage_result.valid) errors.push(...rubric_coverage_result.errors);
    }
    const design_decision_result = validate_design_standards_decision(options.root_path, {
      layout: options.layout,
      config: options.config,
    });
    if (!design_decision_result.valid) errors.push(...design_decision_result.errors);

    const constitution_gate = assess_design_constitution_gate(progress, options.root_path, {
      layout: options.layout,
      config: options.config,
      interview_domains: options.interview_domains,
    });
    if (constitution_gate.active && !constitution_gate.valid) {
      errors.push(...constitution_gate.errors.map((message) => `design_constitution ${message}`));
    }

    const current_phase = progress?.project?.current_phase;
    const visual_phases = new Set(['07_prototype_visual_ux_review', '12_production_visual_ux_review']);
    const decision_enforcement = load_design_standards_decision(options.root_path, {
      layout: options.layout,
      config: options.config,
    }).enforcement;
    if (
      visual_phases.has(current_phase)
      && decision_enforcement?.wcag_checklist_in_validate
    ) {
      const review_path = options.layout
        ? resolve_repo_path(options.root_path, `${options.layout.evidence_root_rel}/accessibility-review.yaml`)
        : null;
      const wcag_result = validate_wcag_aa({
        project_root: options.root_path,
        review_path,
        phase_id: current_phase,
        require_progress_evidence: validation_mode === 'ci',
        progress_doc: progress,
        progress_path: options.layout?.progress_abs?.(),
      });
      if (!wcag_result.ok) errors.push(...wcag_result.errors.map((message) => `wcag ${message}`));
    }
    for (const record of (progress.evidence || []).filter((item) => item.type === 'frameio_review')) {
      const manifest_result = validate_frameio_manifest_package(record.path, options.root_path, {
        review_scope: record.scope || {},
        progress,
        layout: options.layout,
        config: options.config,
      });
      if (!manifest_result.valid) errors.push(...manifest_result.errors);
      if (options.registry) {
        const coverage_result = validate_frameio_manifest_covers_registry(
          record.path,
          options.root_path,
          options.registry,
          { progress, layout: options.layout, config: options.config },
        );
        if (!coverage_result.valid) errors.push(...coverage_result.errors);
      }
    }
    if (options.require_audit) errors.push(...validate_audit_coverage(progress, options.root_path));

    const token_compliance_result = validate_design_token_compliance(progress, options.root_path, {
      layout: options.layout,
      config: options.config,
    });
    if (!token_compliance_result.valid) errors.push(...token_compliance_result.errors);

    if (JOURNEY_REVIEW_QA_PHASES.has(current_phase)) {
      const journey_review_qa = qa_journey_review_packages(options.root_path, {
        config: options.config,
      });
      if (!journey_review_qa.ok) {
        errors.push(...journey_review_qa.failures.map((failure) => `journey_review_packages ${failure}`));
      }
    }

    if (should_run_visual_evidence_qa(progress)) {
      const visual_phase_id = ['12_production_visual_ux_review', '13_client_handoff'].includes(current_phase)
        ? '12_production_visual_ux_review'
        : '07_prototype_visual_ux_review';
      const visual_evidence_qa = qa_visual_evidence(options.root_path, {
        config: options.config,
        progress,
        registry: options.registry,
        phase_id: visual_phase_id,
      });
      if (!visual_evidence_qa.ok) {
        errors.push(...visual_evidence_qa.failures.map((failure) => `visual_evidence ${failure}`));
      }
    }

    for (const phase_id of CLIENT_FACING_PHASES) {
      if (progress?.phases?.[phase_id]?.status === 'approved') {
        errors.push(...po_chat_audit_gate_errors(progress, options.root_path, phase_id));
      }
    }

    for (const phase_id of ['12_production_visual_ux_review', '13_client_handoff']) {
      if (['approved', 'in_progress', 'changes_required'].includes(progress?.phases?.[phase_id]?.status)) {
        errors.push(...viability_audit_gate_errors(progress, options.root_path, phase_id));
      }
    }

    if (options.registry) {
      const full_media_result = validate_full_journey_media_required(
        progress,
        options.registry,
        options.config,
        { phase_id: current_phase },
      );
      if (!full_media_result.valid) errors.push(...full_media_result.errors);
    }

    const layout_enforcement = load_design_standards_decision(options.root_path, {
      layout: options.layout,
      config: options.config,
    }).enforcement;
    if (should_run_layout_capture_qa(progress, layout_enforcement)) {
      const layout_capture_qa = qa_layout_capture(options.root_path, {
        config: options.config,
        progress,
        registry: options.registry,
      });
      if (!layout_capture_qa.ok) {
        errors.push(...layout_capture_qa.failures.map((failure) => `layout_capture ${failure}`));
      }
    }
  }

  if (options.require_adapter_lock) {
    if (!options.config_exists) errors.push('missing delivery.config.yaml');
    if (!progress.project?.adapter_locked) errors.push('project adapter is not locked');
  }

  return { valid: errors.length === 0, errors };
}

export function validate_registry_document(registry) {
  const schema_result = validate_document('registry.schema.json', registry);
  if (!schema_result.valid) return schema_result;
  return validate_registry_semantics(registry);
}

export function validate_config_document(config) {
  return validate_document('config.schema.json', config);
}

export function phase_can_advance(progress, phase_id, options = {}) {
  const validation_mode = String(options.validation_mode || 'local').toLowerCase() === 'ci' ? 'ci' : 'local';
  if (!is_known_phase(phase_id)) {
    return { allowed: false, reason: `unknown phase ${phase_id}` };
  }

  const phase_index = PHASES.indexOf(phase_id);
  if (phase_index < 0) return { allowed: false, reason: `unknown phase ${phase_id}` };

  if (get_blocking_questions(progress.interview).length) {
    // Legacy global blocking questions remain a soft signal only; phase gates enforce per phase.
  }
  const interview_errors = validate_interview_state(progress.interview, {
    domains_doc: options.interview_domains,
    enforce_required_domain_completion: false,
  });
  if (interview_errors.length) {
    return { allowed: false, reason: interview_errors[0] };
  }

  if (!interview_complete_for_phase(progress.interview, phase_id, options.interview_domains)) {
    const required_for_phase = options.interview_domains?.domains?.filter(
      (domain) => domain.phase_id === phase_id && domain.required !== false,
    ) || [];
    if (required_for_phase.length) {
      return { allowed: false, reason: `phase ${phase_id} interview gate incomplete` };
    }
  }

  if (get_blocking_invalidations(
    progress.invalidations,
    options.replacement_validation,
  ).length) {
    return { allowed: false, reason: 'unresolved invalidations exist' };
  }

  for (let index = 0; index < phase_index; index += 1) {
    const upstream_phase = PHASES[index];
    const upstream_status = progress.phases?.[upstream_phase]?.status;
    if (!['approved', 'not_applicable'].includes(upstream_status)) {
      return { allowed: false, reason: `upstream phase ${upstream_phase} is ${upstream_status}` };
    }
  }

  if (phase_id === '01_discovery_current_state'
    && !interview_complete_for_phase(progress.interview, '01_discovery_current_state', options.interview_domains)) {
    return { allowed: false, reason: 'discovery requires complete phase 01 interview gate' };
  }

  if (phase_id === '01_discovery_current_state' && options.root_path && options.require_evidence_for_approval) {
    const discovery_result = validate_discovery_artifacts(options.root_path);
    if (!discovery_result.valid) {
      return { allowed: false, reason: discovery_result.errors[0] };
    }
  }

  if (phase_id === '04_workplace_journey_validation' && options.root_path && options.registry) {
    const future_state_status = progress.phases?.['03_future_state_journeys_features']?.status;
    if (future_state_status !== 'approved') {
      return { allowed: false, reason: 'workplace validation requires approved future-state drafts' };
    }
    if (options.require_evidence_for_approval) {
      const workplace_result = validate_workplace_validation(options.root_path, options.registry);
      if (!workplace_result.valid) {
        return { allowed: false, reason: workplace_result.errors[0] };
      }
    }
  }

  if (phase_id === '05_prototype_planning') {
    const workplace_status = progress.phases?.['04_workplace_journey_validation']?.status;
    if (workplace_status !== 'approved') {
      return { allowed: false, reason: 'prototype planning requires approved workplace journey validation' };
    }
  }

  if (['09_implementation_planning', '10_implementation', '11_refactor_and_code_quality_review'].includes(phase_id)) {
    if (!progress.project?.adapter_locked) return { allowed: false, reason: 'adapter must be locked before implementation phases' };
    if (!options.config_exists) return { allowed: false, reason: 'delivery.config.yaml is required before implementation phases' };
  }

  const evidence_result = validate_phase_evidence(progress, phase_id, options.config);
  if (!evidence_result.valid && options.require_evidence_for_approval) {
    return { allowed: false, reason: evidence_result.errors[0] };
  }

  const app_surface_result = validate_app_surface_coverage(progress, options.registry);
  if (!app_surface_result.valid && options.require_evidence_for_approval) {
    return { allowed: false, reason: app_surface_result.errors[0] };
  }

  if (options.root_path) {
    const issue_gate_result = validate_open_issue_gate(progress, options.root_path, {
      layout: options.layout,
      config: options.config,
    });
    if (!issue_gate_result.valid) {
      return { allowed: false, reason: issue_gate_result.errors[0] };
    }
  }

  if (options.registry) {
    const registry_coverage_result = validate_registry_coverage(progress, options.registry, {
      root_path: options.root_path,
      layout: options.layout,
      config: options.config,
    });
    if (!registry_coverage_result.valid && options.require_evidence_for_approval) {
      return { allowed: false, reason: registry_coverage_result.errors[0] };
    }
  }

  if (options.root_path && options.registry && registry_coverage_required(progress)) {
    const scan_result = validate_app_surface_scan(progress, options.root_path, options.registry, {
      layout: options.layout,
      config: options.config,
    });
    if (!scan_result.valid && options.require_evidence_for_approval) {
      return { allowed: false, reason: scan_result.errors[0] };
    }
  }

  const frameio_result = validate_frameio_gates(progress, options.config, phase_id, {
    root_path: options.root_path,
    layout: options.layout,
  });
  if (!frameio_result.valid && options.require_evidence_for_approval) {
    return { allowed: false, reason: frameio_result.errors[0] };
  }

  const required_journey_artifact_types = get_required_journey_artifact_types(phase_id);
  if (options.registry && required_journey_artifact_types.length) {
    const journey_result = validate_journey_artifacts(progress, options.registry, {
      root_path: options.root_path,
      required_artifact_types: required_journey_artifact_types,
    });
    if (!journey_result.valid && options.require_journey_artifacts_for_approval) {
      return { allowed: false, reason: journey_result.errors[0] };
    }
  }

  const required_feature_artifact_types = get_required_feature_artifact_types(phase_id);
  if (options.registry && required_feature_artifact_types.length) {
    const feature_result = validate_feature_artifacts(progress, options.registry, {
      root_path: options.root_path,
      required_artifact_types: required_feature_artifact_types,
    });
    if (!feature_result.valid && options.require_feature_artifacts_for_approval) {
      return { allowed: false, reason: feature_result.errors[0] };
    }
  }

  if (options.registry) {
    const coverage_result = validate_journey_feature_coverage(progress, options.registry, {
      root_path: options.root_path,
    });
    if (!coverage_result.valid && options.require_journey_feature_coverage_for_approval) {
      return { allowed: false, reason: coverage_result.errors[0] };
    }
    const official_doc_result = validate_official_doc_refs(progress, options.registry, {
      root_path: options.root_path,
      config: options.config,
    });
    if (!official_doc_result.valid && options.require_official_doc_refs_for_approval) {
      return { allowed: false, reason: official_doc_result.errors[0] };
    }
  }

  if (options.root_path && options.require_evidence_for_approval) {
    const evidence_kind_result = validate_evidence_file_kinds(progress, options.root_path, { validation_mode });
    if (!evidence_kind_result.valid) {
      return { allowed: false, reason: evidence_kind_result.errors[0] };
    }

    const media_quality_result = validate_journey_media_quality(progress, options.root_path, { validation_mode });
    if (!media_quality_result.valid) {
      return { allowed: false, reason: media_quality_result.errors[0] };
    }

    const walkthrough_content_result = validate_walkthrough_content(options.root_path, {
      config: options.config,
      layout: options.layout,
      progress_doc: progress,
    });
    if (!walkthrough_content_result.valid) {
      return { allowed: false, reason: walkthrough_content_result.errors[0] };
    }

    const walkthrough_recording_result = validate_walkthrough_recording(options.root_path, {
      config: options.config,
      layout: options.layout,
      progress_doc: progress,
    });
    if (!walkthrough_recording_result.valid) {
      return { allowed: false, reason: walkthrough_recording_result.errors[0] };
    }

    for (const record of (progress.evidence || []).filter((item) => item.type === 'frameio_review')) {
      const manifest_result = validate_frameio_manifest_package(record.path, options.root_path, {
        review_scope: record.scope || {},
        progress,
        layout: options.layout,
        config: options.config,
      });
      if (!manifest_result.valid) {
        return { allowed: false, reason: manifest_result.errors[0] };
      }

      if (options.registry) {
        const coverage_result = validate_frameio_manifest_covers_registry(
          record.path,
          options.root_path,
          options.registry,
          { progress, layout: options.layout, config: options.config },
        );
        if (!coverage_result.valid) {
          return { allowed: false, reason: coverage_result.errors[0] };
        }
      }
    }

    const token_compliance_result = validate_design_token_compliance(progress, options.root_path, {
      layout: options.layout,
      config: options.config,
    });
    if (!token_compliance_result.valid) {
      return { allowed: false, reason: token_compliance_result.errors[0] };
    }

    if (JOURNEY_REVIEW_QA_PHASES.has(phase_id)) {
      const journey_review_qa = qa_journey_review_packages(options.root_path, {
        config: options.config,
      });
      if (!journey_review_qa.ok) {
        return { allowed: false, reason: `journey_review_packages ${journey_review_qa.failures[0]}` };
      }
    }

    if (VISUAL_EVIDENCE_APPROVAL_PHASES.has(phase_id)) {
      const visual_evidence_qa = qa_visual_evidence(options.root_path, {
        config: options.config,
        progress,
        registry: options.registry,
        phase_id,
      });
      if (!visual_evidence_qa.ok) {
        return { allowed: false, reason: `visual_evidence ${visual_evidence_qa.failures[0]}` };
      }

      const layout_enforcement = load_design_standards_decision(options.root_path, {
        layout: options.layout,
        config: options.config,
      }).enforcement;
      if (should_run_layout_capture_qa(progress, layout_enforcement)) {
        const layout_capture_qa = qa_layout_capture(options.root_path, {
          config: options.config,
          progress,
          registry: options.registry,
        });
        if (!layout_capture_qa.ok) {
          return { allowed: false, reason: `layout_capture ${layout_capture_qa.failures[0]}` };
        }
      }
    }

    if (options.require_evidence_for_approval) {
      const viability_errors = viability_audit_gate_errors(progress, options.root_path, phase_id);
      if (viability_errors.length) {
        return { allowed: false, reason: viability_errors[0] };
      }

      if (options.registry && phase_id === '13_client_handoff') {
        const full_media_result = validate_full_journey_media_required(
          progress,
          options.registry,
          options.config,
          { phase_id },
        );
        if (!full_media_result.valid) {
          return { allowed: false, reason: full_media_result.errors[0] };
        }
      }
    }
  }

  return { allowed: true, reason: 'prerequisites satisfied' };
}

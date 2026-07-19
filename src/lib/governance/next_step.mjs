import { PHASES, PHASE_LABELS } from '../governance/phases.mjs';
import {
  get_blocking_questions,
  get_blocking_questions_for_phase,
  interview_complete_for_phase,
  interview_status_for_phase,
} from '../governance/interview.mjs';
import { get_unresolved_invalidations } from '../governance/invalidations.mjs';
import { phase_can_advance } from '../schema/validate.mjs';
import {
  build_meeting_prompt,
  load_workplace_validation,
  meeting_is_completed,
} from '../governance/workplace_validation.mjs';
import { PHASE_DOC_RELATIVE } from '../governance/phase_registry.mjs';

export function compute_next_step({
  progress_exists,
  progress,
  legacy_map_exists,
  legacy_needs_classification,
  config_exists,
  adapter_locked,
  setup_status = null,
  config = null,
  registry = null,
  root_path = null,
  interview_domains = null,
}) {
  if (!progress_exists) {
    return format_next_step(
      'Run the Delivery OS setup wizard.',
      'docs/delivery/progress.yaml is missing, so there is no canonical progress state yet.',
      'Run: delivery-os setup',
      'Discovery, research, implementation, approval, and handoff are blocked until setup exists.',
    );
  }

  if (setup_status && !setup_status.setup_complete) {
    const missing_steps = setup_status.missing_steps || [];
    return format_next_step(
      'Run the Delivery OS setup wizard.',
      `Setup is incomplete: ${missing_steps.join(', ') || 'unknown missing setup step'}. Delivery OS must fail closed before phase work.`,
      'Run: delivery-os setup, then delivery-os validate and delivery-os next',
      'Phase work, generation, approvals, Frame.io sync, and rollout are blocked until setup is complete.',
    );
  }

  if (legacy_needs_classification) {
    return format_next_step(
      'Run legacy documentation intake and classification.',
      'Existing docs may contain old requirements, stale assumptions, or conflicts. They are evidence, not truth, until classified.',
      'Run: delivery-os legacy-intake, then classify each source before migration.',
      'Canonical journeys/features, implementation planning, and approvals are blocked from trusting old docs until classification is complete.',
    );
  }

  if (!config_exists || !adapter_locked) {
    return format_next_step(
      'Run the Delivery OS setup wizard.',
      'The project stack, adapters, and managed Cursor assets must be configured and locked before implementation planning can be trusted.',
      'Run: delivery-os setup',
      'Implementation planning and coding are blocked until setup is complete and the adapter is locked.',
    );
  }

  const target_phase = resolve_target_phase(progress);
  if (target_phase && interview_domains?.domains?.length) {
    const phase_blocking = get_blocking_questions_for_phase(
      progress.interview,
      target_phase,
      interview_domains,
    );
    if (phase_blocking.length) {
      return format_next_step(
        `Complete phase ${target_phase} interview gate.`,
        `${phase_blocking.length} question(s) for ${PHASE_LABELS[target_phase] || target_phase} remain unanswered, unknown, or disputed.`,
        'DEC-011 parent-asks-first: parent Agent uses Cursor AskQuestion (or ACP cursor/ask_question), validates the local operator envelope, and records through the deterministic structured_bridge CLI contract; if no structured surface appears, stop with cursor_hitl_surface_unspecified; a delivery-interview specialist may verify the envelope but never supplies identity authority',
        `${PHASE_LABELS[target_phase] || target_phase} and downstream phases until this phase interview is complete.`,
        `${PHASE_DOC_RELATIVE(target_phase)}/interview-gate.yaml`,
      );
    }
    const required_for_phase = interview_domains.domains.filter(
      (domain) => domain.phase_id === target_phase && domain.required !== false,
    );
    if (required_for_phase.length && !interview_complete_for_phase(progress.interview, target_phase, interview_domains)) {
      return format_next_step(
        `Seed and run phase ${target_phase} interview gate.`,
        `No confirmed interview baseline exists for ${PHASE_LABELS[target_phase] || target_phase}.`,
        `Run: delivery-os interview seed --phase ${target_phase}, then delivery-os interview start --phase ${target_phase}`,
        `${PHASE_LABELS[target_phase] || target_phase} and downstream phases until phase interview is complete.`,
        `${PHASE_DOC_RELATIVE(target_phase)}/README.md`,
      );
    }
  }

  const unresolved = get_unresolved_invalidations(progress.invalidations);
  if (unresolved.length) {
    return format_next_step(
      'Resolve the highest upstream invalidation or blocking issue.',
      'Downstream progress cannot continue while invalidations or blocking issues are unresolved.',
      `Resolve invalidation ${unresolved[0].id}, then run delivery-os validate`,
      'Any downstream phase depending on the invalidated artifact or blocked issue.',
    );
  }

  const future_state_approved = progress.phases?.['03_future_state_journeys_features']?.status === 'approved';
  const workplace_phase_status = progress.phases?.['04_workplace_journey_validation']?.status;
  if (
    root_path
    && future_state_approved
    && ['blocked', 'in_progress'].includes(workplace_phase_status)
  ) {
    const workplace_validation = load_workplace_validation(root_path);
    if (!meeting_is_completed(workplace_validation)) {
      const meeting_prompt = build_meeting_prompt(workplace_validation);
      if (meeting_prompt) {
        return format_next_step(
          meeting_prompt.title,
          meeting_prompt.why,
          meeting_prompt.action,
          'Prototype planning and all downstream phases until workplace journey validation is approved.',
        );
      }
    }
  }

  for (const phase_id of PHASES) {
    const status = progress.phases?.[phase_id]?.status;
  if (status === 'in_progress') {
      const gate = phase_can_advance(progress, phase_id, {
        config_exists,
        config,
        registry,
        root_path,
        interview_domains,
      });
      if (!gate.allowed) {
        return format_next_step(
          `Repair current phase: ${phase_id}.`,
          `The phase is marked in_progress, but its prerequisites are not satisfied: ${gate.reason}`,
          'Repair progress/evidence or move the phase back to blocked before continuing.',
          `Phase ${phase_id} and all downstream phases.`,
        );
      }
      return format_next_step(
        `Continue current phase: ${phase_id}.`,
        `${PHASE_LABELS[phase_id] || phase_id} is marked in_progress in progress.yaml.`,
        'Inspect required artifacts/evidence for this phase and propose the next scoped task.',
        'Downstream phases until this phase is approved or explicitly marked not_applicable.',
      );
    }
    if (status === 'blocked') {
      const gate = phase_can_advance(progress, phase_id);
      if (!gate.allowed) {
        return format_next_step(
          `Unblock phase: ${phase_id}.`,
          gate.reason,
          'Resolve the blocker, then re-run delivery-os next',
          `Phase ${phase_id} and all downstream phases.`,
        );
      }
      return format_next_step(
        `Start phase: ${phase_id}.`,
        `${PHASE_LABELS[phase_id] || phase_id} is the first blocked lifecycle phase with satisfied prerequisites.`,
        'Prepare required artifacts/evidence and move the phase to in_progress via delivery-os approve after review.',
        'All later phases.',
      );
    }
    if (!status || status === 'missing') {
      return format_next_step(
        `Repair progress state for phase: ${phase_id}.`,
        `${phase_id} has invalid or missing status.`,
        'Run delivery-os validate and repair progress state.',
        'All downstream delivery work until progress state is coherent.',
      );
    }
  }

  return format_next_step(
    'All lifecycle phases appear approved or not_applicable. Prepare final handoff/audit.',
    'No earlier phase is in progress or blocked.',
    'Run delivery-os validate and produce final delivery audit.',
    'Nothing obvious from progress.yaml, but validation may still reveal blockers.',
  );
}

function resolve_target_phase(progress) {
  const explicit = progress?.project?.current_phase;
  if (explicit && PHASES.includes(explicit)) {
    const status = progress.phases?.[explicit]?.status;
    if (['blocked', 'in_progress'].includes(status)) return explicit;
  }
  for (const phase_id of PHASES) {
    const status = progress.phases?.[phase_id]?.status;
    if (status === 'in_progress') return phase_id;
    if (status === 'blocked') return phase_id;
  }
  return explicit && PHASES.includes(explicit) ? explicit : PHASES[0];
}

function format_next_step(title, why, action, blocked_from, phase_doc_path = null) {
  return {
    title,
    why,
    action,
    blocked_from,
    phase_doc_path,
    markdown: [
      '## Delivery OS next step',
      title,
      '',
      '## Why this is next',
      why,
      '',
      phase_doc_path ? `## Phase documentation\n${phase_doc_path}` : '',
      phase_doc_path ? '' : null,
      '## I will do now',
      action,
      '',
      '## Blocked from',
      blocked_from,
    ].filter((line) => line !== null).join('\n'),
  };
}

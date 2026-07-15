import path from 'node:path';
import { assess_design_rationale_health } from './design_rationale_health.mjs';
import { get_blocking_questions } from './interview.mjs';
import { compute_next_step } from './next_step.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { detect_setup_status } from '../setup/detect.mjs';
import { diagnose_frameio_config } from '../setup/frameio_doctor.mjs';
import { PHASES } from './phases.mjs';

function build_router_blockers({
  next_step,
  setup_status,
  blocking_questions,
  frameio_doctor,
  design_rationale,
}) {
  const blockers = [];

  if (setup_status && !setup_status.setup_complete) {
    blockers.push(
      `router setup incomplete: ${(setup_status.missing_steps || []).join(', ') || 'unknown step'}`,
    );
  }

  for (const question of blocking_questions) {
    blockers.push(`router interview blocking: ${question.id}`);
  }

  if (frameio_doctor?.errors?.length) {
    for (const error of frameio_doctor.errors) {
      blockers.push(`router frameio drift: ${error}`);
    }
  }

  if (next_step?.title && /Repair|Unblock|Complete|Run legacy|Run the Delivery OS setup wizard/.test(next_step.title)) {
    blockers.push(`router next step gate: ${next_step.title}`);
  }

  if (design_rationale?.blockers?.length) {
    for (const blocker of design_rationale.blockers) {
      blockers.push(`router design rationale: ${blocker.message || blocker.kind || 'drift'}`);
    }
  }

  return blockers;
}

export function collect_router_validation_errors({
  project_root,
  progress,
  config,
  registry,
  interview_domains,
  legacy_map_exists = false,
  legacy_needs_classification = false,
}) {
  const errors = [];
  const layout = detect_layout_from_disk(project_root, config);
  const setup_status = detect_setup_status({
    project_root,
    progress_path: layout.progress_abs(),
    registry_path: layout.registry_abs(),
    legacy_map_path: layout.legacy_map_abs(),
    config_path: path.join(project_root, 'delivery.config.yaml'),
  });

  const next_step = compute_next_step({
    progress_exists: Boolean(progress),
    progress,
    legacy_map_exists,
    legacy_needs_classification,
    config_exists: Boolean(config),
    adapter_locked: Boolean(progress?.project?.adapter_locked),
    setup_status,
    config,
    registry,
    root_path: project_root,
    interview_domains,
  });

  const blocking_questions = progress?.interview
    ? get_blocking_questions(progress.interview)
    : [];

  const frameio_doctor = diagnose_frameio_config(project_root, config);
  const design_rationale = assess_design_rationale_health(project_root, {
    progress,
    registry,
    config,
  });

  errors.push(...build_router_blockers({
    next_step,
    setup_status,
    blocking_questions,
    frameio_doctor,
    design_rationale,
  }));

  const current_phase = progress?.project?.current_phase;
  const terminal_phase = PHASES[PHASES.length - 1];
  if (
    current_phase === terminal_phase
    && progress?.phases?.[terminal_phase]?.status === 'approved'
    && !setup_status.setup_complete
  ) {
    errors.push(
      `router terminal phase ${terminal_phase} is approved but setup is incomplete (${(setup_status.missing_steps || []).join(', ')})`,
    );
  }

  return errors;
}

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compute_next_step } from '../governance/next_step.mjs';
import { read_yaml } from '../schema/loader.mjs';
import { exists } from '../utils/fs.mjs';
import { detect_setup_mode, detect_setup_status } from './detect.mjs';
import { resolve_setup_options } from './prompt.mjs';
import { apply_setup_mode_to_options, resolve_setup_mode } from './setup_modes.mjs';
import {
  step_archive_v1,
  step_configure_frameio,
  step_init,
  step_interview_seed,
  step_legacy_intake,
  step_lock_adapter,
  step_migrate,
  step_preflight_sync,
  step_scaffold_config,
  step_sync_cursor,
} from './steps.mjs';
import { validate_setup_state } from './validate_setup.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

export function create_setup_context(project_root, options = {}) {
  return {
    project_root,
    package_root,
    project_name: path.basename(project_root),
    delivery_dir: path.join(project_root, 'docs', 'delivery'),
    progress_path: path.join(project_root, 'docs', 'delivery', 'progress.yaml'),
    registry_path: path.join(project_root, 'docs', 'delivery', 'registry.yaml'),
    legacy_map_path: path.join(project_root, 'docs', 'delivery', 'legacy-source-map.yaml'),
    config_path: path.join(project_root, 'delivery.config.yaml'),
    manifest_path: path.join(project_root, '.cursor', 'delivery-os-manifest.json'),
    mode: null,
    options: {
      dry_run: false,
      non_interactive: false,
      actor: 'product_owner',
      frameio_enabled: null,
      frameio_parent_folder_id: null,
      run_frameio_interview: false,
      force_frameio_interview: false,
      install_enforcement: true,
      ci_mode: 'managed',
      gitignore_mode: 'managed',
      pre_commit: null,
      skip_frameio: false,
      force_interview_seed: false,
      resume: true,
      setup_mode: 'standard',
      run_legacy_intake: true,
      seed_interview: true,
      interview_domain_limit: null,
      require_adapter_lock: true,
      ...options,
    },
    steps_run: [],
    warnings: [],
    errors: [],
  };
}

const SETUP_PIPELINE = [
  { id: 'preflight_sync', label: 'Preflight managed asset conflicts', run: step_preflight_sync, modes: ['greenfield', 'migrate', 'resume'] },
  { id: 'archive_v1', label: 'Archive v1 Delivery OS assets', run: step_archive_v1, modes: ['migrate'] },
  { id: 'init', label: 'Initialize Delivery OS structure', run: step_init, modes: ['greenfield'] },
  { id: 'migrate', label: 'Migrate progress to v2', run: step_migrate, modes: ['migrate'] },
  { id: 'sync_cursor', label: 'Sync managed skills, rules, and CLI wrapper', run: step_sync_cursor, modes: ['greenfield', 'migrate', 'resume'] },
  { id: 'legacy_intake', label: 'Run legacy documentation intake', run: step_legacy_intake, modes: ['greenfield', 'migrate', 'resume'] },
  { id: 'scaffold_config', label: 'Scaffold delivery.config.yaml', run: step_scaffold_config, modes: ['greenfield', 'migrate', 'resume'] },
  { id: 'configure_frameio', label: 'Configure Frame.io adapter and local upload cache', run: step_configure_frameio, modes: ['greenfield', 'migrate', 'resume'] },
  { id: 'adapter_lock', label: 'Validate and lock adapter configuration', run: step_lock_adapter, modes: ['greenfield', 'migrate', 'resume'] },
  { id: 'interview_seed', label: 'Seed discovery interview questions', run: step_interview_seed, modes: ['greenfield', 'migrate', 'resume'] },
];

function should_run_step(ctx, step) {
  return step.modes.includes(ctx.mode);
}

function record_step_result(ctx, step, result) {
  ctx.steps_run.push({ id: step.id, label: step.label, result });
  if (result?.error) ctx.errors.push(`${step.id}: ${result.error}`);
  if (result?.details?.length) ctx.errors.push(...result.details.map((detail) => `${step.id}: ${detail}`));
  if (result?.warnings?.length) ctx.warnings.push(...result.warnings);
}

function build_delivery_next_step(ctx) {
  const progress_exists = exists(ctx.progress_path);
  const progress = progress_exists ? read_yaml(ctx.progress_path) : null;
  const legacy_map = exists(ctx.legacy_map_path) ? read_yaml(ctx.legacy_map_path) : null;
  const legacy_needs_classification = Boolean(
    legacy_map?.status === 'needs_classification'
    || legacy_map?.status === 'needs_intake'
    || (legacy_map?.sources || []).some((source) => source.classification === 'unknown_status'),
  );

  return compute_next_step({
    progress_exists,
    progress,
    legacy_map_exists: exists(ctx.legacy_map_path),
    legacy_needs_classification,
    config_exists: exists(ctx.config_path),
    adapter_locked: Boolean(progress?.project?.adapter_locked),
  });
}

export async function run_setup_wizard(project_root, options = {}) {
  const mode_profile = resolve_setup_mode(options.setup_mode || 'standard');
  const ctx = create_setup_context(project_root, apply_setup_mode_to_options(options, mode_profile));
  ctx.mode = detect_setup_mode(ctx);
  ctx.options = await resolve_setup_options(ctx);

  const initial_status = detect_setup_status(ctx);
  if (initial_status.setup_complete && ctx.options.resume && !ctx.options.dry_run) {
    const setup_validation = validate_setup_state(ctx);
    const delivery_next = build_delivery_next_step(ctx);
    return {
      mode: ctx.mode,
      setup_complete: true,
      resumed: true,
      steps_run: [],
      setup_validation,
      delivery_next,
      warnings: setup_validation.warnings,
      errors: [],
    };
  }

  for (const step of SETUP_PIPELINE) {
    if (!should_run_step(ctx, step)) continue;
    const result = await Promise.resolve(step.run(ctx));
    record_step_result(ctx, step, result);
    if (result?.error) break;
    if ((result?.needs_parent_folder || result?.needs_interview) && ctx.options.non_interactive) break;
  }

  const setup_validation = validate_setup_state(ctx);
  const delivery_next = build_delivery_next_step(ctx);

  return {
    mode: ctx.mode,
    setup_mode: ctx.options.setup_mode,
    setup_complete: setup_validation.setup_ready && ctx.errors.length === 0,
    resumed: ctx.options.resume,
    dry_run: ctx.options.dry_run,
    steps_run: ctx.steps_run,
    setup_validation,
    delivery_next,
    warnings: [...ctx.warnings, ...setup_validation.warnings],
    errors: [...ctx.errors, ...setup_validation.errors],
  };
}

export function format_setup_report(result) {
  const lines = [];
  lines.push(`# Delivery OS setup (${result.mode}, ${result.setup_mode || 'standard'})`);
  lines.push('');
  lines.push(`Setup complete: ${result.setup_complete ? 'yes' : 'no'}`);
  if (result.dry_run) lines.push('Dry run: yes');
  lines.push('');

  if (result.steps_run.length) {
    lines.push('## Steps');
    for (const step of result.steps_run) {
      const status = step.result?.skipped ? 'skipped' : (step.result?.error ? 'failed' : 'done');
      lines.push(`- ${step.label}: ${status}`);
    }
    lines.push('');
  }

  if (result.errors.length) {
    lines.push('## Errors');
    for (const error of result.errors) lines.push(`- ${error}`);
    lines.push('');
  }

  if (result.warnings.length) {
    lines.push('## Warnings');
    for (const warning of result.warnings) lines.push(`- ${warning}`);
    lines.push('');
  }

  lines.push('## Delivery next step');
  lines.push(result.delivery_next.markdown);
  return lines.join('\n');
}

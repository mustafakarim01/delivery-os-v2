import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { DELIVERY_DIRS, DELIVERY_OS_VERSION, PHASES } from '../governance/phases.mjs';
import {
  create_empty_interview_state,
  get_blocking_questions,
  seed_questions_from_domains,
} from '../governance/interview.mjs';
import { append_audit_event } from '../governance/audit.mjs';
import { read_yaml, write_yaml } from '../schema/loader.mjs';
import { validate_config_document } from '../schema/validate.mjs';
import { validate_full_config } from '../adapters/validate_config.mjs';
import { config_file_hash } from '../adapters/config_hash.mjs';
import { install_plugin_assets } from '../sync/install_plugin.mjs';
import { preflight_install_enforcement } from '../sync/install_enforcement.mjs';
import { exists, list_files, mkdirp, now_iso, write_if_missing } from '../utils/fs.mjs';
import { archive_v1_assets, migrate_progress_v2 } from './migrate.mjs';
import { is_git_repo } from './detect.mjs';
import { merge_frameio_adapter_setting, scaffold_delivery_config } from './scaffold_config.mjs';
import { seed_frameio_local_cache, validate_frameio_local_cache, read_frameio_local_cache, is_frameio_interview_complete } from './frameio_local.mjs';
import { run_frameio_location_interview } from './frameio_interview.mjs';
import { is_frameio_enabled } from '../adapters/frameio.mjs';

function sha(file_path) {
  return crypto.createHash('sha256').update(fs.readFileSync(file_path)).digest('hex');
}

export function create_initial_progress(project_name) {
  const phases = {};
  for (const phase_id of PHASES) {
    phases[phase_id] = {
      status: phase_id === '00_project_setup' ? 'in_progress' : 'blocked',
    };
  }
  return {
    version: 2,
    delivery_os: { version: DELIVERY_OS_VERSION, source: 'local' },
    project: {
      name: project_name,
      current_phase: '00_project_setup',
      adapter_locked: false,
    },
    phases,
    journeys: {},
    features: {},
    interview: create_empty_interview_state(),
    artifacts: {},
    approvals: [],
    evidence: [],
    invalidations: [],
    reviews: [],
    issues: {},
    education: {},
    technical_debt: [],
  };
}

export function step_preflight_sync(ctx) {
  const install_enforcement = ctx.options.install_enforcement !== false;
  const pre_commit = ctx.options.pre_commit ?? is_git_repo(ctx.project_root);
  const ci_mode = ctx.options.ci_mode || 'managed';
  const gitignore_mode = ctx.options.gitignore_mode || 'managed';

  if (install_enforcement) {
    preflight_install_enforcement(ctx.project_root, {
      pre_commit,
      ci_mode,
      gitignore_mode,
    });
  }

  return { skipped: false, install_enforcement };
}

export function step_archive_v1(ctx) {
  if (ctx.mode !== 'migrate') return { skipped: true, reason: 'not migrate mode' };
  return archive_v1_assets(ctx.project_root, { dry_run: ctx.options.dry_run });
}

export function step_init(ctx) {
  if (exists(ctx.progress_path) && fs.readFileSync(ctx.progress_path, 'utf8').trim()) {
    return { skipped: true, reason: 'progress.yaml already exists' };
  }

  mkdirp(ctx.delivery_dir);
  if (!ctx.options.dry_run) {
    write_if_missing(path.join(ctx.delivery_dir, 'README.md'), '# Delivery Overview\n\n`progress.yaml` is canonical state.\n');
    write_if_missing(path.join(ctx.delivery_dir, 'process-map.md'), `# Delivery Process Map\n\n${PHASES.map((phase) => `- ${phase}`).join('\n')}\n`);
    write_if_missing(path.join(ctx.delivery_dir, 'folder-map.md'), '# Delivery Folder Map\n\nSee Delivery OS setup guide.\n');
    write_yaml(ctx.progress_path, create_initial_progress(ctx.project_name));
    if (!exists(ctx.registry_path) || !fs.readFileSync(ctx.registry_path, 'utf8').trim()) {
      write_yaml(ctx.registry_path, { version: 2, journeys: {}, features: {} });
    }
    write_if_missing(ctx.legacy_map_path, 'version: 1\nstatus: needs_intake\nsources: []\n');
    for (const dir_name of DELIVERY_DIRS) mkdirp(path.join(ctx.delivery_dir, dir_name));
    append_audit_event(ctx.project_root, { action: 'init', actor: 'system', ref: 'docs/delivery' });
  }
  return { skipped: false };
}

export function step_migrate(ctx) {
  if (ctx.mode !== 'migrate') return { skipped: true, reason: 'not migrate mode' };
  return migrate_progress_v2(ctx.project_root, { dry_run: ctx.options.dry_run });
}

export function step_sync_cursor(ctx) {
  const install_enforcement = ctx.options.install_enforcement !== false;
  const pre_commit = ctx.options.pre_commit ?? is_git_repo(ctx.project_root);
  const ci_mode = ctx.options.ci_mode || 'managed';
  const gitignore_mode = ctx.options.gitignore_mode || 'managed';
  if (ctx.options.dry_run) {
    return { skipped: false, dry_run: true, install_mode: 'plugin' };
  }
  const result = install_plugin_assets(ctx.project_root, {
    dry_run: false,
    prune: false,
    install_enforcement,
    pre_commit,
    ci_mode,
    gitignore_mode,
  });
  return { skipped: false, actions: result.actions?.length || 0, install_mode: 'plugin' };
}

export function step_legacy_intake(ctx) {
  if (ctx.options.run_legacy_intake === false) {
    return { skipped: true, reason: 'legacy intake disabled for setup mode' };
  }
  mkdirp(ctx.delivery_dir);
  const candidates = list_files(path.join(ctx.project_root, 'docs')).filter(
    (file_path) => !file_path.includes(`${path.sep}delivery${path.sep}`) && /\.(md|mdx|yaml|yml|json|txt)$/i.test(file_path),
  );
  const existing = exists(ctx.legacy_map_path)
    ? read_yaml(ctx.legacy_map_path)
    : { version: 1, status: 'needs_intake', sources: [] };
  const existing_by_path = new Map((existing.sources || []).map((source) => [source.path, source]));

  const merged_sources = [];
  for (const file_path of candidates) {
    const relative_path = path.relative(ctx.project_root, file_path).replaceAll('\\', '/');
    const current_hash = `sha256:${sha(file_path)}`;
    const previous = existing_by_path.get(relative_path);
    merged_sources.push({
      ...(previous || {}),
      path: relative_path,
      hash: current_hash,
      exists: true,
      classification: previous?.classification || 'unknown_status',
      mapped_to: previous?.mapped_to || [],
      notes: previous?.notes || 'Review before reuse. Legacy docs are evidence, not truth.',
    });
    existing_by_path.delete(relative_path);
  }

  for (const [relative_path, previous] of existing_by_path.entries()) {
    merged_sources.push({
      ...previous,
      path: relative_path,
      exists: false,
      tombstoned_at: now_iso(),
      notes: previous.notes || 'Source missing from docs tree; preserved as classified history.',
    });
  }

  merged_sources.sort((left, right) => left.path.localeCompare(right.path));
  if (!ctx.options.dry_run) {
    write_yaml(ctx.legacy_map_path, {
      version: 1,
      status: merged_sources.some((source) => source.classification === 'unknown_status')
        ? 'needs_classification'
        : 'classified',
      sources: merged_sources,
    });
  }
  return { skipped: false, source_count: merged_sources.length };
}

export function step_scaffold_config(ctx) {
  return scaffold_delivery_config(ctx, { dry_run: ctx.options.dry_run });
}

export async function step_configure_frameio(ctx) {
  const frameio_enabled = ctx.options.skip_frameio
    ? false
    : (ctx.options.frameio_enabled ?? (exists(ctx.config_path)
      ? is_frameio_enabled(read_yaml(ctx.config_path))
      : true));

  if (exists(ctx.config_path) && ctx.options.frameio_enabled !== null) {
    merge_frameio_adapter_setting(ctx, frameio_enabled, { dry_run: ctx.options.dry_run });
  }

  if (!frameio_enabled) {
    return { skipped: false, frameio_enabled: false };
  }

  if (ctx.options.dry_run) {
    const { cache } = read_frameio_local_cache(ctx.project_root);
    const complete = is_frameio_interview_complete(cache);
    return {
      skipped: false,
      frameio_enabled: true,
      needs_interview: !complete,
      needs_parent_folder: !complete,
      valid: complete,
      errors: complete ? [] : ['Frame.io location interview required before uploads'],
    };
  }

  if (ctx.options.non_interactive) {
    const validation = validate_frameio_local_cache(ctx.project_root, { frameio_enabled: true });
    if (!validation.valid) {
      return {
        skipped: false,
        frameio_enabled: true,
        needs_interview: true,
        needs_parent_folder: true,
        error: 'Frame.io is enabled but folder hierarchy interview is incomplete',
        errors: validation.errors,
      };
    }
    return {
      skipped: false,
      frameio_enabled: true,
      needs_interview: false,
      needs_parent_folder: false,
      valid: true,
      errors: [],
    };
  }

  if (ctx.options.run_frameio_interview) {
    try {
      await run_frameio_location_interview(ctx.project_root, {
        actor: ctx.options.actor,
        force: ctx.options.force_frameio_interview === true,
      });
    } catch (error) {
      return {
        skipped: false,
        frameio_enabled: true,
        needs_interview: true,
        error: error.message,
      };
    }
  } else {
    seed_frameio_local_cache(ctx.project_root, ctx.project_name, {
      parent_folder_id: ctx.options.frameio_parent_folder_id,
    });
  }

  const validation = validate_frameio_local_cache(ctx.project_root, { frameio_enabled: true });
  return {
    skipped: false,
    frameio_enabled: true,
    needs_interview: !validation.valid,
    needs_parent_folder: !validation.valid,
    valid: validation.valid,
    errors: validation.errors,
  };
}

export function step_lock_adapter(ctx) {
  if (ctx.options.require_adapter_lock === false) {
    return { skipped: true, reason: 'adapter lock disabled for setup mode' };
  }
  if (!exists(ctx.config_path)) {
    return { skipped: false, error: 'missing delivery.config.yaml' };
  }
  if (!exists(ctx.progress_path)) {
    if (ctx.options.dry_run) return { skipped: true, reason: 'dry-run without progress.yaml' };
    return { skipped: false, error: 'missing docs/delivery/progress.yaml' };
  }
  const progress = read_yaml(ctx.progress_path);
  if (progress.project?.adapter_locked) {
    return { skipped: true, reason: 'adapter already locked' };
  }

  const config = read_yaml(ctx.config_path);
  const config_result = validate_config_document(config);
  if (!config_result.valid) {
    return { skipped: false, error: 'delivery.config.yaml failed schema validation', details: config_result.errors };
  }

  const adapter_result = validate_full_config(config);
  if (!adapter_result.valid) {
    return { skipped: false, error: 'adapter contract validation failed', details: adapter_result.errors };
  }

  if (!ctx.options.dry_run) {
    progress.project.adapter_locked = true;
    progress.project.adapter_config_hash = config_file_hash(ctx.config_path);
    write_yaml(ctx.progress_path, progress);
    append_audit_event(ctx.project_root, {
      action: 'adapter_lock',
      actor: ctx.options.actor,
      ref: 'delivery.config.yaml',
      source: 'setup_wizard',
    });
  }

  return { skipped: false };
}

export function step_interview_seed(ctx) {
  if (ctx.options.seed_interview === false) {
    return { skipped: true, reason: 'interview seed disabled for setup mode' };
  }
  if (!exists(ctx.progress_path)) {
    if (ctx.options.dry_run) return { skipped: true, reason: 'dry-run without progress.yaml' };
    return { skipped: false, error: 'missing docs/delivery/progress.yaml' };
  }

  const progress = read_yaml(ctx.progress_path);
  if (progress.interview?.questions?.length && !ctx.options.force_interview_seed) {
    return { skipped: true, reason: 'interview already seeded' };
  }

  const domains_doc = read_yaml(path.join(ctx.package_root, 'packages', 'schemas', 'interview-domains.yaml'));
  const domain_limit = ctx.options.interview_domain_limit;
  const domains = domain_limit
    ? domains_doc.domains.slice(0, domain_limit)
    : domains_doc.domains;
  progress.interview = {
    status: 'in_progress',
    domains: domains.map((domain) => domain.id),
    questions: seed_questions_from_domains(domains),
  };

  if (!ctx.options.dry_run) {
    write_yaml(ctx.progress_path, progress);
    append_audit_event(ctx.project_root, {
      action: 'interview_seed',
      actor: 'system',
      ref: 'interview',
      count: progress.interview.questions.length,
      source: 'setup_wizard',
    });
  }

  return {
    skipped: false,
    question_count: progress.interview.questions.length,
    blocking_count: get_blocking_questions(progress.interview).length,
  };
}

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import YAML from 'yaml';
import { resolve_repo_path } from '../utils/paths.mjs';

const migration_version = '3.0.0';
const compatibility = {
  minimum_minor_releases: 2,
  minimum_days: 90,
};

function sha256(value) {
  return `sha256:${crypto.createHash('sha256').update(value).digest('hex')}`;
}

function file_hash(file_path) {
  return fs.existsSync(file_path) ? sha256(fs.readFileSync(file_path)) : null;
}

function assert_safe_file(root_path, relative_path) {
  const absolute_path = resolve_repo_path(root_path, relative_path);
  if (fs.existsSync(absolute_path) && fs.lstatSync(absolute_path).isSymbolicLink()) {
    throw new Error(`migration refuses symbolic link ${relative_path}`);
  }
  return absolute_path;
}

function transform_package_json(content) {
  const document = JSON.parse(content);
  document.version = migration_version;
  document.description = 'Evidence-first delivery governance toolkit with deterministic state contracts and documented Cursor integration.';
  document.engines = { ...(document.engines || {}), node: '>=22.13' };
  return `${JSON.stringify(document, null, 2)}\n`;
}

function transform_config(content) {
  const document = YAML.parse(content);
  if (document?.standards) delete document.standards.agent_mutation_enforcement;
  document.delivery_os = {
    ...(document.delivery_os || {}),
    version: migration_version,
    compatibility,
  };
  return YAML.stringify(document);
}

function transform_progress(content) {
  const document = YAML.parse(content);
  document.delivery_os = {
    ...(document.delivery_os || {}),
    version: migration_version,
  };
  return YAML.stringify(document);
}

function remove_delegation_hooks(value) {
  if (Array.isArray(value)) {
    return value
      .filter((item) => !JSON.stringify(item).includes('delegation-gate.mjs'))
      .map((item) => remove_delegation_hooks(item));
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => [key, remove_delegation_hooks(child)]),
    );
  }
  return value;
}

function transform_hooks(content) {
  return `${JSON.stringify(remove_delegation_hooks(JSON.parse(content)), null, 2)}\n`;
}

function transform_plugin_manifest(content) {
  const document = JSON.parse(content);
  document.version = migration_version;
  return `${JSON.stringify(document, null, 2)}\n`;
}

const managed_transforms = [
  { relative_path: 'package.json', transform: transform_package_json },
  { relative_path: 'delivery.config.yaml', transform: transform_config },
  { relative_path: 'docs/delivery/progress.yaml', transform: transform_progress },
  { relative_path: '.cursor/hooks.json', transform: transform_hooks },
  { relative_path: 'packages/delivery-os-plugin/hooks/hooks.json', transform: transform_hooks },
  { relative_path: '.cursor-plugin/plugin.json', transform: transform_plugin_manifest },
  {
    relative_path: 'packages/delivery-os-plugin/.cursor-plugin/plugin.json',
    transform: transform_plugin_manifest,
  },
];

function git_dirty(root_path) {
  const result = spawnSync('git', ['status', '--porcelain'], {
    cwd: root_path,
    encoding: 'utf8',
  });
  return result.status === 0 && result.stdout.trim().length > 0;
}

function migration_root(root_path, migration_id) {
  return path.join(root_path, '.delivery-os', 'migrations', migration_id);
}

function append_journal(journal_path, event) {
  fs.mkdirSync(path.dirname(journal_path), { recursive: true });
  const prior_events = fs.existsSync(journal_path)
    ? fs.readFileSync(journal_path, 'utf8').split('\n').filter(Boolean)
    : [];
  const prior_event = prior_events.length > 0
    ? JSON.parse(prior_events.at(-1))
    : null;
  const journal_event = {
    ...event,
    recorded_at: new Date().toISOString(),
    previous_event_sha256: prior_event?.event_sha256 || null,
  };
  journal_event.event_sha256 = sha256(JSON.stringify(journal_event));
  fs.appendFileSync(journal_path, `${JSON.stringify(journal_event)}\n`);
}

export function verify_v3_migration_journal(journal_path) {
  if (!fs.existsSync(journal_path)) {
    return { valid: false, errors: ['migration journal does not exist'], events: [] };
  }
  const errors = [];
  const events = [];
  let previous_event_sha256 = null;
  for (const [index, line] of fs.readFileSync(journal_path, 'utf8').split('\n').filter(Boolean).entries()) {
    try {
      const event = JSON.parse(line);
      const { event_sha256, ...event_without_hash } = event;
      if (event.previous_event_sha256 !== previous_event_sha256) {
        errors.push(`migration journal event ${index + 1} chain mismatch`);
      }
      if (event_sha256 !== sha256(JSON.stringify(event_without_hash))) {
        errors.push(`migration journal event ${index + 1} hash mismatch`);
      }
      previous_event_sha256 = event_sha256;
      events.push(event);
    } catch {
      errors.push(`migration journal event ${index + 1} is invalid JSON`);
    }
  }
  if (events[0]?.event !== 'migration_started') {
    errors.push('migration journal must start with migration_started');
  }
  if (!events.some((event) => event.event === 'migration_completed')) {
    errors.push('migration journal has no migration_completed event');
  }
  return { valid: errors.length === 0, errors, events };
}

function checkpoint_v3_migration(root_path, migration_id = 'v3-evidence-reset') {
  const state_root = migration_root(root_path, migration_id);
  const backup_root = path.join(state_root, 'backups');
  const journal_path = path.join(state_root, 'journal.jsonl');
  if (!fs.existsSync(journal_path) || !fs.existsSync(backup_root)) return [];
  const events = fs.readFileSync(journal_path, 'utf8').split('\n').filter(Boolean).map(JSON.parse);
  const checkpoints = [];
  for (const { relative_path } of managed_transforms) {
    const backup_path = path.join(backup_root, relative_path);
    const absolute_path = path.join(root_path, relative_path);
    if (!fs.existsSync(backup_path) || !fs.existsSync(absolute_path)) continue;
    const current_hash = file_hash(absolute_path);
    const latest_checkpoint = [...events].reverse().find(
      (event) => event.event === 'file_checkpoint' && event.relative_path === relative_path,
    );
    if (latest_checkpoint?.after_hash === current_hash) continue;
    append_journal(journal_path, {
      event: 'file_checkpoint',
      relative_path,
      after_hash: current_hash,
      reason: 'explicit_resume_checkpoint',
    });
    checkpoints.push({ relative_path, after_hash: current_hash });
  }
  return checkpoints;
}

export function inspect_v3_migration(root_path) {
  const package_path = assert_safe_file(root_path, 'package.json');
  const package_document = fs.existsSync(package_path)
    ? JSON.parse(fs.readFileSync(package_path, 'utf8'))
    : {};
  const present_files = managed_transforms
    .map(({ relative_path }) => relative_path)
    .filter((relative_path) => fs.existsSync(resolve_repo_path(root_path, relative_path)));
  return {
    source_version: package_document.version || 'unknown',
    target_version: migration_version,
    dirty: git_dirty(root_path),
    compatibility,
    managed_files: present_files,
  };
}

export function plan_v3_migration(root_path) {
  const actions = [];
  for (const managed_transform of managed_transforms) {
    const absolute_path = assert_safe_file(root_path, managed_transform.relative_path);
    if (!fs.existsSync(absolute_path)) continue;
    const before = fs.readFileSync(absolute_path, 'utf8');
    const after = managed_transform.transform(before);
    if (before === after) continue;
    actions.push({
      relative_path: managed_transform.relative_path,
      before_hash: sha256(before),
      after_hash: sha256(after),
      after,
    });
  }
  return {
    migration_id: 'v3-evidence-reset',
    source: inspect_v3_migration(root_path),
    target_version: migration_version,
    actions,
  };
}

export function apply_v3_migration(root_path, options = {}) {
  const plan = plan_v3_migration(root_path);
  if (plan.source.dirty && !options.allow_dirty) {
    return { ok: false, error: 'migration refuses a dirty repository', plan };
  }
  if (options.dry_run) return { ok: true, dry_run: true, plan };
  const state_root = migration_root(root_path, plan.migration_id);
  const backup_root = path.join(state_root, 'backups');
  const journal_path = path.join(state_root, 'journal.jsonl');
  fs.mkdirSync(backup_root, { recursive: true });
  append_journal(journal_path, { event: 'migration_started', target_version: migration_version });

  for (const action of plan.actions) {
    const absolute_path = assert_safe_file(root_path, action.relative_path);
    if (file_hash(absolute_path) !== action.before_hash) {
      return { ok: false, error: `migration precondition changed ${action.relative_path}`, plan };
    }
    const backup_path = path.join(backup_root, action.relative_path);
    fs.mkdirSync(path.dirname(backup_path), { recursive: true });
    if (fs.existsSync(backup_path) && file_hash(backup_path) !== action.before_hash) {
      return {
        ok: false,
        error: `migration backup conflict ${action.relative_path}`,
        plan,
      };
    }
    if (!fs.existsSync(backup_path)) fs.copyFileSync(absolute_path, backup_path);
    append_journal(journal_path, {
      event: 'backup_created',
      relative_path: action.relative_path,
      before_hash: action.before_hash,
      backup_hash: file_hash(backup_path),
    });
    const temp_path = `${absolute_path}.delivery-os-v3.tmp`;
    fs.writeFileSync(temp_path, action.after);
    fs.renameSync(temp_path, absolute_path);
    append_journal(journal_path, {
      event: 'file_written',
      relative_path: action.relative_path,
      after_hash: file_hash(absolute_path),
    });
  }

  append_journal(journal_path, { event: 'migration_completed', actions: plan.actions.length });
  return { ok: true, plan, journal_path: path.relative(root_path, journal_path) };
}

export function verify_v3_migration(root_path) {
  const errors = [];
  const package_document = JSON.parse(
    fs.readFileSync(resolve_repo_path(root_path, 'package.json'), 'utf8'),
  );
  if (package_document.version !== migration_version) errors.push('package version is not 3.0.0');
  const progress_path = resolve_repo_path(root_path, 'docs/delivery/progress.yaml');
  if (fs.existsSync(progress_path)) {
    const progress_document = YAML.parse(fs.readFileSync(progress_path, 'utf8'));
    if (progress_document?.delivery_os?.version !== migration_version) {
      errors.push('progress delivery_os version is not 3.0.0');
    }
  }
  for (const relative_path of ['delivery.config.yaml', '.cursor/hooks.json']) {
    const absolute_path = resolve_repo_path(root_path, relative_path);
    if (!fs.existsSync(absolute_path)) continue;
    const content = fs.readFileSync(absolute_path, 'utf8');
    if (/agent_mutation_enforcement|delegation-gate\.mjs/.test(content)) {
      errors.push(`prohibited active 2.x reference in ${relative_path}`);
    }
  }
  return { valid: errors.length === 0, errors, target_version: migration_version };
}

export function rollback_v3_migration(root_path, migration_id = 'v3-evidence-reset') {
  const state_root = migration_root(root_path, migration_id);
  const backup_root = path.join(state_root, 'backups');
  const journal_path = path.join(state_root, 'journal.jsonl');
  if (!fs.existsSync(backup_root)) return { ok: false, error: 'migration backup not found' };
  const journal_events = fs.existsSync(journal_path)
    ? fs.readFileSync(journal_path, 'utf8').split('\n').filter(Boolean).map((line) => JSON.parse(line))
    : [];
  const restored = [];
  for (const { relative_path } of managed_transforms) {
    const backup_path = path.join(backup_root, relative_path);
    if (!fs.existsSync(backup_path)) continue;
    const absolute_path = assert_safe_file(root_path, relative_path);
    const backup_event = [...journal_events].reverse().find(
      (event) => event.event === 'backup_created' && event.relative_path === relative_path,
    );
    const write_event = [...journal_events].reverse().find(
      (event) => ['file_written', 'file_checkpoint'].includes(event.event)
        && event.relative_path === relative_path,
    );
    if (!backup_event || file_hash(backup_path) !== backup_event.backup_hash) {
      return { ok: false, error: `migration backup hash mismatch ${relative_path}` };
    }
    const current_hash = file_hash(absolute_path);
    if (write_event && current_hash !== write_event.after_hash
      && current_hash !== backup_event.before_hash) {
      return { ok: false, error: `rollback conflict: current file changed ${relative_path}` };
    }
    fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
    fs.copyFileSync(backup_path, absolute_path);
    restored.push({ relative_path, restored_hash: file_hash(absolute_path) });
    append_journal(journal_path, { event: 'file_restored', relative_path });
  }
  append_journal(journal_path, { event: 'rollback_completed', restored: restored.length });
  return { ok: true, restored };
}

export function resume_v3_migration(root_path, options = {}) {
  const journal_path = path.join(
    migration_root(root_path, options.migration_id || 'v3-evidence-reset'),
    'journal.jsonl',
  );
  if (fs.existsSync(journal_path)) {
    const journal_verification = verify_v3_migration_journal(journal_path);
    if (!journal_verification.valid) {
      throw new Error(`refusing to resume invalid migration journal: ${journal_verification.errors.join('; ')}`);
    }
  }
  const verification = verify_v3_migration(root_path);
  if (verification.valid) {
    const checkpoints = checkpoint_v3_migration(
      root_path,
      options.migration_id || 'v3-evidence-reset',
    );
    return {
      ok: true,
      already_complete: true,
      verification,
      checkpoints,
      journal: verify_v3_migration_journal(journal_path),
    };
  }
  return apply_v3_migration(root_path, options);
}

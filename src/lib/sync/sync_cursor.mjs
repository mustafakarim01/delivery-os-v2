import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { mkdirp } from '../utils/fs.mjs';
import { DELIVERY_OS_VERSION } from '../governance/phases.mjs';
import { install_repo_enforcement, preflight_install_enforcement } from './install_enforcement.mjs';
import { has_managed_header, with_managed_header } from './managed_header.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

function sha256_file(file_path) {
  return crypto.createHash('sha256').update(fs.readFileSync(file_path)).digest('hex');
}

function list_managed_files(source_dir, prefix = '') {
  const files = [];
  for (const entry of fs.readdirSync(source_dir, { withFileTypes: true })) {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    const absolute = path.join(source_dir, entry.name);
    if (entry.isDirectory()) files.push(...list_managed_files(absolute, relative));
    else files.push({ relative, absolute, hash: sha256_file(absolute) });
  }
  return files;
}

export function is_managed_file(file_path) {
  if (!fs.existsSync(file_path)) return false;
  const content = fs.readFileSync(file_path, 'utf8');
  return has_managed_header(content);
}

function copy_managed_file(source_path, target_path, dry_run) {
  const content = with_managed_header(fs.readFileSync(source_path, 'utf8'), DELIVERY_OS_VERSION, target_path);
  if (dry_run) return { action: 'write', target_path };
  mkdirp(path.dirname(target_path));
  fs.writeFileSync(target_path, content);
  return { action: 'write', target_path };
}

function backup_file(target_path, backup_root) {
  if (!fs.existsSync(target_path)) return null;
  const backup_path = path.join(backup_root, target_path.replaceAll(path.sep, '__'));
  mkdirp(path.dirname(backup_path));
  fs.copyFileSync(target_path, backup_path);
  return backup_path;
}

export function build_sync_manifest() {
  const skills = list_managed_files(path.join(package_root, 'packages', 'cursor-skills'))
    .map((file) => ({ kind: 'skill', ...file }));
  const rules = list_managed_files(path.join(package_root, 'packages', 'cursor-rules'))
    .map((file) => ({ kind: 'rule', ...file }));
  const prompt_cards = list_managed_files(path.join(package_root, 'packages', 'templates', 'prompt-cards'))
    .map((file) => ({ kind: 'prompt_card', ...file }));
  return {
    version: DELIVERY_OS_VERSION,
    generated_at: new Date().toISOString(),
    files: [...skills, ...rules, ...prompt_cards],
  };
}

function target_path_for_manifest_file(project_root, file) {
  if (file.kind === 'skill') return path.join(project_root, '.cursor', 'skills', file.relative);
  if (file.kind === 'rule') return path.join(project_root, '.cursor', 'rules', file.relative);
  if (file.kind === 'prompt_card') return path.join(project_root, '.cursor', 'prompt-cards', file.relative);
  throw new Error(`unsupported managed cursor asset kind ${file.kind}`);
}

function discover_cursor_asset_conflicts(project_root, manifest, options = {}) {
  const allow_overwrite = new Set(
    (options.allow_overwrite_paths || []).map((file_path) => path.resolve(file_path)),
  );
  const conflicts = [];
  for (const file of manifest.files) {
    const target_path = target_path_for_manifest_file(project_root, file);
    if (allow_overwrite.has(path.resolve(target_path))) continue;
    if (fs.existsSync(target_path) && !is_managed_file(target_path)) {
      conflicts.push(target_path);
    }
  }
  return conflicts;
}

function discover_cli_wrapper_conflict(project_root, options = {}) {
  const cli_target = path.join(project_root, 'scripts', 'delivery-os.mjs');
  const allow_overwrite = new Set(
    (options.allow_overwrite_paths || []).map((file_path) => path.resolve(file_path)),
  );
  if (allow_overwrite.has(path.resolve(cli_target))) return null;
  if (fs.existsSync(cli_target) && !is_managed_file(cli_target)) {
    return cli_target;
  }
  return null;
}

export function preflight_sync_cursor(project_root, options = {}) {
  const prune = Boolean(options.prune);
  const install_enforcement = Boolean(options.install_enforcement);
  const pre_commit = Boolean(options.pre_commit);
  const ci_mode = options.ci_mode;
  const gitignore_mode = options.gitignore_mode;
  const manifest = build_sync_manifest();
  const conflicts = [
    ...discover_cursor_asset_conflicts(project_root, manifest, options),
  ];
  const cli_conflict = discover_cli_wrapper_conflict(project_root, options);
  if (cli_conflict) conflicts.push(cli_conflict);
  if (install_enforcement) {
    try {
      preflight_install_enforcement(project_root, {
        pre_commit,
        ci_mode,
        gitignore_mode,
      });
    } catch (error) {
      if (error.conflicts?.length) conflicts.push(...error.conflicts);
      else throw error;
    }
  }
  if (conflicts.length) {
    const error = new Error(`refusing to overwrite unmanaged cursor files: ${conflicts.join(', ')}`);
    error.conflicts = conflicts;
    throw error;
  }
  return { manifest, prune };
}

export function install_cli_script(project_root, options = {}) {
  const dry_run = Boolean(options.dry_run);
  const backup = options.backup !== false;
  const backup_root = options.backup_root
    || path.join(project_root, '.cursor', 'delivery-os-backup', new Date().toISOString().replaceAll(':', '-'));
  const wrapper_source = path.join(package_root, 'scripts', 'delivery-os-wrapper.mjs');
  const cli_target = path.join(project_root, 'scripts', 'delivery-os.mjs');

  if (!dry_run && backup && fs.existsSync(cli_target)) backup_file(cli_target, backup_root);
  const action = copy_managed_file(wrapper_source, cli_target, dry_run);
  if (!dry_run) fs.chmodSync(cli_target, 0o755);
  return { ...action, cli_target };
}

export function sync_cursor_assets(project_root, options = {}) {
  const dry_run = Boolean(options.dry_run);
  const prune = Boolean(options.prune);
  const backup = options.backup !== false;
  const install_enforcement = Boolean(options.install_enforcement);
  const pre_commit = Boolean(options.pre_commit);
  const ci_mode = options.ci_mode;
  const gitignore_mode = options.gitignore_mode;
  const backup_root = path.join(project_root, '.cursor', 'delivery-os-backup', new Date().toISOString().replaceAll(':', '-'));
  const { manifest } = preflight_sync_cursor(project_root, {
    prune,
    install_enforcement,
    pre_commit,
    ci_mode,
    gitignore_mode,
    allow_overwrite_paths: options.allow_overwrite_paths,
  });
  const actions = [];

  for (const file of manifest.files) {
    const target_path = target_path_for_manifest_file(project_root, file);
    if (!dry_run && backup && fs.existsSync(target_path)) backup_file(target_path, backup_root);
    actions.push(copy_managed_file(file.absolute, target_path, dry_run));
  }

  if (prune) {
    for (const [target_kind, manifest_kind] of [
      ['skills', 'skill'],
      ['rules', 'rule'],
      ['prompt-cards', 'prompt_card'],
    ]) {
      const target_root = path.join(project_root, '.cursor', target_kind);
      if (!fs.existsSync(target_root)) continue;
      const managed_targets = new Set(
        manifest.files
          .filter((file) => file.kind === manifest_kind)
          .map((file) => path.join(target_root, file.relative)),
      );
      for (const existing of list_managed_files(target_root)) {
        const absolute = path.join(target_root, existing.relative);
        if (!managed_targets.has(absolute) && is_managed_file(absolute)) {
          actions.push({ action: dry_run ? 'prune' : 'delete', target_path: absolute });
          if (!dry_run) fs.unlinkSync(absolute);
        }
      }
    }
  }

  const manifest_path = path.join(project_root, '.cursor', 'delivery-os-manifest.json');
  if (!dry_run) {
    mkdirp(path.dirname(manifest_path));
    fs.writeFileSync(manifest_path, JSON.stringify(manifest, null, 2));
  }

  const cli_action = install_cli_script(project_root, { dry_run, backup, backup_root });
  actions.push(cli_action);

  let enforcement_result = null;
  if (install_enforcement) {
    enforcement_result = install_repo_enforcement(project_root, {
      dry_run,
      pre_commit,
      ci_mode,
      gitignore_mode,
    });
    actions.push(...enforcement_result.actions);
  }

  return {
    dry_run,
    actions,
    manifest_path,
    backup_root: backup ? backup_root : null,
    skills_target: path.join(project_root, '.cursor', 'skills'),
    rules_target: path.join(project_root, '.cursor', 'rules'),
    prompt_cards_target: path.join(project_root, '.cursor', 'prompt-cards'),
    cli_target: cli_action.cli_target,
    enforcement: enforcement_result,
    synced_at: new Date().toISOString(),
  };
}

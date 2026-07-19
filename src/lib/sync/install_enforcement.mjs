import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mkdirp } from '../utils/fs.mjs';
import { DELIVERY_OS_VERSION } from '../governance/phases.mjs';
import { has_managed_header, with_managed_header } from './managed_header.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const MANAGED_GITIGNORE_START = '# @delivery-os/managed:start gitignore.delivery-os.append';
const MANAGED_GITIGNORE_END = '# @delivery-os/managed:end gitignore.delivery-os.append';

function workflow_template_path() {
  return path.join(package_root, 'packages', 'templates', 'github', 'workflows', 'delivery-os-validate.yml');
}

function gitignore_template_path() {
  return path.join(package_root, 'packages', 'templates', 'gitignore.delivery-os.append');
}

function pre_commit_template() {
  return `#!/bin/sh
set -e
if [ -f package.json ] && [ "$(node -p "require('./package.json').name" 2>/dev/null)" = "@delivery-os/toolkit" ]; then
  npm run lint
  npm run catalog:check
  npm run validate:proof
elif [ -f scripts/delivery-os.mjs ]; then
  node scripts/delivery-os.mjs validate --validation-mode ci
elif [ -x node_modules/.bin/delivery-os ]; then
  npx delivery-os validate --validation-mode ci
elif command -v delivery-os >/dev/null 2>&1; then
  delivery-os validate --validation-mode ci
else
  echo "delivery-os not installed; run npm install @delivery-os/toolkit and delivery-os install-plugin"
  exit 1
fi
`;
}

export function load_workflow_template() {
  return fs.readFileSync(workflow_template_path(), 'utf8');
}

export function load_gitignore_template() {
  return fs.readFileSync(gitignore_template_path(), 'utf8').trimEnd();
}

export function is_managed_enforcement_file(file_path) {
  if (!fs.existsSync(file_path)) return false;
  const content = fs.readFileSync(file_path, 'utf8');
  return has_managed_header(content);
}

function normalize_mode(value, default_value = 'managed') {
  if (value === undefined || value === null || value === '') return default_value;
  const normalized = String(value).trim().toLowerCase();
  if (['managed', 'on', 'enabled', 'true', '1', 'yes'].includes(normalized)) return 'managed';
  if (['off', 'disabled', 'none', 'false', '0', 'no'].includes(normalized)) return 'off';
  throw new Error(`unsupported managed mode ${value}; expected managed|off`);
}

function resolve_ci_mode(options = {}) {
  if (options.ci_mode !== undefined) return normalize_mode(options.ci_mode);
  if (options.ci === false) return 'off';
  return 'managed';
}

function resolve_gitignore_mode(options = {}) {
  if (options.gitignore_mode !== undefined) return normalize_mode(options.gitignore_mode);
  if (options.gitignore === false) return 'off';
  return 'managed';
}

function backup_file(target_path, backup_root) {
  if (!fs.existsSync(target_path)) return null;
  const backup_path = path.join(backup_root, target_path.replaceAll(path.sep, '__'));
  mkdirp(path.dirname(backup_path));
  fs.copyFileSync(target_path, backup_path);
  return backup_path;
}

function is_git_repo(project_root) {
  return fs.existsSync(path.join(project_root, '.git'));
}

function enforcement_target_paths(project_root, options = {}) {
  const install_ci = resolve_ci_mode(options) === 'managed';
  const install_pre_commit = Boolean(options.pre_commit);
  const targets = [];
  if (install_ci) {
    targets.push(path.join(project_root, '.github', 'workflows', 'delivery-os-validate.yml'));
  }
  if (install_pre_commit) {
    targets.push(path.join(project_root, '.git', 'hooks', 'pre-commit'));
  }
  return targets;
}

export function discover_enforcement_conflicts(project_root, options = {}) {
  const conflicts = [];
  for (const target_path of enforcement_target_paths(project_root, options)) {
    if (fs.existsSync(target_path) && !is_managed_enforcement_file(target_path)) {
      conflicts.push(target_path);
    }
  }
  return conflicts;
}

function write_managed_file(target_path, content, { dry_run, backup, backup_root }) {
  const managed_content = with_managed_header(content, DELIVERY_OS_VERSION, target_path);
  if (dry_run) return { action: 'would_write', path: target_path };
  if (backup && fs.existsSync(target_path)) backup_file(target_path, backup_root);
  mkdirp(path.dirname(target_path));
  fs.writeFileSync(target_path, managed_content);
  return { action: 'write', path: target_path };
}

function managed_gitignore_integrity_error(content) {
  const start_index = content.indexOf(MANAGED_GITIGNORE_START);
  const end_index = content.indexOf(MANAGED_GITIGNORE_END);
  if (start_index === -1 && end_index === -1) return null;
  if (start_index === -1 || end_index === -1 || end_index < start_index) {
    return 'malformed managed .gitignore block; fix markers before install-enforcement';
  }
  return null;
}

function escape_regexp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function managed_gitignore_block() {
  const snippet = load_gitignore_template();
  return `${MANAGED_GITIGNORE_START}\n${snippet}\n${MANAGED_GITIGNORE_END}`;
}

function upsert_managed_gitignore(existing_content) {
  const block_pattern = new RegExp(
    `${escape_regexp(MANAGED_GITIGNORE_START)}[\\s\\S]*?${escape_regexp(MANAGED_GITIGNORE_END)}`,
    'm',
  );
  const block = managed_gitignore_block();
  if (block_pattern.test(existing_content)) {
    return `${existing_content.replace(block_pattern, block).trimEnd()}\n`;
  }
  const trimmed = existing_content.trimEnd();
  if (!trimmed) return `${block}\n`;
  return `${trimmed}\n\n${block}\n`;
}

function write_managed_gitignore(project_root, { dry_run, backup, backup_root }) {
  const target_path = path.join(project_root, '.gitignore');
  const current_content = fs.existsSync(target_path) ? fs.readFileSync(target_path, 'utf8') : '';
  const integrity_error = managed_gitignore_integrity_error(current_content);
  if (integrity_error) throw new Error(integrity_error);
  const next_content = upsert_managed_gitignore(current_content);
  if (next_content === current_content) {
    return { action: dry_run ? 'would_keep' : 'keep', path: target_path };
  }
  if (dry_run) return { action: 'would_write', path: target_path };
  if (backup && fs.existsSync(target_path)) backup_file(target_path, backup_root);
  mkdirp(path.dirname(target_path));
  fs.writeFileSync(target_path, next_content);
  return { action: 'write', path: target_path };
}

export function preflight_install_enforcement(project_root, options = {}) {
  const gitignore_mode = resolve_gitignore_mode(options);
  const install_pre_commit = Boolean(options.pre_commit);
  if (install_pre_commit && !is_git_repo(project_root)) {
    const error = new Error('cannot install pre-commit hook outside a git repository');
    error.conflicts = [];
    throw error;
  }
  if (gitignore_mode === 'managed') {
    const gitignore_path = path.join(project_root, '.gitignore');
    if (fs.existsSync(gitignore_path)) {
      const integrity_error = managed_gitignore_integrity_error(fs.readFileSync(gitignore_path, 'utf8'));
      if (integrity_error) {
        const error = new Error(integrity_error);
        error.conflicts = [gitignore_path];
        throw error;
      }
    }
  }
  const conflicts = discover_enforcement_conflicts(project_root, options);
  if (conflicts.length) {
    const error = new Error(`refusing to overwrite unmanaged enforcement file: ${conflicts[0]}`);
    error.conflicts = conflicts;
    throw error;
  }
  return { ok: true, conflicts: [] };
}

export function install_repo_enforcement(project_root, options = {}) {
  const ci_mode = resolve_ci_mode(options);
  const gitignore_mode = resolve_gitignore_mode(options);
  const install_ci = ci_mode === 'managed';
  const manage_gitignore = gitignore_mode === 'managed';
  const install_pre_commit = Boolean(options.pre_commit);
  const dry_run = Boolean(options.dry_run);
  const backup = options.backup !== false;
  const backup_root = path.join(project_root, '.cursor', 'delivery-os-backup', new Date().toISOString().replaceAll(':', '-'));
  const actions = [];

  preflight_install_enforcement(project_root, options);

  if (install_ci) {
    const workflow_path = path.join(project_root, '.github', 'workflows', 'delivery-os-validate.yml');
    actions.push(write_managed_file(workflow_path, load_workflow_template(), { dry_run, backup, backup_root }));
  }

  if (install_pre_commit) {
    const hook_path = path.join(project_root, '.git', 'hooks', 'pre-commit');
    const result = write_managed_file(hook_path, pre_commit_template(), { dry_run, backup, backup_root });
    actions.push(result);
    if (!dry_run) fs.chmodSync(hook_path, 0o755);
  }

  if (manage_gitignore) {
    actions.push(write_managed_gitignore(project_root, { dry_run, backup, backup_root }));
  }

  return {
    dry_run,
    ci_mode,
    gitignore_mode,
    actions,
    backup_root: backup ? backup_root : null,
    conflicts: [],
  };
}

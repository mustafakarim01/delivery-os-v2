import fs from 'node:fs';
import path from 'node:path';
import { read_yaml } from '../schema/loader.mjs';
import { exists } from '../utils/fs.mjs';
import { validate_frameio_local_cache } from './frameio_local.mjs';
import { is_frameio_enabled } from '../adapters/frameio.mjs';

export const SETUP_MODES = new Set(['greenfield', 'migrate', 'resume']);

export function is_git_repo(project_root) {
  return exists(path.join(project_root, '.git'));
}

export function has_v1_delivery_assets(project_root) {
  const legacy_script = path.join(project_root, 'scripts', '_legacy-delivery-os-v1.mjs');
  if (exists(legacy_script)) return false;
  const script_path = path.join(project_root, 'scripts', 'delivery-os.mjs');
  if (!exists(script_path)) return false;
  const content = fs.readFileSync(script_path, 'utf8');
  return !content.includes('@delivery-os/managed');
}

export function read_progress_if_exists(progress_path) {
  if (!exists(progress_path)) return null;
  const raw = fs.readFileSync(progress_path, 'utf8').trim();
  if (!raw) return null;
  return read_yaml(progress_path);
}

export function detect_setup_mode({
  project_root,
  progress_path,
}) {
  const progress = read_progress_if_exists(progress_path);
  if (!progress) return 'greenfield';
  if (Number(progress.version) < 2) return 'migrate';
  if (has_v1_delivery_assets(project_root)) return 'migrate';
  return 'resume';
}

export function resolve_cursor_manifest_path(project_root) {
  const plugin_manifest_path = path.join(project_root, '.cursor', 'delivery-os-plugin-manifest.json');
  if (exists(plugin_manifest_path)) return plugin_manifest_path;
  return path.join(project_root, '.cursor', 'delivery-os-manifest.json');
}

export function detect_setup_status({
  project_root,
  progress_path,
  registry_path,
  legacy_map_path,
  config_path,
  manifest_path = null,
}) {
  const missing_steps = [];
  const progress = read_progress_if_exists(progress_path);
  const resolved_manifest_path = manifest_path || resolve_cursor_manifest_path(project_root);

  if (!progress) missing_steps.push('init');
  if (!exists(registry_path)) missing_steps.push('init');
  if (!exists(legacy_map_path)) missing_steps.push('legacy_intake');
  if (!exists(config_path)) missing_steps.push('scaffold_config');
  if (!exists(resolved_manifest_path)) missing_steps.push('sync_cursor');

  if (progress && !progress.project?.adapter_locked) {
    missing_steps.push('adapter_lock');
  }

  const interview_questions = progress?.interview?.questions || [];
  if (!interview_questions.length) missing_steps.push('interview_seed');

  let config = null;
  if (exists(config_path)) {
    config = read_yaml(config_path);
    if (is_frameio_enabled(config)) {
      const frameio_check = validate_frameio_local_cache(project_root, { frameio_enabled: true });
      if (!frameio_check.valid) missing_steps.push('configure_frameio');
    }
  }

  return {
    setup_complete: missing_steps.length === 0,
    missing_steps,
    progress_exists: Boolean(progress),
    adapter_locked: Boolean(progress?.project?.adapter_locked),
    config_exists: exists(config_path),
    frameio_enabled: is_frameio_enabled(config),
  };
}

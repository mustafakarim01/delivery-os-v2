import fs from 'node:fs';
import path from 'node:path';
import { PHASES } from './phases.mjs';
import {
  LEGACY_PHASES_ROOT_REL,
  PHASES_ROOT_REL,
  list_phase_doc_paths,
  phases_master_readme_rel,
} from './phase_registry.mjs';

function resolve_phases_root_rel(root_path) {
  const canonical = path.join(root_path, PHASES_ROOT_REL);
  if (fs.existsSync(path.join(canonical, 'README.md'))) {
    return PHASES_ROOT_REL;
  }
  const legacy = path.join(root_path, LEGACY_PHASES_ROOT_REL);
  if (fs.existsSync(path.join(legacy, 'README.md'))) {
    return LEGACY_PHASES_ROOT_REL;
  }
  return PHASES_ROOT_REL;
}

export function resolve_phases_root_abs(root_path) {
  return path.join(root_path, resolve_phases_root_rel(root_path));
}

export function resolve_phase_readme_path(root_path, phase_id) {
  if (!phase_id || !PHASES.includes(phase_id)) return null;
  const phases_root_rel = resolve_phases_root_rel(root_path);
  const readme_path = path.join(root_path, phases_root_rel, phase_id, 'README.md');
  return fs.existsSync(readme_path) ? readme_path : null;
}

export function resolve_phase_doc_rel(phases_root_rel, phase_id, filename) {
  return path.posix.join(phases_root_rel, phase_id, filename);
}

export function validate_phase_docs(root_path) {
  const errors = [];
  const phases_root_rel = resolve_phases_root_rel(root_path);
  const phases_root_abs = path.join(root_path, phases_root_rel);

  if (!fs.existsSync(path.join(phases_root_abs, 'README.md'))) {
    errors.push(`missing ${phases_master_readme_rel()}`);
  }

  for (const entry of list_phase_doc_paths()) {
    for (const relative_path of [entry.readme, entry.manifest, entry.interview_gate, entry.ai_commands]) {
      const legacy_relative = relative_path.replace(`${PHASES_ROOT_REL}/`, `${LEGACY_PHASES_ROOT_REL}/`);
      const absolute_path = path.join(root_path, relative_path);
      const legacy_path = path.join(root_path, legacy_relative);
      if (!fs.existsSync(absolute_path) && !fs.existsSync(legacy_path)) {
        errors.push(`missing phase doc: ${relative_path}`);
      }
    }
  }

  return { valid: errors.length === 0, errors, phases_root_rel };
}

export function resolve_current_phase_readme(root_path, phase_id) {
  return resolve_phase_readme_path(root_path, phase_id);
}

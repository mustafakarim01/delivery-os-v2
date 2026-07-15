import fs from 'node:fs';
import path from 'node:path';
import {
  LEGACY_PHASES_ROOT_REL,
  PHASES_ROOT_REL,
} from './phase_registry.mjs';

function copy_dir_recursive(source_dir, target_dir, { dry_run = false } = {}) {
  if (!fs.existsSync(source_dir)) {
    return { copied: 0, skipped: true, reason: 'source missing' };
  }
  let copied = 0;
  function copy_recursive(source, target) {
    if (!dry_run) fs.mkdirSync(target, { recursive: true });
    for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
      const source_path = path.join(source, entry.name);
      const target_path = path.join(target, entry.name);
      if (entry.isDirectory()) {
        copy_recursive(source_path, target_path);
      } else if (!fs.existsSync(target_path)) {
        if (!dry_run) {
          fs.mkdirSync(path.dirname(target_path), { recursive: true });
          fs.copyFileSync(source_path, target_path);
        }
        copied += 1;
      }
    }
  }
  copy_recursive(source_dir, target_dir);
  return { copied, skipped: false };
}

export function migrate_phases_to_repo_root(root_path, { dry_run = false } = {}) {
  const legacy_abs = path.join(root_path, LEGACY_PHASES_ROOT_REL);
  const canonical_abs = path.join(root_path, PHASES_ROOT_REL);

  if (!fs.existsSync(legacy_abs)) {
    if (fs.existsSync(path.join(canonical_abs, 'README.md'))) {
      return {
        ok: true,
        dry_run,
        action: 'none',
        message: `${PHASES_ROOT_REL}/ already present`,
      };
    }
    return {
      ok: false,
      dry_run,
      action: 'none',
      message: `missing both ${LEGACY_PHASES_ROOT_REL} and ${PHASES_ROOT_REL}`,
    };
  }

  if (fs.existsSync(path.join(canonical_abs, 'README.md'))) {
    return {
      ok: true,
      dry_run,
      action: 'none',
      message: `${PHASES_ROOT_REL}/ already present; legacy ${LEGACY_PHASES_ROOT_REL} left in place`,
    };
  }

  const copy_result = copy_dir_recursive(legacy_abs, canonical_abs, { dry_run });
  if (!dry_run && copy_result.copied > 0) {
    fs.rmSync(legacy_abs, { recursive: true, force: true });
  }

  return {
    ok: true,
    dry_run,
    action: 'migrated',
    from: LEGACY_PHASES_ROOT_REL,
    to: PHASES_ROOT_REL,
    files_copied: copy_result.copied,
    message: dry_run
      ? `would migrate ${LEGACY_PHASES_ROOT_REL} → ${PHASES_ROOT_REL}`
      : `migrated ${LEGACY_PHASES_ROOT_REL} → ${PHASES_ROOT_REL}`,
  };
}

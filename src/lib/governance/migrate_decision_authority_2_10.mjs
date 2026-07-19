#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { DELIVERY_OS_VERSION } from '../governance/phases.mjs';
import { read_yaml, write_yaml } from '../schema/loader.mjs';
import { exists, mkdirp } from '../utils/fs.mjs';
import { append_audit_event } from '../governance/audit.mjs';
import { detect_layout_from_disk } from '../governance/delivery_layout.mjs';
import { save_decision_registry } from '../governance/decision_records.mjs';

export const MIGRATION_TARGET_VERSION = '2.10.0';

export function migrate_progress_to_2_10_0(progress) {
  const migrated = structuredClone(progress);
  migrated.delivery_os = {
    ...(migrated.delivery_os || {}),
    version: MIGRATION_TARGET_VERSION,
  };
  return migrated;
}

export function migrate_project_to_2_10_0(project_root, { dry_run = false } = {}) {
  const layout = detect_layout_from_disk(project_root);
  const progress_path = path.join(project_root, layout.progress_rel);
  if (!exists(progress_path)) {
    return { skipped: true, reason: 'missing progress.yaml' };
  }

  const progress = read_yaml(progress_path);
  const current_version = progress?.delivery_os?.version || 'unknown';
  if (current_version === MIGRATION_TARGET_VERSION) {
    return { skipped: true, reason: 'already at target version' };
  }

  const migrated = migrate_progress_to_2_10_0(progress);
  const registry_path = path.join(project_root, layout.decision_registry_rel);
  const created_registry = !exists(registry_path);

  if (!dry_run) {
    write_yaml(progress_path, migrated);
    if (created_registry) {
      mkdirp(path.dirname(registry_path));
      save_decision_registry(project_root, {
        artifact_role: 'decision_registry',
        generated_at: new Date().toISOString(),
        decisions: [],
      }, { layout });
    }
    append_audit_event(project_root, {
      action: 'migrate_decision_authority',
      actor: 'system',
      ref: progress_path,
      source: MIGRATION_TARGET_VERSION,
      previous_version: current_version,
    });
  }

  return {
    skipped: false,
    previous_version: current_version,
    target_version: MIGRATION_TARGET_VERSION,
    created_decision_registry: created_registry,
    progress: migrated,
  };
}

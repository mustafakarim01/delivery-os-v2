#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DELIVERY_OS_VERSION,
  LEGACY_PHASE_RENUMBER_MAP,
  PHASES,
} from '../governance/phases.mjs';
import { read_yaml, write_yaml } from '../schema/loader.mjs';
import { exists } from '../utils/fs.mjs';
import { append_audit_event } from '../governance/audit.mjs';

export const MIGRATION_TARGET_VERSION = '2.9.0';

function remap_phase_id(phase_id) {
  return LEGACY_PHASE_RENUMBER_MAP[phase_id] || phase_id;
}

export function needs_phase_renumber_migration(progress) {
  const phase_keys = Object.keys(progress?.phases || {});
  return phase_keys.some((phase_id) => LEGACY_PHASE_RENUMBER_MAP[phase_id]);
}

export function migrate_progress_to_2_9_0(progress, { dry_run = false } = {}) {
  const migrated = structuredClone(progress);
  const old_phases = migrated.phases || {};
  const next_phases = {};

  for (const phase_id of PHASES) {
    const legacy_key = Object.entries(LEGACY_PHASE_RENUMBER_MAP)
      .find(([, new_id]) => new_id === phase_id)?.[0];
    if (legacy_key && old_phases[legacy_key]) {
      next_phases[phase_id] = old_phases[legacy_key];
    } else if (old_phases[phase_id]) {
      next_phases[phase_id] = old_phases[phase_id];
    } else {
      next_phases[phase_id] = { status: 'blocked' };
    }
  }

  migrated.phases = next_phases;
  migrated.delivery_os = {
    ...(migrated.delivery_os || {}),
    version: DELIVERY_OS_VERSION,
  };

  if (migrated.project?.current_phase) {
    migrated.project.current_phase = remap_phase_id(migrated.project.current_phase);
  }

  for (const record of migrated.evidence || []) {
    if (record.scope?.phase) {
      record.scope.phase = remap_phase_id(record.scope.phase);
    }
  }

  for (const approval of migrated.approvals || []) {
    if (approval.scope?.type === 'phase' && approval.scope?.ref) {
      approval.scope.ref = remap_phase_id(approval.scope.ref);
    }
  }

  for (const question of migrated.interview?.questions || []) {
    if (question.phase_id) {
      question.phase_id = remap_phase_id(question.phase_id);
    }
  }

  return migrated;
}

export function migrate_project_to_2_9_0(project_root, { dry_run = false } = {}) {
  const progress_path = path.join(project_root, 'docs', 'delivery', 'progress.yaml');
  if (!exists(progress_path)) {
    return { skipped: true, reason: 'missing progress.yaml' };
  }

  const progress = read_yaml(progress_path);
  if (!needs_phase_renumber_migration(progress) && progress?.delivery_os?.version === DELIVERY_OS_VERSION) {
    return { skipped: true, reason: 'already at target version' };
  }

  const migrated = migrate_progress_to_2_9_0(progress, { dry_run });
  if (!dry_run) {
    write_yaml(progress_path, migrated);
    append_audit_event(project_root, {
      action: 'migrate_phase_renumber',
      actor: 'system',
      ref: progress_path,
      source: MIGRATION_TARGET_VERSION,
    });
  }

  return { skipped: false, progress: migrated };
}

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

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

export const MIGRATION_TARGET_VERSION = '2.6.0';

function remap_phase_id(phase_id) {
  return LEGACY_PHASE_RENUMBER_MAP[phase_id] || phase_id;
}

export function needs_phase_renumber_migration(progress) {
  const phase_keys = Object.keys(progress?.phases || {});
  return phase_keys.some((phase_id) => LEGACY_PHASE_RENUMBER_MAP[phase_id]);
}

export function migrate_progress_to_2_6_0(progress, { dry_run = false } = {}) {
  const migrated = structuredClone(progress);
  const old_phases = migrated.phases || {};
  const next_phases = {};

  for (const phase_id of PHASES) {
    if (phase_id === '04_workplace_journey_validation') {
      next_phases[phase_id] = old_phases[phase_id] || { status: 'blocked' };
      continue;
    }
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

  const future_state_approved = next_phases['03_future_state_journeys_features']?.status === 'approved';
  const workplace_status = next_phases['04_workplace_journey_validation']?.status;
  const prototype_not_started = next_phases['05_prototype_planning']?.status === 'blocked';
  if (future_state_approved && prototype_not_started && workplace_status === 'blocked') {
    next_phases['04_workplace_journey_validation'].status = 'in_progress';
    migrated.project.current_phase = '04_workplace_journey_validation';
  }

  return migrated;
}

export function migrate_project_to_2_6_0(project_root, { dry_run = false } = {}) {
  const progress_path = path.join(project_root, 'docs', 'delivery', 'progress.yaml');
  if (!exists(progress_path)) {
    return { skipped: true, reason: 'missing progress.yaml' };
  }

  const progress = read_yaml(progress_path);
  if (!needs_phase_renumber_migration(progress) && progress?.delivery_os?.version === DELIVERY_OS_VERSION) {
    return { skipped: true, reason: 'already at target version' };
  }

  const migrated = migrate_progress_to_2_6_0(progress, { dry_run });
  if (!dry_run) {
    write_yaml(progress_path, migrated);
    append_audit_event(project_root, {
      action: 'migrate_phase_renumber',
      actor: 'system',
      ref: progress_path,
      source: MIGRATION_TARGET_VERSION,
    });

    const discovery_templates = [
      'discovery/existing-systems-map.yaml',
      'discovery/critical-journeys.yaml',
      'discovery/workplace-validation.yaml',
      'discovery/workplace-validation-meeting.md',
    ];
    for (const relative_path of discovery_templates) {
      const source_path = path.join(
        package_root,
        'packages',
        'templates',
        'docs',
        'delivery',
        relative_path,
      );
      const target_path = path.join(project_root, 'docs', 'delivery', relative_path);
      if (exists(source_path) && !exists(target_path)) {
        fs.mkdirSync(path.dirname(target_path), { recursive: true });
        fs.writeFileSync(target_path, fs.readFileSync(source_path, 'utf8'));
      }
    }
  }

  return { skipped: false, progress: migrated };
}

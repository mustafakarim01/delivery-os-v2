import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import YAML from 'yaml';
import { read_yaml, write_yaml } from '../schema/loader.mjs';
import { mkdirp } from '../utils/fs.mjs';
import { append_audit_event } from './audit.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { create_invalidation_record } from './invalidations.mjs';
import { PHASES, LEGACY_PHASE_RENUMBER_MAP } from './phases.mjs';

const DERIVED_PHASES_TO_INVALIDATE = PHASES.filter((phase_id) => phase_id !== '00_project_setup');
const LEGACY_PHASES_TO_INVALIDATE = Object.keys(LEGACY_PHASE_RENUMBER_MAP).filter(
  (phase_id) => phase_id !== '00_project_setup' && !PHASES.includes(phase_id),
);

function sha256_buffer(buffer) {
  return `sha256:${crypto.createHash('sha256').update(buffer).digest('hex')}`;
}

function copy_tree(source_abs, destination_abs, options = {}) {
  if (!fs.existsSync(source_abs)) return [];
  const skip_dir_names = options.skip_dir_names || new Set();
  mkdirp(destination_abs);
  const copied = [];
  for (const entry of fs.readdirSync(source_abs, { withFileTypes: true })) {
    if (entry.isDirectory() && skip_dir_names.has(entry.name)) continue;
    const source_path = path.join(source_abs, entry.name);
    const destination_path = path.join(destination_abs, entry.name);
    if (entry.isSymbolicLink()) continue;
    if (entry.isDirectory()) {
      copied.push(...copy_tree(source_path, destination_path, options));
    } else if (entry.isFile()) {
      fs.copyFileSync(source_path, destination_path);
      copied.push(destination_path);
    }
  }
  return copied;
}

export function build_rebaseline_impact_manifest(project_root, options = {}) {
  const layout = options.layout || detect_layout_from_disk(project_root, options.config ?? null);
  const progress_path = path.join(project_root, layout.progress_rel);
  const progress = fs.existsSync(progress_path) ? read_yaml(progress_path) : null;
  const approved_phases = PHASES.filter((phase_id) => progress?.phases?.[phase_id]?.status === 'approved');
  const journey_ids = Object.keys(progress?.journeys || {});
  const feature_ids = Object.keys(progress?.features || {});
  const evidence_count = (progress?.evidence || []).length;
  const approval_count = (progress?.approvals || []).length;

  return {
    artifact_role: 'rebaseline_impact_manifest',
    generated_at: new Date().toISOString(),
    project_root,
    approved_phases,
    journey_count: journey_ids.length,
    feature_count: feature_ids.length,
    evidence_count,
    approval_count,
    phases_to_invalidate: [...DERIVED_PHASES_TO_INVALIDATE, ...LEGACY_PHASES_TO_INVALIDATE],
    preserve_as_evidence_only: [
      layout.machine_root,
      layout.review_root,
      'app/',
      'resources/',
      'tests/',
      'legacy-systems/',
    ],
    destructive_actions: [
      'invalidate derived phase approvals',
      'reset journey and feature statuses to in_progress',
      'quarantine prior delivery artifacts under audit/immutable/rebaseline',
      'freeze implementation until rebuilt prototype approval',
    ],
  };
}

export function quarantine_delivery_artifacts(project_root, options = {}) {
  const layout = options.layout || detect_layout_from_disk(project_root, options.config ?? null);
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const quarantine_root = layout.is_split
    ? path.join(project_root, 'docs', 'delivery', 'audit', 'immutable', `rebaseline-${timestamp}`)
    : path.join(project_root, layout.delivery_root_abs ? layout.delivery_root_abs : path.join(project_root, 'docs', 'delivery'), 'audit', 'immutable', `rebaseline-${timestamp}`);
  mkdirp(quarantine_root);

  const copied_paths = [];
  const source_dirs = [
    path.join(project_root, layout.machine_root),
    path.join(project_root, layout.review_root),
  ].filter((source_dir) => fs.existsSync(source_dir));

  for (const source_dir of source_dirs) {
    const relative = path.relative(project_root, source_dir);
    const destination = path.join(quarantine_root, relative);
    copied_paths.push(...copy_tree(source_dir, destination, {
      skip_dir_names: new Set(['immutable']),
    }));
  }

  const manifest = build_rebaseline_impact_manifest(project_root, { layout, config: options.config });
  manifest.quarantine_root = path.relative(project_root, quarantine_root);
  manifest.copied_file_count = copied_paths.length;
  const manifest_path = path.join(quarantine_root, 'rebaseline-impact-manifest.yaml');
  fs.writeFileSync(manifest_path, YAML.stringify(manifest));

  return {
    ok: true,
    quarantine_root,
    manifest_path,
    copied_file_count: copied_paths.length,
    manifest,
  };
}

export function apply_full_rebaseline(project_root, {
  actor = 'product_owner',
  reason = 'Product owner requested full re-baseline; prior approvals are untrusted evidence.',
  dry_run = false,
  config = null,
} = {}) {
  const layout = detect_layout_from_disk(project_root, config);
  const progress_path = path.join(project_root, layout.progress_rel);
  if (!fs.existsSync(progress_path)) {
    return { ok: false, error: 'missing progress.yaml' };
  }

  const impact = build_rebaseline_impact_manifest(project_root, { layout, config });
  let quarantine = null;
  if (!dry_run) {
    quarantine = quarantine_delivery_artifacts(project_root, { layout, config });
  }

  const progress = read_yaml(progress_path);
  progress.invalidations = progress.invalidations || [];

  const all_phases_to_invalidate = Object.keys(progress.phases || {}).filter(
    (phase_id) => phase_id !== '00_project_setup',
  );
  impact.phases_to_invalidate = all_phases_to_invalidate;

  const invalidation = create_invalidation_record({
    invalidations: progress.invalidations,
    upstream_artifact: 'product_owner_rebaseline_request',
    affected_scope_type: 'phase',
    affected_scope_refs: all_phases_to_invalidate,
    reason,
  });
  progress.invalidations.push(invalidation);

  for (const phase_id of all_phases_to_invalidate) {
    if (!progress.phases?.[phase_id]) continue;
    if (phase_id === '00_project_setup') continue;
    progress.phases[phase_id] = { status: 'blocked' };
  }
  progress.project = progress.project || {};
  progress.project.current_phase = '00_project_setup';

  for (const journey_id of Object.keys(progress.journeys || {})) {
    progress.journeys[journey_id].status = 'in_progress';
  }
  for (const feature_id of Object.keys(progress.features || {})) {
    progress.features[feature_id].status = 'in_progress';
  }

  if (!dry_run) {
    write_yaml(progress_path, progress);
    append_audit_event(project_root, {
      action: 'rebaseline_full',
      actor,
      ref: invalidation.id,
      reason,
      quarantine_root: quarantine?.quarantine_root || null,
    });
    append_audit_event(project_root, {
      action: 'invalidate_from_phase',
      actor,
      ref: invalidation.id,
      affected_scope: all_phases_to_invalidate,
    });
  }

  return {
    ok: true,
    dry_run,
    impact,
    invalidation_id: invalidation.id,
    quarantine,
    current_phase: progress.project.current_phase,
  };
}

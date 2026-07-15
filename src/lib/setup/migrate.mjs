import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DELIVERY_OS_VERSION } from '../governance/phases.mjs';
import { append_audit_event } from '../governance/audit.mjs';
import { read_yaml, write_yaml } from '../schema/loader.mjs';
import { exists } from '../utils/fs.mjs';

function sha256_file(file_path) {
  return `sha256:${crypto.createHash('sha256').update(fs.readFileSync(file_path)).digest('hex')}`;
}

function sha256_content(content) {
  return `sha256:${crypto.createHash('sha256').update(content).digest('hex')}`;
}

function normalize_iso_timestamp(value) {
  if (!value) return new Date().toISOString();
  if (String(value).includes('T')) return String(value);
  return `${String(value)}T12:00:00.000Z`;
}

const MIGRATION_APPROVAL_ARTIFACT_PATH = 'docs/delivery/approvals/v1-migration-approvals.md';

function migration_approval_artifact_content(phase_ids = []) {
  const rendered_phase_ids = phase_ids.length
    ? phase_ids.map((phase_id) => `- ${phase_id}`).join('\n')
    : '- none';
  return `# Delivery OS v1 migration approvals

This file links approvals that were backfilled while migrating from Delivery OS v1.
Each migrated phase approval references this artifact so validation/audit retains a real on-disk artifact hash.

Migrated phases:
${rendered_phase_ids}
`;
}

function resolve_migration_artifact(project_root, phase_ids, { dry_run = false } = {}) {
  const artifact_path = MIGRATION_APPROVAL_ARTIFACT_PATH;
  const absolute_path = path.join(project_root, artifact_path);
  const artifact_content = migration_approval_artifact_content(phase_ids);
  if (!dry_run) {
    fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
    if (!exists(absolute_path) || !fs.readFileSync(absolute_path, 'utf8').trim()) {
      fs.writeFileSync(absolute_path, artifact_content);
    }
  }
  const artifact_hash = exists(absolute_path)
    ? sha256_file(absolute_path)
    : sha256_content(artifact_content);
  return { artifact_path, artifact_hash };
}

function needs_phase_approval_backfill(progress) {
  return Object.entries(progress.phases || {})
    .filter(([, phase_state]) => phase_state?.status === 'approved' && !phase_state.approval_id)
    .map(([phase_id]) => phase_id);
}

export function backfill_phase_approvals(progress, project_root, { dry_run = false } = {}) {
  const approvals = [...(progress.approvals || [])];
  let approval_number = approvals.length + 1;
  const pending_phase_ids = needs_phase_approval_backfill(progress);
  if (!pending_phase_ids.length) {
    progress.approvals = approvals;
    return progress;
  }
  const { artifact_path, artifact_hash } = resolve_migration_artifact(project_root, pending_phase_ids, { dry_run });

  for (const [phase_id, phase] of Object.entries(progress.phases || {})) {
    if (phase.status !== 'approved' || phase.approval_id) continue;

    const approval_id = `APR-${String(approval_number).padStart(3, '0')}`;
    approval_number += 1;

    const approval = {
      id: approval_id,
      scope: { type: 'phase', ref: phase_id },
      decision: 'approved',
      actor: phase.approved_by || 'product_owner',
      actor_role: 'product_owner',
      approval_source: 'v1_migration',
      approved_at: normalize_iso_timestamp(phase.approved_at),
      artifacts: [{ path: artifact_path, hash: artifact_hash }],
    };
    approvals.push(approval);

    phase.approval_id = approval_id;
    delete phase.hash;
    append_audit_event(project_root, {
      action: 'approve',
      actor: approval.actor,
      ref: approval.id,
      phase_id,
      source: 'v1_migration',
    });
  }

  progress.approvals = approvals;
  return progress;
}

export function migrate_progress_v2(project_root, { dry_run = false } = {}) {
  const progress_path = path.join(project_root, 'docs', 'delivery', 'progress.yaml');
  if (!exists(progress_path)) {
    throw new Error('missing docs/delivery/progress.yaml; cannot migrate');
  }

  const progress = read_yaml(progress_path);
  if (Number(progress.version) >= 2 && progress.delivery_os?.version) {
    return { skipped: true, reason: 'already v2' };
  }

  const migrated = {
    version: 2,
    delivery_os: {
      version: DELIVERY_OS_VERSION,
      source: 'local',
    },
    project: {
      name: progress.project?.name || path.basename(project_root),
      current_phase: progress.project?.current_phase || '00_project_setup',
      adapter_locked: false,
    },
    phases: progress.phases || {},
    journeys: progress.journeys || {},
    features: progress.features || {},
    interview: progress.interview || {
      status: 'not_started',
      domains: [],
      questions: [],
    },
    artifacts: progress.artifacts || {},
    approvals: progress.approvals || [],
    evidence: progress.evidence || [],
    invalidations: progress.invalidations || [],
    reviews: progress.reviews || [],
    issues: progress.issues || {},
    education: progress.education || {},
    technical_debt: progress.technical_debt || [],
  };

  backfill_phase_approvals(migrated, project_root, { dry_run });

  const registry_path = path.join(project_root, 'docs', 'delivery', 'registry.yaml');
  const registry = exists(registry_path)
    ? read_yaml(registry_path)
    : { journeys: {}, features: {} };
  registry.version = 2;

  if (!dry_run) {
    write_yaml(progress_path, migrated);
    write_yaml(registry_path, registry);
    append_audit_event(project_root, {
      action: 'setup_migrate',
      actor: 'system',
      ref: 'progress.yaml',
      source: 'v1_migration',
    });
  }

  return { skipped: false, progress: migrated, registry };
}

export function archive_v1_assets(project_root, { dry_run = false } = {}) {
  const archive_stamp = 'delivery-v1-2026-07-09';
  const actions = [];

  const script_path = path.join(project_root, 'scripts', 'delivery-os.mjs');
  if (exists(script_path)) {
    const content = fs.readFileSync(script_path, 'utf8');
    if (!content.includes('@delivery-os/managed')) {
      const target = path.join(project_root, 'scripts', '_legacy-delivery-os-v1.mjs');
      actions.push({ action: 'archive_script', from: script_path, to: target });
      if (!dry_run) fs.renameSync(script_path, target);
    }
  }

  const skills_root = path.join(project_root, '.cursor', 'skills');
  const skills_archive = path.join(project_root, '.cursor', 'skills-archive', archive_stamp);
  if (exists(skills_root)) {
    for (const entry of fs.readdirSync(skills_root)) {
      if (!entry.startsWith('delivery-')) continue;
      const from = path.join(skills_root, entry);
      const to = path.join(skills_archive, entry);
      actions.push({ action: 'archive_skill', from, to });
      if (!dry_run) {
        fs.mkdirSync(skills_archive, { recursive: true });
        fs.renameSync(from, to);
      }
    }
  }

  const rules_root = path.join(project_root, '.cursor', 'rules');
  const rules_archive = path.join(project_root, '.cursor', 'rules-archive', archive_stamp);
  if (exists(rules_root)) {
    for (const entry of fs.readdirSync(rules_root)) {
      if (
        !entry.startsWith('delivery-')
        && entry !== 'implementation-quality.mdc'
        && entry !== 'ui-review.mdc'
      ) continue;
      const from = path.join(rules_root, entry);
      const to = path.join(rules_archive, entry);
      actions.push({ action: 'archive_rule', from, to });
      if (!dry_run) {
        fs.mkdirSync(rules_archive, { recursive: true });
        fs.renameSync(from, to);
      }
    }
  }

  return { actions };
}

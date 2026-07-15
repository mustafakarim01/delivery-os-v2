#!/usr/bin/env node
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { parse as parse_yaml, stringify as stringify_yaml } from 'yaml';

function sha256_file(file_path) {
  return `sha256:${crypto.createHash('sha256').update(fs.readFileSync(file_path)).digest('hex')}`;
}

function append_audit_event(project_root, event) {
  const log_path = path.join(project_root, 'docs', 'delivery', 'audit', 'events.jsonl');
  fs.mkdirSync(path.dirname(log_path), { recursive: true });
  const record = {
    id: `AUD-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    timestamp: new Date().toISOString(),
    ...event,
  };
  fs.appendFileSync(log_path, `${JSON.stringify(record)}\n`);
  return record;
}

const project_root = path.resolve(process.argv[2] || process.cwd());
const progress_path = path.join(project_root, 'docs', 'delivery', 'progress.yaml');
const progress = parse_yaml(fs.readFileSync(progress_path, 'utf8'));
const artifact_path = 'docs/delivery/README.md';
const artifact_hash = fs.existsSync(path.join(project_root, artifact_path))
  ? sha256_file(path.join(project_root, artifact_path))
  : `sha256:${'0'.repeat(64)}`;

const approvals = [...(progress.approvals || [])];
let approval_number = approvals.length + 1;
let changed = false;

for (const [phase_id, phase] of Object.entries(progress.phases || {})) {
  if (phase.status !== 'approved') continue;

  let approval = approvals.find((item) => item.id === phase.approval_id);
  if (!approval) {
    const approval_id = `APR-${String(approval_number).padStart(3, '0')}`;
    approval_number += 1;
    approval = {
      id: approval_id,
      scope: { type: 'phase', ref: phase_id },
      decision: 'approved',
      actor: phase.approved_by || 'product_owner',
      actor_role: 'product_owner',
      approval_source: 'v1_migration',
      approved_at: String(phase.approved_at || '2026-07-09').includes('T')
        ? phase.approved_at
        : `${phase.approved_at || '2026-07-09'}T12:00:00.000Z`,
      artifacts: [{ path: artifact_path, hash: artifact_hash }],
    };
    approvals.push(approval);
    phase.approval_id = approval.id;
    changed = true;
  } else {
    approval.artifacts = [{ path: artifact_path, hash: artifact_hash }];
    changed = true;
  }

  delete phase.hash;
  append_audit_event(project_root, {
    action: 'approve',
    actor: approval.actor,
    ref: approval.id,
    phase_id,
    source: 'v1_migration',
  });
}

if (changed) {
  progress.approvals = approvals;
  fs.writeFileSync(progress_path, stringify_yaml(progress));
}

console.log(`backfilled approvals in ${path.basename(project_root)}`);

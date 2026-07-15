#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { create_evidence_record } from '../src/lib/governance/evidence.mjs';
import { detect_layout_from_disk } from '../src/lib/governance/delivery_layout.mjs';

const repo_root = path.resolve(process.argv[2]);
const config_path = path.join(repo_root, 'delivery.config.yaml');
const config = fs.existsSync(config_path) ? YAML.parse(fs.readFileSync(config_path, 'utf8')) : null;
const layout = detect_layout_from_disk(repo_root, config);
const progress_path = layout.progress_abs();
const progress = YAML.parse(fs.readFileSync(progress_path, 'utf8'));

function dedupe_path_records(records, target_path) {
  const matches = records.filter((record) => record.path === target_path)
    .sort((a, b) => String(b.captured_at).localeCompare(String(a.captured_at)));
  if (matches.length <= 1) return records;
  const keep_id = matches[0].id;
  return records.filter((record) => record.path !== target_path || record.id === keep_id);
}

progress.evidence = dedupe_path_records(progress.evidence, layout.future_state_spec_rel);

for (const record of progress.evidence) {
  const absolute = path.join(repo_root, record.path);
  if (!fs.existsSync(absolute)) continue;
  const refreshed = create_evidence_record({
    evidence_records: [],
    type: record.type,
    file_path: record.path,
    root_path: repo_root,
    scope: record.scope,
    adapter: record.adapter,
  });
  record.hash = refreshed.hash;
}

for (const approval of progress.approvals || []) {
  for (const artifact of approval.artifacts || []) {
    const absolute = path.join(repo_root, artifact.path);
    if (!fs.existsSync(absolute)) continue;
    const refreshed = create_evidence_record({
      evidence_records: [],
      type: 'approval_file',
      file_path: artifact.path,
      root_path: repo_root,
      scope: {},
      adapter: 'approval_files',
    });
    artifact.hash = refreshed.hash;
  }
}

fs.writeFileSync(progress_path, YAML.stringify(progress));
console.log('refreshed evidence and approval hashes');

#!/usr/bin/env node
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

const root_path = process.cwd();
const sources_root = path.join(root_path, 'packages', 'official-docs', 'sources');
const manifest_path = path.join(root_path, 'packages', 'official-docs', 'MANIFEST.yaml');
const report_path = path.join(
  root_path,
  'docs',
  'delivery',
  'architecture',
  'v3',
  'authority-collision-quarantine.json',
);
const apply_changes = process.argv.includes('--apply');

function list_files(directory_path) {
  if (!fs.existsSync(directory_path)) return [];
  return fs.readdirSync(directory_path)
    .sort()
    .flatMap((name) => {
      const file_path = path.join(directory_path, name);
      return fs.lstatSync(file_path).isDirectory() ? list_files(file_path) : [file_path];
    });
}

function parse_frontmatter(file_path) {
  const content = fs.readFileSync(file_path, 'utf8');
  const match = content.match(/^---\n([\s\S]*?)\n---\n/);
  return match ? YAML.parse(match[1]) : null;
}

function manifest_cache_paths(manifest) {
  const result = new Set();
  for (const tier of Object.values(manifest.tiers || {})) {
    for (const source of tier.sources || []) {
      if (source.cache_path) result.add(source.cache_path);
    }
  }
  return result;
}

function sha256(file_path) {
  return `sha256:${crypto.createHash('sha256').update(fs.readFileSync(file_path)).digest('hex')}`;
}

function canonical_score(entry, explicit_paths) {
  const explicit = explicit_paths.has(entry.relative_path) ? 1_000_000_000_000_000 : 0;
  const stable_suffix = /-[a-f0-9]{12}\.mdx?$/.test(entry.relative_path) ? 1_000_000_000_000 : 0;
  const fetched_at = Date.parse(entry.frontmatter.fetched_at || '') || 0;
  return explicit + stable_suffix + fetched_at;
}

const manifest = YAML.parse(fs.readFileSync(manifest_path, 'utf8'));
const explicit_paths = manifest_cache_paths(manifest);
const entries = list_files(sources_root)
  .filter((file_path) => /\.(md|mdx)$/i.test(file_path))
  .map((file_path) => ({
    file_path,
    relative_path: path.relative(root_path, file_path),
    frontmatter: parse_frontmatter(file_path),
  }))
  .filter((entry) => entry.frontmatter?.source_url);
const groups = new Map();

for (const entry of entries) {
  const group = groups.get(entry.frontmatter.source_url) || [];
  group.push(entry);
  groups.set(entry.frontmatter.source_url, group);
}

const quarantined = [];
for (const [canonical_url, group] of groups.entries()) {
  if (group.length < 2) continue;
  const ordered = [...group].sort(
    (left, right) => canonical_score(right, explicit_paths) - canonical_score(left, explicit_paths),
  );
  const [retained, ...duplicates] = ordered;
  for (const duplicate of duplicates) {
    quarantined.push({
      canonical_url,
      retained_path: retained.relative_path,
      removed_path: duplicate.relative_path,
      removed_sha256: sha256(duplicate.file_path),
      recovery_archive: '../delivery-os-v2-baselines/2026-07-19-pre-v3-reset/official-docs-untrusted-history.tar.gz',
    });
    if (apply_changes) fs.rmSync(duplicate.file_path);
  }
}

const report = {
  schema_version: 1,
  generated_at: new Date().toISOString(),
  applied: apply_changes,
  duplicate_count: quarantined.length,
  quarantined,
};
fs.mkdirSync(path.dirname(report_path), { recursive: true });
fs.writeFileSync(report_path, `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify({
  report_path,
  applied: apply_changes,
  duplicate_count: quarantined.length,
}, null, 2));

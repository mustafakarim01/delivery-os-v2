#!/usr/bin/env node
/**
 * Remediate documentation-first compliance for a Delivery OS project repo.
 * Usage: node scripts/remediate-documentation-first.mjs <repo-path> [--dry-run]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import YAML from 'yaml';
import { migrate_review_layout } from '../src/lib/governance/migrate_review_layout.mjs';
import { sync_review_official_docs } from '../src/lib/governance/official_doc_refs_review.mjs';
import { is_docs_root_only_url } from '../src/lib/governance/official_doc_refs.mjs';
import { create_evidence_record } from '../src/lib/governance/evidence.mjs';
import {
  journey_directory_name,
  feature_directory_name,
} from '../src/lib/governance/registry.mjs';
import { create_empty_interview_state } from '../src/lib/governance/interview.mjs';

const toolkit_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const templates_root = path.join(toolkit_root, 'packages', 'templates', 'docs', 'delivery');

function read_text(file_path) {
  return fs.readFileSync(file_path, 'utf8');
}

function write_text(file_path, content, dry_run) {
  if (dry_run) return;
  fs.mkdirSync(path.dirname(file_path), { recursive: true });
  fs.writeFileSync(file_path, content);
}

function copy_template_if_missing(relative_path, delivery_dir, dry_run) {
  const source = path.join(templates_root, relative_path);
  const target = path.join(delivery_dir, relative_path);
  if (!fs.existsSync(source) || fs.existsSync(target)) return false;
  write_text(target, read_text(source), dry_run);
  return true;
}

function run_delivery_os(repo_root, args, dry_run) {
  if (dry_run) return { status: 0, stdout: '', stderr: '' };
  const cli = path.join(toolkit_root, 'src', 'cli', 'delivery-os.mjs');
  const result = spawnSync(process.execPath, [cli, ...args], {
    cwd: repo_root,
    encoding: 'utf8',
    env: { ...process.env, DELIVERY_OS_TOOLKIT_ROOT: toolkit_root },
  });
  return result;
}

function now_iso() {
  return new Date().toISOString();
}

function list_dirs(root, pattern) {
  if (!fs.existsSync(root)) return [];
  return fs.readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && pattern.test(entry.name))
    .map((entry) => path.join(root, entry.name));
}

function parse_numbered_steps(markdown) {
  const section_match = markdown.match(/##\s+\d+\.\s+Happy Path[^\n]*\n([\s\S]*?)(?=\n##\s|\n*$)/i);
  if (!section_match) return [];
  const body = section_match[1];
  const steps = [];
  for (const line of body.split('\n')) {
    const match = line.match(/^\s*\d+\.\s+(.+)$/);
    if (match) steps.push(match[1].trim());
  }
  return steps;
}

function parse_alternate_rows(markdown) {
  const section_match = markdown.match(/##\s+\d+\.\s+Alternate Paths[^\n]*\n([\s\S]*?)(?=\n##\s|\n*$)/i);
  if (!section_match) return [];
  const rows = [];
  for (const line of section_match[1].split('\n')) {
    const match = line.match(/^\|\s*([^|]+)\|\s*([^|]+)\|/);
    if (!match || match[1].includes('---') || match[1].includes('Condition')) continue;
    rows.push({ condition: match[1].trim(), path: match[2].trim() });
  }
  return rows;
}

function tokenize(text) {
  return text.toLowerCase().split(/[^a-z0-9]+/).filter((token) => token.length > 2);
}

function match_features_for_step(description, feature_ids, registry) {
  if (feature_ids.length === 1) return feature_ids;
  const desc_tokens = new Set(tokenize(description));
  const scored = feature_ids.map((feature_id) => {
    const title = registry.features[feature_id]?.title || feature_id;
    const title_tokens = tokenize(title);
    const score = title_tokens.filter((token) => desc_tokens.has(token)).length;
    return { feature_id, score, title };
  }).filter((item) => item.score > 0).sort((a, b) => b.score - a.score);

  if (scored.length) return scored.map((item) => item.feature_id);

  const desc_lower = description.toLowerCase();
  const keyword_map = [
    { keys: ['intake', 'inquiry', 'lead', 'webhook', 'outlook', 'channel', 'contact', 'qualify'], features: ['Feature-005'] },
    { keys: ['schedule', 'calendar', 'visit', 'appointment', 'event'], features: ['Feature-002', 'Feature-001'] },
    { keys: ['handoff', 'case', 'customer', 'ordrestyring'], features: ['Feature-001', 'Feature-007', 'Feature-008'] },
    { keys: ['field', 'technician', 'mobile', 'sync', 'complete', 'udfoert', 'email', 'sms'], features: ['Feature-003'] },
    { keys: ['parts', 'awaiting', 'pause', 'return'], features: ['Feature-006', 'Feature-017'] },
    { keys: ['billing', 'invoice', 'sks', 'draft', 'approval'], features: ['Feature-013', 'Feature-014', 'Feature-004'] },
    { keys: ['offer', 'kalkia', 'reference'], features: ['Feature-009', 'Feature-010', 'Feature-011'] },
    { keys: ['warranty', 'garanti', 'follow-up'], features: ['Feature-015'] },
    { keys: ['material'], features: ['Feature-016'] },
  ];

  const matched = new Set();
  for (const rule of keyword_map) {
    if (rule.keys.some((key) => desc_lower.includes(key))) {
      for (const feature_id of rule.features) {
        if (feature_ids.includes(feature_id)) matched.add(feature_id);
      }
    }
  }
  if (matched.size) return [...matched];

  return [feature_ids[0]];
}

function standards_list(standards_snapshot) {
  const standards = standards_snapshot?.standards;
  return Array.isArray(standards) ? standards : [];
}

function default_official_doc_refs() {
  return [{
    source_type: 'official_docs',
    source_url: 'https://laravel.com/docs',
    standard_id: 'std-laravel-routing-authorization',
    retrieved_on: new Date().toISOString().slice(0, 10),
    implementation_rule: 'Routes, controllers, policies, and form requests must enforce documented authorization and validation behavior.',
  }];
}

function standards_for_journey(standards_snapshot, journey_id) {
  const refs = [];
  for (const standard of standards_list(standards_snapshot)) {
    const scope = standard.impacted_scope || [];
    if (!scope.includes(journey_id) && !scope.includes('all')) continue;
    if (standard.standard_id === 'std-laravel-13') continue;
    if (is_docs_root_only_url(standard.source_url)) continue;
    refs.push({
      topic: standard.topic,
      source_type: standard.source_type || 'official_docs',
      source_url: standard.source_url,
      standard_id: standard.standard_id,
      retrieved_on: standard.retrieved_on,
      implementation_rule: standard.implementation_rule,
    });
  }
  if (refs.length) return refs;
  const fallback = standards_list(standards_snapshot)
    .filter((standard) => standard.standard_id !== 'std-laravel-13' && !is_docs_root_only_url(standard.source_url))
    .slice(0, 1)
    .map((standard) => ({
      topic: standard.topic,
      source_type: standard.source_type || 'official_docs',
      source_url: standard.source_url,
      standard_id: standard.standard_id,
      retrieved_on: standard.retrieved_on,
      implementation_rule: standard.implementation_rule,
    }));
  return fallback.length ? fallback : default_official_doc_refs();
}

function load_future_state_feature_refs(repo_root, feature_id) {
  const spec_candidates = [
    path.join(repo_root, 'docs/delivery/machine/future-state/future-state-spec.yaml'),
    path.join(repo_root, 'docs/delivery/future-state/future-state-spec.yaml'),
  ];
  const spec_path = spec_candidates.find((candidate) => fs.existsSync(candidate));
  if (!spec_path) return null;
  try {
    const spec = YAML.parse(read_text(spec_path));
    const feature_spec = (spec.feature_specs || []).find((row) => row.feature_id === feature_id);
    if (!Array.isArray(feature_spec?.official_doc_refs) || !feature_spec.official_doc_refs.length) {
      return null;
    }
    return feature_spec.official_doc_refs
      .filter((ref) => !is_docs_root_only_url(ref.source_url))
      .map((ref) => ({ ...ref }));
  } catch {
    return null;
  }
}

function official_refs_for_feature(repo_root, standards_snapshot, feature_id, journey_id) {
  const from_future_state = load_future_state_feature_refs(repo_root, feature_id);
  if (from_future_state?.length) return from_future_state;

  const refs = [];
  for (const standard of standards_list(standards_snapshot)) {
    if (standard.standard_id === 'std-laravel-13') continue;
    const scope = standard.impacted_scope || [];
    if (!scope.includes(feature_id) && !scope.includes(journey_id) && !scope.includes('all')) continue;
    if (is_docs_root_only_url(standard.source_url)) continue;
    refs.push({
      topic: standard.topic,
      source_type: standard.source_type || 'official_docs',
      source_url: standard.source_url,
      standard_id: standard.standard_id,
      retrieved_on: standard.retrieved_on,
      implementation_rule: standard.implementation_rule,
    });
  }
  if (refs.length) return refs;
  return standards_for_journey(standards_snapshot, journey_id);
}

function ensure_standards_snapshot(delivery_dir, dry_run, report) {
  const standards_path = path.join(delivery_dir, 'research', 'standards-snapshot.yaml');
  if (!fs.existsSync(standards_path)) {
    copy_template_if_missing('research/standards-snapshot.yaml', delivery_dir, dry_run);
    if (fs.existsSync(standards_path)) {
      report.files_created.push('docs/delivery/research/standards-snapshot.yaml');
    }
  }
  if (!fs.existsSync(standards_path)) {
    const minimal = {
      artifact_role: 'research_standards_snapshot',
      phase_id: '02_research_and_standards',
      generated_at: now_iso(),
      standards: default_official_doc_refs().map((ref) => ({
        standard_id: ref.standard_id,
        topic: 'Laravel routing and authorization',
        source_type: ref.source_type,
        source_url: ref.source_url,
        retrieved_on: ref.retrieved_on,
        implementation_rule: ref.implementation_rule,
        impacted_scope: ['all'],
      })),
    };
    write_text(standards_path, YAML.stringify(minimal), dry_run);
    report.files_created.push('docs/delivery/research/standards-snapshot.yaml');
  }
  const snapshot = YAML.parse(read_text(standards_path));
  if (!standards_list(snapshot).length) {
    snapshot.standards = default_official_doc_refs().map((ref) => ({
      standard_id: ref.standard_id,
      topic: 'Laravel routing and authorization',
      source_type: ref.source_type,
      source_url: ref.source_url,
      retrieved_on: ref.retrieved_on,
      implementation_rule: ref.implementation_rule,
      impacted_scope: ['all'],
    }));
    write_text(standards_path, YAML.stringify(snapshot), dry_run);
  }
  return YAML.parse(read_text(standards_path));
}

function build_feature_summary(feature_id, title, spec_markdown) {
  const ac_lines = spec_markdown.split('\n')
    .filter((line) => /AC[-:]/i.test(line) || /^-\s+AC/i.test(line))
    .slice(0, 5);
  const ac_block = ac_lines.length
    ? ac_lines.join('\n')
    : `- See internal feature spec for acceptance criteria.`;
  return `> Audience: review

# ${feature_id}: ${title}

## Summary

${title} as documented in the parent journey future-state specification.

## Business rules (plain language)

- Behavior must match the registered feature spec and parent journey acceptance criteria.
- Official documentation citations are listed in [official-doc-refs.md](./official-doc-refs.md).

## Acceptance criteria

${ac_block}

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative citations and source links.
`;
}

function ensure_audience_badge(content, audience) {
  if (content.includes('> Audience:')) return content;
  return `> Audience: ${audience}\n\n${content}`;
}

function remap_layout_path(repo_root, relative_path) {
  const absolute = path.join(repo_root, relative_path);
  if (fs.existsSync(absolute)) return relative_path;

  const replacements = [
    [/^(docs\/delivery\/journeys\/[^/]+)\/future-state\.md$/, '$1/internal/journey-spec.md'],
    [/^(docs\/delivery\/journeys\/[^/]+)\/visual-flow\.mmd$/, '$1/internal/visual-flow.mmd'],
    [/^(docs\/delivery\/journeys\/[^/]+)\/walkthrough-source\.yaml$/, '$1/internal/walkthrough-source.yaml'],
    [/^(docs\/delivery\/journeys\/[^/]+)\/client-pdf-source\.yaml$/, '$1/internal/client-pdf-source.yaml'],
    [/^(docs\/delivery\/journeys\/[^/]+)\/journey-client\.da\.md$/, '$1/review/journey-client.da.md'],
    [/^(docs\/delivery\/journeys\/[^/]+)\/client-brief\.pdf$/, '$1/review/client-brief.pdf'],
    [/^(docs\/delivery\/features\/[^/]+)\/future-state\.md$/, '$1/internal/feature-spec.md'],
  ];

  for (const [pattern, replacement] of replacements) {
    const candidate = relative_path.replace(pattern, replacement);
    if (candidate !== relative_path && fs.existsSync(path.join(repo_root, candidate))) {
      return candidate;
    }
  }
  return relative_path;
}

function patch_manifest_internal_refs(repo_root, manifest_path, dry_run) {
  if (!fs.existsSync(manifest_path)) return;
  let content = read_text(manifest_path);
  const updated = content.replace(
    /docs\/delivery\/journeys\/([^/\n]+)\/future-state\.md/g,
    'docs/delivery/journeys/$1/internal/journey-spec.md',
  );
  if (updated !== content) {
    write_text(manifest_path, updated, dry_run);
  }
}

function patch_progress_evidence_paths(repo_root, delivery_dir, dry_run, report) {
  const progress_path = path.join(delivery_dir, 'progress.yaml');
  if (!fs.existsSync(progress_path)) return;
  const progress = YAML.parse(read_text(progress_path));
  const seen_journey_artifacts = new Map();
  const kept_records = [];

  for (const record of progress.evidence || []) {
    const remapped_path = remap_layout_path(repo_root, record.path);
    if (remapped_path !== record.path && fs.existsSync(path.join(repo_root, remapped_path))) {
      record.path = remapped_path;
      const refreshed = create_evidence_record({
        evidence_records: [],
        type: record.type,
        file_path: record.path,
        root_path: repo_root,
        scope: record.scope,
        adapter: record.adapter,
      });
      record.hash = refreshed.hash;
      report.files_created.push(`patched evidence path ${record.id} -> ${record.path}`);
    }

    if (record.scope?.binary_source_manifest_path) {
      const remapped_manifest = remap_layout_path(repo_root, record.scope.binary_source_manifest_path);
      if (remapped_manifest !== record.scope.binary_source_manifest_path) {
        record.scope.binary_source_manifest_path = remapped_manifest;
        patch_manifest_internal_refs(repo_root, path.join(repo_root, remapped_manifest), dry_run);
      }
    }

    const journey_id = record.scope?.journey_id;
    const artifact_key = journey_id ? `${journey_id}:${record.type}` : null;
    if (artifact_key) {
      const existing = seen_journey_artifacts.get(artifact_key);
      const prefer_current = record.path.includes('/internal/') || record.path.includes('/review/');
      if (!existing) {
        seen_journey_artifacts.set(artifact_key, record);
        kept_records.push(record);
      } else {
        const existing_prefers_internal = existing.path.includes('/internal/') || existing.path.includes('/review/');
        if (prefer_current && !existing_prefers_internal) {
          const idx = kept_records.indexOf(existing);
          if (idx >= 0) kept_records[idx] = record;
          seen_journey_artifacts.set(artifact_key, record);
        }
      }
      continue;
    }

    if (fs.existsSync(path.join(repo_root, record.path))) {
      const refreshed = create_evidence_record({
        evidence_records: [],
        type: record.type,
        file_path: record.path,
        root_path: repo_root,
        scope: record.scope,
        adapter: record.adapter,
      });
      if (record.hash !== refreshed.hash) {
        record.hash = refreshed.hash;
      }
    }
    kept_records.push(record);
  }

  progress.evidence = kept_records;

  for (const record of progress.evidence) {
    if (!fs.existsSync(path.join(repo_root, record.path))) continue;
    const refreshed = create_evidence_record({
      evidence_records: [],
      type: record.type,
      file_path: record.path,
      root_path: repo_root,
      scope: record.scope,
      adapter: record.adapter,
    });
    if (record.hash !== refreshed.hash) record.hash = refreshed.hash;
  }

  for (const approval of progress.approvals || []) {
    for (const artifact of approval.artifacts || []) {
      const remapped = remap_layout_path(repo_root, artifact.path);
      if (remapped !== artifact.path && fs.existsSync(path.join(repo_root, remapped))) {
        artifact.path = remapped;
      }
      if (fs.existsSync(path.join(repo_root, artifact.path))) {
        const refreshed = create_evidence_record({
          evidence_records: [],
          type: 'approval_file',
          file_path: artifact.path,
          root_path: repo_root,
          scope: { artifact_role: artifact.artifact_role },
          adapter: 'approvals',
        });
        artifact.hash = refreshed.hash;
      }
    }
  }

  const journeys_root = path.join(delivery_dir, 'journeys');
  for (const journey_dir of list_dirs(journeys_root, /^Journey-/)) {
    for (const manifest_name of ['walkthrough-source.yaml', 'client-pdf-source.yaml']) {
      patch_manifest_internal_refs(repo_root, path.join(journey_dir, 'internal', manifest_name), dry_run);
    }
  }

  if (!dry_run) {
    write_text(progress_path, YAML.stringify(progress), false);
    report.commands_run.push('patched progress.yaml evidence paths');
  }
}

function ensure_audit_dir(delivery_dir, dry_run, report) {
  const audit_dir = path.join(delivery_dir, 'audit');
  const events_path = path.join(audit_dir, 'events.jsonl');
  if (!fs.existsSync(events_path)) {
    if (!dry_run) fs.mkdirSync(audit_dir, { recursive: true });
    write_text(events_path, '', dry_run);
    report.files_created.push('docs/delivery/audit/events.jsonl');
  }
}

function ensure_progress_schema(repo_root, delivery_dir, dry_run, report) {
  const progress_path = path.join(delivery_dir, 'progress.yaml');
  if (!fs.existsSync(progress_path)) {
    run_delivery_os(repo_root, ['init'], dry_run);
    report.commands_run.push('delivery-os init');
    return;
  }
  const progress = YAML.parse(read_text(progress_path));
  let changed = false;
  if (progress.version !== 2) {
    progress.version = 2;
    changed = true;
  }
  if (!progress.interview) {
    progress.interview = create_empty_interview_state();
    changed = true;
  }
  if (!Array.isArray(progress.approvals)) {
    progress.approvals = [];
    changed = true;
  }
  if (!progress.app_surfaces) {
    progress.app_surfaces = { records: [] };
    changed = true;
  }
  if (!dry_run && changed) {
    write_text(progress_path, YAML.stringify(progress), false);
    report.commands_run.push('upgraded progress.yaml schema');
  }
}

function rename_registry_directories(repo_root, delivery_dir, registry, dry_run, report) {
  const journeys_root = path.join(delivery_dir, 'journeys');
  const features_root = path.join(delivery_dir, 'features');

  for (const [journey_id, journey] of Object.entries(registry.journeys || {})) {
    const expected = journey_directory_name(journey_id, journey.title);
    const current = path.join(journeys_root, journey_id);
    const target = path.join(journeys_root, expected);
    if (fs.existsSync(current) && !fs.existsSync(target) && current !== target) {
      if (!dry_run) fs.renameSync(current, target);
      report.files_moved.push({
        from: path.relative(repo_root, current),
        to: path.relative(repo_root, target),
      });
    }
  }

  for (const [feature_id, feature] of Object.entries(registry.features || {})) {
    const expected = feature_directory_name(feature_id, feature.title);
    const current = path.join(features_root, feature_id);
    const target = path.join(features_root, expected);
    if (fs.existsSync(current) && !fs.existsSync(target) && current !== target) {
      if (!dry_run) fs.renameSync(current, target);
      report.files_moved.push({
        from: path.relative(repo_root, current),
        to: path.relative(repo_root, target),
      });
    }
  }
}

function populate_review_index(delivery_dir, registry, dry_run) {
  const journey_rows = Object.entries(registry.journeys || {}).map(([journey_id, journey]) => {
    const slug_dir = list_dirs(path.join(delivery_dir, 'journeys'), new RegExp(`^${journey_id}`))[0];
    const rel = slug_dir ? path.relative(delivery_dir, slug_dir).replace(/\\/g, '/') : `journeys/${journey_id}`;
    return `| ${journey_id} — ${journey.title} | \`${rel}/review/\` |`;
  }).join('\n');

  const feature_rows = Object.entries(registry.features || {}).map(([feature_id, feature]) => {
    const slug_dir = list_dirs(path.join(delivery_dir, 'features'), new RegExp(`^${feature_id}`))[0];
    const rel = slug_dir ? path.relative(delivery_dir, slug_dir).replace(/\\/g, '/') : `features/${feature_id}`;
    return `| ${feature_id} — ${feature.title} | \`${rel}/review/feature-summary.md\` |`;
  }).join('\n');

  const content = `# Review Index

> Audience: review

Open this file first. It lists every human-review artifact under \`docs/delivery/\`.

## Policy

Read [documentation-first-policy.md](documentation-first-policy.md) before reviewing or approving delivery work.

## Journeys

| Journey | Review files |
|---------|--------------|
${journey_rows || '| _None registered_ | — |'}

## Features

| Feature | Review files |
|---------|--------------|
${feature_rows || '| _None registered_ | — |'}

## Approvals and handoff

- \`approvals/\` — formal signoff documents
- \`handoff/\` — client handoff package

## Not for review (AI / machine only)

Do not review these directly unless debugging governance:

- \`progress.yaml\`, \`registry.yaml\`, \`audit/events.jsonl\`
- \`journeys/*/internal/\`, \`features/*/internal/\`
- \`future-state/future-state-spec.yaml\`, \`implementation/implementation-trace.yaml\`
- \`.cursor/skills/\`, \`.cursor/rules/\`
`;
  write_text(path.join(delivery_dir, 'REVIEW-INDEX.md'), content, dry_run);
}

function ensure_feature_artifacts(repo_root, delivery_dir, registry, standards_snapshot, dry_run, report) {
  const features_root = path.join(delivery_dir, 'features');
  for (const feature_id of Object.keys(registry.features || {})) {
    const feature = registry.features[feature_id];
    const feature_dir = list_dirs(features_root, new RegExp(`^${feature_id}`))[0];
    if (!feature_dir) continue;

    const review_dir = path.join(feature_dir, 'review');
    const internal_dir = path.join(feature_dir, 'internal');
    if (!dry_run) {
      fs.mkdirSync(review_dir, { recursive: true });
      fs.mkdirSync(internal_dir, { recursive: true });
    }

    const source_spec = [
      path.join(feature_dir, 'future-state.md'),
      path.join(internal_dir, 'feature-spec.md'),
    ].find((candidate) => fs.existsSync(candidate));

    let spec_markdown = source_spec ? read_text(source_spec) : `# ${feature_id}\n\n${feature.title}\n`;
    spec_markdown = ensure_audience_badge(spec_markdown, 'internal (AI/machine)');
    const spec_path = path.join(internal_dir, 'feature-spec.md');
    if (!fs.existsSync(spec_path)) {
      write_text(spec_path, spec_markdown, dry_run);
      report.files_created.push(path.relative(repo_root, spec_path));
    }

    const refs_path = path.join(internal_dir, 'official-doc-refs.yaml');
    if (!fs.existsSync(refs_path)) {
      const refs_yaml = {
        artifact_role: 'feature_official_doc_refs',
        feature_id,
        journey_id: feature.journey_id,
        updated_at: now_iso(),
        official_doc_refs: official_refs_for_feature(repo_root, standards_snapshot, feature_id, feature.journey_id),
      };
      write_text(refs_path, YAML.stringify(refs_yaml), dry_run);
      report.files_created.push(path.relative(repo_root, refs_path));
    }

    const summary_path = path.join(review_dir, 'feature-summary.md');
    if (!fs.existsSync(summary_path)) {
      write_text(summary_path, build_feature_summary(feature_id, feature.title, spec_markdown), dry_run);
      report.files_created.push(path.relative(repo_root, summary_path));
    }

    for (const [artifact_type, rel_path] of [
      ['feature_markdown', path.relative(repo_root, spec_path)],
      ['feature_official_doc_refs', path.relative(repo_root, refs_path)],
      ['feature_review_summary', path.relative(repo_root, summary_path)],
    ]) {
      const result = run_delivery_os(repo_root, [
        'feature', 'artifact', 'add',
        '--feature', feature_id,
        '--type', artifact_type,
        '--path', rel_path,
      ], dry_run);
      if (result.status !== 0 && !dry_run) {
        report.warnings.push(`feature artifact add ${feature_id} ${artifact_type}: ${result.stderr || result.stdout}`);
      } else {
        report.commands_run.push(`delivery-os feature artifact add --feature ${feature_id} --type ${artifact_type}`);
      }
    }
  }
}

function ensure_journey_layout(repo_root, delivery_dir, registry, dry_run, report) {
  const journeys_root = path.join(delivery_dir, 'journeys');
  for (const journey_id of Object.keys(registry.journeys || {})) {
    const journey_dir = list_dirs(journeys_root, new RegExp(`^${journey_id}`))[0];
    if (!journey_dir) continue;

    const internal_dir = path.join(journey_dir, 'internal');
    const review_dir = path.join(journey_dir, 'review');
    if (!dry_run) {
      fs.mkdirSync(internal_dir, { recursive: true });
      fs.mkdirSync(review_dir, { recursive: true });
    }

    const flat_spec = path.join(journey_dir, 'future-state.md');
    const internal_spec = path.join(internal_dir, 'journey-spec.md');
    if (fs.existsSync(flat_spec) && !fs.existsSync(internal_spec)) {
      const content = ensure_audience_badge(read_text(flat_spec), 'internal (AI/machine)');
      write_text(internal_spec, content, dry_run);
      report.files_created.push(path.relative(repo_root, internal_spec));
    }

    for (const file_name of ['journey-client.da.md', 'client-brief.pdf']) {
      const source = path.join(journey_dir, file_name);
      const target = path.join(review_dir, file_name);
      if (fs.existsSync(source) && !fs.existsSync(target) && !dry_run) {
        fs.renameSync(source, target);
        report.files_moved.push({ from: path.relative(repo_root, source), to: path.relative(repo_root, target) });
      }
    }

    for (const file_name of ['visual-flow.mmd', 'walkthrough-source.yaml', 'client-pdf-source.yaml']) {
      const source = path.join(journey_dir, file_name);
      const target = path.join(internal_dir, file_name);
      if (fs.existsSync(source) && !fs.existsSync(target) && !dry_run) {
        fs.renameSync(source, target);
        report.files_moved.push({ from: path.relative(repo_root, source), to: path.relative(repo_root, target) });
      }
    }

    const journey_markdown_path = fs.existsSync(internal_spec)
      ? path.relative(repo_root, internal_spec)
      : (fs.existsSync(flat_spec) ? path.relative(repo_root, flat_spec) : null);
    const artifact_updates = [];
    if (journey_markdown_path) {
      artifact_updates.push(['journey_markdown', journey_markdown_path, {}]);
    }
    const visual_flow_path = path.join(internal_dir, 'visual-flow.mmd');
    if (fs.existsSync(visual_flow_path)) {
      artifact_updates.push(['journey_visual_flow', path.relative(repo_root, visual_flow_path), {}]);
    }
    const pdf_path = path.join(review_dir, 'client-brief.pdf');
    const pdf_manifest_path = path.join(internal_dir, 'client-pdf-source.yaml');
    if (fs.existsSync(pdf_path) && fs.existsSync(pdf_manifest_path)) {
      artifact_updates.push([
        'journey_pdf',
        path.relative(repo_root, pdf_path),
        { '--binary-source-manifest-path': path.relative(repo_root, pdf_manifest_path) },
      ]);
    }
    const walkthrough_manifest_path = path.join(internal_dir, 'walkthrough-source.yaml');
    const walkthrough_video_path = path.join(delivery_dir, 'evidence', `${path.basename(journey_dir)}`, 'walkthrough.mp4');
    if (fs.existsSync(walkthrough_manifest_path) && fs.existsSync(walkthrough_video_path)) {
      artifact_updates.push([
        'walkthrough_video',
        path.relative(repo_root, walkthrough_video_path),
        { '--binary-source-manifest-path': path.relative(repo_root, walkthrough_manifest_path) },
      ]);
    }

    for (const [artifact_type, rel_path, extra_args] of artifact_updates) {
      const args = [
        'journey', 'artifact', 'add',
        '--journey', journey_id,
        '--type', artifact_type,
        '--path', rel_path,
      ];
      for (const [flag, value] of Object.entries(extra_args)) {
        args.push(flag, value);
      }
      const result = run_delivery_os(repo_root, args, dry_run);
      if (result.status !== 0 && !dry_run) {
        report.warnings.push(`journey artifact add ${journey_id} ${artifact_type}: ${result.stderr || result.stdout}`);
      } else {
        report.commands_run.push(`delivery-os journey artifact add --journey ${journey_id} --type ${artifact_type}`);
      }
    }
  }
}

function refresh_approval_evidence(repo_root, delivery_dir, dry_run, report) {
  const refresh_targets = [
    {
      path: 'docs/delivery/future-state/future-state-spec.yaml',
      type: 'approval_file',
      phase: '03_future_state_journeys_features',
      artifact_role: 'future_state_spec',
    },
    {
      path: 'docs/delivery/implementation/implementation-trace.yaml',
      type: 'approval_file',
      phase: '09_implementation_planning',
      artifact_role: 'implementation_plan',
    },
  ];

  for (const target of refresh_targets) {
    const absolute = path.join(repo_root, target.path);
    if (!fs.existsSync(absolute)) continue;
    const result = run_delivery_os(repo_root, [
      'evidence', 'add',
      '--path', target.path,
      '--type', target.type,
      '--phase', target.phase,
      '--artifact-role', target.artifact_role,
    ], dry_run);
    if (result.status !== 0 && !dry_run) {
      report.warnings.push(`evidence add ${target.path}: ${result.stderr || result.stdout}`);
    } else {
      report.commands_run.push(`delivery-os evidence add --path ${target.path}`);
    }
  }
}

function ensure_mobile_prototype_evidence(repo_root, delivery_dir, dry_run, report) {
  const progress_path = path.join(delivery_dir, 'progress.yaml');
  if (!fs.existsSync(progress_path)) return;
  const progress = YAML.parse(read_text(progress_path));
  const has_mobile = (progress.evidence || []).some((record) => (
    record.scope?.phase === '07_prototype_visual_ux_review'
    && record.scope?.viewport === 'mobile'
    && ['screenshot', 'browser_snapshot'].includes(record.type)
    && record.scope?.artifact_role === 'prototype_visual_review'
  ));
  if (has_mobile) return;

  const screenshots_root = path.join(delivery_dir, 'evidence', 'prototype-screenshots');
  if (!fs.existsSync(screenshots_root)) return;

  let mobile_path = null;
  for (const dir of list_dirs(screenshots_root, /^Journey-/)) {
    const mobile_dir = path.join(dir, 'mobile');
    if (!fs.existsSync(mobile_dir)) continue;
    const png = fs.readdirSync(mobile_dir).find((name) => name.endsWith('.png'));
    if (png) {
      mobile_path = path.relative(repo_root, path.join(mobile_dir, png));
      break;
    }
  }
  if (!mobile_path) return;

  const journey_match = mobile_path.match(/Journey-[0-9]{3}/);
  const args = [
    'evidence', 'add',
    '--path', mobile_path,
    '--type', 'screenshot',
    '--phase', '07_prototype_visual_ux_review',
    '--viewport', 'mobile',
    '--artifact-role', 'prototype_visual_review',
  ];
  if (journey_match) args.push('--journey', journey_match[0]);
  const result = run_delivery_os(repo_root, args, dry_run);
  if (result.status === 0 || dry_run) {
    report.commands_run.push(`delivery-os evidence add mobile prototype screenshot ${mobile_path}`);
  } else {
    report.warnings.push(`mobile prototype evidence: ${result.stderr || result.stdout}`);
  }
}

function refresh_stale_hashes(repo_root, dry_run, report) {
  if (dry_run) return;
  const script = path.join(toolkit_root, 'scripts', 'fix-stale-hashes.mjs');
  const result = spawnSync(process.execPath, [script, repo_root], { encoding: 'utf8' });
  if (result.status !== 0) {
    report.warnings.push(`fix-stale-hashes failed: ${result.stderr || result.stdout}`);
  } else {
    report.commands_run.push('fix-stale-hashes');
  }
}

function build_journey_spec_from_md(journey_id, journey, registry, standards_snapshot, markdown) {
  const feature_ids = registry.journeys[journey_id]?.feature_ids || [];
  const happy_descriptions = parse_numbered_steps(markdown);
  const happy_path = (happy_descriptions.length ? happy_descriptions : [
    `${journey_id} follows the accepted current/future-state journey documentation.`,
  ]).map((description, index) => ({
    step_id: `step-${String(index + 1).padStart(3, '0')}`,
    description,
    feature_ids: match_features_for_step(description, feature_ids, registry),
  }));

  const alternate_rows = parse_alternate_rows(markdown);
  const alternate_paths = alternate_rows.length
    ? alternate_rows.map((row, index) => ({
      path_id: `${journey_id}-alt-${String(index + 1).padStart(3, '0')}`,
      condition: row.condition,
      steps: [{
        step_id: `${journey_id}-alt-${String(index + 1).padStart(3, '0')}-step-001`,
        description: row.path,
        feature_ids: feature_ids.length ? feature_ids : [Object.keys(registry.features || {})[0]].filter(Boolean),
      }],
    }))
    : [{
      path_id: `${journey_id}-exception-or-recovery`,
      condition: 'The app cannot complete this flow directly.',
      steps: [{
        step_id: `${journey_id}-exception-or-recovery-step-001`,
        description: 'Use approved boundary exception, fallback, or recovery path evidence.',
        feature_ids: feature_ids.length ? feature_ids : [Object.keys(registry.features || {})[0]].filter(Boolean),
      }],
    }];

  const step_feature_union = new Set();
  for (const step of [...happy_path, ...alternate_paths.flatMap((alt) => alt.steps)]) {
    for (const feature_id of step.feature_ids) step_feature_union.add(feature_id);
  }

  return {
    journey_id,
    title: journey.title,
    actor: journey.actor || 'Delivery stakeholder',
    goal: journey.goal || `${journey.title} is documented truthfully against the implemented app.`,
    trigger: journey.trigger || 'Customer, staff, integration, or scheduled background event enters this delivery flow.',
    preconditions: journey.preconditions || [
      'Team context and permissions are available.',
      'Delivery OS source-of-truth interview is complete.',
    ],
    happy_path,
    alternate_paths,
    validation_rules: journey.validation_rules || [
      'Every app surface must map to this journey, a non-applicable record, or a boundary exception.',
    ],
    permission_rules: journey.permission_rules || [
      'Mutating staff actions require authenticated team context and the documented role gate.',
    ],
    failure_and_recovery_states: journey.failure_and_recovery_states || [
      'Errors must preserve context, expose recovery, and avoid false pass evidence.',
    ],
    acceptance_criteria: journey.acceptance_criteria || [
      `${journey_id}-AC-001 coverage is backed by evidence or formal exception.`,
    ],
    ui_states: journey.ui_states || ['desktop', 'mobile', 'empty/error/recovery where applicable'],
    feature_ids: [...step_feature_union],
    official_doc_refs: standards_for_journey(standards_snapshot, journey_id),
  };
}

function rewrite_future_state_spec(repo_root, delivery_dir, registry, standards_snapshot, dry_run, report) {
  const journeys_root = path.join(delivery_dir, 'journeys');
  const journey_specs = [];

  for (const [journey_id, journey] of Object.entries(registry.journeys || {})) {
    const journey_dir = list_dirs(journeys_root, new RegExp(`^${journey_id}`))[0];
    const md_path = journey_dir
      ? [path.join(journey_dir, 'internal', 'journey-spec.md'), path.join(journey_dir, 'future-state.md')].find((p) => fs.existsSync(p))
      : null;
    const markdown = md_path ? read_text(md_path) : '';
    journey_specs.push(build_journey_spec_from_md(journey_id, journey, registry, standards_snapshot, markdown));
  }

  const feature_specs = Object.entries(registry.features || {}).map(([feature_id, feature]) => {
    const feature_dir = list_dirs(path.join(delivery_dir, 'features'), new RegExp(`^${feature_id}`))[0];
    const spec_path = feature_dir
      ? [path.join(feature_dir, 'internal', 'feature-spec.md'), path.join(feature_dir, 'future-state.md')].find((p) => fs.existsSync(p))
      : null;
    const spec_markdown = spec_path ? read_text(spec_path) : '';
    const business_rules = spec_markdown.split('\n')
      .filter((line) => /^-\s+/.test(line.trim()))
      .slice(0, 5)
      .map((line) => line.replace(/^\s*-\s+/, '').trim());
    return {
      feature_id,
      journey_id: feature.journey_id,
      title: feature.title,
      business_rules: business_rules.length ? business_rules : [`${feature.title} must be represented in app surfaces or formal exception evidence.`],
      acceptance_criteria: [`${feature_id}-AC-001`],
      evidence_refs: [`registry:${feature_id}`, `journey:${feature.journey_id}`],
      official_doc_refs: official_refs_for_feature(repo_root, standards_snapshot, feature_id, feature.journey_id),
    };
  });

  const spec = {
    artifact_role: 'future_state_spec',
    phase_id: '03_future_state_journeys_features',
    updated_at: now_iso(),
    journey_specs,
    feature_specs,
  };

  const spec_path = path.join(delivery_dir, 'future-state', 'future-state-spec.yaml');
  write_text(spec_path, YAML.stringify(spec), dry_run);
  report.files_created.push(path.relative(repo_root, spec_path));
}

function patch_implementation_trace(repo_root, delivery_dir, standards_snapshot, dry_run, report) {
  const trace_path = path.join(delivery_dir, 'implementation', 'implementation-trace.yaml');
  if (!fs.existsSync(trace_path)) return;
  const trace = YAML.parse(read_text(trace_path));
  const default_refs = standards_for_journey(standards_snapshot, 'Journey-001');
  let changed = false;
  for (const row of trace.trace_rows || []) {
    if (!Array.isArray(row.official_doc_refs) || !row.official_doc_refs.length) {
      row.official_doc_refs = standards_for_journey(standards_snapshot, row.journey_id) || default_refs;
      changed = true;
    }
  }
  if (changed) {
    write_text(trace_path, YAML.stringify(trace), dry_run);
    report.files_created.push(path.relative(repo_root, trace_path));
  }
}

function remediate_repo(repo_root, options = {}) {
  const dry_run = Boolean(options.dry_run);
  const delivery_dir = path.join(repo_root, 'docs', 'delivery');
  const registry_path = path.join(delivery_dir, 'registry.yaml');

  const report = {
    repo: path.basename(repo_root),
    repo_path: repo_root,
    dry_run,
    files_created: [],
    files_moved: [],
    commands_run: [],
    warnings: [],
    validate_before: null,
    validate_after: null,
  };

  if (!fs.existsSync(registry_path)) {
    report.warnings.push('missing registry.yaml — scaffold repo only');
    return report;
  }

  let registry = YAML.parse(read_text(registry_path));
  if (registry.version !== 2) {
    registry.version = 2;
    if (!dry_run) write_text(registry_path, YAML.stringify(registry), false);
    report.commands_run.push('upgraded registry.yaml version');
  }
  const standards_snapshot = ensure_standards_snapshot(delivery_dir, dry_run, report);

  const validate_before = run_delivery_os(repo_root, ['validate', '--validation-mode', 'ci'], false);
  report.validate_before = {
    exit_code: validate_before.status ?? 1,
    output: `${validate_before.stdout || ''}${validate_before.stderr || ''}`.trim(),
  };

  for (const template_file of ['documentation-first-policy.md', 'folder-map.md', 'README.md']) {
    if (copy_template_if_missing(template_file, delivery_dir, dry_run)) {
      report.files_created.push(`docs/delivery/${template_file}`);
    }
  }

  ensure_audit_dir(delivery_dir, dry_run, report);
  ensure_progress_schema(repo_root, delivery_dir, dry_run, report);
  rename_registry_directories(repo_root, delivery_dir, registry, dry_run, report);

  const migrate_result = migrate_review_layout(repo_root, { dry_run });
  report.files_moved.push(...migrate_result.moves.map((move) => ({
    from: path.relative(repo_root, move.from),
    to: path.relative(repo_root, move.to),
  })));

  populate_review_index(delivery_dir, registry, dry_run);
  ensure_journey_layout(repo_root, delivery_dir, registry, dry_run, report);
  patch_progress_evidence_paths(repo_root, delivery_dir, dry_run, report);
  ensure_feature_artifacts(repo_root, delivery_dir, registry, standards_snapshot, dry_run, report);
  const official_docs_sync = sync_review_official_docs(repo_root, { dry_run });
  report.review_official_docs_sync = {
    files_written: official_docs_sync.files_written,
    summary_links_updated: official_docs_sync.summary_links_updated,
    errors: official_docs_sync.errors,
  };
  rewrite_future_state_spec(repo_root, delivery_dir, registry, standards_snapshot, dry_run, report);
  patch_implementation_trace(repo_root, delivery_dir, standards_snapshot, dry_run, report);
  refresh_approval_evidence(repo_root, delivery_dir, dry_run, report);
  ensure_mobile_prototype_evidence(repo_root, delivery_dir, dry_run, report);
  refresh_stale_hashes(repo_root, dry_run, report);

  if (!dry_run) {
    const validate_after = run_delivery_os(repo_root, ['validate', '--validation-mode', 'ci'], false);
    report.validate_after = {
      exit_code: validate_after.status ?? 1,
      output: `${validate_after.stdout || ''}${validate_after.stderr || ''}`.trim(),
    };
  }

  return report;
}

function main() {
  const repo_path = process.argv[2];
  const dry_run = process.argv.includes('--dry-run');
  if (!repo_path) {
    console.error('Usage: node scripts/remediate-documentation-first.mjs <repo-path> [--dry-run]');
    process.exit(1);
  }
  const absolute_repo = path.resolve(repo_path);
  const report = remediate_repo(absolute_repo, { dry_run });
  console.log(JSON.stringify(report, null, 2));
  if (!dry_run && report.validate_after?.exit_code !== 0) process.exit(2);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main();
}

export { remediate_repo };

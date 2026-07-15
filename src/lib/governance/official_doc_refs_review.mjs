import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { normalize_registry } from './registry.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';

function has_non_empty_string(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function source_type_label(source_type) {
  if (source_type === 'industry_standard') return 'Industry standard';
  if (source_type === 'official_docs') return 'Official documentation';
  return String(source_type || 'Reference').replaceAll('_', ' ');
}

function render_ref_block(ref, index) {
  const title = has_non_empty_string(ref.topic)
    ? ref.topic
    : (has_non_empty_string(ref.standard_id) ? ref.standard_id : `Reference ${index + 1}`);
  const lines = [
    `### ${title}`,
    '',
    `- **Source:** [${ref.source_url}](${ref.source_url})`,
    `- **Type:** ${source_type_label(ref.source_type)}`,
  ];
  if (has_non_empty_string(ref.retrieved_on)) {
    lines.push(`- **Retrieved:** ${ref.retrieved_on}`);
  }
  if (has_non_empty_string(ref.version_scope)) {
    lines.push(`- **Version scope:** ${ref.version_scope}`);
  }
  if (has_non_empty_string(ref.implementation_rule)) {
    lines.push(`- **What we follow:** ${ref.implementation_rule}`);
  }
  lines.push('');
  return lines.join('\n');
}

function dedupe_refs(refs) {
  const seen = new Set();
  const unique = [];
  for (const ref of refs || []) {
    const key = `${ref.standard_id || ''}|${ref.source_url || ''}`;
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(ref);
  }
  return unique;
}

/**
 * @param {object} doc
 * @param {{ feature_id?: string, feature_title?: string, journey_id?: string, journey_title?: string, kind?: 'feature' | 'journey' }} meta
 */
export function render_feature_official_doc_refs_markdown(doc, meta = {}) {
  const refs = dedupe_refs(doc?.official_doc_refs);
  const kind = meta.kind || (meta.journey_id && !meta.feature_id ? 'journey' : 'feature');
  const subject = kind === 'journey'
    ? (meta.journey_title || meta.journey_id || 'Journey')
    : (meta.feature_title || meta.feature_id || 'Feature');
  const lines = [
    `# Official documentation — ${subject}`,
    '',
    'These are the authoritative standards and official sources this capability must follow.',
    '',
  ];
  if (meta.feature_id) lines.push(`**Feature:** ${meta.feature_id}`);
  if (meta.journey_id) lines.push(`**Journey:** ${meta.journey_id}`);
  if (meta.feature_id || meta.journey_id) lines.push('');
  if (!refs.length) {
    lines.push('_No official documentation references registered yet._', '');
    return lines.join('\n');
  }
  for (const [index, ref] of refs.entries()) {
    lines.push(render_ref_block(ref, index));
  }
  return lines.join('\n').trimEnd() + '\n';
}

/**
 * @param {object} doc
 */
export function render_standards_snapshot_markdown(doc) {
  const standards = Array.isArray(doc?.standards) ? doc.standards : [];
  const lines = [
    '# Research standards snapshot',
    '',
    'Project-wide official and industry standards approved in phase 01. Each feature and journey cites the relevant subset.',
    '',
  ];
  if (doc?.project_context?.project_name) {
    lines.push(`**Project:** ${doc.project_context.project_name}`);
  }
  if (doc?.generated_at) {
    lines.push(`**Generated:** ${doc.generated_at}`);
  }
  lines.push('');
  if (!standards.length) {
    lines.push('_No standards registered._', '');
    return lines.join('\n');
  }
  for (const standard of standards) {
    const heading = has_non_empty_string(standard.topic)
      ? standard.topic
      : (standard.standard_id || 'Standard');
    lines.push(`## ${heading}`, '');
    if (has_non_empty_string(standard.standard_id)) {
      lines.push(`- **Standard ID:** ${standard.standard_id}`);
    }
    if (has_non_empty_string(standard.source_url)) {
      lines.push(`- **Source:** [${standard.source_url}](${standard.source_url})`);
    }
    lines.push(`- **Type:** ${source_type_label(standard.source_type)}`);
    if (has_non_empty_string(standard.version_scope)) {
      lines.push(`- **Version scope:** ${standard.version_scope}`);
    }
    if (has_non_empty_string(standard.retrieved_on)) {
      lines.push(`- **Retrieved:** ${standard.retrieved_on}`);
    }
    if (has_non_empty_string(standard.implementation_rule)) {
      lines.push(`- **What we follow:** ${standard.implementation_rule}`);
    }
    if (Array.isArray(standard.impacted_scope) && standard.impacted_scope.length) {
      lines.push(`- **Used by:** ${standard.impacted_scope.join(', ')}`);
    }
    if (has_non_empty_string(standard.refresh_trigger)) {
      lines.push(`- **Refresh when:** ${standard.refresh_trigger}`);
    }
    lines.push('');
  }
  const open_questions = Array.isArray(doc?.open_questions) ? doc.open_questions : [];
  if (open_questions.length) {
    lines.push('## Open questions', '');
    for (const question of open_questions) {
      lines.push(`- ${question}`);
    }
    lines.push('');
  }
  return lines.join('\n').trimEnd() + '\n';
}

function read_yaml_file(absolute_path) {
  if (!fs.existsSync(absolute_path)) return null;
  try {
    return YAML.parse(fs.readFileSync(absolute_path, 'utf8'));
  } catch {
    return null;
  }
}

function ensure_parent_dir(file_path) {
  fs.mkdirSync(path.dirname(file_path), { recursive: true });
}

function append_official_docs_link(summary_path) {
  if (!fs.existsSync(summary_path)) return false;
  let content = fs.readFileSync(summary_path, 'utf8');
  let changed = false;
  if (!content.includes('official-doc-refs.md')) {
    const appendix = '\n\n## Official documentation\n\nSee [official-doc-refs.md](./official-doc-refs.md) for authoritative standards and source links.\n';
    content = `${content.trimEnd()}${appendix}`;
    changed = true;
  }
  const normalized = content.replace(/([^\n])\n## Official documentation\n/g, '$1\n\n## Official documentation\n');
  if (normalized !== content) {
    content = normalized;
    changed = true;
  }
  if (changed) {
    fs.writeFileSync(summary_path, content, 'utf8');
  }
  return changed;
}

/**
 * @param {string} root_path
 * @param {{ config?: object | null, dry_run?: boolean }} options
 */
export function sync_review_official_docs(root_path, options = {}) {
  const dry_run = Boolean(options.dry_run);
  const config = options.config ?? null;
  const layout = detect_layout_from_disk(root_path, config);
  const registry_path = layout.registry_abs();
  const registry = normalize_registry(read_yaml_file(registry_path) || { journeys: {}, features: {} });
  const report = {
    ok: true,
    dry_run,
    files_written: [],
    summary_links_updated: [],
    errors: [],
  };

  const standards_abs = resolve_repo_path(root_path, layout.standards_snapshot_rel);
  const standards_doc = read_yaml_file(standards_abs);
  if (standards_doc) {
    const standards_review_rel = layout.standards_snapshot_review_rel();
    const standards_review_abs = resolve_repo_path(root_path, standards_review_rel);
    const markdown = render_standards_snapshot_markdown(standards_doc);
    if (!dry_run) {
      ensure_parent_dir(standards_review_abs);
      fs.writeFileSync(standards_review_abs, markdown, 'utf8');
    }
    report.files_written.push(standards_review_rel);
  }

  const feature_refs_by_id = new Map();
  for (const [feature_id, feature] of Object.entries(registry.features || {})) {
    const machine_refs_rel = layout.feature_official_doc_refs_rel(feature_id, feature?.title);
    const machine_refs_abs = resolve_repo_path(root_path, machine_refs_rel);
    const refs_doc = read_yaml_file(machine_refs_abs);
    if (!refs_doc) {
      report.errors.push(`missing machine official-doc-refs for ${feature_id} at ${machine_refs_rel}`);
      continue;
    }
    feature_refs_by_id.set(feature_id, dedupe_refs(refs_doc.official_doc_refs));

    const review_refs_rel = layout.feature_official_doc_refs_review_rel(feature_id, feature?.title);
    const review_refs_abs = resolve_repo_path(root_path, review_refs_rel);
    const markdown = render_feature_official_doc_refs_markdown(refs_doc, {
      feature_id,
      feature_title: feature?.title,
      journey_id: feature?.journey_id,
    });
    if (!dry_run) {
      ensure_parent_dir(review_refs_abs);
      fs.writeFileSync(review_refs_abs, markdown, 'utf8');
    }
    report.files_written.push(review_refs_rel);

    const summary_rel = layout.feature_review_summary_rel(feature_id, feature?.title);
    const summary_abs = resolve_repo_path(root_path, summary_rel);
    if (!dry_run && append_official_docs_link(summary_abs)) {
      report.summary_links_updated.push(summary_rel);
    }
  }

  for (const [journey_id, journey] of Object.entries(registry.journeys || {})) {
    const feature_ids = Array.isArray(journey?.feature_ids) ? journey.feature_ids : [];
    const aggregated_refs = dedupe_refs(feature_ids.flatMap((feature_id) => feature_refs_by_id.get(feature_id) || []));
    const journey_doc = {
      official_doc_refs: aggregated_refs,
      journey_id,
    };
    const review_refs_rel = layout.journey_official_doc_refs_review_rel(journey_id, journey?.title);
    const review_refs_abs = resolve_repo_path(root_path, review_refs_rel);
    const markdown = render_feature_official_doc_refs_markdown(journey_doc, {
      journey_id,
      journey_title: journey?.title,
      kind: 'journey',
    });
    if (!dry_run) {
      ensure_parent_dir(review_refs_abs);
      fs.writeFileSync(review_refs_abs, markdown, 'utf8');
    }
    report.files_written.push(review_refs_rel);
  }

  if (report.errors.length) report.ok = false;
  return report;
}

import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { normalize_registry } from './registry.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';
import {
  build_design_rationale_context,
  load_feature_design_rationale,
  load_journey_design_rationale,
  render_design_rationale_section,
} from './design_rationale.mjs';

const DESIGN_RATIONALE_MARKER_DA = '## Hvorfor dette design giver mening';
const DESIGN_RATIONALE_MARKER_EN = '## Why this design makes sense';

function read_yaml_doc(absolute_path) {
  if (!fs.existsSync(absolute_path)) return null;
  try {
    return YAML.parse(fs.readFileSync(absolute_path, 'utf8'));
  } catch {
    return null;
  }
}

function strip_existing_design_rationale(content) {
  const markers = [DESIGN_RATIONALE_MARKER_DA, DESIGN_RATIONALE_MARKER_EN];
  for (const marker of markers) {
    const index = content.indexOf(marker);
    if (index === -1) continue;
    const next_heading = content.indexOf('\n## ', index + marker.length);
    if (next_heading === -1) {
      return `${content.slice(0, index).trimEnd()}\n`;
    }
    return `${content.slice(0, index).trimEnd()}\n\n${content.slice(next_heading + 1).trimStart()}`;
  }
  return content;
}

function insert_design_rationale_before_official_docs(content, rationale_lines, locale = 'da') {
  const marker = locale === 'da' ? DESIGN_RATIONALE_MARKER_DA : DESIGN_RATIONALE_MARKER_EN;
  const official_docs_index = content.indexOf('## Official documentation');
  const section = rationale_lines.join('\n').trimEnd();
  if (!section.includes(marker)) return content;

  const stripped = strip_existing_design_rationale(content);
  if (official_docs_index === -1) {
    return `${stripped.trimEnd()}\n\n${section}\n`;
  }
  const before = stripped.slice(0, official_docs_index).trimEnd();
  const after = stripped.slice(official_docs_index).trimStart();
  return `${before}\n\n${section}\n\n${after}\n`;
}

function append_design_rationale_to_summary(summary_path, rationale_doc, locale = 'da', context = {}) {
  if (!fs.existsSync(summary_path) || !rationale_doc) return false;
  const rationale_lines = render_design_rationale_section(rationale_doc, locale, context);
  if (!rationale_lines.length) return false;
  const content = fs.readFileSync(summary_path, 'utf8');
  const updated = insert_design_rationale_before_official_docs(content, rationale_lines, locale);
  if (updated === content) return false;
  fs.writeFileSync(summary_path, updated, 'utf8');
  return true;
}

/**
 * @param {string} root_path
 * @param {{ config?: object | null, dry_run?: boolean }} options
 */
export function sync_review_design_rationale(root_path, options = {}) {
  const dry_run = Boolean(options.dry_run);
  const config = options.config ?? null;
  const layout = detect_layout_from_disk(root_path, config);
  const registry_path = layout.registry_abs();
  const registry = normalize_registry(read_yaml_doc(registry_path) || { journeys: {}, features: {} });
  const context = build_design_rationale_context(root_path, { config, layout });
  const report = {
    ok: true,
    dry_run,
    feature_summaries_updated: [],
    journey_client_updated: [],
    errors: [],
  };

  for (const [feature_id, feature] of Object.entries(registry.features || {})) {
    const rationale_result = load_feature_design_rationale(root_path, feature_id, feature?.title, {
      config,
      layout,
    });
    if (!rationale_result.found || !rationale_result.document) {
      report.errors.push(`missing feature design rationale for ${feature_id}`);
      continue;
    }
    const summary_rel = layout.feature_review_summary_rel(feature_id, feature?.title);
    const summary_abs = resolve_repo_path(root_path, summary_rel);
    const summary_content = fs.existsSync(summary_abs) ? fs.readFileSync(summary_abs, 'utf8') : '';
    const review_locale = config?.project?.doc_language === 'en'
      || summary_content.includes('**Decision requested:**')
      ? 'en'
      : 'da';
    if (!dry_run && append_design_rationale_to_summary(summary_abs, rationale_result.document, review_locale, context)) {
      report.feature_summaries_updated.push(summary_rel);
    }
  }

  for (const [journey_id, journey] of Object.entries(registry.journeys || {})) {
    const rationale_result = load_journey_design_rationale(root_path, journey_id, journey?.title, {
      config,
      layout,
    });
    if (!rationale_result.found || !rationale_result.document) {
      report.errors.push(`missing journey design rationale for ${journey_id}`);
      continue;
    }
    // Stakeholder journey briefs omit technical design rationale; keep it in machine artifacts only.
  }

  if (report.errors.length) report.ok = false;
  return report;
}

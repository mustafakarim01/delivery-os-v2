import fs from 'node:fs';
import { resolve_repo_path } from '../utils/paths.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import {
  build_design_rationale_context,
  design_rationale_gate_required,
  load_feature_design_rationale,
  load_journey_design_rationale,
  render_design_rationale_section,
  validate_design_rationales,
} from './design_rationale.mjs';

const DESIGN_RATIONALE_MARKER_DA = '## Hvorfor dette design giver mening';
const DESIGN_RATIONALE_MARKER_EN = '## Why this design makes sense';

function normalize_section_text(text) {
  return String(text || '').replace(/\r\n/g, '\n').trim();
}

function extract_design_rationale_section(content) {
  const markers = [DESIGN_RATIONALE_MARKER_DA, DESIGN_RATIONALE_MARKER_EN];
  for (const marker of markers) {
    const index = content.indexOf(marker);
    if (index === -1) continue;
    const next_heading = content.indexOf('\n## ', index + marker.length);
    const section = next_heading === -1
      ? content.slice(index).trim()
      : content.slice(index, next_heading).trim();
    return section;
  }
  return null;
}

function review_markdown_matches_rationale(review_content, rationale_doc, context, locale = 'da') {
  const expected_lines = render_design_rationale_section(rationale_doc, locale, context);
  if (!expected_lines.length) return { matches: true };
  const expected_section = normalize_section_text(expected_lines.join('\n'));
  const actual_section = extract_design_rationale_section(review_content);
  if (!actual_section) return { matches: false, reason: 'missing_section' };
  if (normalize_section_text(actual_section) !== expected_section) {
    return { matches: false, reason: 'content_drift' };
  }
  return { matches: true };
}

function file_mtime_ms(absolute_path) {
  if (!fs.existsSync(absolute_path)) return null;
  return fs.statSync(absolute_path).mtimeMs;
}

export function build_design_rationale_remediation_steps(options = {}) {
  const steps = [];
  if (options.include_locale_generate !== false) {
    steps.push('node scripts/delivery-os.mjs generate journey-client-locales --overwrite-existing');
  }
  steps.push('node scripts/delivery-os.mjs sync review-official-docs');
  steps.push('npm run delivery:validate -- --validation-mode ci');
  return steps;
}

/**
 * @param {string} root_path
 * @param {{ progress?: object, registry?: object, config?: object | null }} options
 */
export function assess_design_rationale_health(root_path, options = {}) {
  const { progress, registry, config } = options;
  const gate_active = design_rationale_gate_required(root_path, { config });

  if (!gate_active) {
    return {
      gate_active: false,
      status: 'ok',
      valid: true,
      blockers: [],
      drift_files: [],
      remediation_steps: [],
    };
  }

  const layout = detect_layout_from_disk(root_path, config ?? null);
  const validation = validate_design_rationales(progress, registry, {
    root_path,
    config,
    layout,
  });

  if (!validation.valid) {
    const blockers = (validation.errors || []).map((error) => ({
      kind: 'design_rationale_invalid',
      message: error,
      remediation: 'Fix design-rationale.yaml and register journey_design_rationale / feature_design_rationale evidence',
    }));
    return {
      gate_active: true,
      status: 'invalid',
      valid: false,
      blockers,
      drift_files: [],
      remediation_steps: [],
    };
  }

  const context = build_design_rationale_context(root_path, { config, layout });
  const registry_doc = registry || { journeys: {}, features: {} };
  const drift_files = [];
  let needs_locale_sync = false;
  let needs_review_sync = false;

  for (const [journey_id, journey] of Object.entries(registry_doc.journeys || {})) {
    const rationale_result = load_journey_design_rationale(root_path, journey_id, journey?.title, {
      config,
      layout,
    });
    if (!rationale_result.found || !rationale_result.document) continue;

    const client_da_rel = layout.journey_review_client_da_rel(journey_id, journey?.title);
    const client_da_abs = resolve_repo_path(root_path, client_da_rel);

    if (!fs.existsSync(client_da_abs)) {
      drift_files.push({ path: client_da_rel, kind: 'journey', reason: 'missing_review_file' });
      needs_locale_sync = true;
      continue;
    }

    const review_content = fs.readFileSync(client_da_abs, 'utf8');
    const match = review_markdown_matches_rationale(review_content, rationale_result.document, context, 'da');
    if (!match.matches) {
      drift_files.push({ path: client_da_rel, kind: 'journey', reason: match.reason });
      needs_review_sync = true;
    }

    const rationale_mtime = file_mtime_ms(rationale_result.absolute_path);
    const client_mtime = file_mtime_ms(client_da_abs);
    if (rationale_mtime && client_mtime && rationale_mtime > client_mtime) {
      if (!drift_files.some((entry) => entry.path === client_da_rel)) {
        drift_files.push({ path: client_da_rel, kind: 'journey', reason: 'locale_stale' });
      }
      needs_locale_sync = true;
    }
  }

  for (const [feature_id, feature] of Object.entries(registry_doc.features || {})) {
    const rationale_result = load_feature_design_rationale(root_path, feature_id, feature?.title, {
      config,
      layout,
    });
    if (!rationale_result.found || !rationale_result.document) continue;

    const summary_rel = layout.feature_review_summary_rel(feature_id, feature?.title);
    const summary_abs = resolve_repo_path(root_path, summary_rel);

    if (!fs.existsSync(summary_abs)) {
      drift_files.push({ path: summary_rel, kind: 'feature', reason: 'missing_review_file' });
      needs_review_sync = true;
      continue;
    }

    const review_content = fs.readFileSync(summary_abs, 'utf8');
    const match = review_markdown_matches_rationale(review_content, rationale_result.document, context, 'da');
    if (!match.matches) {
      drift_files.push({ path: summary_rel, kind: 'feature', reason: match.reason });
      needs_review_sync = true;
    }

    const rationale_mtime = file_mtime_ms(rationale_result.absolute_path);
    const summary_mtime = file_mtime_ms(summary_abs);
    if (rationale_mtime && summary_mtime && rationale_mtime > summary_mtime) {
      if (!drift_files.some((entry) => entry.path === summary_rel)) {
        drift_files.push({ path: summary_rel, kind: 'feature', reason: 'review_stale' });
      }
      needs_review_sync = true;
    }
  }

  if (drift_files.length || needs_locale_sync || needs_review_sync) {
    const blockers = drift_files.map((entry) => ({
      kind: 'design_rationale_drift',
      message: `${entry.kind} review markdown out of sync: ${entry.path} (${entry.reason})`,
      remediation: 'node scripts/delivery-os.mjs sync review-official-docs',
    }));
    return {
      gate_active: true,
      status: 'needs_sync',
      valid: true,
      blockers,
      drift_files,
      remediation_steps: build_design_rationale_remediation_steps({
        include_locale_generate: needs_locale_sync || drift_files.some((entry) => entry.reason === 'missing_review_file'),
      }),
    };
  }

  return {
    gate_active: true,
    status: 'ok',
    valid: true,
    blockers: [],
    drift_files: [],
    remediation_steps: [],
  };
}

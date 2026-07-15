import fs from 'node:fs';
import path from 'node:path';
import { read_yaml } from '../schema/loader.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { normalize_registry } from './registry.mjs';
import { list_boundary_journey_ids } from './media_package.mjs';
import {
  FAILING_LAYOUT_SEVERITIES,
  layout_capture_report_rel,
  load_layout_capture_report,
} from './layout_capture_probe.mjs';

const LAYOUT_QA_PHASES = new Set([
  '07_prototype_visual_ux_review',
  '08_prototype_approval',
  '12_production_visual_ux_review',
]);

function evidence_journey_id(record) {
  return record.scope?.journey || record.scope?.journey_id || null;
}

function screenshot_state_id_from_path(file_path) {
  const basename = path.basename(file_path, '.png');
  const match = basename.match(/^Journey-\d{3}-(.+)$/i);
  return match ? match[1] : basename;
}

function collect_registered_screenshot_captures(progress, root_path, layout) {
  const captures = [];
  const seen = new Set();
  for (const record of progress.evidence || []) {
    if (record.type !== 'screenshot') continue;
    if (record.scope?.artifact_role !== 'prototype_visual_review') continue;
    const journey_id = evidence_journey_id(record);
    const viewport = record.scope?.viewport;
    if (!journey_id || !viewport) continue;
    const screenshot_abs = resolve_repo_path(root_path, record.path);
    if (!fs.existsSync(screenshot_abs)) continue;
    const state_id = screenshot_state_id_from_path(record.path);
    const dedupe_key = `${journey_id}::${viewport}::${state_id}`;
    if (seen.has(dedupe_key)) continue;
    seen.add(dedupe_key);
    captures.push({
      journey_id,
      viewport,
      state_id,
      screenshot_ref: record.path,
    });
  }
  return captures;
}

/**
 * @param {string} root_path
 * @param {{ config?: object | null, progress?: object | null, registry?: object | null, journey_id?: string | null }} options
 */
export function qa_layout_capture(root_path, options = {}) {
  const layout = detect_layout_from_disk(root_path, options.config ?? null);
  const registry = normalize_registry(
    options.registry || read_yaml(layout.registry_abs()) || { journeys: {} },
  );
  const progress = options.progress || read_yaml(layout.progress_abs()) || { evidence: [], journeys: {} };
  const report = {
    ok: true,
    journeys: [],
    failures: [],
  };

  const boundary_journey_ids = new Set(list_boundary_journey_ids(registry, progress));
  const journey_entries = Object.entries(registry.journeys || {})
    .filter(([journey_id]) => !options.journey_id || options.journey_id === journey_id);

  for (const [journey_id] of journey_entries) {
    const checks = {
      journey_id,
      report_present: false,
      failing_captures: 0,
      missing_captures: 0,
      issues: [],
    };

    if (boundary_journey_ids.has(journey_id)) {
      report.journeys.push(checks);
      continue;
    }

    const layout_report = load_layout_capture_report(root_path, journey_id, { layout, config: options.config });
    if (!layout_report.ok) {
      checks.issues.push(layout_report.error);
      report.ok = false;
      report.failures.push(`${journey_id}: ${layout_report.error}`);
      report.journeys.push(checks);
      continue;
    }

    checks.report_present = true;
    for (const capture of layout_report.document.captures || []) {
      const failing_issues = (capture.issues || []).filter((issue) => FAILING_LAYOUT_SEVERITIES.has(issue.severity));
      if (capture.status === 'fail' || failing_issues.length) {
        checks.failing_captures += 1;
        const message = `${capture.state_id}/${capture.viewport} layout capture failed (${failing_issues.map((issue) => issue.check_id).join(', ') || 'status fail'})`;
        checks.issues.push(message);
        report.ok = false;
        report.failures.push(`${journey_id}: ${message}`);
      }
    }

    const registered_captures = collect_registered_screenshot_captures(progress, root_path, layout)
      .filter((capture) => capture.journey_id === journey_id);
    for (const registered of registered_captures) {
      const matching = (layout_report.document.captures || []).find(
        (capture) => capture.state_id === registered.state_id && capture.viewport === registered.viewport,
      );
      if (!matching) {
        checks.missing_captures += 1;
        const message = `missing layout report capture for ${registered.state_id}/${registered.viewport}`;
        checks.issues.push(message);
        report.ok = false;
        report.failures.push(`${journey_id}: ${message}`);
      }
    }

    report.journeys.push(checks);
  }

  return report;
}

export function should_run_layout_capture_qa(progress, enforcement = {}) {
  if (!enforcement.layout_capture_in_validate) return false;
  const current_phase = progress?.project?.current_phase;
  if (LAYOUT_QA_PHASES.has(current_phase)) return true;
  return Object.entries(progress?.phases || {}).some(
    ([phase_id, phase_state]) => LAYOUT_QA_PHASES.has(phase_id)
      && ['in_progress', 'changes_required'].includes(phase_state?.status),
  );
}

export function layout_capture_report_exists(root_path, journey_id, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const report_abs = resolve_repo_path(root_path, layout_capture_report_rel(journey_id, layout));
  return fs.existsSync(report_abs);
}

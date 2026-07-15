import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { read_yaml } from '../schema/loader.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { normalize_registry } from './registry.mjs';
import { list_boundary_journey_ids, MIN_SCREENSHOT_BYTES } from './media_package.mjs';
import { hex_to_rgb, parse_css_color, colors_match } from './design_token_compliance.mjs';
import { load_visual_identity_spec, design_tokens_rel } from './visual_identity.mjs';

const VISUAL_EVIDENCE_PHASES = new Set([
  '07_prototype_visual_ux_review',
  '08_prototype_approval',
  '12_production_visual_ux_review',
  '13_client_handoff',
]);

function resolve_visual_artifact_role(options = {}, progress = null) {
  const phase_id = options.phase_id
    || progress?.project?.current_phase
    || '07_prototype_visual_ux_review';
  if (phase_id === '12_production_visual_ux_review' || phase_id === '13_client_handoff') {
    return 'production_visual_review';
  }
  return 'prototype_visual_review';
}

function load_rubric_document(root_path, layout) {
  const rubric_abs = resolve_repo_path(root_path, layout.visual_review_rubric_rel);
  if (!fs.existsSync(rubric_abs)) {
    return { ok: false, error: `missing ${layout.visual_review_rubric_rel}` };
  }
  return { ok: true, document: read_yaml(rubric_abs) };
}

function is_valid_png(absolute_path) {
  if (!fs.existsSync(absolute_path)) return false;
  const stat = fs.statSync(absolute_path);
  if (stat.size < MIN_SCREENSHOT_BYTES) return false;
  const buffer = fs.readFileSync(absolute_path);
  return buffer.length >= 8
    && buffer[0] === 0x89
    && buffer[1] === 0x50
    && buffer[2] === 0x4E
    && buffer[3] === 0x47;
}

function read_png_rgba_samples(buffer, sample_limit = 256) {
  if (buffer.length < 8 || buffer.toString('ascii', 1, 4) !== 'PNG') return [];

  let offset = 8;
  let width = 0;
  let height = 0;
  let bit_depth = 0;
  let color_type = 0;
  const idat_chunks = [];

  while (offset + 8 <= buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const chunk_type = buffer.toString('ascii', offset + 4, offset + 8);
    const chunk_data = buffer.subarray(offset + 8, offset + 8 + length);
    if (chunk_type === 'IHDR' && chunk_data.length >= 13) {
      width = chunk_data.readUInt32BE(0);
      height = chunk_data.readUInt32BE(4);
      bit_depth = chunk_data[8];
      color_type = chunk_data[9];
    } else if (chunk_type === 'IDAT') {
      idat_chunks.push(chunk_data);
    } else if (chunk_type === 'IEND') {
      break;
    }
    offset += 12 + length;
  }

  if (!width || !height || !idat_chunks.length || bit_depth !== 8) return [];
  if (![2, 6].includes(color_type)) return [];

  const bytes_per_pixel = color_type === 6 ? 4 : 3;
  const stride = width * bytes_per_pixel;
  const inflated = zlib.inflateSync(Buffer.concat(idat_chunks));
  const pixels = [];
  let cursor = 0;

  for (let row = 0; row < height; row += 1) {
    if (cursor >= inflated.length) break;
    const filter_type = inflated[cursor];
    cursor += 1;
    const row_data = inflated.subarray(cursor, cursor + stride);
    cursor += stride;

    let previous_row = Buffer.alloc(stride);
    let current_row = Buffer.from(row_data);
    if (filter_type === 1) {
      for (let index = bytes_per_pixel; index < current_row.length; index += 1) {
        current_row[index] = (current_row[index] + current_row[index - bytes_per_pixel]) & 0xFF;
      }
    } else if (filter_type === 2) {
      for (let index = 0; index < current_row.length; index += 1) {
        current_row[index] = (current_row[index] + previous_row[index]) & 0xFF;
      }
    }

    const step = Math.max(1, Math.floor(width / Math.sqrt(sample_limit)));
    for (let column = 0; column < width; column += step) {
      const pixel_offset = column * bytes_per_pixel;
      pixels.push({
        r: current_row[pixel_offset],
        g: current_row[pixel_offset + 1],
        b: current_row[pixel_offset + 2],
      });
      if (pixels.length >= sample_limit) return pixels;
    }
    previous_row = current_row;
  }

  return pixels;
}

function screenshot_contains_brand_color(absolute_path, brand_colors) {
  if (!brand_colors.length || !is_valid_png(absolute_path)) return false;
  const samples = read_png_rgba_samples(fs.readFileSync(absolute_path));
  if (!samples.length) return true;
  return brand_colors.some((brand_color) => samples.some((sample) => colors_match(brand_color, sample, 36)));
}

function load_brand_colors(root_path, layout) {
  const spec_result = load_visual_identity_spec(root_path, { layout });
  const tokens_rel = spec_result.document?.design_tokens_path || design_tokens_rel(layout);
  const tokens_abs = resolve_repo_path(root_path, tokens_rel);
  if (!fs.existsSync(tokens_abs)) return [];
  try {
    const tokens = JSON.parse(fs.readFileSync(tokens_abs, 'utf8'));
    const values = [
      tokens?.brand?.primary?.$value,
      tokens?.brand?.secondary?.$value,
    ].filter(Boolean);
    return values.map((value) => parse_css_color(value) || hex_to_rgb(value)).filter(Boolean);
  } catch {
    return [];
  }
}

function evidence_journey_id(record) {
  return record.scope?.journey || record.scope?.journey_id || null;
}

function journey_has_viewport_evidence(progress, journey_id, viewport, artifact_role) {
  return (progress.evidence || []).some((record) => {
    if (!['screenshot', 'browser_snapshot'].includes(record.type)) return false;
    if (record.scope?.artifact_role !== artifact_role) return false;
    if (evidence_journey_id(record) !== journey_id) return false;
    return record.scope?.viewport === viewport;
  });
}

function collect_rubric_evidence_refs(document) {
  const refs = new Set();
  for (const review of document?.journey_reviews || []) {
    if (review.evidence_ref) refs.add(review.evidence_ref);
    for (const finding of review.findings || []) {
      if (finding.evidence_ref) refs.add(finding.evidence_ref);
    }
  }
  return [...refs];
}

function validate_walkthrough_capture_method(root_path, progress) {
  const failures = [];
  for (const record of progress.evidence || []) {
    if (record.type !== 'walkthrough_video') continue;
    const manifest_path = record.scope?.binary_source_manifest_path;
    if (!manifest_path) {
      failures.push(`walkthrough_video ${record.path} missing binary_source_manifest_path`);
      continue;
    }
    const manifest_abs = resolve_repo_path(root_path, manifest_path);
    if (!fs.existsSync(manifest_abs)) {
      failures.push(`walkthrough source manifest missing: ${manifest_path}`);
      continue;
    }
    let manifest;
    try {
      const raw = fs.readFileSync(manifest_abs, 'utf8');
      manifest = raw.trimStart().startsWith('{')
        ? JSON.parse(raw)
        : read_yaml(manifest_abs);
    } catch (error) {
      failures.push(`walkthrough source manifest invalid at ${manifest_path}: ${error.message}`);
      continue;
    }
    if (manifest.capture_method !== 'playwright_screencast') {
      failures.push(`${manifest_path} capture_method must be playwright_screencast, not ${manifest.capture_method || 'missing'}`);
    }
  }
  return failures;
}

/**
 * @param {string} root_path
 * @param {{ config?: object | null, progress?: object | null, registry?: object | null, journey_id?: string | null }} options
 */
export function qa_visual_evidence(root_path, options = {}) {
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

  const rubric_result = load_rubric_document(root_path, layout);
  if (!rubric_result.ok) {
    report.ok = false;
    report.failures.push(rubric_result.error);
    return report;
  }

  for (const evidence_ref of collect_rubric_evidence_refs(rubric_result.document)) {
    const evidence_abs = resolve_repo_path(root_path, evidence_ref);
    if (!is_valid_png(evidence_abs)) {
      report.ok = false;
      report.failures.push(`rubric evidence_ref missing or invalid PNG: ${evidence_ref}`);
    }
  }

  for (const review of rubric_result.document.journey_reviews || []) {
    if (!review.evidence_ref) {
      report.ok = false;
      report.failures.push(`${review.journey_id}/${review.viewport}/${review.state_id} missing journey_reviews.evidence_ref`);
      continue;
    }
    const evidence_abs = resolve_repo_path(root_path, review.evidence_ref);
    if (!is_valid_png(evidence_abs)) {
      report.ok = false;
      report.failures.push(`${review.journey_id} evidence_ref invalid PNG: ${review.evidence_ref}`);
    }
  }

  const boundary_journey_ids = new Set(list_boundary_journey_ids(registry, progress));
  const brand_colors = load_brand_colors(root_path, layout);
  const artifact_role = resolve_visual_artifact_role(options, progress);
  const journey_entries = Object.entries(registry.journeys || {})
    .filter(([journey_id]) => !options.journey_id || options.journey_id === journey_id);

  for (const [journey_id] of journey_entries) {
    const checks = {
      journey_id,
      desktop: false,
      mobile: false,
      brand_color_present: false,
      issues: [],
    };

    if (boundary_journey_ids.has(journey_id)) {
      checks.desktop = true;
      checks.mobile = true;
      checks.brand_color_present = true;
      report.journeys.push(checks);
      continue;
    }

    checks.desktop = journey_has_viewport_evidence(
      progress,
      journey_id,
      'desktop',
      artifact_role,
    );
    checks.mobile = journey_has_viewport_evidence(
      progress,
      journey_id,
      'mobile',
      artifact_role,
    );
    if (!checks.desktop) checks.issues.push(`missing registered desktop ${artifact_role} screenshot`);
    if (!checks.mobile) checks.issues.push(`missing registered mobile ${artifact_role} screenshot`);

    const journey_pngs = (progress.evidence || [])
      .filter((record) => evidence_journey_id(record) === journey_id && record.type === 'screenshot')
      .map((record) => resolve_repo_path(root_path, record.path))
      .filter((absolute_path) => is_valid_png(absolute_path));

    checks.brand_color_present = brand_colors.length === 0
      || journey_pngs.some((absolute_path) => screenshot_contains_brand_color(absolute_path, brand_colors));
    if (!checks.brand_color_present) {
      checks.issues.push('registered screenshots do not contain approved brand primary/secondary colors');
    }

    if (checks.issues.length) {
      report.ok = false;
      report.failures.push(...checks.issues.map((issue) => `${journey_id}: ${issue}`));
    }
    report.journeys.push(checks);
  }

  for (const failure of validate_walkthrough_capture_method(root_path, progress)) {
    report.ok = false;
    report.failures.push(failure);
  }

  return report;
}

export function should_run_visual_evidence_qa(progress) {
  const current_phase = progress?.project?.current_phase;
  if (VISUAL_EVIDENCE_PHASES.has(current_phase)) return true;
  return Object.entries(progress?.phases || {}).some(
    ([phase_id, phase_state]) => VISUAL_EVIDENCE_PHASES.has(phase_id)
      && ['in_progress', 'changes_required'].includes(phase_state?.status),
  );
}

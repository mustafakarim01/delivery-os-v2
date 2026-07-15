import fs from 'node:fs';
import path from 'node:path';
import { read_yaml } from '../schema/loader.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { normalize_registry } from './registry.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';
import { is_stub_client_markdown } from './journey_review_package.mjs';
import { qa_stakeholder_pdf_file } from './qa_stakeholder_pdf.mjs';

import { MIN_WALKTHROUGH_VIDEO_BYTES } from './media_package.mjs';

const MIN_PDF_BYTES = 5 * 1024;

function count_pngs(dir_path) {
  if (!fs.existsSync(dir_path)) return 0;
  return fs.readdirSync(dir_path).filter((name) => name.endsWith('.png')).length;
}

function boundary_waiver_message(progress, journey_id) {
  const metadata = progress?.journeys?.[journey_id]?.exception_metadata;
  if (!metadata || metadata.exception_kind !== 'boundary_only') return null;
  const waived = Array.isArray(metadata.waive_required_artifact_types)
    ? metadata.waive_required_artifact_types
    : [];
  if (!waived.length) return null;
  return waived;
}

/**
 * @param {string} root_path
 * @param {{ config?: object | null, journey_id?: string | null }} options
 */
export function qa_journey_review_packages(root_path, options = {}) {
  const layout = detect_layout_from_disk(root_path, options.config ?? null);
  const registry = normalize_registry(read_yaml(layout.registry_abs()) || { journeys: {} });
  const progress = read_yaml(layout.progress_abs()) || { journeys: {} };
  const report = {
    ok: true,
    journeys: [],
    failures: [],
  };

  const journey_entries = Object.entries(registry.journeys || {})
    .filter(([journey_id]) => !options.journey_id || options.journey_id === journey_id);

  for (const [journey_id, journey] of journey_entries) {
    const review_dir = resolve_repo_path(root_path, layout.journey_review_dir_rel(journey_id, journey?.title));
    const machine_dir = resolve_repo_path(root_path, layout.journey_machine_dir_rel(journey_id, journey?.title));
    const waived_types = boundary_waiver_message(progress, journey_id) || [];
    const checks = {
      journey_id,
      review_dir,
      client_da: false,
      client_en: false,
      pdf: false,
      video_or_status: false,
      screenshots: false,
      journey_yaml: false,
      journey_spec: false,
      issues: [],
    };

    const da_path = path.join(review_dir, 'journey-client.da.md');
    const en_path = path.join(review_dir, 'journey-client.en.md');
    const pdf_path = path.join(review_dir, 'client-brief.pdf');
    const video_path = path.join(review_dir, 'walkthrough.mp4');
    const status_path = path.join(review_dir, 'media-status.md');

    if (fs.existsSync(da_path) && !is_stub_client_markdown(fs.readFileSync(da_path, 'utf8'))) {
      checks.client_da = true;
    } else {
      checks.issues.push('missing or stub journey-client.da.md');
    }

    if (fs.existsSync(en_path) && !is_stub_client_markdown(fs.readFileSync(en_path, 'utf8'))) {
      checks.client_en = true;
    } else {
      checks.issues.push('missing or stub journey-client.en.md');
    }

    if (waived_types.includes('journey_pdf')) {
      checks.pdf = true;
    } else if (fs.existsSync(pdf_path) && fs.statSync(pdf_path).size >= MIN_PDF_BYTES) {
      checks.pdf = true;
      const pdf_qa = qa_stakeholder_pdf_file(da_path, pdf_path, {
        locale: 'da',
        require_embedded_screenshots: !waived_types.includes('journey_pdf'),
      });
      if (!pdf_qa.ok) {
        checks.pdf = false;
        checks.issues.push(...pdf_qa.issues.map((issue) => `client-brief.pdf content QA: ${issue}`));
      }
    } else {
      checks.issues.push('missing or undersized client-brief.pdf');
    }

    if (waived_types.includes('walkthrough_video')) {
      if (fs.existsSync(video_path)) {
        checks.issues.push('boundary waiver conflicts with review/walkthrough.mp4 — remove waiver or remove video');
      } else {
        checks.video_or_status = fs.existsSync(status_path);
        if (!checks.video_or_status) checks.issues.push('missing media-status.md for waived video');
      }
    } else if (fs.existsSync(video_path) && fs.statSync(video_path).size >= MIN_WALKTHROUGH_VIDEO_BYTES) {
      checks.video_or_status = true;
    } else if (fs.existsSync(status_path)) {
      checks.video_or_status = true;
    } else {
      checks.issues.push(`missing walkthrough.mp4 (min ${MIN_WALKTHROUGH_VIDEO_BYTES} bytes) or media-status.md`);
    }

    if (waived_types.includes('journey_pdf') && fs.existsSync(pdf_path)) {
      checks.issues.push('boundary waiver conflicts with existing client-brief.pdf');
    }

    const desktop_count = count_pngs(path.join(review_dir, 'screenshots/desktop'));
    const mobile_count = count_pngs(path.join(review_dir, 'screenshots/mobile'));
    const is_boundary = Boolean(waived_types.length);
    checks.screenshots = desktop_count > 0 || mobile_count > 0 || is_boundary;
    if (!checks.screenshots) checks.issues.push('missing review screenshots');

    checks.journey_yaml = fs.existsSync(path.join(machine_dir, 'journey.yaml'));
    if (!checks.journey_yaml) checks.issues.push('missing journey.yaml');

    checks.journey_spec = fs.existsSync(path.join(machine_dir, 'journey-spec.md'));
    if (!checks.journey_spec) checks.issues.push('missing journey-spec.md');

    checks.ok = checks.issues.length === 0;
    if (!checks.ok) {
      report.ok = false;
      report.failures.push(...checks.issues.map((issue) => `${journey_id}: ${issue}`));
    }
    report.journeys.push(checks);
  }

  return report;
}

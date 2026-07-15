import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import { read_yaml } from '../schema/loader.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { frameio_walkthrough_upload_name, walkthrough_video_quality_errors } from './media_package.mjs';
import { normalize_registry } from './registry.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';
import { phase_index } from './phases.mjs';

export const CHAT_CLASS_JOURNEY_IDS = new Set([
  'Journey-005',
  'Journey-006',
  'Journey-007',
  'Journey-008',
  'Journey-010',
  'Journey-018',
]);

export const STANDARD_MAX_DURATION_SECONDS = 240;
export const CHAT_MAX_DURATION_SECONDS = 360;
export const ABSOLUTE_MAX_DURATION_SECONDS = 300;

/**
 * @param {string} video_path
 * @returns {number | null}
 */
export function probe_video_duration_seconds(video_path) {
  if (!fs.existsSync(video_path)) return null;

  try {
    const output = execSync(
      `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 ${JSON.stringify(video_path)}`,
      { encoding: 'utf8' },
    ).trim();
    const seconds = Number.parseFloat(output);

    return Number.isFinite(seconds) ? seconds : null;
  } catch {
    return null;
  }
}

/**
 * @param {string} root_path
 * @param {string} journey_id
 * @returns {string | null}
 */
function find_recording_outcome_path(root_path, journey_id) {
  const evidence_root = resolve_repo_path(root_path, 'docs/delivery/machine/evidence');

  for (const folder of ['production-recordings', 'prototype-recordings']) {
    const outcome_path = path.join(evidence_root, folder, `${journey_id}-recording-outcome.json`);
    if (fs.existsSync(outcome_path)) {
      return outcome_path;
    }
  }

  return null;
}

/**
 * @param {object} progress
 * @param {string} journey_id
 * @returns {boolean}
 */
function video_is_waived(progress, journey_id) {
  const metadata = progress?.journeys?.[journey_id]?.exception_metadata;
  if (!metadata || metadata.exception_kind !== 'boundary_only') return false;
  const waived = metadata.waive_required_artifact_types;
  return Array.isArray(waived) && waived.includes('walkthrough_video');
}

/**
 * @param {string} root_path
 * @param {{ config?: object | null, journey_id?: string | null, require_production_outcome?: boolean }} [options]
 */
export function qa_walkthrough_recording(root_path, options = {}) {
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
    const checks = {
      journey_id,
      ok: true,
      issues: [],
    };

    if (video_is_waived(progress, journey_id)) {
      report.journeys.push(checks);
      continue;
    }

    const review_dir = resolve_repo_path(root_path, layout.journey_review_dir_rel(journey_id, journey?.title));
    const review_video_path = path.join(review_dir, 'walkthrough.mp4');
    const journey_folder = path.basename(review_dir);

    if (!fs.existsSync(review_video_path)) {
      checks.issues.push('missing review/walkthrough.mp4');
    }

    const outcome_path = find_recording_outcome_path(root_path, journey_id);
    if (!outcome_path) {
      checks.issues.push('missing recording-outcome.json in production-recordings or prototype-recordings');
    } else {
      const outcome = JSON.parse(fs.readFileSync(outcome_path, 'utf8'));

      if (options.require_production_outcome !== false && outcome.evidence_mode !== 'production') {
        checks.issues.push('recording-outcome.json evidence_mode must be production for handoff');
      }

      if (outcome.status !== 'ok') {
        checks.issues.push(`recording outcome status is ${outcome.status}: ${outcome.error_message || 'unknown error'}`);
      }

      if (CHAT_CLASS_JOURNEY_IDS.has(journey_id)) {
        if (!outcome.assistant_reply_observed) {
          checks.issues.push('chat-class journey missing assistant_reply_observed in recording outcome');
        }
        if (!Array.isArray(outcome.emitted_states) || !outcome.emitted_states.includes('chat-assistant-reply')) {
          checks.issues.push('chat-class journey never emitted chat-assistant-reply state');
        }
      }
    }

    const duration_seconds = probe_video_duration_seconds(review_video_path);
    if (duration_seconds === null) {
      checks.issues.push('unable to probe walkthrough.mp4 duration with ffprobe');
    } else if (duration_seconds > ABSOLUTE_MAX_DURATION_SECONDS) {
      checks.issues.push(`walkthrough.mp4 duration ${Math.round(duration_seconds)}s exceeds absolute max ${ABSOLUTE_MAX_DURATION_SECONDS}s`);
    } else if (
      CHAT_CLASS_JOURNEY_IDS.has(journey_id)
      && duration_seconds > CHAT_MAX_DURATION_SECONDS
    ) {
      checks.issues.push(`chat-class walkthrough duration ${Math.round(duration_seconds)}s exceeds max ${CHAT_MAX_DURATION_SECONDS}s`);
    } else if (
      !CHAT_CLASS_JOURNEY_IDS.has(journey_id)
      && duration_seconds > STANDARD_MAX_DURATION_SECONDS
    ) {
      checks.issues.push(`walkthrough duration ${Math.round(duration_seconds)}s exceeds max ${STANDARD_MAX_DURATION_SECONDS}s`);
    }

    checks.issues.push(...walkthrough_video_quality_errors(review_video_path, {
      validation_mode: options.validation_mode || 'ci',
    }));

    const expected_upload_name = frameio_walkthrough_upload_name(journey_folder, 'production', 'da');
    if (expected_upload_name === 'walkthrough.mp4') {
      checks.issues.push('invalid Frame.io walkthrough upload name');
    }

    checks.ok = checks.issues.length === 0;
    if (!checks.ok) {
      report.ok = false;
      report.failures.push(...checks.issues.map((issue) => `${journey_id}: ${issue}`));
    }

    report.journeys.push(checks);
  }

  return report;
}

const WALKTHROUGH_RECORDING_START_PHASE = '12_production_visual_ux_review';

/**
 * @param {object} progress
 * @returns {boolean}
 */
function walkthrough_recording_required(progress) {
  for (const [phase_id, phase_state] of Object.entries(progress?.phases || {})) {
    if (phase_index(phase_id) < phase_index(WALKTHROUGH_RECORDING_START_PHASE)) continue;
    if (['in_progress', 'approved'].includes(phase_state?.status)) return true;
  }
  return false;
}

/**
 * @param {string} root_path
 * @param {{ config?: object | null, progress_doc?: object | null, journey_id?: string | null }} [options]
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validate_walkthrough_recording(root_path, options = {}) {
  if (options.progress_doc && !walkthrough_recording_required(options.progress_doc)) {
    return { valid: true, errors: [] };
  }

  const report = qa_walkthrough_recording(root_path, options);
  return {
    valid: report.ok,
    errors: report.failures,
  };
}

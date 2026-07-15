import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

import { read_yaml } from '../schema/loader.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { normalize_registry } from './registry.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';
import { MIN_WALKTHROUGH_VIDEO_BYTES } from './media_package.mjs';

const MIN_SCRIPT_CHARS = 200;
const GENERIC_EXPECTED_STATES = new Set([
  'Stakeholder can identify journey actor and goal.',
  'Primary path completes with visible UI state changes.',
  'Final state remains visible for stakeholder review.',
]);

/**
 * @param {string} value
 * @returns {boolean}
 */
function has_text(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

/**
 * @param {string} file_path
 * @returns {string | null}
 */
function read_text_if_exists(file_path) {
  if (!fs.existsSync(file_path)) return null;
  return fs.readFileSync(file_path, 'utf8');
}

/**
 * @param {string} absolute_path
 * @returns {string | null}
 */
function sha256_file(absolute_path) {
  if (!fs.existsSync(absolute_path)) return null;
  return crypto.createHash('sha256').update(fs.readFileSync(absolute_path)).digest('hex');
}

/**
 * @param {string} markdown
 * @returns {string[]}
 */
function extract_step_keywords(markdown) {
  if (!markdown) return [];
  const section = markdown.match(/## Hvad sker der trin for trin\s+([\s\S]*?)(?:\n## |\n$)/);
  if (!section) return [];
  return section[1]
    .split('\n')
    .map((line) => line.replace(/^\d+\.\s+/, '').trim())
    .filter((line) => line.length > 8)
    .map((line) => line.slice(0, 24).toLowerCase());
}

/**
 * @param {string} script_text
 * @param {string[]} keywords
 * @returns {boolean}
 */
function script_references_journey_steps(script_text, keywords) {
  if (!script_text || !keywords.length) return false;
  const lowered = script_text.toLowerCase();
  const hits = keywords.filter((keyword) => lowered.includes(keyword.slice(0, 16)));
  return hits.length >= Math.min(2, keywords.length);
}

/**
 * @param {object[]} shot_list
 * @returns {boolean}
 */
function is_generic_shot_list(shot_list) {
  if (!Array.isArray(shot_list) || shot_list.length < 3) return true;
  const shot_ids = shot_list.map((shot) => shot.shot_id);
  const has_only_generic_ids = shot_ids.every((shot_id) => (
    shot_id === 'journey_intro' || shot_id === 'happy_path' || shot_id === 'approval_summary'
  ));
  const generic_states = shot_list.filter((shot) => GENERIC_EXPECTED_STATES.has(String(shot.expected_state || '').trim()));
  return has_only_generic_ids && generic_states.length >= 2;
}

/**
 * @param {string} transcript_text
 * @param {object[]} shot_list
 * @returns {boolean}
 */
function transcript_covers_shots(transcript_text, shot_list) {
  if (!transcript_text || !Array.isArray(shot_list) || !shot_list.length) return false;
  const covered = shot_list.filter((shot) => transcript_text.includes(`## ${shot.shot_id}`));
  return covered.length === shot_list.length;
}

/**
 * @param {string} root_path
 * @param {string} recording_script_rel
 * @param {object} manifest
 * @returns {string[]}
 */
function recording_chapter_errors(root_path, recording_script_rel, manifest) {
  const errors = [];
  if (manifest.chapters_emitted === true) {
    return errors;
  }

  const recording_script_abs = resolve_repo_path(root_path, recording_script_rel);
  const helper_abs = resolve_repo_path(root_path, 'scripts/visual-verification/walkthrough_chapters.mjs');
  const script_text = read_text_if_exists(recording_script_abs);
  const helper_text = read_text_if_exists(helper_abs);
  const combined = `${script_text || ''}\n${helper_text || ''}`;

  if (!/showChapter|show_shot_chapter|chapter_wrapped_emit_state/.test(combined)) {
    errors.push('recording pipeline must emit Danish showChapter cards (chapters_emitted: true or showChapter in recorder)');
  }

  return errors;
}

/**
 * @param {string} root_path
 * @param {string} journey_id
 * @returns {{ prototype_hash: string | null, production_hash: string | null }}
 */
function prototype_production_hashes(root_path, journey_id) {
  const prototype_dir = resolve_repo_path(root_path, 'docs/delivery/machine/evidence/prototype-recordings');
  const production_dir = resolve_repo_path(root_path, 'docs/delivery/machine/evidence/production-recordings');

  const prototype_match = fs.existsSync(prototype_dir)
    ? fs.readdirSync(prototype_dir).find((name) => name.startsWith(`${journey_id}-`))
    : null;
  const production_match = fs.existsSync(production_dir)
    ? fs.readdirSync(production_dir).find((name) => name.startsWith(`${journey_id}-`))
    : null;

  return {
    prototype_hash: prototype_match
      ? sha256_file(path.join(prototype_dir, prototype_match))
      : null,
    production_hash: production_match
      ? sha256_file(path.join(production_dir, production_match))
      : null,
  };
}

/**
 * @param {object} progress
 * @param {string} journey_id
 * @returns {string[] | null}
 */
function waived_artifact_types(progress, journey_id) {
  const metadata = progress?.journeys?.[journey_id]?.exception_metadata;
  if (!metadata || metadata.exception_kind !== 'boundary_only') return null;
  const waived = metadata.waive_required_artifact_types;
  return Array.isArray(waived) ? waived : null;
}

/**
 * @param {string} root_path
 * @param {{ config?: object | null, journey_id?: string | null, include_handoff_paths?: boolean }} [options]
 */
export function qa_walkthrough_content(root_path, options = {}) {
  const layout = detect_layout_from_disk(root_path, options.config ?? null);
  const registry = normalize_registry(read_yaml(layout.registry_abs()) || { journeys: {} });
  const progress = read_yaml(layout.progress_abs()) || { journeys: {} };

  const report = {
    ok: true,
    journeys: [],
    failures: [],
    handoff_path_issues: [],
  };

  const journey_entries = Object.entries(registry.journeys || {})
    .filter(([journey_id]) => !options.journey_id || options.journey_id === journey_id);

  for (const [journey_id, journey] of journey_entries) {
    const machine_dir = resolve_repo_path(root_path, layout.journey_machine_dir_rel(journey_id, journey?.title));
    const review_dir = resolve_repo_path(root_path, layout.journey_review_dir_rel(journey_id, journey?.title));

    const manifest_path = path.join(machine_dir, 'walkthrough-source.yaml');
    const script_path = path.join(machine_dir, 'walkthrough-script.md');
    const transcript_path = path.join(machine_dir, 'walkthrough-transcript.md');
    const client_da_path = path.join(review_dir, 'journey-client.da.md');
    const review_video_path = path.join(review_dir, 'walkthrough.mp4');
    const media_status_path = path.join(review_dir, 'media-status.md');

    const checks = {
      journey_id,
      ok: true,
      issues: [],
    };

    const waived = waived_artifact_types(progress, journey_id) || [];
    const video_waived = waived.includes('walkthrough_video');

    if (video_waived && fs.existsSync(review_video_path)) {
      checks.issues.push('boundary waiver conflicts with existing review/walkthrough.mp4 — remove waiver or remove video');
    }

    if (video_waived && fs.existsSync(media_status_path)) {
      const status_text = read_text_if_exists(media_status_path) || '';
      if (/walkthrough_video/.test(status_text) && fs.existsSync(review_video_path)) {
        checks.issues.push('media-status.md waives walkthrough_video but walkthrough.mp4 exists');
      }
    }

    if (!video_waived) {
      if (!fs.existsSync(review_video_path)) {
        checks.issues.push('missing review/walkthrough.mp4 for non-waived journey');
      } else if (fs.statSync(review_video_path).size < MIN_WALKTHROUGH_VIDEO_BYTES) {
        checks.issues.push(`review/walkthrough.mp4 below minimum ${MIN_WALKTHROUGH_VIDEO_BYTES} bytes`);
      }
    }

    const manifest = fs.existsSync(manifest_path) ? read_yaml(manifest_path) : null;
    const script_text = read_text_if_exists(script_path) || '';
    const transcript_text = read_text_if_exists(transcript_path) || '';
    const client_da_text = read_text_if_exists(client_da_path) || '';
    const shot_list = manifest?.shot_list || manifest?.shots || [];

    if (!manifest) {
      checks.issues.push('missing walkthrough-source.yaml');
    } else {
      if (is_generic_shot_list(shot_list)) {
        checks.issues.push('shot_list uses generic copy-pasted scenes instead of journey-specific steps');
      }
      checks.issues.push(...recording_chapter_errors(
        root_path,
        manifest.recording_script,
        manifest,
      ));
      if (!has_text(manifest.transcript_path) && !has_text(manifest.caption_path)) {
        checks.issues.push('walkthrough-source.yaml must include transcript_path or caption_path');
      }
    }

    if (script_text.length < MIN_SCRIPT_CHARS) {
      checks.issues.push(`walkthrough-script.md is stub content (< ${MIN_SCRIPT_CHARS} chars)`);
    } else if (!script_references_journey_steps(script_text, extract_step_keywords(client_da_text))) {
      checks.issues.push('walkthrough-script.md does not reference journey-client.da.md step keywords');
    }

    if (!transcript_covers_shots(transcript_text, shot_list)) {
      checks.issues.push('walkthrough-transcript.md missing per-shot entries for every shot_list shot_id');
    }

    const lineage = prototype_production_hashes(root_path, journey_id);
    if (
      lineage.prototype_hash
      && lineage.production_hash
      && lineage.prototype_hash === lineage.production_hash
      && !video_waived
    ) {
      checks.issues.push('production recording hash matches prototype recording — re-capture required for handoff');
    }

    checks.ok = checks.issues.length === 0;
    if (!checks.ok) {
      report.ok = false;
      report.failures.push(...checks.issues.map((issue) => `${journey_id}: ${issue}`));
    }
    report.journeys.push(checks);
  }

  if (options.include_handoff_paths !== false) {
    const handoff_path = resolve_repo_path(root_path, 'docs/delivery/review/handoff/client-handoff.yaml');
    if (fs.existsSync(handoff_path)) {
      const handoff = read_yaml(handoff_path);
      const video_paths = handoff?.package_contents?.walkthrough_video_paths || [];
      for (const video_path of video_paths) {
        if (typeof video_path !== 'string') continue;
        if (!video_path.includes('review/journeys/') || !video_path.endsWith('/walkthrough.mp4')) {
          report.handoff_path_issues.push(
            `client-handoff.yaml must reference review/journeys/*/walkthrough.mp4, not ${video_path}`,
          );
          report.ok = false;
        }
      }
      if (report.handoff_path_issues.length) {
        report.failures.push(...report.handoff_path_issues);
      }
    }
  }

  return report;
}

import { phase_index } from './phases.mjs';

const WALKTHROUGH_CONTENT_START_PHASE = '06_prototype_build';

function walkthrough_content_required(progress) {
  for (const [phase_id, phase_state] of Object.entries(progress?.phases || {})) {
    if (phase_index(phase_id) < phase_index(WALKTHROUGH_CONTENT_START_PHASE)) continue;
    if (['in_progress', 'approved'].includes(phase_state?.status)) return true;
  }
  return false;
}

/**
 * @param {string} root_path
 * @param {{ config?: object | null, progress_doc?: object | null }} [options]
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validate_walkthrough_content(root_path, options = {}) {
  if (options.progress_doc && !walkthrough_content_required(options.progress_doc)) {
    return { valid: true, errors: [] };
  }
  const report = qa_walkthrough_content(root_path, options);
  return {
    valid: report.ok,
    errors: report.failures,
  };
}

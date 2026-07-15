import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import YAML from 'yaml';
import crypto from 'node:crypto';
import {
  FRAMEIO_REQUIRED_REVIEW_SCOPE_FIELDS,
  is_canonical_frameio_manifest_path,
} from '../adapters/frameio.mjs';
import {
  is_known_artifact_role,
  schema_name_for_artifact_role,
} from '../schema/artifact_contracts.mjs';
import { validate_document } from '../schema/loader.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { qa_stakeholder_pdf_file } from './qa_stakeholder_pdf.mjs';

export const MIN_JOURNEY_PDF_BYTES = 2_048;
export const MIN_WALKTHROUGH_VIDEO_BYTES = 50_000;
export const MIN_SCREENSHOT_BYTES = 1_024;
export const MIN_RECORDING_BYTES = 50_000;
export const MIN_WALKTHROUGH_WIDTH = 1280;
export const MIN_WALKTHROUGH_HEIGHT = 720;
export const MIN_WALKTHROUGH_BITRATE = 400_000;

/**
 * @param {string} journey_folder
 * @param {'prototype' | 'production'} phase
 * @param {string} [locale]
 * @returns {string}
 */
export function frameio_walkthrough_upload_name(journey_folder, phase = 'production', locale = 'da') {
  return `${journey_folder}-${phase}-walkthrough.${locale}.mp4`;
}

const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif']);
const VIDEO_EXTENSIONS = new Set(['.mp4', '.mov', '.m4v', '.webm']);
const MARKDOWN_EXTENSIONS = new Set(['.md', '.markdown']);
const JSON_EXTENSIONS = new Set(['.json']);
const YAML_EXTENSIONS = new Set(['.yaml', '.yml']);
const XML_EXTENSIONS = new Set(['.xml']);
const TEXT_EXTENSIONS = new Set(['.txt', '.log']);
const HTML_EXTENSIONS = new Set(['.html', '.htm']);
const LOCAL_ONLY_MEDIA_TYPES = new Set(['journey_pdf', 'walkthrough_video']);
const REQUIRED_FRAMEIO_MEDIA_TYPES = new Set(['journey_pdf', 'walkthrough_video']);
const WALKTHROUGH_CAPTURE_METHODS = new Set(['playwright_screencast']);
const VISUAL_PHASES = new Set([
  '07_prototype_visual_ux_review',
  '12_production_visual_ux_review',
]);

const EVIDENCE_KIND_RULES = {
  screenshot: { extensions: IMAGE_EXTENSIONS, requires_image_signature: true, min_bytes: MIN_SCREENSHOT_BYTES },
  recording: { extensions: VIDEO_EXTENSIONS, requires_video_signature: true, min_bytes: MIN_RECORDING_BYTES },
  browser_snapshot: { extensions: new Set([...JSON_EXTENSIONS, ...YAML_EXTENSIONS, ...TEXT_EXTENSIONS, ...HTML_EXTENSIONS]) },
  test_result: { extensions: new Set([...JSON_EXTENSIONS, ...YAML_EXTENSIONS, ...XML_EXTENSIONS, ...TEXT_EXTENSIONS]) },
  approval_file: { extensions: new Set([...MARKDOWN_EXTENSIONS, ...JSON_EXTENSIONS, ...YAML_EXTENSIONS, ...TEXT_EXTENSIONS]) },
  github_check: { extensions: new Set([...JSON_EXTENSIONS, ...YAML_EXTENSIONS, ...TEXT_EXTENSIONS]) },
  external_feedback: { extensions: new Set([...MARKDOWN_EXTENSIONS, ...JSON_EXTENSIONS, ...YAML_EXTENSIONS, ...TEXT_EXTENSIONS]) },
  accessibility_report: { extensions: new Set([...JSON_EXTENSIONS, ...YAML_EXTENSIONS, ...TEXT_EXTENSIONS, ...HTML_EXTENSIONS]) },
  frameio_review: { extensions: JSON_EXTENSIONS },
  feedback_reconciliation: { extensions: new Set([...MARKDOWN_EXTENSIONS, ...JSON_EXTENSIONS, ...YAML_EXTENSIONS, ...TEXT_EXTENSIONS]) },
  po_chat_audit: { extensions: YAML_EXTENSIONS },
  viability_audit_report: { extensions: YAML_EXTENSIONS },
  journey_markdown: { extensions: MARKDOWN_EXTENSIONS },
  journey_visual_flow: { extensions: new Set([...IMAGE_EXTENSIONS, '.svg', '.mmd', ...MARKDOWN_EXTENSIONS]) },
  journey_pdf: { extensions: new Set(['.pdf']), requires_pdf_signature: true, min_bytes: MIN_JOURNEY_PDF_BYTES },
  walkthrough_video: { extensions: VIDEO_EXTENSIONS, requires_video_signature: true, min_bytes: MIN_WALKTHROUGH_VIDEO_BYTES },
  feature_markdown: { extensions: MARKDOWN_EXTENSIONS },
  feature_official_doc_refs: { extensions: YAML_EXTENSIONS },
  feature_design_rationale: { extensions: YAML_EXTENSIONS },
  feature_review_summary: { extensions: MARKDOWN_EXTENSIONS },
  journey_design_rationale: { extensions: YAML_EXTENSIONS },
  visual_identity_spec: { extensions: YAML_EXTENSIONS },
};

function lower_extension(file_path) {
  return path.extname(file_path || '').toLowerCase();
}

function has_non_empty_string(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function as_string_array(value) {
  if (!Array.isArray(value)) return [];
  return value.filter((item) => typeof item === 'string' && item.trim().length > 0);
}

function boundary_media_waiver(progress, journey_id) {
  const metadata = progress?.journeys?.[journey_id]?.exception_metadata;
  if (!metadata || metadata.exception_kind !== 'boundary_only') return null;

  const waived = new Set(as_string_array(metadata.waive_required_artifact_types));
  const waives_frameio_media = [...REQUIRED_FRAMEIO_MEDIA_TYPES].every((artifact_type) => waived.has(artifact_type));
  if (!waives_frameio_media) return null;

  return metadata;
}

function frameio_required_journey_ids(registry, progress = null) {
  return Object.keys(registry?.journeys || {})
    .filter((journey_id) => !boundary_media_waiver(progress, journey_id))
    .sort();
}

export function list_boundary_journey_ids(registry, progress = null) {
  return Object.keys(registry?.journeys || {})
    .filter((journey_id) => boundary_media_waiver(progress, journey_id))
    .sort();
}

export function list_media_journey_ids(registry, progress = null) {
  return frameio_required_journey_ids(registry, progress);
}

function sha256_file(file_path) {
  return `sha256:${crypto.createHash('sha256').update(fs.readFileSync(file_path)).digest('hex')}`;
}

function normalize_validation_mode(options = {}) {
  const mode = String(options.validation_mode || 'local').toLowerCase();
  return mode === 'ci' ? 'ci' : 'local';
}

function missing_local_media_allowed({
  evidence_type,
  scope = {},
  record_hash = null,
  options = {},
}) {
  if (normalize_validation_mode(options) !== 'ci') {
    return { allowed: false, errors: [] };
  }
  if (!LOCAL_ONLY_MEDIA_TYPES.has(evidence_type)) {
    return { allowed: false, errors: [] };
  }

  const errors = [];
  if (scope.storage_policy !== 'local_only') {
    errors.push(`${evidence_type} missing file in CI must set scope.storage_policy to local_only`);
  }
  if (!has_non_empty_string(scope.regeneration_instructions)) {
    errors.push(`${evidence_type} missing file in CI must set scope.regeneration_instructions`);
  }
  if (!has_non_empty_string(scope.binary_source_manifest_path)) {
    errors.push(`${evidence_type} missing file in CI must set scope.binary_source_manifest_path`);
  }
  if (!record_hash || !/^sha256:/.test(record_hash)) {
    errors.push(`${evidence_type} missing file in CI must retain a valid sha256 hash`);
  }

  return { allowed: errors.length === 0, errors };
}

function as_ascii(buffer, max_bytes = 256) {
  const slice = buffer.subarray(0, Math.min(buffer.length, max_bytes));
  return slice.toString('utf8');
}

function read_file_header(absolute_path, max_bytes = 4_096) {
  const handle = fs.openSync(absolute_path, 'r');
  try {
    const buffer = Buffer.alloc(max_bytes);
    const bytes_read = fs.readSync(handle, buffer, 0, max_bytes, 0);
    return buffer.subarray(0, bytes_read);
  } finally {
    fs.closeSync(handle);
  }
}

function has_png_signature(header_buffer) {
  if (header_buffer.length < 8) return false;
  return header_buffer[0] === 0x89
    && header_buffer[1] === 0x50
    && header_buffer[2] === 0x4E
    && header_buffer[3] === 0x47
    && header_buffer[4] === 0x0D
    && header_buffer[5] === 0x0A
    && header_buffer[6] === 0x1A
    && header_buffer[7] === 0x0A;
}

function has_jpeg_signature(header_buffer) {
  return header_buffer.length >= 3
    && header_buffer[0] === 0xFF
    && header_buffer[1] === 0xD8
    && header_buffer[2] === 0xFF;
}

function has_gif_signature(header_buffer) {
  if (header_buffer.length < 6) return false;
  const signature = header_buffer.toString('ascii', 0, 6);
  return signature === 'GIF87a' || signature === 'GIF89a';
}

function has_webp_signature(header_buffer) {
  if (header_buffer.length < 12) return false;
  return header_buffer.toString('ascii', 0, 4) === 'RIFF'
    && header_buffer.toString('ascii', 8, 12) === 'WEBP';
}

function has_image_signature(absolute_path) {
  if (!fs.existsSync(absolute_path)) return false;
  const header = read_file_header(absolute_path, 64);
  return has_png_signature(header)
    || has_jpeg_signature(header)
    || has_gif_signature(header)
    || has_webp_signature(header);
}

function has_pdf_signature(absolute_path) {
  if (!fs.existsSync(absolute_path)) return false;
  const header = read_file_header(absolute_path, 16);
  return header.toString('ascii', 0, 5) === '%PDF-';
}

function has_video_signature(absolute_path) {
  if (!fs.existsSync(absolute_path)) return false;
  const header = read_file_header(absolute_path, 32);
  if (header.length >= 8 && header.toString('ascii', 4, 8) === 'ftyp') return true;
  if (header.length >= 4
    && header[0] === 0x1A
    && header[1] === 0x45
    && header[2] === 0xDF
    && header[3] === 0xA3) return true;
  return false;
}

function is_probably_text(header_buffer) {
  if (!header_buffer.length) return true;
  let non_text_bytes = 0;
  for (let index = 0; index < header_buffer.length; index += 1) {
    const byte = header_buffer[index];
    if (byte === 9 || byte === 10 || byte === 13) continue;
    if (byte >= 32 && byte <= 126) continue;
    if (byte >= 160) continue;
    non_text_bytes += 1;
  }
  return (non_text_bytes / header_buffer.length) <= 0.1;
}

function looks_like_markdown_content(absolute_path) {
  if (!fs.existsSync(absolute_path)) return false;
  const header = read_file_header(absolute_path, 2_048);
  if (!is_probably_text(header)) return false;
  const sample = as_ascii(header, 2_048);
  return /(^|\n)\s{0,3}(#{1,6}\s|[-*]\s|\d+\.\s|```|\[[^\]]+\]\([^)]+\))/.test(sample);
}

function read_text_preview(absolute_path, max_bytes = 200_000) {
  const content = fs.readFileSync(absolute_path);
  return content.subarray(0, Math.min(content.length, max_bytes)).toString('utf8');
}

function safe_parse_structured_text(file_path, text_preview) {
  const extension = lower_extension(file_path);
  try {
    if (extension === '.json') return { parsed: JSON.parse(text_preview), parser: 'json' };
    if (YAML_EXTENSIONS.has(extension)) return { parsed: YAML.parse(text_preview), parser: 'yaml' };
  } catch {
    return { parsed: null, parser: null };
  }
  return { parsed: null, parser: null };
}

function artifact_role_schema_error({
  evidence_type,
  file_path,
  absolute_path,
  scope = {},
}) {
  if (evidence_type !== 'approval_file') return null;
  const artifact_role = String(scope.artifact_role || '').trim();
  if (!artifact_role) return null;
  if (!is_known_artifact_role(artifact_role)) {
    return `approval_file artifact_role ${artifact_role} is not registered in Delivery OS artifact contracts`;
  }
  const schema_name = schema_name_for_artifact_role(artifact_role);
  if (!schema_name) return null;
  const extension = lower_extension(file_path);
  if (!(extension === '.json' || YAML_EXTENSIONS.has(extension))) {
    return `approval_file artifact_role ${artifact_role} evidence ${file_path} must be JSON/YAML for ${schema_name}; plain Markdown cannot satisfy schema-backed gate artifacts`;
  }

  const text_preview = read_text_preview(absolute_path, 2_000_000);
  const { parsed } = safe_parse_structured_text(file_path, text_preview);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return `approval_file artifact_role ${artifact_role} evidence ${file_path} must be a JSON/YAML object`;
  }

  const validation = validate_document(schema_name, parsed);
  if (validation.valid) return null;
  return `approval_file artifact_role ${artifact_role} evidence ${file_path} failed ${schema_name}: ${validation.errors[0]}`;
}

function normalize_status_value(value) {
  return String(value || '').trim().toLowerCase();
}

function has_failed_status_value(value) {
  const normalized = normalize_status_value(value);
  return new Set(['failed', 'failure', 'error', 'errored', 'cancelled', 'timed_out']).has(normalized);
}

function collect_failure_signals(node, node_path = 'root', depth = 0, signals = []) {
  if (depth > 7 || node === null || node === undefined) return signals;
  if (Array.isArray(node)) {
    for (let index = 0; index < node.length; index += 1) {
      collect_failure_signals(node[index], `${node_path}[${index}]`, depth + 1, signals);
    }
    return signals;
  }
  if (typeof node !== 'object') return signals;

  for (const [raw_key, value] of Object.entries(node)) {
    const key = String(raw_key).toLowerCase();
    const value_number = Number(value);

    if (['status', 'result', 'conclusion', 'state', 'outcome'].includes(key)
      && has_failed_status_value(value)) {
      signals.push(`${node_path}.${key}=${String(value)}`);
    }

    if (['pass', 'passed', 'ok', 'success', 'succeeded'].includes(key) && value === false) {
      signals.push(`${node_path}.${key}=false`);
    }

    if (['failures', 'failed', 'errors', 'error_count', 'failed_checks', 'failed_steps', 'violation_count'].includes(key)
      && Number.isFinite(value_number)
      && value_number > 0) {
      signals.push(`${node_path}.${key}=${value_number}`);
    }

    if (['violations', 'failed_requests', 'console_errors', 'unresolved_comment_ids'].includes(key)
      && Array.isArray(value)
      && value.length > 0) {
      signals.push(`${node_path}.${key}[${value.length}]`);
    }

    collect_failure_signals(value, `${node_path}.${key}`, depth + 1, signals);
  }

  return signals;
}

function failed_test_result_error(file_path, absolute_path) {
  const extension = lower_extension(file_path);
  const text_preview = read_text_preview(absolute_path, 200_000);

  if (extension === '.xml') {
    const failure_count_matches = text_preview.match(/\b(?:failures|errors)="(\d+)"/gi) || [];
    for (const match of failure_count_matches) {
      const number_match = match.match(/"(\d+)"/);
      if (number_match && Number(number_match[1]) > 0) {
        return `test result ${file_path} reports non-zero ${match}`;
      }
    }
    if (/<failure\b/i.test(text_preview) || /<error\b/i.test(text_preview)) {
      return `test result ${file_path} includes failing test entries`;
    }
    return null;
  }

  const { parsed } = safe_parse_structured_text(file_path, text_preview);
  if (parsed && typeof parsed === 'object') {
    const signals = collect_failure_signals(parsed);
    if (signals.length) return `test result ${file_path} indicates failure (${signals[0]})`;
  }

  if (/\bfail(?:ed|ure)?s?\s*[:=]\s*[1-9]\d*/i.test(text_preview)) {
    return `test result ${file_path} reports failures in plain text`;
  }

  return null;
}

function failed_github_check_error(file_path, absolute_path) {
  const text_preview = read_text_preview(absolute_path, 200_000);
  const { parsed } = safe_parse_structured_text(file_path, text_preview);
  if (parsed && typeof parsed === 'object') {
    const signals = collect_failure_signals(parsed);
    if (signals.length) return `github check ${file_path} indicates failure (${signals[0]})`;
  }

  if (/\bconclusion\s*[:=]\s*(failure|failed|cancelled|timed_out|error)\b/i.test(text_preview)) {
    return `github check ${file_path} reports non-passing conclusion`;
  }

  return null;
}

function failed_visual_report_error(type, file_path, absolute_path, scope = {}) {
  if (!VISUAL_PHASES.has(scope.phase)) return null;
  const text_preview = read_text_preview(absolute_path, 200_000);
  const { parsed } = safe_parse_structured_text(file_path, text_preview);
  if (parsed && typeof parsed === 'object') {
    const signals = collect_failure_signals(parsed);
    if (signals.length) return `${type} ${file_path} reports failed visual evidence (${signals[0]})`;
  }
  if (/\b(status|result|conclusion)\s*[:=]\s*(failed|failure|error)\b/i.test(text_preview)) {
    return `${type} ${file_path} includes explicit failure status`;
  }
  return null;
}

function invalid_extension_error(type, file_path, allowed_extensions) {
  const extension = lower_extension(file_path);
  if (allowed_extensions.has(extension)) return null;
  return `${type} evidence ${file_path} must use one of: ${[...allowed_extensions].join(', ')}`;
}

function placeholder_text_detected(absolute_path) {
  if (!fs.existsSync(absolute_path)) return false;
  const header = read_file_header(absolute_path, 4_096);
  if (!is_probably_text(header)) return false;
  const sample = as_ascii(header, 4_096).toLowerCase();
  return /(placeholder|replace-me|todo|tbd|lorem ipsum)/.test(sample);
}

function has_journey_pdf_waiver(progress, journey_id) {
  const metadata = progress?.journeys?.[journey_id]?.exception_metadata;
  if (!metadata || metadata.exception_kind !== 'boundary_only') return false;
  const waived = as_string_array(metadata.waive_required_artifact_types);
  return waived.includes('journey_pdf');
}

function stakeholder_pdf_manifest_errors(manifest_path, root_path, pdf_path, options = {}) {
  const errors = [];
  const absolute_manifest_path = resolve_repo_path(root_path, manifest_path);
  if (!fs.existsSync(absolute_manifest_path)) return errors;

  const text_preview = read_text_preview(absolute_manifest_path, 200_000);
  const { parsed } = safe_parse_structured_text(manifest_path, text_preview);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return errors;

  const primary_source = parsed.primary_source || parsed.source_refs?.[0];
  if (!has_non_empty_string(primary_source)) return errors;

  const markdown_abs = resolve_repo_path(root_path, primary_source);
  const pdf_abs = resolve_repo_path(root_path, parsed.output_path || pdf_path);
  const journey_id = parsed.journey_id;
  const require_embedded_screenshots = journey_id && has_journey_pdf_waiver(options.progress, journey_id)
    ? false
    : true;
  const pdf_qa = qa_stakeholder_pdf_file(markdown_abs, pdf_abs, {
    locale: 'da',
    require_embedded_screenshots,
  });
  if (!pdf_qa.ok) {
    errors.push(...pdf_qa.issues.map((issue) => `stakeholder PDF QA failed: ${issue}`));
  }

  const embedded_desktop_count = Number(parsed.embedded_desktop_count);
  if (require_embedded_screenshots && Number.isFinite(embedded_desktop_count) && embedded_desktop_count < 1) {
    errors.push('client-pdf-source.yaml embedded_desktop_count must be at least 1');
  }

  if (has_non_empty_string(parsed.source_md_sha256) && fs.existsSync(markdown_abs)) {
    if (sha256_file(markdown_abs) !== parsed.source_md_sha256) {
      errors.push('client-pdf-source.yaml source_md_sha256 does not match journey-client.da.md');
    }
  }

  return errors;
}

function media_source_manifest_errors(evidence_type, file_path, scope = {}, options = {}) {
  if (!LOCAL_ONLY_MEDIA_TYPES.has(evidence_type)) return [];
  const errors = [];
  const manifest_path = scope.binary_source_manifest_path;
  if (!has_non_empty_string(manifest_path)) {
    return [`${evidence_type} evidence ${file_path} requires scope.binary_source_manifest_path with source coverage and review metadata`];
  }
  if (!options.root_path) return errors;

  const absolute_manifest_path = resolve_repo_path(options.root_path, manifest_path);
  if (!fs.existsSync(absolute_manifest_path)) {
    return [`${evidence_type} source manifest ${manifest_path} is missing`];
  }

  const extension = lower_extension(manifest_path);
  if (!(extension === '.json' || YAML_EXTENSIONS.has(extension))) {
    return [`${evidence_type} source manifest ${manifest_path} must be JSON/YAML`];
  }

  const text_preview = read_text_preview(absolute_manifest_path, 2_000_000);
  if (/(placeholder|replace-me|todo|tbd|lorem ipsum)/i.test(text_preview)) {
    errors.push(`${evidence_type} source manifest ${manifest_path} contains placeholder language`);
  }
  const { parsed } = safe_parse_structured_text(manifest_path, text_preview);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return [`${evidence_type} source manifest ${manifest_path} must be a JSON/YAML object`];
  }

  const source_refs = parsed.source_refs || parsed.sources || parsed.source_artifacts;
  if (!Array.isArray(source_refs) || !source_refs.length) {
    errors.push(`${evidence_type} source manifest ${manifest_path} must list source_refs`);
  }
  if (!has_non_empty_string(parsed.generated_at)) {
    errors.push(`${evidence_type} source manifest ${manifest_path} must set generated_at`);
  }
  if (!has_non_empty_string(parsed.reviewed_by)) {
    errors.push(`${evidence_type} source manifest ${manifest_path} must set reviewed_by`);
  }
  if (evidence_type === 'walkthrough_video') {
    const shots = parsed.shots || parsed.shot_list;
    if (!Array.isArray(shots) || !shots.length) {
      errors.push(`${evidence_type} source manifest ${manifest_path} must include a shot_list`);
    }
    if (!has_non_empty_string(parsed.caption_path) && !has_non_empty_string(parsed.transcript_path)) {
      errors.push(`${evidence_type} source manifest ${manifest_path} must include caption_path or transcript_path`);
    }

    const capture_method = String(parsed.capture_method || '').trim();
    if (!capture_method) {
      errors.push(`${evidence_type} source manifest ${manifest_path} must set capture_method`);
    } else if (!WALKTHROUGH_CAPTURE_METHODS.has(capture_method)) {
      errors.push(`${evidence_type} source manifest ${manifest_path} capture_method must be playwright_screencast, not ${capture_method}`);
    }

    const recording_script = String(parsed.recording_script || '').trim();
    if (!recording_script) {
      errors.push(`${evidence_type} source manifest ${manifest_path} must set recording_script`);
    } else {
      if (lower_extension(recording_script) !== '.mjs') {
        errors.push(`${evidence_type} source manifest ${manifest_path} recording_script must point to a .mjs Playwright script`);
      }
      const absolute_recording_script = resolve_repo_path(options.root_path, recording_script);
      if (!fs.existsSync(absolute_recording_script)) {
        errors.push(`${evidence_type} source manifest ${manifest_path} recording_script ${recording_script} is missing`);
      }
    }

    const source_recordings = as_string_array(parsed.source_recordings || parsed.recordings || parsed.screencast_sources);
    const source_paths = [...source_recordings, ...as_string_array(source_refs)];
    const has_recording_source = source_paths.some((source_path) => {
      const extension = lower_extension(source_path);
      return VIDEO_EXTENSIONS.has(extension) || /(^|\/)(record|recording|screencast)[^/]*\.(mjs|js)$/i.test(source_path);
    });
    if (!has_recording_source) {
      errors.push(`${evidence_type} source manifest ${manifest_path} must list a screencast source recording in source_recordings or source_refs`);
    }
  }

  if (evidence_type === 'journey_pdf') {
    const absolute_file_path = resolve_repo_path(options.root_path, file_path);
    const allow_missing = !fs.existsSync(absolute_file_path)
      && missing_local_media_allowed({
        evidence_type,
        scope,
        record_hash: scope.record_hash || null,
        options,
      }).allowed;
    if (!allow_missing) {
      errors.push(...stakeholder_pdf_manifest_errors(manifest_path, options.root_path, file_path, options));
    }
  }

  return errors;
}

/**
 * @param {string} absolute_path
 * @param {number} [min_bytes]
 * @returns {boolean}
 */
export function is_placeholder_pdf_file(absolute_path, min_bytes = MIN_JOURNEY_PDF_BYTES) {
  if (!fs.existsSync(absolute_path)) return false;
  const file_stat = fs.statSync(absolute_path);
  if (file_stat.size < min_bytes) return true;
  if (!has_pdf_signature(absolute_path)) return true;

  const buffer = fs.readFileSync(absolute_path);
  const prefix = buffer.toString('utf8', 0, Math.min(buffer.length, 512));
  const page_markers = buffer.toString('latin1', 0, Math.min(buffer.length, 128_000));

  if (/^Journey-\d{3}/.test(prefix)) return true;
  if (placeholder_text_detected(absolute_path)) return true;
  if (!/\/Type\s*\/Page/.test(page_markers) && !/\/Pages/.test(page_markers) && file_stat.size < 12_000) {
    return true;
  }

  return false;
}

/**
 * @param {string} absolute_path
 * @param {number} [min_bytes]
 * @returns {boolean}
 */
export function is_placeholder_video_file(absolute_path, min_bytes = MIN_WALKTHROUGH_VIDEO_BYTES) {
  if (!fs.existsSync(absolute_path)) return false;
  const file_stat = fs.statSync(absolute_path);
  if (file_stat.size < min_bytes) return true;
  if (!has_video_signature(absolute_path)) return true;
  return false;
}

/**
 * @param {string} file_path
 * @returns {boolean}
 */
export function is_stakeholder_walkthrough_path(file_path) {
  const normalized = String(file_path || '').replaceAll('\\', '/');
  return /\/review\/journeys\/[^/]+\/walkthrough\.mp4$/.test(normalized);
}

/**
 * @param {string} video_path
 * @returns {{ width: number | null, height: number | null, bit_rate: number | null, codec_name: string | null, duration_seconds: number | null } | null}
 */
export function probe_video_stream(video_path) {
  if (!fs.existsSync(video_path)) return null;

  try {
    const output = execSync(
      `ffprobe -v error -select_streams v:0 -show_entries stream=width,height,bit_rate,codec_name -show_entries format=bit_rate,duration,size -of json ${JSON.stringify(video_path)}`,
      { encoding: 'utf8' },
    );
    const parsed = JSON.parse(output);
    const stream = parsed.streams?.[0] || {};
    const format = parsed.format || {};
    const duration_seconds = Number.parseFloat(format.duration);
    const size_bytes = Number.parseInt(format.size, 10);
    let bit_rate = Number.parseInt(stream.bit_rate || format.bit_rate, 10);
    if (!Number.isFinite(bit_rate) && Number.isFinite(duration_seconds) && duration_seconds > 0 && Number.isFinite(size_bytes)) {
      bit_rate = Math.round((size_bytes * 8) / duration_seconds);
    }

    return {
      width: Number.parseInt(stream.width, 10) || null,
      height: Number.parseInt(stream.height, 10) || null,
      bit_rate: Number.isFinite(bit_rate) ? bit_rate : null,
      codec_name: stream.codec_name || null,
      duration_seconds: Number.isFinite(duration_seconds) ? duration_seconds : null,
    };
  } catch {
    return null;
  }
}

/**
 * @param {string} source_abs
 * @param {string} target_abs
 * @returns {string[]}
 */
export function ffmpeg_webm_to_mp4_args(source_abs, target_abs) {
  return [
    '-y',
    '-i', source_abs,
    '-c:v', 'libx264',
    '-preset', 'medium',
    '-tune', 'animation',
    '-b:v', '2M',
    '-minrate', '2M',
    '-maxrate', '2M',
    '-bufsize', '4M',
    '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart',
    target_abs,
  ];
}

/**
 * @param {string} absolute_path
 * @param {{ validation_mode?: 'local' | 'ci', stakeholder_only?: boolean }} [options]
 * @returns {string[]}
 */
export function walkthrough_video_quality_errors(absolute_path, options = {}) {
  const errors = [];
  const stakeholder_only = options.stakeholder_only !== false;
  if (stakeholder_only && !is_stakeholder_walkthrough_path(absolute_path)) {
    return errors;
  }

  const stream = probe_video_stream(absolute_path);
  if (!stream) {
    if (options.validation_mode === 'ci') {
      errors.push('unable to probe walkthrough video quality with ffprobe');
    }
    return errors;
  }

  if (!stream.width || stream.width < MIN_WALKTHROUGH_WIDTH) {
    errors.push(`walkthrough width ${stream.width || 0}px is below minimum ${MIN_WALKTHROUGH_WIDTH}px`);
  }
  if (!stream.height || stream.height < MIN_WALKTHROUGH_HEIGHT) {
    errors.push(`walkthrough height ${stream.height || 0}px is below minimum ${MIN_WALKTHROUGH_HEIGHT}px`);
  }
  if (!stream.bit_rate || stream.bit_rate < MIN_WALKTHROUGH_BITRATE) {
    const reported = stream.bit_rate ? `${Math.round(stream.bit_rate / 1000)} kbps` : 'unknown';
    errors.push(`walkthrough bitrate ${reported} is below minimum ${MIN_WALKTHROUGH_BITRATE / 1000} kbps`);
  }

  return errors;
}

/**
 * @param {object} progress
 * @param {string} root_path
 * @returns {{ valid: boolean, errors: string[] }}
 */
/**
 * @param {string} absolute_path
 * @param {'journey_pdf' | 'walkthrough_video'} artifact_type
 * @returns {string | null}
 */
export function journey_media_quality_error(absolute_path, artifact_type, options = {}) {
  if (!fs.existsSync(absolute_path)) {
    return `missing ${artifact_type} file at ${absolute_path}`;
  }

  const extension = lower_extension(absolute_path);
  if (artifact_type === 'journey_pdf' && is_placeholder_pdf_file(absolute_path)) {
    return `placeholder PDF detected at ${absolute_path}`;
  }
  if (artifact_type === 'journey_pdf' && extension !== '.pdf') {
    return `journey_pdf must use .pdf extension at ${absolute_path}`;
  }

  if (artifact_type === 'walkthrough_video' && is_placeholder_video_file(absolute_path)) {
    return `placeholder walkthrough video detected at ${absolute_path}`;
  }
  if (artifact_type === 'walkthrough_video' && !VIDEO_EXTENSIONS.has(extension)) {
    return `walkthrough_video must use one of ${[...VIDEO_EXTENSIONS].join(', ')} at ${absolute_path}`;
  }
  if (artifact_type === 'walkthrough_video') {
    const stream_errors = walkthrough_video_quality_errors(absolute_path, options);
    if (stream_errors.length) {
      return stream_errors[0];
    }
  }

  return null;
}

export function evidence_file_kind_errors({
  evidence_type,
  file_path,
  absolute_path,
  scope = {},
  record_hash = null,
  options = {},
}) {
  const errors = [];
  if (!fs.existsSync(absolute_path)) {
    const allow_missing = missing_local_media_allowed({
      evidence_type,
      scope,
      record_hash,
      options,
    });
    if (allow_missing.allowed) return errors;
    if (allow_missing.errors.length) {
      errors.push(...allow_missing.errors);
      return errors;
    }
    errors.push(`missing evidence file ${file_path}`);
    return errors;
  }

  const rule = EVIDENCE_KIND_RULES[evidence_type];
  if (!rule) return errors;

  const extension_error = invalid_extension_error(evidence_type, file_path, rule.extensions);
  if (extension_error) errors.push(extension_error);

  const file_size = fs.statSync(absolute_path).size;
  if (rule.min_bytes && file_size < rule.min_bytes) {
    errors.push(`${evidence_type} evidence ${file_path} is too small (${file_size} bytes)`);
  }

  if (rule.requires_image_signature && !has_image_signature(absolute_path)) {
    errors.push(`${evidence_type} evidence ${file_path} does not match an image file signature`);
  }
  if (rule.requires_video_signature && !has_video_signature(absolute_path)) {
    errors.push(`${evidence_type} evidence ${file_path} does not match a supported video signature`);
  }
  if (rule.requires_pdf_signature && !has_pdf_signature(absolute_path)) {
    errors.push(`${evidence_type} evidence ${file_path} does not match PDF signature`);
  }

  if (evidence_type === 'screenshot' && looks_like_markdown_content(absolute_path)) {
    errors.push(`screenshot evidence ${file_path} appears to contain markdown/text instead of an image`);
  }

  if (evidence_type === 'journey_pdf' && is_placeholder_pdf_file(absolute_path)) {
    errors.push(`journey_pdf evidence ${file_path} is placeholder/weak PDF content`);
  }
  if (evidence_type === 'journey_pdf' && options.root_path) {
    const manifest_path = scope.binary_source_manifest_path;
    const journey_id = scope.journey_id;
    const require_embedded_screenshots = journey_id && has_journey_pdf_waiver(options.progress, journey_id)
      ? false
      : true;
    if (has_non_empty_string(manifest_path)) {
      errors.push(...stakeholder_pdf_manifest_errors(manifest_path, options.root_path, file_path, options));
    } else {
      const inferred_markdown = file_path.replace(/client-brief\.pdf$/, 'journey-client.da.md');
      const inferred_markdown_abs = resolve_repo_path(options.root_path, inferred_markdown);
      if (fs.existsSync(inferred_markdown_abs)) {
        const pdf_qa = qa_stakeholder_pdf_file(inferred_markdown_abs, absolute_path, {
          locale: 'da',
          require_embedded_screenshots,
        });
        if (!pdf_qa.ok) {
          errors.push(...pdf_qa.issues.map((issue) => `journey_pdf evidence ${file_path} ${issue}`));
        }
      }
    }
  }
  if (evidence_type === 'walkthrough_video' && is_placeholder_video_file(absolute_path)) {
    errors.push(`walkthrough_video evidence ${file_path} is placeholder/weak video content`);
  }
  if (evidence_type === 'walkthrough_video') {
    errors.push(...walkthrough_video_quality_errors(absolute_path, options).map(
      (issue) => `walkthrough_video evidence ${file_path} ${issue}`,
    ));
  }
  if (evidence_type === 'recording' && is_placeholder_video_file(absolute_path, MIN_RECORDING_BYTES)) {
    errors.push(`recording evidence ${file_path} is placeholder/weak video content`);
  }

  const visual_failure_error = (
    evidence_type === 'browser_snapshot' || evidence_type === 'accessibility_report'
  )
    ? failed_visual_report_error(evidence_type, file_path, absolute_path, scope)
    : null;
  if (visual_failure_error) errors.push(visual_failure_error);

  const test_failure_error = evidence_type === 'test_result'
    ? failed_test_result_error(file_path, absolute_path)
    : null;
  if (test_failure_error) errors.push(test_failure_error);

  const github_failure_error = evidence_type === 'github_check'
    ? failed_github_check_error(file_path, absolute_path)
    : null;
  if (github_failure_error) errors.push(github_failure_error);

  errors.push(...media_source_manifest_errors(evidence_type, file_path, scope, options));

  const role_schema_error = artifact_role_schema_error({
    evidence_type,
    file_path,
    absolute_path,
    scope,
  });
  if (role_schema_error) errors.push(role_schema_error);

  const typed_schema_error = typed_evidence_schema_error({
    evidence_type,
    file_path,
    absolute_path,
  });
  if (typed_schema_error) errors.push(typed_schema_error);

  return errors;
}

function typed_evidence_schema_error({ evidence_type, file_path, absolute_path }) {
  const schema_map = {
    po_chat_audit: 'delivery-po-chat-audit.schema.json',
    viability_audit_report: 'delivery-viability-audit-report.schema.json',
  };
  const schema_name = schema_map[evidence_type];
  if (!schema_name) return null;

  const extension = lower_extension(file_path);
  if (!YAML_EXTENSIONS.has(extension)) {
    return `${evidence_type} evidence ${file_path} must be YAML for ${schema_name}`;
  }

  const text_preview = read_text_preview(absolute_path, 2_000_000);
  const { parsed } = safe_parse_structured_text(file_path, text_preview);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return `${evidence_type} evidence ${file_path} must be a YAML object`;
  }

  const validation = validate_document(schema_name, parsed);
  if (validation.valid) return null;
  return `${evidence_type} evidence ${file_path} failed ${schema_name}: ${validation.errors[0]}`;
}

export function validate_evidence_file_kinds(progress, root_path, options = {}) {
  const errors = [];
  for (const record of progress.evidence || []) {
    const absolute_path = resolve_repo_path(root_path, record.path);
    const record_errors = evidence_file_kind_errors({
      evidence_type: record.type,
      file_path: record.path,
      absolute_path,
      scope: record.scope || {},
      record_hash: record.hash || null,
      options: { ...options, root_path, progress },
    });
    for (const error of record_errors) {
      errors.push(`evidence ${record.id} ${error}`);
    }
  }
  return { valid: errors.length === 0, errors };
}

export function validate_journey_media_quality(progress, root_path, options = {}) {
  const errors = [];

  for (const record of progress.evidence || []) {
    if (!['journey_pdf', 'walkthrough_video'].includes(record.type)) continue;
    const absolute_path = resolve_repo_path(root_path, record.path);
    const manifest_errors = media_source_manifest_errors(record.type, record.path, {
      ...(record.scope || {}),
      record_hash: record.hash || null,
    }, {
      ...options,
      root_path,
    });
    if (manifest_errors.length) {
      errors.push(...manifest_errors.map((error) => `journey artifact ${record.id} ${error}`));
    }
    if (!fs.existsSync(absolute_path)) {
      const allow_missing = missing_local_media_allowed({
        evidence_type: record.type,
        scope: record.scope || {},
        record_hash: record.hash || null,
        options,
      });
      if (allow_missing.allowed) continue;
      if (allow_missing.errors.length) {
        errors.push(...allow_missing.errors.map((error) => `journey artifact ${record.id} ${error}`));
        continue;
      }
    }
    const quality_error = journey_media_quality_error(absolute_path, record.type, options);
    if (quality_error) {
      errors.push(`journey artifact ${record.id} ${quality_error}`);
    }
  }

  return { valid: errors.length === 0, errors };
}

/**
 * @param {string} manifest_path
 * @param {string} root_path
 * @param {{ review_scope?: object }} [options]
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function parse_json_file_safe(file_path) {
  try {
    return {
      valid: true,
      value: JSON.parse(fs.readFileSync(file_path, 'utf8')),
      error: null,
    };
  } catch (error) {
    return {
      valid: false,
      value: null,
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

function frameio_manifest_dir(options = {}, root_path = null) {
  if (options.layout?.frameio_manifest_dir_rel) return options.layout.frameio_manifest_dir_rel;
  if (root_path) return detect_layout_from_disk(root_path, options.config).frameio_manifest_dir_rel;
  return 'docs/delivery/evidence/frameio-manifests';
}

export function validate_frameio_manifest_package(manifest_path, root_path, options = {}) {
  const errors = [];
  const manifest_dir = frameio_manifest_dir(options, root_path);

  if (!is_canonical_frameio_manifest_path(manifest_path, manifest_dir)) {
    errors.push(`frameio manifest ${manifest_path} must be under ${manifest_dir}/*.json`);
    return { valid: false, errors };
  }

  const absolute_manifest_path = resolve_repo_path(root_path, manifest_path);

  if (!fs.existsSync(absolute_manifest_path)) {
    errors.push(`frameio manifest ${manifest_path} is missing`);
    return { valid: false, errors };
  }

  const parse_result = parse_json_file_safe(absolute_manifest_path);
  if (!parse_result.valid) {
    errors.push(`frameio manifest ${manifest_path} has invalid JSON: ${parse_result.error}`);
    return { valid: false, errors };
  }
  const manifest = parse_result.value;

  if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest)) {
    errors.push(`frameio manifest ${manifest_path} must be a JSON object`);
    return { valid: false, errors };
  }

  const review_scope = options.review_scope || null;
  if (review_scope) {
    for (const field_name of FRAMEIO_REQUIRED_REVIEW_SCOPE_FIELDS) {
      if (typeof review_scope[field_name] !== 'string' || !review_scope[field_name].trim()) {
        errors.push(`frameio manifest ${manifest_path} missing linked frameio_review scope.${field_name}`);
      }
    }

    if (typeof review_scope.frameio_version_id === 'string'
      && review_scope.frameio_version_id
      && manifest.version
      && review_scope.frameio_version_id !== manifest.version) {
      errors.push(`frameio manifest ${manifest_path} version ${manifest.version} does not match linked frameio_version_id ${review_scope.frameio_version_id}`);
    }

    if (!has_non_empty_string(manifest.review_id)) {
      errors.push(`frameio manifest ${manifest_path} must set review_id; folder_id/parent_folder_id cannot stand in for a Frame.io review`);
    } else if (review_scope.frameio_review_id && manifest.review_id !== review_scope.frameio_review_id) {
      errors.push(`frameio manifest ${manifest_path} does not match linked frameio_review_id ${review_scope.frameio_review_id}`);
    }

    if (!has_non_empty_string(manifest.asset_id)) {
      errors.push(`frameio manifest ${manifest_path} must set asset_id; folder_id/parent_folder_id cannot stand in for a Frame.io asset`);
    } else if (review_scope.frameio_asset_id && manifest.asset_id !== review_scope.frameio_asset_id) {
      errors.push(`frameio manifest ${manifest_path} does not match linked frameio_asset_id ${review_scope.frameio_asset_id}`);
    }
  }

  if (manifest.version === 'pending' || !manifest.folder_id) {
    errors.push(`frameio manifest ${manifest_path} is not a real upload package`);
    return { valid: false, errors };
  }

  if (has_non_empty_string(manifest.review_id) && manifest.review_id === manifest.folder_id) {
    errors.push(`frameio manifest ${manifest_path} must not use folder_id as review_id`);
  }

  if (has_non_empty_string(manifest.asset_id) && manifest.asset_id === manifest.folder_id) {
    errors.push(`frameio manifest ${manifest_path} must not use folder_id as asset_id`);
  }

  if (has_non_empty_string(manifest.review_id)
    && has_non_empty_string(manifest.asset_id)
    && manifest.review_id === manifest.asset_id) {
    errors.push(`frameio manifest ${manifest_path} review_id and asset_id must be distinct uploaded file IDs`);
  }

  const journeys = Array.isArray(manifest.journeys) ? manifest.journeys : [];

  if (!journeys.length) {
    errors.push(`frameio manifest ${manifest_path} has no journey package entries`);
  }

  const upload_file_ids = new Map();
  const recording_upload_names = new Map();
  const manifest_phase = manifest.phase === 'prototype' ? 'prototype' : 'production';
  const manifest_locale = typeof manifest.locale === 'string' && manifest.locale.trim()
    ? manifest.locale.trim()
    : 'da';

  for (const journey of journeys) {
    if (boundary_media_waiver(options.progress, journey.journey_id)) {
      errors.push(`frameio manifest journey ${journey.journey_id} includes stakeholder media despite boundary-only media waiver`);
    }

    if (!journey.pdf_upload?.file_id) {
      errors.push(`frameio manifest journey ${journey.journey_id} missing pdf_upload.file_id`);
    }

    if (!journey.recording_upload?.file_id) {
      errors.push(`frameio manifest journey ${journey.journey_id} missing recording_upload.file_id`);
    }

    const recording_upload_name = journey.recording_upload?.name;
    if (recording_upload_name === 'walkthrough.mp4') {
      errors.push(`frameio manifest journey ${journey.journey_id} recording_upload.name must not be generic walkthrough.mp4`);
    }

    if (has_non_empty_string(recording_upload_name)) {
      const previous_name_owner = recording_upload_names.get(recording_upload_name);
      if (previous_name_owner) {
        errors.push(`frameio manifest recording_upload.name ${recording_upload_name} is reused by ${previous_name_owner} and ${journey.journey_id}`);
      } else {
        recording_upload_names.set(recording_upload_name, journey.journey_id);
      }

      const journey_folder = journey.journey_folder
        || (typeof journey.recording_path === 'string'
          ? journey.recording_path.split('/').slice(-2, -1)[0]
          : null);
      if (journey_folder) {
        const expected_name = frameio_walkthrough_upload_name(
          journey_folder,
          manifest_phase,
          manifest_locale,
        );
        if (recording_upload_name !== expected_name) {
          errors.push(`frameio manifest journey ${journey.journey_id} recording_upload.name must be ${expected_name}, not ${recording_upload_name}`);
        }
      }
    }

    for (const [upload_kind, upload] of Object.entries({
      pdf_upload: journey.pdf_upload,
      recording_upload: journey.recording_upload,
    })) {
      if (!upload?.file_id) continue;
      const previous = upload_file_ids.get(upload.file_id);
      if (previous) {
        errors.push(`frameio manifest upload file_id ${upload.file_id} is reused by ${previous} and ${journey.journey_id}.${upload_kind}`);
      } else {
        upload_file_ids.set(upload.file_id, `${journey.journey_id}.${upload_kind}`);
      }
    }

    if (!journey.pdf_path) {
      errors.push(`frameio manifest journey ${journey.journey_id} missing pdf_path`);
    } else {
      const pdf_path = path.isAbsolute(journey.pdf_path)
        ? journey.pdf_path
        : resolve_repo_path(root_path, journey.pdf_path);

      if (is_placeholder_pdf_file(pdf_path)) {
        errors.push(`frameio manifest journey ${journey.journey_id} references placeholder PDF`);
      }
      const pdf_hash = journey.pdf_sha256 || journey.pdf_upload?.sha256;
      if (!has_non_empty_string(pdf_hash)) {
        errors.push(`frameio manifest journey ${journey.journey_id} missing pdf_sha256`);
      } else if (fs.existsSync(pdf_path) && sha256_file(pdf_path) !== pdf_hash) {
        errors.push(`frameio manifest journey ${journey.journey_id} pdf_sha256 does not match local PDF`);
      }
    }

    if (!journey.recording_path) {
      errors.push(`frameio manifest journey ${journey.journey_id} missing recording_path`);
    } else {
      const recording_path = path.isAbsolute(journey.recording_path)
        ? journey.recording_path
        : resolve_repo_path(root_path, journey.recording_path);

      if (is_placeholder_video_file(recording_path)) {
        errors.push(`frameio manifest journey ${journey.journey_id} references placeholder walkthrough video`);
      }
      const recording_hash = journey.recording_sha256 || journey.recording_upload?.sha256;
      if (!has_non_empty_string(recording_hash)) {
        errors.push(`frameio manifest journey ${journey.journey_id} missing recording_sha256`);
      } else if (fs.existsSync(recording_path) && sha256_file(recording_path) !== recording_hash) {
        errors.push(`frameio manifest journey ${journey.journey_id} recording_sha256 does not match local walkthrough video`);
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

/**
 * @param {string} manifest_path
 * @param {string} root_path
 * @param {object} registry
 * @param {{ progress?: object }} [options]
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validate_frameio_manifest_covers_registry(manifest_path, root_path, registry, options = {}) {
  const errors = [];
  const journey_ids = frameio_required_journey_ids(registry, options.progress || null);
  if (!journey_ids.length) {
    return { valid: true, errors };
  }

  const manifest_dir = frameio_manifest_dir(options, root_path);
  if (!is_canonical_frameio_manifest_path(manifest_path, manifest_dir)) {
    errors.push(`frameio manifest ${manifest_path} must be under ${manifest_dir}/*.json`);
    return { valid: false, errors };
  }

  const absolute_manifest_path = resolve_repo_path(root_path, manifest_path);
  if (!fs.existsSync(absolute_manifest_path)) {
    errors.push(`frameio manifest ${manifest_path} missing while registry has ${journey_ids.length} journey(s)`);
    return { valid: false, errors };
  }

  const parse_result = parse_json_file_safe(absolute_manifest_path);
  if (!parse_result.valid) {
    errors.push(`frameio manifest ${manifest_path} has invalid JSON: ${parse_result.error}`);
    return { valid: false, errors };
  }
  const manifest = parse_result.value;
  const manifest_journeys = Array.isArray(manifest?.journeys) ? manifest.journeys : [];
  const manifest_journey_ids = new Set(manifest_journeys.map((journey) => journey?.journey_id).filter(Boolean));

  for (const journey of manifest_journeys) {
    if (boundary_media_waiver(options.progress, journey?.journey_id)) {
      errors.push(`frameio manifest ${manifest_path} must not include boundary-waived media package for ${journey.journey_id}`);
    }
  }

  for (const journey_id of journey_ids) {
    if (!manifest_journey_ids.has(journey_id)) {
      errors.push(`frameio manifest ${manifest_path} missing journey package for ${journey_id}`);
    }
  }

  return { valid: errors.length === 0, errors };
}

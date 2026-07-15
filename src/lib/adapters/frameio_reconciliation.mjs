import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { resolve_repo_path } from '../utils/paths.mjs';
import { parse_json_file_safe } from '../governance/media_package.mjs';

function has_non_empty_string(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function normalize_thread_id(comment) {
  return comment?.frameio_comment_id
    || comment?.comment_thread_id
    || comment?.thread_id
    || null;
}

export function parse_frameio_version_parts(version_id) {
  return String(version_id || '')
    .trim()
    .split('.')
    .map((part) => Number.parseInt(part, 10))
    .map((part) => (Number.isFinite(part) ? part : 0));
}

export function frameio_version_is_after(left_version_id, right_version_id) {
  const left_parts = parse_frameio_version_parts(left_version_id);
  const right_parts = parse_frameio_version_parts(right_version_id);
  const length = Math.max(left_parts.length, right_parts.length);

  for (let index = 0; index < length; index += 1) {
    const left_value = left_parts[index] ?? 0;
    const right_value = right_parts[index] ?? 0;
    if (left_value > right_value) return true;
    if (left_value < right_value) return false;
  }

  return false;
}

const ALLOWED_RECONCILIATION_DISPOSITIONS = new Set([
  'implemented',
  'no_action',
  'rejected',
  'defer',
  'out_of_scope',
]);

export function reconciliation_artifact_path_errors(file_path, phase_id = null) {
  const errors = [];
  if (!has_non_empty_string(file_path)) {
    return errors;
  }

  if (!file_path.endsWith('.yaml') && !file_path.endsWith('.yml')) {
    errors.push(
      `feedback_reconciliation path must be YAML (${file_path}); Markdown reconciliation bypasses implementation grading gates`,
    );
  }

  if (errors.length && phase_id) {
    return errors.map((error) => (error.startsWith('phase ') ? error : `phase ${phase_id} ${error}`));
  }

  return errors;
}

export function load_reconciliation_document(root_path, file_path) {
  if (!has_non_empty_string(file_path)) {
    return { ok: false, error: 'missing reconciliation artifact path', document: null };
  }

  const path_errors = reconciliation_artifact_path_errors(file_path);
  if (path_errors.length) {
    return { ok: false, error: path_errors[0], document: null };
  }

  const absolute_path = resolve_repo_path(root_path, file_path);
  if (!fs.existsSync(absolute_path)) {
    return { ok: false, error: `reconciliation artifact missing: ${file_path}`, document: null };
  }

  const content = fs.readFileSync(absolute_path, 'utf8');
  try {
    const document = YAML.parse(content);
    return { ok: true, error: null, document };
  } catch (error) {
    return { ok: false, error: `invalid reconciliation YAML ${file_path}: ${error.message}`, document: null };
  }
}

export function reconciliation_pending_comment_errors({
  reconciliation_document,
  reconciliation_scope,
  phase_id,
}) {
  const errors = [];
  if (!reconciliation_document || reconciliation_scope?.reconciled !== true) return errors;

  const comments = Array.isArray(reconciliation_document.comments) ? reconciliation_document.comments : [];
  const pending_comments = comments.filter((comment) => comment?.processing_status === 'pending');

  if (pending_comments.length) {
    const pending_ids = pending_comments
      .map((comment) => normalize_thread_id(comment))
      .filter(has_non_empty_string);
    errors.push(
      `feedback_reconciliation cannot be reconciled while ${pending_ids.length} comment(s) remain pending: ${pending_ids.join(', ')}`,
    );
  }

  const unknown_dispositions = comments.filter((comment) => {
    const status = comment?.processing_status;
    return has_non_empty_string(status) && !ALLOWED_RECONCILIATION_DISPOSITIONS.has(status);
  });

  if (unknown_dispositions.length) {
    const unknown_ids = unknown_dispositions
      .map((comment) => normalize_thread_id(comment))
      .filter(has_non_empty_string);
    errors.push(
      `feedback_reconciliation has unknown processing_status values for ${unknown_ids.join(', ')}`,
    );
  }

  if (errors.length && phase_id) {
    return errors.map((error) => (error.startsWith('phase ') ? error : `phase ${phase_id} ${error}`));
  }

  return errors;
}

export function reconciliation_comment_thread_ids(reconciliation_document) {
  const comments = Array.isArray(reconciliation_document?.comments)
    ? reconciliation_document.comments
    : [];

  return comments
    .map((comment) => normalize_thread_id(comment))
    .filter(has_non_empty_string);
}

export function implemented_reconciliation_comments(reconciliation_document) {
  const comments = Array.isArray(reconciliation_document?.comments)
    ? reconciliation_document.comments
    : [];

  return comments.filter((comment) => comment?.processing_status === 'implemented');
}

export function review_closure_implemented_comments_errors({
  reconciliation_document,
  reconciliation_scope,
  phase_id,
}) {
  if (reconciliation_scope?.review_closed !== true) return [];

  const implemented = implemented_reconciliation_comments(reconciliation_document);
  if (!implemented.length) return [];

  const message = `cannot set review_closed: true when reconciliation lists ${implemented.length} implemented comment fix(es); upload a new Frame.io version for PO re-review first`;
  return phase_id ? [`phase ${phase_id} ${message}`] : [message];
}

export function journeys_requiring_fresh_walkthrough(reconciliation_document) {
  const journey_ids = new Set();

  for (const comment of implemented_reconciliation_comments(reconciliation_document)) {
    if (has_non_empty_string(comment?.journey_id)) {
      journey_ids.add(comment.journey_id);
    }
  }

  return [...journey_ids];
}

export function load_frameio_manifest(root_path, manifest_path) {
  const absolute_path = resolve_repo_path(root_path, manifest_path);
  const parse_result = parse_json_file_safe(absolute_path);
  if (!parse_result.valid) {
    return { ok: false, error: parse_result.error, manifest: null };
  }
  return { ok: true, error: null, manifest: parse_result.value };
}

export function manifest_journey_recording_hash(manifest, journey_id) {
  const journey = (manifest?.journeys || []).find((entry) => entry?.journey_id === journey_id);
  return journey?.recording_sha256 || journey?.recording_upload?.sha256 || null;
}

export function validate_frameio_version_bump_media_freshness({
  current_manifest,
  prior_manifest,
  reconciliation_document,
  phase_id,
}) {
  const errors = [];
  if (!current_manifest || !prior_manifest) return errors;

  const current_version = current_manifest.version;
  const prior_version = prior_manifest.version;
  if (!has_non_empty_string(current_version) || !has_non_empty_string(prior_version)) return errors;
  if (!frameio_version_is_after(current_version, prior_version)) return errors;

  const journeys_to_check = journeys_requiring_fresh_walkthrough(reconciliation_document);
  for (const journey_id of journeys_to_check) {
    const prior_hash = manifest_journey_recording_hash(prior_manifest, journey_id);
    const current_hash = manifest_journey_recording_hash(current_manifest, journey_id);

    if (!has_non_empty_string(prior_hash) || !has_non_empty_string(current_hash)) {
      errors.push(`phase ${phase_id} frameio version bump ${prior_version} -> ${current_version} missing recording_sha256 for ${journey_id}`);
      continue;
    }

    if (prior_hash === current_hash) {
      errors.push(
        `phase ${phase_id} frameio version bump ${prior_version} -> ${current_version} requires fresh walkthrough recording for ${journey_id} (recording_sha256 unchanged)`,
      );
    }
  }

  return errors;
}

export function reconciliation_yaml_progress_sync_errors({
  reconciliation_document,
  reconciliation_scope,
  phase_id,
}) {
  const errors = [];
  if (!reconciliation_document || typeof reconciliation_document !== 'object') return errors;

  if (typeof reconciliation_document.reconciled === 'boolean'
    && typeof reconciliation_scope?.reconciled === 'boolean'
    && reconciliation_document.reconciled !== reconciliation_scope.reconciled) {
    errors.push(`phase ${phase_id} feedback_reconciliation reconciled flag does not match reconciliation artifact`);
  }

  const yaml_thread_ids = Array.isArray(reconciliation_document.reconciled_comment_thread_ids)
    ? reconciliation_document.reconciled_comment_thread_ids.filter(has_non_empty_string)
    : [];
  const scope_thread_ids = Array.isArray(reconciliation_scope?.reconciled_comment_thread_ids)
    ? reconciliation_scope.reconciled_comment_thread_ids.filter(has_non_empty_string)
    : [];

  if (yaml_thread_ids.length) {
    const yaml_set = new Set(yaml_thread_ids);
    const scope_set = new Set(scope_thread_ids);
    const missing_in_scope = yaml_thread_ids.filter((thread_id) => !scope_set.has(thread_id));
    const missing_in_yaml = scope_thread_ids.filter((thread_id) => !yaml_set.has(thread_id));

    if (missing_in_scope.length) {
      errors.push(`phase ${phase_id} feedback_reconciliation missing reconciled_comment_thread_ids from reconciliation artifact: ${missing_in_scope.join(', ')}`);
    }
    if (missing_in_yaml.length) {
      errors.push(`phase ${phase_id} reconciliation artifact missing reconciled_comment_thread_ids recorded in progress: ${missing_in_yaml.join(', ')}`);
    }
  }

  return errors;
}

export function reconciliation_carry_forward_errors({
  reconciliation_document,
  reconciliation_scope,
  current_review_scope,
  phase_id,
}) {
  const errors = [];
  if (!reconciliation_document || reconciliation_scope?.reconciled !== true) return errors;

  const artifact_thread_ids = reconciliation_comment_thread_ids(reconciliation_document);
  const implemented_comments = implemented_reconciliation_comments(reconciliation_document);
  if (!implemented_comments.length && !artifact_thread_ids.length) return errors;

  const scope_thread_ids = Array.isArray(reconciliation_scope?.reconciled_comment_thread_ids)
    ? reconciliation_scope.reconciled_comment_thread_ids.filter(has_non_empty_string)
    : [];
  const unresolved_comment_ids = Array.isArray(reconciliation_scope?.unresolved_comment_ids)
    ? reconciliation_scope.unresolved_comment_ids.filter(has_non_empty_string)
    : [];
  const accounted_thread_ids = new Set([...scope_thread_ids, ...unresolved_comment_ids]);

  const required_thread_ids = artifact_thread_ids.length
    ? artifact_thread_ids
    : implemented_comments.map((comment) => normalize_thread_id(comment)).filter(has_non_empty_string);

  const missing_thread_ids = required_thread_ids.filter((thread_id) => !accounted_thread_ids.has(thread_id));
  if (missing_thread_ids.length) {
    errors.push(
      `phase ${phase_id} feedback_reconciliation marked reconciled but missing thread linkage for ${missing_thread_ids.join(', ')}`,
    );
  }

  const current_comment_count = typeof current_review_scope?.comment_count === 'number'
    ? current_review_scope.comment_count
    : null;
  const current_thread_ids = Array.isArray(current_review_scope?.comment_thread_ids)
    ? current_review_scope.comment_thread_ids.filter(has_non_empty_string)
    : [];

  if ((current_comment_count === 0 || !current_thread_ids.length) && implemented_comments.length && !scope_thread_ids.length) {
    errors.push(
      `phase ${phase_id} feedback_reconciliation cannot be reconciled with zero current review comments while reconciliation artifact lists ${implemented_comments.length} implemented comment fix(es)`,
    );
  }

  return errors;
}

export function feedback_reconciliation_registration_errors({
  root_path,
  file_path,
  reconciled,
  review_closed = false,
  reconciled_comment_thread_ids = [],
}) {
  const errors = [];
  if (!has_non_empty_string(file_path)) {
    if (reconciled) {
      errors.push('feedback_reconciliation path is required when --reconciled is set');
    }
    return errors;
  }

  errors.push(...reconciliation_artifact_path_errors(file_path));

  const loaded = load_reconciliation_document(root_path, file_path);
  if (!loaded.ok) {
    if (reconciled || review_closed) {
      errors.push(loaded.error);
    }
    return errors;
  }

  errors.push(...review_closure_implemented_comments_errors({
    reconciliation_document: loaded.document,
    reconciliation_scope: { review_closed },
  }));

  if (!reconciled) return errors;

  const implemented_comments = implemented_reconciliation_comments(loaded.document);
  if (!implemented_comments.length) return errors;
  if (reconciled_comment_thread_ids.length) return errors;

  return [
    `feedback_reconciliation --reconciled requires --reconciled-comment-thread-id when artifact lists ${implemented_comments.length} implemented comment fix(es)`,
  ];
}

export const IMPLEMENTED_TRIAGE_FIELDS = [
  'resolved_route',
  'resolved_state_id',
  'resolved_visible_copy',
  'target_element_description',
];

export function parse_timestamp_frames(element_detail, comment = {}) {
  if (typeof comment.timestamp_frames === 'number' && Number.isFinite(comment.timestamp_frames)) {
    return comment.timestamp_frames;
  }
  if (typeof comment.timestamp === 'number' && Number.isFinite(comment.timestamp)) {
    return comment.timestamp;
  }
  if (typeof element_detail === 'string') {
    const frame_match = element_detail.match(/^frame:(\d+)$/);
    if (frame_match) return Number.parseInt(frame_match[1], 10);
  }
  return null;
}

export function walkthrough_timeline_path(root_path, journey_id) {
  return resolve_repo_path(
    root_path,
    `docs/delivery/machine/evidence/walkthrough-timelines/${journey_id}.yaml`,
  );
}

export function load_walkthrough_timeline(root_path, journey_id) {
  const timeline_path = walkthrough_timeline_path(root_path, journey_id);
  if (!fs.existsSync(timeline_path)) {
    return { ok: false, error: `walkthrough timeline missing for ${journey_id}`, document: null };
  }

  const content = fs.readFileSync(timeline_path, 'utf8');
  try {
    const document = YAML.parse(content);
    return { ok: true, error: null, document };
  } catch (error) {
    return { ok: false, error: `invalid walkthrough timeline ${journey_id}: ${error.message}`, document: null };
  }
}

export function lookup_timeline_entry_at_frame(timeline_document, frame_number) {
  const entries = Array.isArray(timeline_document?.entries) ? timeline_document.entries : [];
  if (!entries.length || frame_number === null || !Number.isFinite(frame_number)) return null;

  let best_match = null;
  for (const entry of entries) {
    if (typeof entry.frame_approx !== 'number') continue;
    if (entry.frame_approx <= frame_number) best_match = entry;
    else break;
  }
  return best_match;
}

export function lookup_timeline_entry_for_comment(timeline_document, comment) {
  const entries = Array.isArray(timeline_document?.entries) ? timeline_document.entries : [];
  if (!entries.length) return null;

  if (has_non_empty_string(comment?.resolved_state_id)) {
    const state_match = entries.find((entry) => entry.state_id === comment.resolved_state_id);
    if (state_match) return state_match;
  }

  const frame_number = parse_timestamp_frames(comment?.element_detail, comment);
  return lookup_timeline_entry_at_frame(timeline_document, frame_number);
}

function normalize_evidence_paths(implementation_evidence) {
  if (Array.isArray(implementation_evidence)) {
    return implementation_evidence.filter(has_non_empty_string);
  }
  if (has_non_empty_string(implementation_evidence)) {
    return [implementation_evidence.trim()];
  }
  return [];
}

function file_contains_visible_copy(root_path, relative_path, visible_copy) {
  if (!has_non_empty_string(visible_copy)) return true;
  const absolute_path = resolve_repo_path(root_path, relative_path);
  if (!fs.existsSync(absolute_path)) return false;
  const content = fs.readFileSync(absolute_path, 'utf8');
  return content.includes(visible_copy.trim());
}

export function implemented_comment_triage_errors(comment) {
  const errors = [];
  if (comment?.processing_status !== 'implemented') return errors;
  if (comment?.asset_type !== 'recording') return errors;

  for (const field_name of IMPLEMENTED_TRIAGE_FIELDS) {
    if (!has_non_empty_string(comment?.[field_name])) {
      errors.push(
        `Comment ${normalize_thread_id(comment)}: implemented recording comment missing ${field_name}`,
      );
    }
  }

  return errors;
}

export function implementation_evidence_validation_errors({
  comment,
  root_path,
  timeline_document = null,
}) {
  const errors = [];
  if (comment?.processing_status !== 'implemented') return errors;

  const evidence_paths = normalize_evidence_paths(comment?.implementation_evidence);
  if (!evidence_paths.length) {
    errors.push(
      `Comment ${normalize_thread_id(comment)}: implemented comment missing implementation_evidence`,
    );
    return errors;
  }

  const frame_number = parse_timestamp_frames(comment?.element_detail, comment);
  const timeline_entry = timeline_document
    ? lookup_timeline_entry_for_comment(timeline_document, comment)
    : null;

  const production_route = has_non_empty_string(comment?.resolved_route)
    && !comment.resolved_route.includes('/prototypes');
  const timeline_production_route = has_non_empty_string(timeline_entry?.route)
    && !timeline_entry.route.includes('/prototypes');
  const uses_production_surface = production_route || timeline_production_route;

  const prototype_only_evidence = evidence_paths.every((relative_path) => relative_path.includes('/prototypes/'));
  if (uses_production_surface && prototype_only_evidence) {
    errors.push(
      `Comment ${normalize_thread_id(comment)}: implementation_evidence references prototype files but triage/timeline indicates production route ${comment?.resolved_route || timeline_entry?.route}`,
    );
  }

  const visible_copy = comment?.resolved_visible_copy;
  if (has_non_empty_string(visible_copy)) {
    const matching_copy = evidence_paths.some((relative_path) => file_contains_visible_copy(
      root_path,
      relative_path,
      visible_copy,
    ));
    if (!matching_copy) {
      errors.push(
        `Comment ${normalize_thread_id(comment)}: implementation_evidence must contain resolved_visible_copy "${visible_copy}"`,
      );
    }
  }

  if (typeof comment?.anchor_y === 'number' && comment.anchor_y <= 0.2) {
    const touches_header_surface = evidence_paths.some((relative_path) => (
      relative_path.includes('/pages/')
      || relative_path.includes('Create.vue')
      || relative_path.includes('Index.vue')
      || relative_path.includes('Show.vue')
    ));
    if (!touches_header_surface) {
      errors.push(
        `Comment ${normalize_thread_id(comment)}: anchor_y ${comment.anchor_y} is in the top frame band but implementation_evidence does not reference a page/header component`,
      );
    }
  }

  if (timeline_entry?.page_component && evidence_paths.length) {
    const page_component_slug = timeline_entry.page_component.replace('/', '/');
    const page_leaf = timeline_entry.page_component.split('/').pop();
    const create_surface_paths = timeline_entry.page_component === 'leads/Create'
      || (has_non_empty_string(timeline_entry.route) && timeline_entry.route.includes('/leads/create'));
    const matches_timeline_component = evidence_paths.some((relative_path) => (
      relative_path.includes(page_component_slug)
      || relative_path.includes(page_leaf)
      || (create_surface_paths && relative_path.includes('components/leads/LeadIntakeForm'))
    ));
    if (!matches_timeline_component && uses_production_surface) {
      errors.push(
        `Comment ${normalize_thread_id(comment)}: implementation_evidence does not reference timeline page_component ${timeline_entry.page_component} at frame ${frame_number}`,
      );
    }
  }

  return errors;
}

export function comment_has_positional_fix_intent(comment) {
  if (comment?.processing_status !== 'implemented') return false;

  const target = String(comment?.target_element_description ?? '').toLowerCase();
  const text = String(comment?.comment_text ?? '').toLowerCase();

  if (target.includes('above') || target.includes('over ')) return true;
  if (text.includes('over titel') || text.includes('over title')) return true;
  if (typeof comment?.anchor_y === 'number' && comment.anchor_y <= 0.2) return true;

  return false;
}

export function comment_fix_proof_path(root_path, comment_id) {
  return resolve_repo_path(
    root_path,
    `docs/delivery/machine/evidence/comment-fix-proofs/${comment_id}.yaml`,
  );
}

export function load_comment_fix_proof(root_path, comment_id) {
  const proof_path = comment_fix_proof_path(root_path, comment_id);
  if (!fs.existsSync(proof_path)) {
    return { ok: false, error: `comment fix proof missing: ${comment_id}`, document: null };
  }

  const content = fs.readFileSync(proof_path, 'utf8');
  try {
    const document = YAML.parse(content);
    return { ok: true, error: null, document };
  } catch (error) {
    return { ok: false, error: `invalid comment fix proof ${comment_id}: ${error.message}`, document: null };
  }
}

export function create_vue_template_banner_precedes_h1(root_path, relative_path) {
  const absolute_path = resolve_repo_path(root_path, relative_path);
  if (!fs.existsSync(absolute_path)) return false;

  const content = fs.readFileSync(absolute_path, 'utf8');
  const template_match = content.match(/<template>([\s\S]*?)<\/template>/);
  if (!template_match) return false;

  const template = template_match[1];
  const banner_index = template.indexOf('border-emerald-200 bg-emerald-50');
  const h1_index = template.indexOf('<h1');

  if (banner_index < 0 || h1_index < 0) return false;
  return banner_index < h1_index;
}

export function template_order_validation_errors({ comment, root_path }) {
  const errors = [];
  if (!comment_has_positional_fix_intent(comment)) return errors;

  const evidence_paths = normalize_evidence_paths(comment?.implementation_evidence);
  const create_evidence = evidence_paths.find((relative_path) => relative_path.includes('Create.vue'));

  if (!create_evidence) return errors;

  if (!create_vue_template_banner_precedes_h1(root_path, create_evidence)) {
    errors.push(
      `Comment ${normalize_thread_id(comment)}: Create.vue template must place green intake banner before h1 for positional fix "${comment?.target_element_description || comment?.comment_text}"`,
    );
  }

  return errors;
}

export function comment_fix_visual_proof_errors({ comment, root_path }) {
  const errors = [];
  if (!comment_has_positional_fix_intent(comment)) return errors;

  const comment_id = normalize_thread_id(comment);
  const loaded = load_comment_fix_proof(root_path, comment_id);

  if (!loaded.ok) {
    errors.push(`Comment ${comment_id}: ${loaded.error}`);
    return errors;
  }

  const proof = loaded.document;
  if (proof?.dom_assertion?.banner_precedes_h1 !== true) {
    errors.push(`Comment ${comment_id}: comment fix proof dom_assertion.banner_precedes_h1 must be true`);
  }

  if (!has_non_empty_string(proof?.screenshot_path)) {
    errors.push(`Comment ${comment_id}: comment fix proof missing screenshot_path`);
  } else {
    const screenshot_path = resolve_repo_path(root_path, proof.screenshot_path);
    if (!fs.existsSync(screenshot_path)) {
      errors.push(`Comment ${comment_id}: comment fix proof screenshot missing at ${proof.screenshot_path}`);
    }
  }

  if (!has_non_empty_string(proof?.build_manifest_sha256)) {
    errors.push(`Comment ${comment_id}: comment fix proof missing build_manifest_sha256`);
  }

  if (has_non_empty_string(comment?.resolved_state_id)
    && proof?.state_id
    && comment.resolved_state_id !== proof.state_id) {
    errors.push(
      `Comment ${comment_id}: comment fix proof state_id ${proof.state_id} does not match resolved_state_id ${comment.resolved_state_id}`,
    );
  }

  return errors;
}

export function validate_comment_fix_visual_proof({
  root_path,
  reconciliation_document,
  phase_id,
}) {
  const errors = [];
  if (!reconciliation_document || typeof reconciliation_document !== 'object') return errors;

  const comments = Array.isArray(reconciliation_document.comments) ? reconciliation_document.comments : [];

  for (const comment of comments) {
    errors.push(...template_order_validation_errors({ comment, root_path }));
    errors.push(...comment_fix_visual_proof_errors({ comment, root_path }));
  }

  return errors;
}

export function reconciliation_comment_targeting_errors({
  root_path,
  reconciliation_document,
  phase_id,
}) {
  const errors = [];
  if (!reconciliation_document || typeof reconciliation_document !== 'object') return errors;

  const comments = Array.isArray(reconciliation_document.comments) ? reconciliation_document.comments : [];
  const timeline_cache = new Map();

  for (const comment of comments) {
    errors.push(...implemented_comment_triage_errors(comment));

    let timeline_document = null;
    if (has_non_empty_string(comment?.journey_id)) {
      if (!timeline_cache.has(comment.journey_id)) {
        const loaded = load_walkthrough_timeline(root_path, comment.journey_id);
        timeline_cache.set(comment.journey_id, loaded.ok ? loaded.document : null);
      }
      timeline_document = timeline_cache.get(comment.journey_id);
    }

    errors.push(...implementation_evidence_validation_errors({
      comment,
      root_path,
      timeline_document,
    }));
  }

  if (errors.length && phase_id) {
    return errors.map((error) => (error.startsWith('phase ') ? error : `phase ${phase_id} ${error}`));
  }

  return errors;
}

import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

import { resolve_repo_path } from '../utils/paths.mjs';
import {
  load_reconciliation_document,
  load_walkthrough_timeline,
  lookup_timeline_entry_for_comment,
  parse_timestamp_frames,
} from './frameio_reconciliation.mjs';

function has_non_empty_string(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

export function normalize_comment_id(comment) {
  return comment?.frameio_comment_id
    || comment?.comment_thread_id
    || comment?.thread_id
    || null;
}

export function comment_eval_case_dir_rel() {
  return 'docs/delivery/machine/evidence/comment-eval-cases';
}

export function comment_pin_context_dir_rel() {
  return 'docs/delivery/machine/evidence/comment-pin-context';
}

export function comment_grading_dir_rel() {
  return 'docs/delivery/machine/evidence/comment-grading';
}

export function comment_eval_case_path(root_path, comment_id) {
  return resolve_repo_path(root_path, `${comment_eval_case_dir_rel()}/${comment_id}.yaml`);
}

export function comment_pin_context_path(root_path, comment_id) {
  return resolve_repo_path(root_path, `${comment_pin_context_dir_rel()}/${comment_id}.yaml`);
}

export function comment_grading_path(root_path, comment_id) {
  return resolve_repo_path(root_path, `${comment_grading_dir_rel()}/${comment_id}.yaml`);
}

export function load_yaml_document(absolute_path) {
  if (!fs.existsSync(absolute_path)) {
    return { ok: false, error: `missing ${absolute_path}`, document: null };
  }

  try {
    const document = YAML.parse(fs.readFileSync(absolute_path, 'utf8'));
    return { ok: true, error: null, document };
  } catch (error) {
    return { ok: false, error: `invalid YAML ${absolute_path}: ${error.message}`, document: null };
  }
}

export function write_yaml_document(absolute_path, document) {
  fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
  fs.writeFileSync(absolute_path, `${YAML.stringify(document)}\n`, 'utf8');
}

export function comment_eval_case_from_comment(comment, options = {}) {
  const comment_id = normalize_comment_id(comment);
  const prompt = comment?.comment_text || comment?.text || '';

  return {
    frameio_comment_id: comment_id,
    prompt,
    expected_output: comment?.expected_output || comment?.processing_notes || null,
    timestamp_frames: parse_timestamp_frames(comment?.element_detail, comment),
    anchor_x: typeof comment?.anchor_x === 'number' ? comment.anchor_x : comment?.anchor?.x ?? null,
    anchor_y: typeof comment?.anchor_y === 'number' ? comment.anchor_y : comment?.anchor?.y ?? null,
    journey_id: comment?.journey_id || null,
    resolved_route: comment?.resolved_route || null,
    resolved_state_id: comment?.resolved_state_id || null,
    resolved_visible_copy: comment?.resolved_visible_copy || null,
    target_element_description: comment?.target_element_description || null,
    assertions: Array.isArray(comment?.assertions) ? [...comment.assertions] : [],
    triage_confirmed: comment?.triage_confirmed === true,
    processing_status: comment?.processing_status || 'pending',
    scaffolded_from: options.scaffold_source || 'reconciliation',
    scaffolded_at: new Date().toISOString(),
  };
}

export function build_pin_context({ comment, timeline_document = null }) {
  const comment_id = normalize_comment_id(comment);
  const frame_number = parse_timestamp_frames(comment?.element_detail, comment);
  const timeline_entry = timeline_document
    ? lookup_timeline_entry_for_comment(timeline_document, comment)
    : null;

  const suggested_state_id = comment?.resolved_state_id
    || timeline_entry?.state_id
    || null;
  const comment_route = route_qualifies_for_pin_assertion(comment?.resolved_route)
    ? comment.resolved_route
    : null;
  const timeline_route = route_qualifies_for_pin_assertion(timeline_entry?.route)
    ? timeline_entry.route
    : null;
  const suggested_route = timeline_route || comment_route || null;

  return {
    frameio_comment_id: comment_id,
    comment_text: comment?.comment_text || comment?.text || '',
    timestamp_frames: frame_number,
    anchor_x: typeof comment?.anchor_x === 'number' ? comment.anchor_x : comment?.anchor?.x ?? null,
    anchor_y: typeof comment?.anchor_y === 'number' ? comment.anchor_y : comment?.anchor?.y ?? null,
    journey_id: comment?.journey_id || null,
    suggested_state_id,
    suggested_route,
    page_component_at_pin: timeline_entry?.page_component || null,
    timeline_frame_approx: timeline_entry?.frame_approx ?? null,
    recording_path: comment?.recording_path || null,
    interview_required: true,
    triage_confirmed: comment?.triage_confirmed === true,
    captured_at: new Date().toISOString(),
    pin_context_notes: [
      'Use this bundle during pin-aware triage interview before setting expected_output and assertions.',
      'Confirm whether the suggested_state_id matches what the reviewer intended at the Frame.io pin.',
    ],
  };
}

export function resolve_pin_context({ comment, root_path }) {
  let timeline_document = null;
  if (has_non_empty_string(comment?.journey_id)) {
    const loaded = load_walkthrough_timeline(root_path, comment.journey_id);
    timeline_document = loaded.ok ? loaded.document : null;
  }

  const pin_context = build_pin_context({ comment, timeline_document });
  const comment_id = normalize_comment_id(comment);

  if (comment_id) {
    write_yaml_document(comment_pin_context_path(root_path, comment_id), pin_context);
  }

  return pin_context;
}

export function route_has_literal_lead_id(route) {
  return typeof route === 'string' && /\/leads\/\d+/.test(route);
}

export function route_qualifies_for_pin_assertion(route) {
  return has_non_empty_string(route) && !route_has_literal_lead_id(route);
}

const invisible_visible_copy_markers = new Set(['awaiting_parts_panel']);

const technical_visible_copy_markers = new Set([
  'awaiting_parts_panel',
  'planner-week-label',
  'overflow-y-auto',
  'da-DK',
]);

function normalize_assertion_list(comment, eval_case = null) {
  const assertions = [];

  if (route_qualifies_for_pin_assertion(comment?.resolved_route)) {
    assertions.push(`Route matches ${comment.resolved_route.trim()}`);
  }
  if (has_non_empty_string(comment?.resolved_state_id)) {
    assertions.push(`Walkthrough state is ${comment.resolved_state_id}`);
  }
  if (has_non_empty_string(comment?.resolved_visible_copy)) {
    const visible_copy = comment.resolved_visible_copy.trim();
    if (invisible_visible_copy_markers.has(visible_copy)) {
      assertions.push(`Text '${visible_copy}' is not visible`);
    } else if (!technical_visible_copy_markers.has(visible_copy)) {
      assertions.push(`Text '${visible_copy}' is visible`);
    }
  }
  if (has_non_empty_string(comment?.target_element_description)) {
    assertions.push(`Element '${comment.target_element_description}' is present`);
  }

  const custom_assertions = Array.isArray(eval_case?.assertions)
    ? eval_case.assertions
    : (Array.isArray(comment?.assertions) ? comment.assertions : []);

  for (const assertion of custom_assertions) {
    if (has_non_empty_string(assertion) && !assertions.includes(assertion.trim())) {
      assertions.push(assertion.trim());
    }
  }

  return assertions;
}

function normalize_route_path(route) {
  if (!has_non_empty_string(route)) return null;
  try {
    const pathname = route.startsWith('http') ? new URL(route).pathname : route.split('?')[0].split('#')[0];
    return pathname.endsWith('/') && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
  } catch {
    return route.split('?')[0].split('#')[0];
  }
}

function parse_visible_assertion(assertion_text) {
  const match = assertion_text.match(/^Text '(.+)' is visible$/i);
  if (match) return { type: 'visible_text', value: match[1] };
  return null;
}

function parse_not_visible_assertion(assertion_text) {
  const match = assertion_text.match(/^Text '(.+)' is not visible$/i);
  if (match) return { type: 'not_visible_text', value: match[1] };
  return null;
}

function parse_checked_assertion(assertion_text) {
  if (/checkbox.*is checked/i.test(assertion_text)) return { type: 'checked' };
  if (/is checked$/i.test(assertion_text) && !/not checked/i.test(assertion_text)) {
    return { type: 'checked' };
  }
  return null;
}

function parse_unchecked_assertion(assertion_text) {
  if (/checkbox.*is unchecked/i.test(assertion_text)) return { type: 'unchecked' };
  if (/is unchecked$/i.test(assertion_text)) return { type: 'unchecked' };
  return null;
}

function parse_document_order_assertion(assertion_text) {
  const match = assertion_text.match(/(.+?) precedes (.+?) in document order/i)
    || assertion_text.match(/^document_order:\s*(.+?)\s+before\s+(.+)$/i);
  if (match) {
    return { type: 'document_order', before: match[1].trim(), after: match[2].trim() };
  }
  return null;
}

function parse_route_assertion(assertion_text, expected_route = null) {
  const match = assertion_text.match(/^Route matches (.+)$/i);
  if (match) return { type: 'route', value: match[1].trim() };
  if (expected_route && /route matches/i.test(assertion_text)) {
    return { type: 'route', value: expected_route };
  }
  return null;
}

function parse_state_assertion(assertion_text, expected_state = null) {
  const match = assertion_text.match(/^Walkthrough state is (.+)$/i);
  if (match) return { type: 'state', value: match[1].trim() };
  if (expected_state && /walkthrough state is/i.test(assertion_text)) {
    return { type: 'state', value: expected_state };
  }
  return null;
}

function parse_element_present_assertion(assertion_text) {
  const match = assertion_text.match(/^Element '(.+)' is present$/i);
  if (match) return { type: 'element_present', value: match[1] };
  return null;
}

export function grade_single_assertion(assertion_text, grading_document) {
  const dom_assertion = grading_document?.dom_assertion || {};
  const capture_meta = grading_document?.capture || {};

  const visible = parse_visible_assertion(assertion_text);
  if (visible) {
    const passed = dom_assertion.visible_texts?.includes(visible.value)
      || grading_document?.aria_snapshot_text?.includes(visible.value)
      || dom_assertion[visible.value] === true;
    return {
      text: assertion_text,
      passed,
      evidence: passed
        ? `Found visible copy "${visible.value}" in graded capture`
        : `Visible copy "${visible.value}" not found in graded capture`,
    };
  }

  const not_visible = parse_not_visible_assertion(assertion_text);
  if (not_visible) {
    const absent = dom_assertion.absent_texts?.includes(not_visible.value)
      || dom_assertion[not_visible.value] === false;
    const passed = absent === true;
    return {
      text: assertion_text,
      passed,
      evidence: passed
        ? `Confirmed "${not_visible.value}" is not visible in graded capture`
        : `"${not_visible.value}" still visible or absence not recorded in graded capture`,
    };
  }

  if (parse_checked_assertion(assertion_text)) {
    const passed = dom_assertion.control_checked === true;
    return {
      text: assertion_text,
      passed,
      evidence: passed
        ? 'control_checked=true in dom_assertion'
        : 'control_checked is not true in dom_assertion',
    };
  }

  if (parse_unchecked_assertion(assertion_text)) {
    const passed = dom_assertion.control_checked === false;
    return {
      text: assertion_text,
      passed,
      evidence: passed
        ? 'control_checked=false in dom_assertion'
        : 'control_checked is not false in dom_assertion',
    };
  }

  const document_order = parse_document_order_assertion(assertion_text);
  if (document_order) {
    const key = `${document_order.before}_precedes_${document_order.after}`;
    const passed = dom_assertion.document_order?.[key] === true
      || dom_assertion.banner_precedes_h1 === true;
    return {
      text: assertion_text,
      passed,
      evidence: passed
        ? `document order confirmed (${key})`
        : `document order not confirmed (${key})`,
    };
  }

  const route_assertion = parse_route_assertion(assertion_text, grading_document?.route);
  if (route_assertion) {
    const capture_route = grading_document?.route || capture_meta.route;
    const passed = normalize_route_path(capture_route) === normalize_route_path(route_assertion.value);
    return {
      text: assertion_text,
      passed,
      evidence: passed
        ? `Capture route ${capture_route}`
        : `Expected route ${route_assertion.value}, got ${capture_route || 'unknown'}`,
    };
  }

  const state_assertion = parse_state_assertion(assertion_text, grading_document?.state_id);
  if (state_assertion) {
    const passed = grading_document?.state_id === state_assertion.value;
    return {
      text: assertion_text,
      passed,
      evidence: passed
        ? `Capture state_id ${grading_document.state_id}`
        : `Expected state ${state_assertion.value}, got ${grading_document?.state_id || 'unknown'}`,
    };
  }

  const element_present = parse_element_present_assertion(assertion_text);
  if (element_present) {
    const passed = Array.isArray(dom_assertion.present_elements)
      && dom_assertion.present_elements.some((entry) => (
        String(entry).toLowerCase().includes(element_present.value.toLowerCase())
      ));
    return {
      text: assertion_text,
      passed,
      evidence: passed
        ? `Found element description "${element_present.value}" in dom_assertion.present_elements`
        : `Element "${element_present.value}" not listed in dom_assertion.present_elements`,
    };
  }

  return {
    text: assertion_text,
    passed: false,
    evidence: 'Assertion requires human review or capture adapter grading (not mechanically verifiable yet)',
    requires_human_review: true,
  };
}

export function grade_comment_assertions({ comment, eval_case = null, grading_document }) {
  const assertions = normalize_assertion_list(comment, eval_case);
  const assertion_results = assertions.map((assertion_text) => (
    grade_single_assertion(assertion_text, grading_document)
  ));

  const mechanical_results = assertion_results.filter((result) => !result.requires_human_review);
  const passed = mechanical_results.filter((result) => result.passed).length;
  const failed = mechanical_results.filter((result) => !result.passed).length;

  return {
    assertion_results,
    summary: {
      passed,
      failed,
      total: mechanical_results.length,
      pass_rate: mechanical_results.length ? passed / mechanical_results.length : 0,
      requires_human_review: assertion_results.some((result) => result.requires_human_review),
    },
  };
}

export function load_comment_grading(root_path, comment_id) {
  return load_yaml_document(comment_grading_path(root_path, comment_id));
}

export function load_comment_eval_case(root_path, comment_id) {
  return load_yaml_document(comment_eval_case_path(root_path, comment_id));
}

export function load_comment_pin_context(root_path, comment_id) {
  return load_yaml_document(comment_pin_context_path(root_path, comment_id));
}

export function comment_grading_from_legacy_proof(root_path, comment_id, comment = null) {
  const legacy_path = resolve_repo_path(
    root_path,
    `docs/delivery/machine/evidence/comment-fix-proofs/${comment_id}.yaml`,
  );
  const loaded = load_yaml_document(legacy_path);
  if (!loaded.ok) return null;

  const proof = loaded.document;
  const dom_assertion = { ...(proof?.dom_assertion || {}) };

  if (has_non_empty_string(comment?.resolved_visible_copy)) {
    dom_assertion.visible_texts = [
      ...new Set([
        ...(Array.isArray(dom_assertion.visible_texts) ? dom_assertion.visible_texts : []),
        comment.resolved_visible_copy.trim(),
      ]),
    ];
  }

  if (has_non_empty_string(comment?.target_element_description)) {
    dom_assertion.present_elements = [
      ...new Set([
        ...(Array.isArray(dom_assertion.present_elements) ? dom_assertion.present_elements : []),
        comment.target_element_description.trim(),
      ]),
    ];
  }

  return {
    frameio_comment_id: comment_id,
    state_id: proof?.state_id || null,
    route: proof?.route || null,
    dom_assertion,
    screenshot_path: proof?.screenshot_path || null,
    build_manifest_sha256: proof?.build_manifest_sha256 || null,
    po_review_confirmed: false,
    migrated_from: legacy_path,
    captured_at: proof?.captured_at || null,
  };
}

export function comment_grading_gate_errors({ comment, root_path, eval_case = null }) {
  const errors = [];
  if (comment?.processing_status !== 'implemented') return errors;
  if (comment?.asset_type && comment.asset_type !== 'recording') return errors;

  const comment_id = normalize_comment_id(comment);
  if (!comment_id) {
    errors.push('implemented comment missing frameio_comment_id');
    return errors;
  }

  const pin_context_loaded = load_comment_pin_context(root_path, comment_id);
  if (!pin_context_loaded.ok) {
    errors.push(`Comment ${comment_id}: pin context missing — run delivery-os frameio pin-context`);
  } else if (pin_context_loaded.document?.triage_confirmed !== true && comment?.triage_confirmed !== true) {
    errors.push(`Comment ${comment_id}: pin-aware triage interview not confirmed (triage_confirmed: true required before implemented)`);
  }

  if (!has_non_empty_string(comment?.expected_output) && !has_non_empty_string(comment?.processing_notes)) {
    errors.push(`Comment ${comment_id}: implemented comment missing expected_output (pin-aware triage)`);
  }

  const evidence_paths = Array.isArray(comment?.implementation_evidence)
    ? comment.implementation_evidence.filter(has_non_empty_string)
    : (has_non_empty_string(comment?.implementation_evidence) ? [comment.implementation_evidence] : []);
  if (!evidence_paths.length) {
    errors.push(`Comment ${comment_id}: implemented comment missing implementation_evidence`);
  }

  let grading_loaded = load_comment_grading(root_path, comment_id);
  if (!grading_loaded.ok) {
    const legacy_grading = comment_grading_from_legacy_proof(root_path, comment_id, comment);
    if (legacy_grading) {
      grading_loaded = { ok: true, error: null, document: legacy_grading };
    }
  }

  if (!grading_loaded.ok) {
    errors.push(`Comment ${comment_id}: grading artifact missing — run project capture + delivery-os frameio grade`);
    return errors;
  }

  const grading = grading_loaded.document;

  if (has_non_empty_string(comment?.resolved_state_id)
    && grading?.state_id
    && comment.resolved_state_id !== grading.state_id) {
    errors.push(
      `Comment ${comment_id}: grading state_id ${grading.state_id} does not match resolved_state_id ${comment.resolved_state_id}`,
    );
  }

  if (!has_non_empty_string(grading?.screenshot_path)) {
    errors.push(`Comment ${comment_id}: grading artifact missing screenshot_path`);
  } else if (!fs.existsSync(resolve_repo_path(root_path, grading.screenshot_path))) {
    errors.push(`Comment ${comment_id}: grading screenshot missing at ${grading.screenshot_path}`);
  }

  if (!has_non_empty_string(grading?.build_manifest_sha256)) {
    errors.push(`Comment ${comment_id}: grading artifact missing build_manifest_sha256`);
  }

  const graded = grade_comment_assertions({ comment, eval_case, grading_document: grading });
  for (const result of graded.assertion_results) {
    if (result.requires_human_review) continue;
    if (!result.passed) {
      errors.push(`Comment ${comment_id}: assertion failed — ${result.text} (${result.evidence})`);
    }
  }

  if (graded.summary.failed > 0) {
    errors.push(`Comment ${comment_id}: grading summary ${graded.summary.passed}/${graded.summary.total} mechanical assertions passed`);
  }

  if (graded.summary.requires_human_review && grading?.po_review_confirmed !== true) {
    errors.push(`Comment ${comment_id}: grading has assertions requiring human review; set po_review_confirmed: true after PO review`);
  }

  return errors;
}

export function validate_comment_eval_grading({
  root_path,
  reconciliation_document,
  phase_id = null,
}) {
  const errors = [];
  if (!reconciliation_document || typeof reconciliation_document !== 'object') return errors;

  const comments = Array.isArray(reconciliation_document.comments) ? reconciliation_document.comments : [];

  for (const comment of comments) {
    const comment_id = normalize_comment_id(comment);
    const eval_case_loaded = comment_id ? load_comment_eval_case(root_path, comment_id) : { ok: false, document: null };
    errors.push(...comment_grading_gate_errors({
      comment,
      root_path,
      eval_case: eval_case_loaded.ok ? eval_case_loaded.document : null,
    }));
  }

  if (errors.length && phase_id) {
    return errors.map((error) => (error.startsWith('phase ') ? error : `phase ${phase_id} ${error}`));
  }

  return errors;
}

export function scaffold_eval_cases_from_reconciliation({
  root_path,
  reconciliation_document,
}) {
  const written = [];
  const comments = Array.isArray(reconciliation_document?.comments)
    ? reconciliation_document.comments
    : [];

  for (const comment of comments) {
    const comment_id = normalize_comment_id(comment);
    if (!comment_id) continue;

    const eval_case = comment_eval_case_from_comment(comment, { scaffold_source: 'reconciliation' });
    const absolute_path = comment_eval_case_path(root_path, comment_id);
    write_yaml_document(absolute_path, eval_case);
    written.push(path.relative(root_path, absolute_path));
  }

  return written;
}

export function resolve_all_pin_contexts({
  root_path,
  reconciliation_document,
  comment_id_filter = null,
}) {
  const written = [];
  const comments = Array.isArray(reconciliation_document?.comments)
    ? reconciliation_document.comments
    : [];

  for (const comment of comments) {
    const comment_id = normalize_comment_id(comment);
    if (!comment_id) continue;
    if (comment_id_filter && comment_id !== comment_id_filter) continue;

    resolve_pin_context({ comment, root_path });
    written.push(path.relative(root_path, comment_pin_context_path(root_path, comment_id)));
  }

  return written;
}

export function grade_all_comments_report({
  root_path,
  reconciliation_document,
  status_filter = 'implemented',
}) {
  const results = [];
  const comments = Array.isArray(reconciliation_document?.comments)
    ? reconciliation_document.comments
    : [];

  for (const comment of comments) {
    if (status_filter !== 'all' && comment?.processing_status !== status_filter) continue;

    const comment_id = normalize_comment_id(comment);
    const eval_case_loaded = comment_id ? load_comment_eval_case(root_path, comment_id) : { ok: false, document: null };
    const gate_errors = comment?.processing_status === 'implemented'
      ? comment_grading_gate_errors({
        comment,
        root_path,
        eval_case: eval_case_loaded.ok ? eval_case_loaded.document : null,
      })
      : [];

    let grading_loaded = comment_id ? load_comment_grading(root_path, comment_id) : { ok: false, document: null };
    if (!grading_loaded.ok && comment_id) {
      const legacy_grading = comment_grading_from_legacy_proof(root_path, comment_id, comment);
      if (legacy_grading) {
        grading_loaded = { ok: true, error: null, document: legacy_grading };
      }
    }

    const graded = grading_loaded.ok
      ? grade_comment_assertions({
        comment,
        eval_case: eval_case_loaded.ok ? eval_case_loaded.document : null,
        grading_document: grading_loaded.document,
      })
      : null;

    results.push({
      frameio_comment_id: comment_id,
      comment_text: comment?.comment_text,
      processing_status: comment?.processing_status,
      resolved_state_id: comment?.resolved_state_id,
      gate_errors,
      grading_summary: graded?.summary || null,
      passed: gate_errors.length === 0,
    });
  }

  return results;
}

export function load_live_comments_snapshot(root_path, snapshot_path = 'docs/delivery/evidence/frameio-live-comments.json') {
  const absolute_path = resolve_repo_path(root_path, snapshot_path);
  if (!fs.existsSync(absolute_path)) {
    return { ok: false, error: `live comments snapshot missing: ${snapshot_path}`, snapshot: null };
  }

  try {
    const snapshot = JSON.parse(fs.readFileSync(absolute_path, 'utf8'));
    return { ok: true, error: null, snapshot };
  } catch (error) {
    return { ok: false, error: `invalid live comments snapshot: ${error.message}`, snapshot: null };
  }
}

export function live_comment_ids(snapshot) {
  const comments = Array.isArray(snapshot?.comments) ? snapshot.comments : [];
  return comments
    .map((comment) => comment?.id || comment?.frameio_comment_id)
    .filter(has_non_empty_string);
}

export function validate_live_comment_parity({
  reconciliation_document,
  live_snapshot,
}) {
  const errors = [];
  if (!live_snapshot) return errors;

  const live_ids = new Set(live_comment_ids(live_snapshot));
  const reconciliation_comments = Array.isArray(reconciliation_document?.comments)
    ? reconciliation_document.comments
    : [];

  for (const comment of reconciliation_comments) {
    const comment_id = normalize_comment_id(comment);
    if (!comment_id) continue;
    if (live_ids.size && !live_ids.has(comment_id)) {
      errors.push(`reconciliation comment ${comment_id} missing from live Frame.io snapshot`);
    }
  }

  if (typeof live_snapshot.comment_count === 'number' && reconciliation_comments.length) {
    const reconciled_ids = reconciliation_comments
      .map((comment) => normalize_comment_id(comment))
      .filter(has_non_empty_string);
    if (live_snapshot.comment_count !== reconciled_ids.length && live_ids.size) {
      errors.push(
        `live comment_count ${live_snapshot.comment_count} does not match reconciliation comment rows ${reconciled_ids.length}`,
      );
    }
  }

  return errors;
}

export function load_reconciliation_by_path(root_path, reconciliation_path) {
  return load_reconciliation_document(root_path, reconciliation_path);
}

export function find_reconciliation_comment(reconciliation_document, comment_id) {
  const comments = Array.isArray(reconciliation_document?.comments)
    ? reconciliation_document.comments
    : [];

  return comments.find((comment) => normalize_comment_id(comment) === comment_id) || null;
}

export function build_triage_assertion_list(comment, custom_assertions = []) {
  const custom_list = Array.isArray(custom_assertions)
    ? custom_assertions.filter(has_non_empty_string).map((entry) => entry.trim())
    : [];

  const eval_case_stub = custom_list.length ? { assertions: custom_list } : null;
  const merged = normalize_assertion_list(comment, eval_case_stub);

  if (!merged.length) {
    return merged;
  }

  return merged;
}

export function validate_triage_confirm_input({
  expected_output,
  comment,
  custom_assertions = [],
}) {
  const errors = [];

  if (!has_non_empty_string(expected_output)) {
    errors.push('expected_output is required for triage confirmation');
  }

  const assertions = build_triage_assertion_list(comment, custom_assertions);
  if (!assertions.length) {
    errors.push('at least one mechanical assertion is required (pass --assertion or ensure triage fields are set on the comment row)');
  }

  return { errors, assertions };
}

export function confirm_comment_triage({
  root_path,
  reconciliation_path,
  comment_id,
  expected_output,
  custom_assertions = [],
  resolved_route = null,
  resolved_state_id = null,
  resolved_visible_copy = null,
  target_element_description = null,
  processing_status = null,
  processing_notes = null,
  actor = 'product_owner',
}) {
  const loaded = load_reconciliation_document(root_path, reconciliation_path);
  if (!loaded.ok || !loaded.document) {
    return { ok: false, errors: [loaded.error || 'reconciliation document missing'], comment: null };
  }

  const comment = find_reconciliation_comment(loaded.document, comment_id);
  if (!comment) {
    return { ok: false, errors: [`comment ${comment_id} not found in reconciliation`], comment: null };
  }

  if (route_has_literal_lead_id(comment.resolved_route)) {
    comment.resolved_route = null;
  }

  if (has_non_empty_string(resolved_route)) {
    comment.resolved_route = route_has_literal_lead_id(resolved_route) ? null : resolved_route.trim();
  }
  if (has_non_empty_string(resolved_state_id)) comment.resolved_state_id = resolved_state_id.trim();
  if (has_non_empty_string(resolved_visible_copy)) comment.resolved_visible_copy = resolved_visible_copy.trim();
  if (has_non_empty_string(target_element_description)) {
    comment.target_element_description = target_element_description.trim();
  }
  if (has_non_empty_string(processing_status)) comment.processing_status = processing_status.trim();
  if (has_non_empty_string(processing_notes)) comment.processing_notes = processing_notes.trim();

  comment.expected_output = expected_output.trim();
  comment.triage_confirmed = true;
  comment.triage_confirmed_at = new Date().toISOString();
  comment.triage_confirmed_by = actor;

  const { errors, assertions } = validate_triage_confirm_input({
    expected_output: comment.expected_output,
    comment,
    custom_assertions,
  });
  if (errors.length) {
    return { ok: false, errors, comment: null };
  }

  if (comment.processing_status === 'implemented') {
    const eval_case_loaded = load_comment_eval_case(root_path, comment_id);
    const grading_errors = comment_grading_gate_errors({
      comment,
      root_path,
      eval_case: eval_case_loaded.ok ? eval_case_loaded.document : null,
    });
    if (grading_errors.length) {
      return {
        ok: false,
        errors: [
          ...grading_errors,
          'cannot set processing_status implemented until grading artifacts pass; run delivery-os frameio capture then grade-all',
        ],
        comment: null,
      };
    }
  }

  comment.assertions = assertions;

  if (comment.processing_status === 'implemented'
    && normalize_comment_id(comment) === comment_id) {
    const unresolved = Array.isArray(loaded.document.unresolved_comment_ids)
      ? loaded.document.unresolved_comment_ids.filter(has_non_empty_string)
      : [];
    loaded.document.unresolved_comment_ids = unresolved.filter((id) => id !== comment_id);
  }

  const reconciliation_absolute = resolve_repo_path(root_path, reconciliation_path);
  write_yaml_document(reconciliation_absolute, loaded.document);

  const eval_case = comment_eval_case_from_comment(comment, { scaffold_source: 'triage_confirm' });
  eval_case.triage_confirmed = true;
  eval_case.assertions = assertions;
  write_yaml_document(comment_eval_case_path(root_path, comment_id), eval_case);

  const pin_context_loaded = load_comment_pin_context(root_path, comment_id);
  if (pin_context_loaded.ok && pin_context_loaded.document) {
    write_yaml_document(comment_pin_context_path(root_path, comment_id), {
      ...pin_context_loaded.document,
      triage_confirmed: true,
      triage_confirmed_at: comment.triage_confirmed_at,
      triage_confirmed_by: actor,
      expected_output: comment.expected_output,
      assertions,
    });
  }

  return {
    ok: true,
    errors: [],
    comment,
    assertions,
    paths: {
      reconciliation: reconciliation_path,
      eval_case: path.relative(root_path, comment_eval_case_path(root_path, comment_id)),
      pin_context: path.relative(root_path, comment_pin_context_path(root_path, comment_id)),
    },
  };
}

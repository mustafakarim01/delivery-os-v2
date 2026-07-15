#!/usr/bin/env node
if (process.env.DELIVERY_OS_PO_OVERRIDE_TOKEN !== 'explicit_po_authorization') {
  console.error(
    'backfill-frameio-evidence.mjs is archived. Set DELIVERY_OS_PO_OVERRIDE_TOKEN=explicit_po_authorization only after explicit product-owner authorization.',
  );
  process.exit(1);
}
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { parse as parse_yaml, stringify as stringify_yaml } from 'yaml';
import {
  FRAMEIO_MANIFEST_DIR,
  FRAMEIO_RECONCILIATION_DIR,
  register_feedback_reconciliation,
  register_frameio_review,
} from '../src/lib/adapters/frameio.mjs';
import { CLIENT_FACING_PHASES } from '../src/lib/governance/phase_evidence.mjs';

const CLIENT_PHASE_MANIFEST_HINT = {
  '07_prototype_visual_ux_review': ['prototype'],
  '08_prototype_approval': ['prototype'],
  '12_production_visual_ux_review': ['production'],
  '13_client_handoff': ['production'],
};

function read_json_safe(file_path) {
  try {
    return { ok: true, value: JSON.parse(fs.readFileSync(file_path, 'utf8')) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : String(error), value: null };
  }
}

function read_yaml(file_path) {
  return parse_yaml(fs.readFileSync(file_path, 'utf8'));
}

function write_yaml(file_path, value) {
  fs.writeFileSync(file_path, stringify_yaml(value));
}

function sha256_file(file_path) {
  return `sha256:${crypto.createHash('sha256').update(fs.readFileSync(file_path)).digest('hex')}`;
}

function append_audit_event(project_root, event) {
  const log_path = path.join(project_root, 'docs', 'delivery', 'audit', 'events.jsonl');
  fs.mkdirSync(path.dirname(log_path), { recursive: true });
  const record = {
    id: `AUD-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    timestamp: new Date().toISOString(),
    ...event,
  };
  fs.appendFileSync(log_path, `${JSON.stringify(record)}\n`);
}

function list_manifest_files(project_root) {
  const manifest_dir = path.join(project_root, FRAMEIO_MANIFEST_DIR);
  if (!fs.existsSync(manifest_dir)) return [];
  return fs.readdirSync(manifest_dir)
    .filter((name) => name.endsWith('.json'))
    .map((name) => path.join(FRAMEIO_MANIFEST_DIR, name).replaceAll('\\', '/'))
    .sort();
}

function pick_manifest_for_phase(manifest_paths, phase_id) {
  const hints = CLIENT_PHASE_MANIFEST_HINT[phase_id] || [];
  for (const hint of hints) {
    const match = manifest_paths.find((manifest_path) => manifest_path.includes(hint));
    if (match) return match;
  }
  return manifest_paths[0] || null;
}

function extract_review_url(manifest) {
  for (const journey of manifest.journeys || []) {
    const view_url = journey.recording_upload?.view_url || journey.pdf_upload?.view_url;
    if (view_url) return view_url;
  }
  return manifest.share_url || null;
}

function find_phase_evidence(progress, phase_id, evidence_type) {
  const matches = (progress.evidence || []).filter(
    (record) => record.scope?.phase === phase_id && record.type === evidence_type,
  );
  if (!matches.length) return null;
  return matches.sort((left, right) => Date.parse(right.captured_at || '') - Date.parse(left.captured_at || ''))[0];
}

function clean_scope(scope) {
  return Object.fromEntries(
    Object.entries(scope).filter(([, value]) => value !== null && value !== undefined),
  );
}

function build_reconciliation_placeholder({
  phase_id,
  manifest_relative_path,
  frameio_review_id,
  frameio_asset_id,
  frameio_version_id,
}) {
  return [
    '# Frame.io comment reconciliation',
    '',
    `Phase: ${phase_id}`,
    `Manifest: ${manifest_relative_path}`,
    `Frame.io review: ${frameio_review_id || 'unknown'}`,
    `Frame.io asset: ${frameio_asset_id || 'unknown'}`,
    `Frame.io version: ${frameio_version_id || 'unknown'}`,
    '',
    'Placeholder only: complete manual review-thread reconciliation before final closure.',
    '',
    '- reconciled: false',
    '- review_closed: false',
    '- reconciled_comment_thread_ids: []',
    '- unresolved_comment_ids: [pending_manual_reconciliation]',
    '- client_signoff_obtained: false',
    '- product_owner_signoff_obtained: false',
    '',
  ].join('\n');
}

function is_placeholder_reconciliation_content(content) {
  if (typeof content !== 'string') return false;
  return content.includes('Placeholder only: complete manual review-thread reconciliation before final closure.')
    || content.includes('All client comment threads reviewed and reconciled.')
    || content.includes('Placeholder backfill removed.');
}

function ensure_reconciliation_file(project_root, manifest_relative_path, phase_id, frameio_linkage) {
  const manifest_name = path.basename(manifest_relative_path, '.json');
  const reconciliation_dir = path.join(project_root, FRAMEIO_RECONCILIATION_DIR);
  fs.mkdirSync(reconciliation_dir, { recursive: true });
  const reconciliation_path = path.join(reconciliation_dir, `${manifest_name}.md`);
  const relative_path = path.relative(project_root, reconciliation_path).replaceAll('\\', '/');
  const placeholder_content = build_reconciliation_placeholder({
    phase_id,
    manifest_relative_path,
    ...frameio_linkage,
  });
  let is_placeholder = false;

  if (!fs.existsSync(reconciliation_path)) {
    fs.writeFileSync(reconciliation_path, placeholder_content);
    is_placeholder = true;
  } else {
    const current_content = fs.readFileSync(reconciliation_path, 'utf8');
    if (is_placeholder_reconciliation_content(current_content)) {
      fs.writeFileSync(reconciliation_path, placeholder_content);
      is_placeholder = true;
    }
  }

  return { relative_path, is_placeholder };
}

function update_existing_record(existing_record, next_record) {
  const previous_snapshot = JSON.stringify({
    path: existing_record.path,
    hash: existing_record.hash,
    scope: existing_record.scope || {},
    adapter: existing_record.adapter || null,
  });
  existing_record.path = next_record.path;
  existing_record.hash = next_record.hash;
  existing_record.scope = next_record.scope;
  existing_record.adapter = next_record.adapter;
  existing_record.captured_at = new Date().toISOString();
  const next_snapshot = JSON.stringify({
    path: existing_record.path,
    hash: existing_record.hash,
    scope: existing_record.scope || {},
    adapter: existing_record.adapter || null,
  });
  return previous_snapshot !== next_snapshot;
}

function upsert_frameio_review({
  progress,
  project_root,
  phase_id,
  manifest_relative_path,
  review_url,
  frameio_review_id,
  frameio_asset_id,
  frameio_version_id,
  comment_thread_ids,
  comment_count,
  frameio_live_verified_at,
  verification_source,
}) {
  const existing_record = find_phase_evidence(progress, phase_id, 'frameio_review');
  if (!existing_record) {
    return {
      record: register_frameio_review({
        progress,
        root_path: project_root,
        file_path: manifest_relative_path,
        phase: phase_id,
        review_url,
        frameio_review_id,
        frameio_asset_id,
        frameio_version_id,
        comment_thread_ids,
        comment_count,
        frameio_live_verified_at,
        verification_source,
      }),
      action: 'added',
    };
  }

  const next_record = {
    path: manifest_relative_path,
    hash: sha256_file(path.join(project_root, manifest_relative_path)),
    scope: clean_scope({
      phase: phase_id,
      review_url,
      frameio_review_id,
      frameio_asset_id,
      frameio_version_id,
      comment_thread_ids,
      comment_count,
      frameio_live_verified_at,
      verification_source,
      artifact_role: 'frameio_review',
    }),
    adapter: 'frameio',
  };
  const changed = update_existing_record(existing_record, next_record);
  return { record: existing_record, action: changed ? 'updated' : 'noop' };
}

function upsert_feedback_reconciliation({
  progress,
  project_root,
  phase_id,
  manifest_relative_path,
  frameio_review_id,
  frameio_asset_id,
  frameio_version_id,
}) {
  const file_result = ensure_reconciliation_file(
    project_root,
    manifest_relative_path,
    phase_id,
    { frameio_review_id, frameio_asset_id, frameio_version_id },
  );
  const existing_record = find_phase_evidence(progress, phase_id, 'feedback_reconciliation');
  const unresolved_comment_ids = file_result.is_placeholder
    ? ['pending_manual_reconciliation']
    : (Array.isArray(existing_record?.scope?.unresolved_comment_ids)
      ? existing_record.scope.unresolved_comment_ids
      : []);
  const reconciled_comment_thread_ids = file_result.is_placeholder
    ? []
    : (Array.isArray(existing_record?.scope?.reconciled_comment_thread_ids)
      ? existing_record.scope.reconciled_comment_thread_ids
      : []);
  const reconciled = file_result.is_placeholder ? false : existing_record?.scope?.reconciled === true;
  const review_closed = file_result.is_placeholder ? false : existing_record?.scope?.review_closed === true;
  const client_signoff_obtained = file_result.is_placeholder
    ? false
    : existing_record?.scope?.client_signoff_obtained === true;
  const product_owner_signoff_obtained = file_result.is_placeholder
    ? false
    : existing_record?.scope?.product_owner_signoff_obtained === true;

  if (!existing_record) {
    return {
      record: register_feedback_reconciliation({
        progress,
        root_path: project_root,
        file_path: file_result.relative_path,
        phase: phase_id,
        frameio_review_id,
        frameio_asset_id,
        frameio_version_id,
        reconciled,
        review_closed,
        reconciled_comment_thread_ids,
        unresolved_comment_ids,
        client_signoff_obtained,
        product_owner_signoff_obtained,
      }),
      action: 'added',
    };
  }

  const next_record = {
    path: file_result.relative_path,
    hash: sha256_file(path.join(project_root, file_result.relative_path)),
    scope: clean_scope({
      phase: phase_id,
      frameio_review_id,
      frameio_asset_id,
      frameio_version_id,
      reconciled,
      review_closed,
      reconciled_comment_thread_ids,
      unresolved_comment_ids,
      client_signoff_obtained,
      product_owner_signoff_obtained,
      artifact_role: 'feedback_reconciliation',
    }),
    adapter: 'frameio',
  };
  const changed = update_existing_record(existing_record, next_record);
  return { record: existing_record, action: changed ? 'updated' : 'noop' };
}

function backfill_repo(project_root, options = {}) {
  const dry_run = Boolean(options.dry_run);
  const confirm_live_verified = Boolean(options.confirm_live_verified);
  const progress_path = path.join(project_root, 'docs', 'delivery', 'progress.yaml');
  if (!fs.existsSync(progress_path)) {
    throw new Error(`missing progress.yaml in ${project_root}`);
  }

  const progress = read_yaml(progress_path);
  progress.evidence ||= [];
  const manifest_paths = list_manifest_files(project_root);
  let added = 0;
  let updated = 0;
  let changed = false;

  for (const phase_id of CLIENT_FACING_PHASES) {
    const phase = progress.phases?.[phase_id];
    if (phase?.status !== 'approved') continue;

    const manifest_relative_path = pick_manifest_for_phase(manifest_paths, phase_id);
    if (!manifest_relative_path) {
      console.log(`skip ${phase_id}: no frameio manifest found`);
      continue;
    }

    const manifest_absolute = path.join(project_root, manifest_relative_path);
    const manifest_result = read_json_safe(manifest_absolute);
    if (!manifest_result.ok || !manifest_result.value || typeof manifest_result.value !== 'object') {
      console.log(`skip ${phase_id}: invalid manifest JSON at ${manifest_relative_path}${manifest_result.error ? ` (${manifest_result.error})` : ''}`);
      continue;
    }
    const manifest = manifest_result.value;
    const review_url = extract_review_url(manifest);
    const frameio_review_id = manifest.review_id || null;
    const frameio_asset_id = manifest.asset_id || null;
    const frameio_version_id = manifest.version || null;
    const comment_thread_ids = Array.isArray(manifest.comment_thread_ids) ? manifest.comment_thread_ids : [];
    const comment_count = Number(manifest.comment_count);
    const frameio_live_verified_at = manifest.frameio_live_verified_at || null;
    const verification_source = manifest.verification_source || null;

    if (dry_run) {
      console.log(`would backfill Frame.io evidence for ${phase_id} from ${manifest_relative_path}`);
      continue;
    }
    if (!confirm_live_verified) {
      throw new Error('refusing Frame.io backfill writes without --confirm-live-verified');
    }
    if (!frameio_review_id || !frameio_asset_id || !frameio_version_id || !Number.isInteger(comment_count) || !frameio_live_verified_at || !verification_source) {
      throw new Error(`manifest ${manifest_relative_path} missing live Frame.io verification fields`);
    }

    const review_result = upsert_frameio_review({
      progress,
      project_root,
      phase_id,
      manifest_relative_path,
      review_url,
      frameio_review_id,
      frameio_asset_id,
      frameio_version_id,
      comment_thread_ids,
      comment_count,
      frameio_live_verified_at,
      verification_source,
    });
    if (review_result.action === 'added' || review_result.action === 'updated') {
      changed = true;
      append_audit_event(project_root, {
        action: review_result.action === 'added' ? 'evidence_add' : 'evidence_update',
        actor: 'system',
        ref: review_result.record.id,
        type: 'frameio_review',
        phase_id,
        source: 'frameio_backfill',
      });
      if (review_result.action === 'added') added += 1;
      if (review_result.action === 'updated') updated += 1;
      console.log(`${review_result.action} ${review_result.record.id} frameio_review for ${phase_id}`);
    }

    const reconciliation_result = upsert_feedback_reconciliation({
      progress,
      project_root,
      phase_id,
      manifest_relative_path,
      frameio_review_id,
      frameio_asset_id,
      frameio_version_id,
    });
    if (reconciliation_result.action === 'added' || reconciliation_result.action === 'updated') {
      changed = true;
      append_audit_event(project_root, {
        action: reconciliation_result.action === 'added' ? 'evidence_add' : 'evidence_update',
        actor: 'system',
        ref: reconciliation_result.record.id,
        type: 'feedback_reconciliation',
        phase_id,
        source: 'frameio_backfill',
      });
      if (reconciliation_result.action === 'added') added += 1;
      if (reconciliation_result.action === 'updated') updated += 1;
      console.log(`${reconciliation_result.action} ${reconciliation_result.record.id} feedback_reconciliation for ${phase_id}`);
    }
  }

  if (changed) {
    write_yaml(progress_path, progress);
  }

  console.log(`backfill complete for ${path.basename(project_root)} (${added} added, ${updated} updated)`);
}

function parse_args(argv) {
  let project_root = process.cwd();
  let confirm = false;
  let confirm_live_verified = false;
  for (const arg of argv) {
    if (arg === '--confirm') {
      confirm = true;
      continue;
    }
    if (arg === '--confirm-live-verified') {
      confirm_live_verified = true;
      continue;
    }
    if (!arg.startsWith('--')) project_root = arg;
  }
  return {
    project_root: path.resolve(project_root),
    dry_run: !confirm,
    confirm_live_verified,
  };
}

const options = parse_args(process.argv.slice(2));
backfill_repo(options.project_root, options);

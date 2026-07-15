#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parse_yaml, stringify as stringify_yaml } from 'yaml';
import { FRAMEIO_RECONCILIATION_DIR } from '../src/lib/adapters/frameio.mjs';
import { CLIENT_FACING_PHASES } from '../src/lib/governance/phase_evidence.mjs';
import { PHASES, phase_index } from '../src/lib/governance/phases.mjs';

const RESET_TARGET_PHASE = '07_prototype_visual_ux_review';

const github_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

function read_yaml(file_path) {
  return parse_yaml(fs.readFileSync(file_path, 'utf8'));
}

function write_yaml(file_path, value) {
  fs.writeFileSync(file_path, stringify_yaml(value));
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

function backup_progress(project_root) {
  const progress_path = path.join(project_root, 'docs', 'delivery', 'progress.yaml');
  const backup_dir = path.join(project_root, 'docs', 'delivery', 'audit', 'backups');
  fs.mkdirSync(backup_dir, { recursive: true });
  const stamp = new Date().toISOString().replaceAll(':', '-');
  const backup_path = path.join(backup_dir, `progress-before-frameio-reset-${stamp}.yaml`);
  fs.copyFileSync(progress_path, backup_path);
  return backup_path;
}

function reset_reconciliation_files(project_root) {
  const reconciliation_dir = path.join(project_root, FRAMEIO_RECONCILIATION_DIR);
  if (!fs.existsSync(reconciliation_dir)) return;
  for (const file_name of fs.readdirSync(reconciliation_dir)) {
    if (!file_name.endsWith('.md')) continue;
    const file_path = path.join(reconciliation_dir, file_name);
    let content = fs.readFileSync(file_path, 'utf8');
    if (/reconciled:/.test(content)) {
      content = content.replace(/-?\s*reconciled:\s*(true|false)/g, '- reconciled: false');
    } else {
      content = `${content.trimEnd()}\n- reconciled: false\n`;
    }
    if (/review_closed:/.test(content)) {
      content = content.replace(/-?\s*review_closed:\s*(true|false)/g, '- review_closed: false');
    } else {
      content = `${content.trimEnd()}\n- review_closed: false\n`;
    }
    if (/reconciled_comment_thread_ids:/.test(content)) {
      content = content.replace(
        /-?\s*reconciled_comment_thread_ids:\s*(\[[^\]]*\]|.*)/g,
        '- reconciled_comment_thread_ids: []',
      );
    } else {
      content = `${content.trimEnd()}\n- reconciled_comment_thread_ids: []\n`;
    }
    if (/unresolved_comment_ids:/.test(content)) {
      content = content.replace(
        /-?\s*unresolved_comment_ids:\s*(\[[^\]]*\]|.*)/g,
        '- unresolved_comment_ids: [pending_manual_reconciliation]',
      );
    } else {
      content = `${content.trimEnd()}\n- unresolved_comment_ids: [pending_manual_reconciliation]\n`;
    }
    if (/client_signoff_obtained:/.test(content)) {
      content = content.replace(
        /-?\s*client_signoff_obtained:\s*(true|false)/g,
        '- client_signoff_obtained: false',
      );
    } else {
      content = `${content.trimEnd()}\n- client_signoff_obtained: false\n`;
    }
    if (/product_owner_signoff_obtained:/.test(content)) {
      content = content.replace(
        /-?\s*product_owner_signoff_obtained:\s*(true|false)/g,
        '- product_owner_signoff_obtained: false',
      );
    } else {
      content = `${content.trimEnd()}\n- product_owner_signoff_obtained: false\n`;
    }
    content = content.replace(
      /All client comment threads reviewed and reconciled\./g,
      'Reset placeholder state. Await real stakeholder/client Frame.io review and explicit review closure.',
    );
    content = content.replace(
      /Placeholder only: complete manual review-thread reconciliation before final closure\./g,
      'Reset placeholder state. Await real stakeholder/client Frame.io review and explicit review closure.',
    );
    fs.writeFileSync(file_path, content);
  }
}

function cleanup_stale_approval_metadata(progress) {
  const reset_index = phase_index(RESET_TARGET_PHASE);
  for (const phase_id of PHASES) {
    if (phase_index(phase_id) < reset_index) continue;
    const phase = progress.phases?.[phase_id];
    if (!phase || phase.status === 'approved') continue;
    delete phase.approval_id;
    delete phase.approved_at;
    delete phase.approved_by;
    delete phase.exception_artifact;
    delete phase.exception_approval_id;
  }
}

function should_reset_repo(progress, config) {
  const frameio_enabled = Boolean(config?.adapters?.frameio?.enabled);
  if (!frameio_enabled) return false;
  const reset_index = phase_index(RESET_TARGET_PHASE);
  const current_index = phase_index(progress.project?.current_phase);
  if (current_index < reset_index) return false;

  const has_client_phase_approval = PHASES
    .filter((phase_id) => phase_index(phase_id) >= reset_index)
    .some((phase_id) => progress.phases?.[phase_id]?.status === 'approved');

  const has_frameio_evidence = (progress.evidence || []).some(
    (record) => record.type === 'frameio_review' || record.type === 'feedback_reconciliation',
  );

  const has_unclosed_review = (progress.evidence || []).some(
    (record) => record.type === 'feedback_reconciliation'
      && record.scope?.review_closed !== true,
  );

  return has_client_phase_approval || has_frameio_evidence || has_unclosed_review;
}

function reset_progress(project_root, options = {}) {
  const dry_run = Boolean(options.dry_run);
  const confirm = Boolean(options.confirm);
  if (!dry_run && !confirm) {
    throw new Error(`refusing destructive reset for ${project_root} without --confirm`);
  }
  const progress_path = path.join(project_root, 'docs', 'delivery', 'progress.yaml');
  const config_path = path.join(project_root, 'delivery.config.yaml');
  if (!fs.existsSync(progress_path)) {
    throw new Error(`missing progress.yaml in ${project_root}`);
  }

  const progress = read_yaml(progress_path);
  const config = fs.existsSync(config_path) ? read_yaml(config_path) : null;
  const needs_reset = should_reset_repo(progress, config);
  const needs_metadata_cleanup = Boolean(config?.adapters?.frameio?.enabled)
    && phase_index(progress.project?.current_phase) >= phase_index(RESET_TARGET_PHASE);

  if (!needs_reset && !needs_metadata_cleanup) {
    console.log(`skip ${path.basename(project_root)}: no Frame.io reset needed`);
    return { reset: false };
  }

  if (!needs_reset && needs_metadata_cleanup) {
    cleanup_stale_approval_metadata(progress);
    if (!dry_run) {
      write_yaml(progress_path, progress);
      append_audit_event(project_root, {
        action: 'frameio_metadata_cleanup',
        actor: 'system',
        ref: RESET_TARGET_PHASE,
        reason: 'removed stale approval metadata from reset client-facing phases',
      });
    }
    console.log(`cleaned metadata ${path.basename(project_root)}`);
    return { reset: false, metadata_cleanup: true };
  }

  const backup_path = dry_run ? null : backup_progress(project_root);
  const reset_index = phase_index(RESET_TARGET_PHASE);
  const removed_evidence_ids = [];
  const removed_approval_ids = [];

  progress.evidence = (progress.evidence || []).filter((record) => {
    const phase_id = record.scope?.phase;
    const is_frameio_record = record.type === 'frameio_review' || record.type === 'feedback_reconciliation';
    const is_client_phase_record = phase_id && CLIENT_FACING_PHASES.has(phase_id);
    if (is_frameio_record && is_client_phase_record) {
      removed_evidence_ids.push(record.id);
      return false;
    }
    return true;
  });

  progress.approvals = (progress.approvals || []).filter((approval) => {
    const phase_id = approval.scope?.ref;
    if (approval.scope?.type === 'phase' && phase_index(phase_id) >= reset_index) {
      removed_approval_ids.push(approval.id);
      return false;
    }
    return true;
  });

  for (const phase_id of PHASES) {
    const phase = progress.phases?.[phase_id];
    if (!phase) continue;
    if (phase_index(phase_id) < reset_index) continue;
    if (phase_index(phase_id) === reset_index) {
      phase.status = 'in_progress';
    } else {
      phase.status = 'blocked';
    }
    delete phase.approval_id;
    delete phase.approved_at;
    delete phase.approved_by;
    delete phase.exception_artifact;
    delete phase.exception_approval_id;
  }

  progress.project.current_phase = RESET_TARGET_PHASE;
  if (!dry_run) {
    reset_reconciliation_files(project_root);
    write_yaml(progress_path, progress);
    append_audit_event(project_root, {
      action: 'frameio_progress_reset',
      actor: 'system',
      ref: RESET_TARGET_PHASE,
      backup_path: path.relative(project_root, backup_path).replaceAll('\\', '/'),
      removed_evidence_ids,
      removed_approval_ids,
      reason: 'reset to first Frame.io gate without explicit review_closed evidence',
    });
  }

  console.log(`reset ${path.basename(project_root)} -> ${RESET_TARGET_PHASE}`);
  console.log(`  removed evidence: ${removed_evidence_ids.length}`);
  console.log(`  removed approvals: ${removed_approval_ids.length}`);
  return {
    reset: true,
    backup_path,
    removed_evidence_ids,
    removed_approval_ids,
  };
}

function parse_args(argv) {
  const repos = [];
  const project_roots = [];
  let dry_run = false;
  let confirm = false;
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--dry-run') {
      dry_run = true;
      continue;
    }
    if (arg === '--confirm') {
      confirm = true;
      continue;
    }
    if (arg === '--project-root') {
      const value = argv[index + 1];
      if (!value || value.startsWith('--')) {
        throw new Error('missing value for --project-root');
      }
      project_roots.push(path.resolve(value));
      index += 1;
      continue;
    }
    if (!arg.startsWith('--')) repos.push(arg);
  }
  if (!project_roots.length && !repos.length) {
    throw new Error('reset-frameio-progress requires explicit --project-root or repo name target');
  }
  const target_roots = project_roots.length
    ? project_roots
    : repos.map((repo_name) => path.join(github_root, repo_name));
  return {
    target_roots,
    dry_run,
    confirm,
  };
}

const { target_roots, dry_run, confirm } = parse_args(process.argv.slice(2));
const failures = [];
for (const project_root of target_roots) {
  if (!fs.existsSync(project_root)) {
    failures.push(`${project_root}: project root does not exist`);
    console.error(`skip ${project_root}: project root does not exist`);
    continue;
  }
  try {
    reset_progress(project_root, { dry_run, confirm });
  } catch (error) {
    failures.push(`${project_root}: ${error.message}`);
    console.error(`reset failed for ${project_root}: ${error.message}`);
  }
}

if (failures.length) {
  console.error('\nFrame.io reset failures:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

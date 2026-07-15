import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { phase_index } from './phases.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';

const BLOCKING_SEVERITY_PREFIX = 'blocking_';

function non_empty_string(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function resolve_issues_dir(root_path, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config);
  if (layout?.is_split) {
    return resolve_repo_path(root_path, path.posix.join(layout.machine_root, 'issues'));
  }
  return resolve_repo_path(root_path, 'docs/delivery/issues');
}

export function load_open_blocking_issues(root_path, options = {}) {
  const issues_dir = resolve_issues_dir(root_path, options);
  if (!fs.existsSync(issues_dir)) return [];

  const issues = [];
  for (const entry of fs.readdirSync(issues_dir, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.yaml')) continue;
    const file_path = path.join(issues_dir, entry.name);
    try {
      const document = YAML.parse(fs.readFileSync(file_path, 'utf8'));
      if (document?.status !== 'open') continue;
      if (!non_empty_string(document?.severity) || !document.severity.startsWith(BLOCKING_SEVERITY_PREFIX)) {
        continue;
      }
      issues.push({
        ...document,
        file_path: path.relative(root_path, file_path).replaceAll('\\', '/'),
      });
    } catch {
      // skip malformed issue files
    }
  }
  return issues;
}

export function issue_blocks_phase(issue, phase_id) {
  const required_before = issue.resolution_required_before;
  if (!Array.isArray(required_before) || !required_before.length) return true;
  const target_index = phase_index(phase_id);
  if (target_index < 0) return true;
  return required_before.some((required_phase) => {
    const required_index = phase_index(required_phase);
    return required_index >= 0 && target_index >= required_index;
  });
}

export function validate_open_issue_gate(progress, root_path, options = {}) {
  const errors = [];
  if (!root_path) return { valid: true, errors };

  const open_issues = load_open_blocking_issues(root_path, options);
  if (!open_issues.length) return { valid: true, errors };

  const current_phase = progress?.project?.current_phase;
  const phases_to_check = new Set();
  if (current_phase) phases_to_check.add(current_phase);

  for (const [phase_id, phase_state] of Object.entries(progress?.phases || {})) {
    if (['in_progress', 'approved'].includes(phase_state?.status)) {
      phases_to_check.add(phase_id);
    }
  }

  for (const issue of open_issues) {
    const blocks = [...phases_to_check].some((phase_id) => issue_blocks_phase(issue, phase_id));
    if (blocks) {
      errors.push(`open blocking issue ${issue.id || issue.file_path}: ${issue.title || 'untitled'}`);
    }
  }

  return { valid: errors.length === 0, errors };
}

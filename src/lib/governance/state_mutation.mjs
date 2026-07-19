import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { resolve_repo_path } from '../utils/paths.mjs';

const allowed_commands = new Set([
  'adapter_lock',
  'approve',
  'evidence_add',
  'feature_artifact_add',
  'interview_seed',
  'invalidate',
  'invalidate_from_phase',
  'invalidate_resolve',
  'journey_artifact_add',
  'phase_not_applicable',
  'question_add',
  'question_answer',
  'validate_stamp',
]);

function sha256(value) {
  return `sha256:${crypto.createHash('sha256').update(value).digest('hex')}`;
}

function stable_json(value) {
  if (Array.isArray(value)) return `[${value.map((item) => stable_json(item)).join(',')}]`;
  if (value && typeof value === 'object') {
    return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stable_json(value[key])}`).join(',')}}`;
  }
  return JSON.stringify(value);
}

function assert_target_path(root_path, target_path) {
  const absolute_path = resolve_repo_path(root_path, target_path);
  const relative_path = path.relative(root_path, absolute_path);
  if (!relative_path.startsWith('docs/delivery/')
    && relative_path !== 'delivery.config.yaml'
    && !relative_path.startsWith('.cursor/')) {
    throw new Error(`mutation target outside governed roots: ${target_path}`);
  }
  let current_path = path.dirname(absolute_path);
  while (current_path.startsWith(root_path) && current_path !== root_path) {
    if (fs.existsSync(current_path) && fs.lstatSync(current_path).isSymbolicLink()) {
      throw new Error(`mutation target traverses symlink: ${target_path}`);
    }
    current_path = path.dirname(current_path);
  }
  return relative_path;
}

function last_receipt_hash(receipt_path) {
  if (!fs.existsSync(receipt_path)) return null;
  const lines = fs.readFileSync(receipt_path, 'utf8').trim().split('\n').filter(Boolean);
  if (lines.length === 0) return null;
  return JSON.parse(lines.at(-1)).receipt_hash;
}

export function authorize_state_mutation({
  root_path,
  command_name,
  actor = 'builder',
  target_paths = [],
  expected_before_hashes = {},
}) {
  const errors = [];
  if (!allowed_commands.has(command_name)) errors.push(`unknown mutation command ${command_name}`);
  if (!['builder', 'migration_operator', 'product_owner', 'system'].includes(actor)) {
    errors.push(`unauthorized actor ${actor}`);
  }
  const normalized_targets = [];
  for (const target_path of target_paths) {
    try {
      const relative_path = assert_target_path(root_path, target_path);
      normalized_targets.push(relative_path);
      const absolute_path = resolve_repo_path(root_path, relative_path);
      const expected_hash = expected_before_hashes[relative_path];
      if (expected_hash && fs.existsSync(absolute_path)) {
        const current_hash = sha256(fs.readFileSync(absolute_path));
        if (current_hash !== expected_hash) errors.push(`stale mutation precondition ${relative_path}`);
      }
    } catch (error) {
      errors.push(error.message);
    }
  }
  return {
    ok: errors.length === 0,
    errors,
    command_name,
    actor,
    target_paths: normalized_targets,
    contract_hash: sha256(stable_json({
      command_name,
      actor,
      target_paths: normalized_targets,
      expected_before_hashes,
    })),
  };
}

export function write_yaml_state_with_receipt({
  root_path,
  relative_path,
  document,
  authorization,
  receipt_relative_path = 'docs/delivery/audit/state-mutations.jsonl',
}) {
  if (!authorization?.ok) throw new Error('state mutation requires successful authorization');
  if (!authorization.target_paths.includes(relative_path)) {
    throw new Error(`state mutation target not authorized: ${relative_path}`);
  }
  const absolute_path = resolve_repo_path(root_path, relative_path);
  const receipt_path = resolve_repo_path(root_path, receipt_relative_path);
  const serialized = YAML.stringify(document);
  const before_hash = fs.existsSync(absolute_path) ? sha256(fs.readFileSync(absolute_path)) : null;
  const after_hash = sha256(serialized);
  const temp_path = `${absolute_path}.delivery-os-${process.pid}.tmp`;
  fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
  fs.writeFileSync(temp_path, serialized);
  fs.renameSync(temp_path, absolute_path);

  const receipt_without_hash = {
    schema_version: 1,
    command_name: authorization.command_name,
    actor: authorization.actor,
    target_path: relative_path,
    contract_hash: authorization.contract_hash,
    before_hash,
    after_hash,
    previous_receipt_hash: last_receipt_hash(receipt_path),
    recorded_at: new Date().toISOString(),
  };
  const receipt = {
    ...receipt_without_hash,
    receipt_hash: sha256(stable_json(receipt_without_hash)),
  };
  fs.mkdirSync(path.dirname(receipt_path), { recursive: true });
  fs.appendFileSync(receipt_path, `${JSON.stringify(receipt)}\n`);
  return receipt;
}

export function verify_state_mutation_receipts(root_path, receipt_relative_path = 'docs/delivery/audit/state-mutations.jsonl') {
  const receipt_path = resolve_repo_path(root_path, receipt_relative_path);
  if (!fs.existsSync(receipt_path)) return { valid: true, errors: [], count: 0 };
  const receipts = fs.readFileSync(receipt_path, 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse);
  const errors = [];
  let previous_hash = null;
  for (const [index, receipt] of receipts.entries()) {
    if (receipt.previous_receipt_hash !== previous_hash) errors.push(`receipt ${index + 1} chain mismatch`);
    const { receipt_hash, ...without_hash } = receipt;
    if (receipt_hash !== sha256(stable_json(without_hash))) errors.push(`receipt ${index + 1} hash mismatch`);
    previous_hash = receipt_hash;
  }
  return { valid: errors.length === 0, errors, count: receipts.length };
}

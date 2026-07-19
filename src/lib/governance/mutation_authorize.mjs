/**
 * Central mutation authorization for agent / human / CI modes.
 * Authority: OWASP Authorization Cheat Sheet, NIST SP 800-53 AC-5/AC-6, DEC-007.
 */
import {
  load_active_lease,
  validate_lease_for_command,
} from './execution_lease.mjs';

export const EXECUTION_MODES = Object.freeze(['agent', 'human', 'ci', 'denied']);

export const HUMAN_ONLY_COMMANDS = new Set([
  'approve',
  'rebaseline',
  'decision_accept',
  'decision_supersede',
  'adapter_lock',
  'phase_not_applicable',
  'invalidate_resolve',
]);

export const READ_ONLY_COMMANDS = new Set([
  'brief',
  'status',
  'next',
  'doctor',
  'validate',
  'delegation_validate',
  'audit_viability',
  'iteration_close',
  'runtime_probe_status',
]);

export const SPECIALIST_LEASE_COMMANDS = new Set([
  'question_answer',
  'question_add',
  'interview_seed',
  'evidence_add',
  'journey_artifact_add',
  'feature_artifact_add',
  'invalidate',
  'invalidate_from_phase',
  'sync_review_official_docs',
  'sync_journey_review_package',
  'generate_journey_client_locales',
  'generate_journey_yaml_from_spec',
  'app_surface_scan',
  'decision_create',
  'workplace_validation_write',
  'frameio_triage_confirm',
  'validate_stamp',
]);

export function resolve_execution_mode({
  env = process.env,
  explicit_mode = null,
  interactive_tty = Boolean(process.stdin.isTTY),
} = {}) {
  if (String(env.CI || '').toLowerCase() === 'true' || env.GITHUB_ACTIONS === 'true') {
    return 'ci';
  }
  const mode = explicit_mode || env.DELIVERY_OS_EXECUTION_MODE || null;
  if (mode === 'human') {
    if (env.DELIVERY_OS_AGENT_SESSION === '1') {
      return 'denied';
    }
    if (!interactive_tty && env.DELIVERY_OS_HUMAN_AUTH !== '1') {
      return 'denied';
    }
    return 'human';
  }
  if (mode === 'agent') return 'agent';
  if (mode === 'ci') return 'ci';
  if (env.DELIVERY_OS_AGENT_SESSION === '1' || env.DELIVERY_OS_LEASE_ID) {
    return 'agent';
  }
  if (interactive_tty && env.DELIVERY_OS_AGENT_SESSION !== '1') {
    return 'human';
  }
  // Fail closed for non-interactive unlabeled mutation contexts.
  return 'denied';
}

export function command_policy(command_name) {
  if (READ_ONLY_COMMANDS.has(command_name)) return 'read_only';
  if (HUMAN_ONLY_COMMANDS.has(command_name)) return 'human_only';
  if (SPECIALIST_LEASE_COMMANDS.has(command_name)) return 'specialist_lease';
  return 'unknown';
}

export function get_enforcement_mode(config) {
  const value = config?.standards?.agent_mutation_enforcement
    || config?.governance?.agent_mutation_enforcement
    || 'report_only';
  return ['report_only', 'enforce'].includes(value) ? value : 'report_only';
}

export function authorize_mutation({
  root_path,
  command_name,
  config = null,
  env = process.env,
  explicit_mode = null,
  interactive_tty = Boolean(process.stdin.isTTY),
  contract_hash = null,
  specialist_id = null,
  target_paths = [],
  runtime_mode = env.DELIVERY_OS_RUNTIME_MODE || 'unknown',
  options = {},
}) {
  const policy = command_policy(command_name);
  const execution_mode = resolve_execution_mode({ env, explicit_mode, interactive_tty });
  const enforcement = get_enforcement_mode(config);
  const result = {
    ok: false,
    execution_mode,
    enforcement,
    policy,
    lease: null,
    errors: [],
    warnings: [],
  };

  if (policy === 'read_only') {
    return { ...result, ok: true };
  }

  if (policy === 'unknown') {
    result.errors.push(`unknown mutation command ${command_name}; deny by default`);
    return finalize(result);
  }

  if (execution_mode === 'denied') {
    result.errors.push('execution mode denied: set DELIVERY_OS_EXECUTION_MODE=agent|human with authenticated context');
    return finalize(result);
  }

  if (execution_mode === 'ci') {
    if (policy !== 'read_only' && env.DELIVERY_OS_CI_WRITE !== '1') {
      result.errors.push('CI mode blocks mutations unless DELIVERY_OS_CI_WRITE=1 with separately authenticated workflow');
    } else {
      result.ok = true;
    }
    return finalize(result);
  }

  if (policy === 'human_only') {
    if (execution_mode !== 'human') {
      result.errors.push(`command ${command_name} requires authenticated human execution mode`);
    } else {
      result.ok = true;
    }
    return finalize(result);
  }

  // specialist_lease
  if (execution_mode === 'human') {
    result.ok = true;
    result.warnings.push('human mode bypassing specialist lease for lease-classified command');
    return finalize(result);
  }

  if (execution_mode !== 'agent') {
    result.errors.push(`command ${command_name} requires agent lease mode`);
    return finalize(result);
  }

  const active = load_active_lease(root_path, {
    ...options,
    lease_id: env.DELIVERY_OS_LEASE_ID || null,
    task_execution_id: env.DELIVERY_OS_TASK_EXECUTION_ID || null,
  });
  const lease_check = validate_lease_for_command({
    lease: active.lease,
    command_name,
    contract_hash: contract_hash || active.lease?.contract_hash,
    specialist_id: specialist_id || env.DELIVERY_OS_SPECIALIST_ID || null,
    task_execution_id: env.DELIVERY_OS_TASK_EXECUTION_ID || null,
    target_paths,
  });
  result.lease = lease_check.lease || active.lease;
  if (!lease_check.valid) {
    result.errors.push(...lease_check.errors);
  } else {
    result.ok = true;
  }
  return finalize(result);
}

function finalize(result) {
  if (result.enforcement === 'report_only' && !result.ok) {
    return {
      ...result,
      ok: true,
      reported_denial: true,
      warnings: [
        ...(result.warnings || []),
        `report_only: would deny mutation (${result.errors.join('; ')})`,
      ],
      errors: [],
    };
  }
  return result;
}

export function default_allowed_commands_for_specialist(specialist_id) {
  const common = [
    'evidence_add',
    'journey_artifact_add',
    'feature_artifact_add',
    'sync_review_official_docs',
    'sync_journey_review_package',
  ];
  if (specialist_id === 'delivery-interview') {
    return ['question_answer', 'question_add', 'interview_seed', ...common];
  }
  if (specialist_id === 'delivery-orchestrator') {
    return [
      ...common,
      'invalidate',
      'invalidate_from_phase',
      'interview_seed',
      'generate_journey_client_locales',
      'app_surface_scan',
      'decision_create',
      'validate_stamp',
    ];
  }
  if (specialist_id === 'delivery-verifier') {
    return [];
  }
  return common;
}

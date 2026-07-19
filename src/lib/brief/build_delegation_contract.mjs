import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { PHASE_SPECIALIST_SKILLS } from '../governance/phase_registry.mjs';
import {
  assess_interview_readiness,
  assess_runtime_capability,
} from '../governance/runtime_capability.mjs';

export const VERIFIER_SUBAGENT_ID = 'delivery-verifier';

const BLOCKER_SPECIALIST_MAP = {
  interview_blocking: 'delivery-interview',
  setup_incomplete: 'delivery-orchestrator',
  next_step_gate: 'delivery-orchestrator',
  design_rationale_invalid: 'delivery-orchestrator',
  invalidation_blocking: 'delivery-orchestrator',
};

function sha256_object(value) {
  const serialized = JSON.stringify(value);
  return `sha256:${crypto.createHash('sha256').update(serialized).digest('hex')}`;
}

export function hash_delegation_contract_body(contract_body) {
  const stable_contract_body = { ...contract_body };
  delete stable_contract_body.capability_preflight;

  return sha256_object(stable_contract_body);
}

function agent_rel_path(subagent_id) {
  return `.cursor/agents/${subagent_id}.md`;
}

function skill_rel_path(subagent_id) {
  return `.cursor/skills/${subagent_id}/SKILL.md`;
}

function file_exists(project_root, relative_path) {
  if (!project_root || !relative_path) return false;
  return fs.existsSync(path.join(project_root, relative_path));
}

export function resolve_work_item_specialist({
  phase_id,
  blockers = [],
  progress = null,
  workspace_mode = false,
}) {
  if (workspace_mode) {
    return {
      mode: 'workspace_summary',
      specialist_id: null,
      objective: 'Summarize workspace priority queue; do not delegate per-project specialists in one turn',
      required: false,
    };
  }

  const interview_status_blocked = progress?.interview?.status === 'blocked';
  const interview_blocker = blockers.find((blocker) => blocker.kind === 'interview_blocking');
  if (interview_status_blocked || interview_blocker) {
    return {
      mode: 'single_project',
      specialist_id: 'delivery-interview',
      objective: 'Reconfirm interview answers domain-by-domain; record only PO-confirmed answers',
      required: true,
      blocker_kind: interview_blocker?.kind || 'interview_status_blocked',
    };
  }

  for (const blocker of blockers) {
    const mapped_specialist = BLOCKER_SPECIALIST_MAP[blocker.kind];
    if (mapped_specialist) {
      return {
        mode: 'single_project',
        specialist_id: mapped_specialist,
        objective: `Resolve blocker: ${blocker.message}`,
        required: true,
        blocker_kind: blocker.kind,
      };
    }
  }

  const phase_specialist = phase_id ? PHASE_SPECIALIST_SKILLS[phase_id] : null;
  return {
    mode: 'single_project',
    specialist_id: phase_specialist || 'delivery-orchestrator',
    objective: phase_id
      ? `Execute ${phase_id} work per brief contract without widening scope`
      : 'Resolve upstream Delivery OS blockers before downstream phase work',
    required: true,
    blocker_kind: null,
  };
}

function capability_status(value) {
  if (value === true) return 'available';
  if (value === false) return 'unavailable';
  return 'attempt_required';
}

function build_return_schema({ interview_specialist = false } = {}) {
  const result = {
    result_variants: ['completion'],
    required_fields: [
      'phase_id',
      'objective',
      'completed',
      'artifacts',
      'commands',
      'evidence_ids',
      'validation',
      'blockers',
      'contract_hash',
    ],
    prohibited_claims: [
      'phase_approved',
      'interview_complete_without_recorded_answers',
      'validation_passed_without_command_output',
    ],
  };

  if (interview_specialist) {
    result.result_variants.push('question_request');
    result.question_request = {
      schema_path: 'packages/schemas/question-request.schema.json',
      required_fields: [
        'question_id',
        'domain_id',
        'prompt',
        'context',
        'options',
        'allow_multiple',
        'free_text_policy',
        'recording_instruction',
        'fallback_reason_required',
        'contract_hash',
      ],
      free_text_policy_values: ['disallowed', 'allowed', 'required'],
      recording_instruction: 'After the parent collects an explicit Cursor HITL result, record the schema-valid envelope through delivery-os question answer <id> --state confirmed --recording-mode structured_bridge --question-request <path> --resumed-answer <path> --contract-hash <active_hash>.',
      fallback_reason_required: true,
    };
    result.resumed_answer = {
      schema_path: 'packages/schemas/resumed-answer-envelope.schema.json',
      validator: 'src/lib/governance/question_bridge.mjs',
      required_fields: [
        'question_id',
        'domain_id',
        'contract_hash',
        'selected_option_ids',
        'free_text',
        'confirmation_state',
        'user_actor',
        'recording_owner',
        'interaction_mode',
        'structured_ui_status',
        'fallback_reason',
      ],
      confirmation_state_input: 'confirmed',
      authorization_success_state: 'confirmed_ready_to_record',
      required_before_recording: true,
      recording_owner: 'workflow attribution only; it is not an authorization or identity proof',
      requires_fresh_specialist_execution: false,
    };
  }

  return result;
}

export function build_delegation_contract({
  project_root,
  phase_id,
  blockers = [],
  progress = null,
  journeys = [],
  features = [],
  design_rationale = null,
  workspace_mode = false,
  runtime_capabilities = null,
}) {
  const work_item = resolve_work_item_specialist({
    phase_id,
    blockers,
    progress,
    workspace_mode,
  });

  const specialist_id = work_item.specialist_id;
  const specialist_agent_rel = specialist_id ? agent_rel_path(specialist_id) : null;
  const specialist_skill_rel = specialist_id ? skill_rel_path(specialist_id) : null;
  const verifier_agent_rel = agent_rel_path(VERIFIER_SUBAGENT_ID);

  const specialist_exists = specialist_id
    ? file_exists(project_root, specialist_agent_rel)
    : true;
  const verifier_exists = file_exists(project_root, verifier_agent_rel);

  const runtime_mode = runtime_capabilities?.runtime_mode
    || process.env.DELIVERY_OS_RUNTIME_MODE
    || 'unknown';
  const interview_specialist = specialist_id === 'delivery-interview';
  // Runtime diagnostics only — HITL is never a mutation or identity gate (DEC-011).
  const runtime_assessment = project_root
    ? assess_runtime_capability(project_root, runtime_mode)
    : {
      status: 'unproven',
      agent_execution_allowed: false,
      ask_question_available: false,
      hitl_status: 'attempt_required',
      interview_ready: false,
      blockers: [],
      entry: null,
    };
  const hitl_assessment = project_root && interview_specialist
    ? assess_interview_readiness(project_root, runtime_mode)
    : null;

  // Declared CLI inventory never certifies execution. Observed Task/hook evidence required.
  const specialist_invocation_status = runtime_assessment.agent_execution_allowed
    ? 'available'
    : capability_status(
      runtime_capabilities?.specialist_invocation === false
        ? false
        : undefined,
    );
  // HITL is attempt-in-flow diagnostic — never blocks Task dispatch.
  const ask_question_status = (hitl_assessment?.hitl_status || runtime_assessment.hitl_status)
    === 'observed_after_ui'
    ? 'observed_after_ui'
    : 'attempt_required';

  const delegation_blockers = [];
  if (work_item.required && specialist_id && !specialist_exists) {
    delegation_blockers.push({
      kind: 'delegation_agent_missing',
      message: `Specialist subagent definition missing: ${specialist_agent_rel}`,
      remediation: 'delivery-os install-plugin --install-enforcement',
    });
  }
  if (work_item.required && !verifier_exists) {
    delegation_blockers.push({
      kind: 'delegation_verifier_missing',
      message: `Verifier subagent definition missing: ${verifier_agent_rel}`,
      remediation: 'delivery-os install-plugin --install-enforcement',
    });
  }
  if (work_item.required && specialist_invocation_status === 'unavailable') {
    delegation_blockers.push({
      kind: 'delegation_runtime_unavailable',
      message: 'The active session definitively reported that Task/subagent invocation is unavailable',
      remediation: 'Continue only within the deterministic parent CLI contract and retain this unavailable runtime observation.',
    });
  }

  // Briefs describe workflow scope; they never authorize mutations.
  const allowed_commands = [];
  const allowed_mutations = [];

  const fallback_mode = specialist_invocation_status === 'unavailable'
    ? 'deterministic_parent_workflow'
    : 'scoped_specialist_available';

  const contract_body = {
    mode: work_item.mode,
    required: work_item.required,
    objective: work_item.objective,
    phase_id: phase_id || null,
    scope: {
      journeys,
      features,
    },
    specialist: specialist_id
      ? {
          id: specialist_id,
          agent_path: specialist_agent_rel,
          skill_path: specialist_skill_rel,
          exists: specialist_exists,
        }
      : null,
    capability_preflight: {
      runtime_mode,
      specialist_invocation: {
        status: specialist_invocation_status,
        definition_available: specialist_exists,
      },
      ask_question: {
        status: ask_question_status,
        required_for_representable_interview_questions: interview_specialist,
        parent_asks_first: true,
        interview_ready_is_not_a_gate: true,
      },
      hitl_status: hitl_assessment?.hitl_status || runtime_assessment.hitl_status || 'attempt_required',
      file_existence_is_runtime_proof: false,
      agent_execution_allowed: Boolean(runtime_assessment.agent_execution_allowed),
      interview_ready: false,
      dispatch_allowed: specialist_invocation_status !== 'unavailable',
      capability_evidence_role: 'diagnostic_only',
      declared_cli_probe_is_not_certification: true,
    },
    allowed_commands,
    compatibility_fallback: {
      allowed_when: [],
      mode: fallback_mode,
      interview_recording_allowed: false,
      instructions: [
        'State the runtime capability reason explicitly',
        'Do not claim that a specialist ran when the parent performs the work',
        'Do not infer or record interview answers without an explicit parent Cursor HITL result and schema-valid CLI input',
        'DEC-011: the parent asks first; specialist subagents may prepare or verify context but never authorize recording',
        'Do not present interview options as prose when Cursor HITL is unspecified; stop with cursor_hitl_surface_unspecified and follow interview-cursor-hitl-matrix.md; never invent tool-inventory unavailability or a Delivery OS CLI questionnaire',
        'CLI runtime probes, hooks, and historical observations are diagnostic evidence only and never authorize a mutation',
        'Do not record delegation audit flags for tools that did not run',
        'Never select human or CI execution mode from an agent --actor string',
      ],
    },
    verifier: {
      id: VERIFIER_SUBAGENT_ID,
      agent_path: verifier_agent_rel,
      required_after_specialist: false,
      recommended_after_material_work: true,
      readonly: true,
      exists: verifier_exists,
    },
    allowed_mutations,
    required_evidence: design_rationale?.gate_active && design_rationale?.status !== 'ok'
      ? ['design_rationale_remediation_complete']
      : [],
    prohibited_parent_actions: [],
    blocker_handling: {
      interview: 'delivery-interview',
      setup: 'delivery-orchestrator',
      design_rationale: 'delivery-orchestrator',
      invalidation: 'delivery-orchestrator',
    },
    return_schema: build_return_schema({
      interview_specialist: specialist_id === 'delivery-interview',
    }),
  };

  const contract_hash = hash_delegation_contract_body(contract_body);

  const delegation_ready = true;
  return {
    ...contract_body,
    contract_hash,
    delegation_ready,
    delegation_blockers,
    execution_sequence: !work_item.required
      ? [
          'delivery-os brief --json',
          'workspace summary only',
        ]
      : (specialist_invocation_status !== 'unavailable'
        ? [
            'delivery-os brief --json',
            specialist_invocation_status === 'attempt_required'
              ? 'attempt Cursor custom-subagent invocation and retain the observed result'
              : 'delegation preflight',
            `Task subagent ${specialist_id}`,
            `Task subagent ${VERIFIER_SUBAGENT_ID} (readonly)`,
            'parent synthesis with Delegation status',
          ]
        : [
            'delivery-os brief --json',
            'retain subagent capability observation',
            'continue through deterministic parent CLI and state contracts without claiming specialist execution',
          ]),
  };
}

export function build_delegation_work_plan_steps(delegation) {
  if (!delegation?.required) {
    return ['Workspace summary mode: do not delegate per-project specialists in one turn'];
  }
  if (!delegation.delegation_ready) {
    return [
      `Delegation unavailable: contract ${delegation.contract_hash}`,
      ...(delegation.delegation_blockers || []).map((blocker) => `Blocker: ${blocker.message}`),
      'Continue through deterministic parent CLI and state contracts without claiming specialist execution',
    ];
  }

  const steps = [
    `Delegation preflight: contract ${delegation.contract_hash}`,
    `When specialist context materially improves the work, invoke the Cursor custom subagent ${delegation.specialist.id} (${delegation.specialist.agent_path})`,
    `Specialist reads ${delegation.specialist.skill_path} before any mutation`,
    'Parent may perform the governed work directly through deterministic CLI and state contracts',
    `After material work, use readonly subagent ${delegation.verifier.id} (${delegation.verifier.agent_path}) for independent verification`,
    'Specialist return must include artifacts, commands, evidence_ids, validation, blockers, contract_hash',
    'Do not claim completion until verifier reports pass or explicit blockers remain',
  ];

  if (!delegation.delegation_ready) {
    for (const blocker of delegation.delegation_blockers || []) {
      steps.push(`Delegation blocker: ${blocker.message} → ${blocker.remediation}`);
    }
  }

  return steps;
}

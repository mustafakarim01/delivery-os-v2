import test from 'node:test';
import assert from 'node:assert/strict';
import {
  authorize_question_recording,
  validate_question_request,
  validate_resumed_answer_envelope,
  build_question_request_from_catalog,
  build_resumed_answer_envelope,
  map_acp_ask_question_response,
} from '../../src/lib/governance/question_bridge.mjs';
import { build_blockers } from '../../src/lib/brief/compute_brief.mjs';
import { compute_next_step } from '../../src/lib/governance/next_step.mjs';
import { validate_document } from '../../src/lib/schema/loader.mjs';

const contract_hash = `sha256:${'a'.repeat(64)}`;

function question_request(overrides = {}) {
  return {
    question_id: 'Q-032',
    domain_id: 'validation',
    prompt: 'Which validation policy should apply?',
    context: 'This decision controls downstream validation.',
    options: [
      { id: 'strict', label: 'Strict validation' },
      { id: 'adaptive', label: 'Adaptive validation' },
    ],
    allow_multiple: false,
    free_text_policy: 'allowed',
    recording_instruction: 'Resume delivery-interview; only it records after confirmation.',
    fallback_reason_required: true,
    contract_hash,
    ...overrides,
  };
}

function resumed_answer(overrides = {}) {
  return {
    question_id: 'Q-032',
    domain_id: 'validation',
    contract_hash,
    selected_option_ids: ['strict'],
    free_text: null,
    confirmation_state: 'confirmed',
    user_actor: 'product_owner',
    recording_owner: 'delivery-interview',
    interaction_mode: 'ask_question',
    structured_ui_status: 'available_representable',
    fallback_reason: null,
    ...overrides,
  };
}

function validate_answer(answer_overrides = {}, request_overrides = {}) {
  return validate_resumed_answer_envelope({
    question_request: question_request(request_overrides),
    resumed_answer: resumed_answer(answer_overrides),
    expected_contract_hash: contract_hash,
  });
}

test('question bridge authorizes confirmed specialist-owned AskQuestion answer', () => {
  const result = authorize_question_recording({
    question_request: question_request(),
    resumed_answer: resumed_answer(),
    expected_contract_hash: contract_hash,
  });

  assert.equal(result.ok, true, result.errors.join('; '));
  assert.equal(result.state, 'confirmed_ready_to_record');
  assert.equal(result.recording_owner, 'delivery-interview');
  assert.equal(result.identity_assurance, 'local_operator_assertion');
});

test('question bridge authorization depends on explicit schema-valid input, not a lease', () => {
  const result = authorize_question_recording({
    question_request: question_request(),
    resumed_answer: resumed_answer({
      lease_id: 'LEASE-legacy-ignored',
      task_execution_id: 'legacy-task-id',
    }),
    expected_contract_hash: contract_hash,
  });

  assert.equal(result.ok, true, result.errors.join('; '));
  assert.equal(result.state, 'confirmed_ready_to_record');
  assert.equal(result.lease_id, undefined);
  assert.equal(result.task_execution_id, undefined);
});

test('resumed answer rejects production alias and authorization-output state as input', () => {
  const malformed_answer = {
    ...resumed_answer(),
    selected_options: ['strict'],
    confirmation_state: 'confirmed_ready_to_record',
  };
  delete malformed_answer.selected_option_ids;

  const runtime_result = validate_resumed_answer_envelope({
    question_request: question_request(),
    resumed_answer: malformed_answer,
    expected_contract_hash: contract_hash,
  });
  const schema_result = validate_document(
    'resumed-answer-envelope.schema.json',
    malformed_answer,
  );

  assert.equal(runtime_result.valid, false);
  assert.ok(runtime_result.errors.some((error) => /selected_option_ids/i.test(error)));
  assert.ok(runtime_result.errors.some((error) => /explicitly confirmed/i.test(error)));
  assert.equal(schema_result.valid, false);
});

test('question bridge authorizes desktop_interactive HITL outcomes', () => {
  const result = authorize_question_recording({
    question_request: question_request(),
    resumed_answer: resumed_answer({ interaction_mode: 'desktop_interactive' }),
    expected_contract_hash: contract_hash,
  });
  assert.equal(result.ok, true, result.errors.join('; '));
});

test('question bridge authorizes ACP cursor/ask_question answers', () => {
  const result = authorize_question_recording({
    question_request: question_request(),
    resumed_answer: resumed_answer({ interaction_mode: 'acp_ask_question' }),
    expected_contract_hash: contract_hash,
  });

  assert.equal(result.ok, true, result.errors.join('; '));
  assert.equal(result.state, 'confirmed_ready_to_record');
});

test('question bridge rejects prose fallback without reason', () => {
  const result = validate_answer({
    interaction_mode: 'prose_fallback',
    structured_ui_status: 'cursor_hitl_surface_unspecified',
    fallback_reason: '',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /fallback_reason is required/i.test(error)));
});

test('question bridge blocks prose fallback even with an unspecified HITL reason', () => {
  const answer = resumed_answer({
    interaction_mode: 'prose_fallback',
    structured_ui_status: 'cursor_hitl_surface_unspecified',
    fallback_reason: 'No interactive multi-choice UI appeared; try a different frontier model in Agent mode.',
  });
  const validation = validate_answer(answer);
  const authorization = authorize_question_recording({
    question_request: question_request(),
    resumed_answer: answer,
    expected_contract_hash: contract_hash,
  });

  assert.equal(validation.valid, false);
  assert.ok(validation.errors.some((error) => /cursor_hitl_surface_unspecified/i.test(error)));
  assert.equal(authorization.ok, false);
  assert.equal(authorization.blocker_kind, 'cursor_hitl_surface_unspecified');
});

test('legacy unavailable status maps to cursor_hitl_surface_unspecified blocker', () => {
  const answer = resumed_answer({
    interaction_mode: 'prose_fallback',
    structured_ui_status: 'unavailable',
    fallback_reason: 'No Cursor HITL surface after parent Agent invoke; escalate with Request ID if frontier injection failed.',
  });
  const validation = validate_answer(answer);
  assert.equal(validation.valid, false);
  assert.ok(validation.errors.some((error) => /cursor_hitl_surface_unspecified/i.test(error)));
});

test('question bridge rejects wrong contract hash', () => {
  const result = validate_answer({
    contract_hash: `sha256:${'b'.repeat(64)}`,
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /contract_hash does not match/i.test(error)));
});

test('question bridge rejects invalid selected option', () => {
  const result = validate_answer({ selected_option_ids: ['invented'] });

  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /selected option is invalid/i.test(error)));
});

test('question bridge rejects recording before confirmation', () => {
  const result = authorize_question_recording({
    question_request: question_request(),
    resumed_answer: resumed_answer({ confirmation_state: 'unconfirmed' }),
    expected_contract_hash: contract_hash,
  });

  assert.equal(result.ok, false);
  assert.equal(result.state, 'awaiting_confirmed_specialist_recording');
  assert.ok(result.errors.some((error) => /explicitly confirmed before recording/i.test(error)));
});

test('question bridge rejects parent-owned recording', () => {
  const result = validate_answer({ recording_owner: 'delivery-router-parent' });

  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /recording_owner must be delivery-interview/i.test(error)));
});

test('question bridge rejects prose-only path while HITL is available', () => {
  const result = validate_answer({
    interaction_mode: 'prose_fallback',
    structured_ui_status: 'available_representable',
    fallback_reason: 'Parent preferred prose.',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /declare a Cursor HITL outcome/i.test(error)));
});

test('question bridge rejects tool-inventory false-negative fallback reasons', () => {
  const answer = resumed_answer({
    interaction_mode: 'prose_fallback',
    structured_ui_status: 'cursor_hitl_surface_unspecified',
    fallback_reason: 'Cursor AskQuestion tool is not present in the parent agent runtime tool surface.',
  });
  const validation = validate_answer(answer);

  assert.equal(validation.valid, false);
  assert.ok(validation.errors.some((error) => /Tool-surface \/ MCP inventory absence/i.test(error)));
});

test('question request options may be empty only when free text is required', () => {
  const allowed_request = question_request({
    options: [],
    free_text_policy: 'required',
  });
  const allowed_result = validate_question_request(allowed_request, contract_hash);
  assert.equal(allowed_result.valid, true, allowed_result.errors.join('; '));
  assert.equal(
    validate_document('question-request.schema.json', allowed_request).valid,
    true,
  );

  for (const free_text_policy of ['allowed', 'disallowed']) {
    const rejected_request = question_request({
      options: [],
      free_text_policy,
    });
    const runtime_result = validate_question_request(rejected_request, contract_hash);
    const schema_result = validate_document(
      'question-request.schema.json',
      rejected_request,
    );
    assert.equal(runtime_result.valid, false);
    assert.equal(schema_result.valid, false);
  }
});

test('resumed answer envelope schema preserves blocked HITL diagnostics and owner contracts', () => {
  const blocked_fallback = resumed_answer({
    interaction_mode: 'prose_fallback',
    structured_ui_status: 'unrepresentable',
    fallback_reason: 'Cursor HITL cannot represent required free text.',
  });
  assert.equal(
    validate_document('resumed-answer-envelope.schema.json', blocked_fallback).valid,
    true,
  );

  const hitl_unspecified = resumed_answer({
    interaction_mode: 'prose_fallback',
    structured_ui_status: 'cursor_hitl_surface_unspecified',
    fallback_reason: 'No interactive UI after real parent attempt; Composer Plan workaround or Request ID escalation.',
  });
  assert.equal(
    validate_document('resumed-answer-envelope.schema.json', hitl_unspecified).valid,
    true,
  );

  const desktop = resumed_answer({ interaction_mode: 'desktop_interactive' });
  assert.equal(
    validate_document('resumed-answer-envelope.schema.json', desktop).valid,
    true,
  );

  const invalid_owner = resumed_answer({ recording_owner: 'parent' });
  assert.equal(
    validate_document('resumed-answer-envelope.schema.json', invalid_owner).valid,
    false,
  );
});

test('brief blocker routes recording through the deterministic local operator contract', () => {
  const blockers = build_blockers({
    next_step: {},
    setup_status: null,
    blocking_questions: [{
      id: 'Q-032',
      prompt: 'Which validation policy should apply?',
    }],
    frameio_doctor: null,
  });

  assert.equal(blockers.length, 1);
  assert.match(blockers[0].remediation, /parent-asks-first|Ask questions/i);
  assert.match(blockers[0].remediation, /local operator envelope/i);
  assert.match(blockers[0].remediation, /structured_bridge/i);
  assert.match(blockers[0].remediation, /delivery-interview may verify/i);
  assert.match(blockers[0].remediation, /cursor_hitl_surface_unspecified|HITL/i);
  assert.doesNotMatch(blockers[0].remediation, /delivery-os question answer/);
});

test('next step routes blocking interview through resumed specialist', () => {
  const next_step = compute_next_step({
    progress_exists: true,
    progress: {
      project: { current_phase: '01_discovery_current_state' },
      phases: {
        '00_project_setup': { status: 'approved' },
        '01_discovery_current_state': { status: 'in_progress' },
      },
      interview: {
        status: 'blocked',
        domains: ['users_roles'],
        questions: [{
          id: 'Q-001',
          domain: 'users_roles',
          phase_id: '01_discovery_current_state',
          prompt: 'Who are the primary users?',
          answer_state: 'unanswered',
        }],
      },
      invalidations: [],
    },
    legacy_map_exists: true,
    legacy_needs_classification: false,
    config_exists: true,
    adapter_locked: true,
    interview_domains: {
      domains: [{
        id: 'users_roles',
        phase_id: '01_discovery_current_state',
        required: true,
        questions: [{ prompt: 'Who are the primary users?' }],
      }],
    },
  });

  assert.match(next_step.action, /HITL|ask questions|AskQuestion|cursor\/ask_question|parent-asks-first/i);
  assert.match(next_step.action, /cursor_hitl_surface_unspecified/i);
  assert.match(next_step.action, /delivery-interview|structured_bridge/i);
  assert.doesNotMatch(next_step.action, /delivery-os question answer/);
});

test('build_question_request_from_catalog supports parent-asks-first', () => {
  const request = build_question_request_from_catalog({
    question_id: 'Q-100',
    domain_id: 'users_roles',
    prompt: 'Who are primary users?',
    options: [{ id: 'ops', label: 'Ops' }],
    contract_hash,
  });
  const validation = validate_question_request(request, contract_hash);
  assert.equal(validation.valid, true);
  assert.match(request.recording_instruction, /Ask questions|record-only/i);
});

test('build_resumed_answer_envelope maps Desktop and ACP selections', () => {
  const request = question_request();
  const desktop = build_resumed_answer_envelope({
    question_request: request,
    selected_option_ids: ['strict'],
    interaction_mode: 'ask_question',
  });
  assert.equal(desktop.interaction_mode, 'ask_question');
  assert.deepEqual(desktop.selected_option_ids, ['strict']);

  const acp = build_resumed_answer_envelope({
    question_request: request,
    selectedOptionIds: ['adaptive'],
    interaction_mode: 'acp_ask_question',
  });
  assert.equal(acp.interaction_mode, 'acp_ask_question');
  assert.deepEqual(acp.selected_option_ids, ['adaptive']);

  const desktop_validation = validate_resumed_answer_envelope({
    question_request: request,
    resumed_answer: desktop,
    expected_contract_hash: contract_hash,
  });
  assert.equal(desktop_validation.valid, true);
});

test('map_acp_ask_question_response extracts selectedOptionIds', () => {
  const mapped = map_acp_ask_question_response({
    question_id: 'Q-032',
    acp_response: {
      outcome: {
        outcome: 'answered',
        answers: [{ questionId: 'Q-032', selectedOptionIds: ['strict'] }],
      },
    },
  });
  assert.equal(mapped.ok, true);
  assert.deepEqual(mapped.selected_option_ids, ['strict']);
});

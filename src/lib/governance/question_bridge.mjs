const CONFIRMED_STATE = 'confirmed';
const SPECIALIST_OWNER = 'delivery-interview';

/** Caller-declared Cursor interaction modes; these are not identity attestations. */
const AUTHORIZED_INTERACTION_MODES = new Set([
  'ask_question',
  'acp_ask_question',
  'desktop_interactive',
]);

/** Blocked statuses — unavailable is a legacy alias for cursor_hitl_surface_unspecified. */
const BLOCKED_UI_STATUSES = new Set([
  'cursor_hitl_surface_unspecified',
  'unrepresentable',
  'unavailable',
]);

function substantive_text(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function unique_values(values) {
  return [...new Set(values || [])];
}

function normalize_structured_ui_status(status) {
  if (status === 'unavailable') return 'cursor_hitl_surface_unspecified';
  return status;
}

function inventory_false_negative(fallback_reason) {
  return /mcp(\s|_|-)?(tool|inventory|server)/i.test(fallback_reason)
    || /tool surface|tool descriptor|tool list|available parent tools|not present in the parent/i.test(
      fallback_reason,
    )
    || /AskQuestion tool is not present/i.test(fallback_reason);
}

function cli_questionnaire_invention(fallback_reason) {
  return /delivery-os\s+interview\s+ask|cli[_ ]questionnaire|cli_structured/i.test(
    fallback_reason,
  );
}

export function validate_question_request(question_request, expected_contract_hash) {
  const errors = [];
  if (!question_request || typeof question_request !== 'object') {
    return { valid: false, errors: ['question_request is required'] };
  }
  if (question_request.contract_hash !== expected_contract_hash) {
    errors.push('question_request contract_hash does not match the active delegation contract');
  }
  for (const field of ['question_id', 'domain_id', 'prompt', 'context', 'recording_instruction']) {
    if (!substantive_text(question_request[field])) {
      errors.push(`question_request ${field} is required`);
    }
  }
  if (!['disallowed', 'allowed', 'required'].includes(question_request.free_text_policy)) {
    errors.push('question_request free_text_policy is invalid');
  }
  if (question_request.fallback_reason_required !== true) {
    errors.push('question_request fallback_reason_required must be true');
  }
  if (typeof question_request.allow_multiple !== 'boolean') {
    errors.push('question_request allow_multiple must be boolean');
  }

  const options = Array.isArray(question_request.options) ? question_request.options : [];
  if (!Array.isArray(question_request.options)) {
    errors.push('question_request options must be an array');
  }
  if (question_request.free_text_policy !== 'required' && options.length === 0) {
    errors.push('question_request options may be empty only when free_text_policy is required');
  }
  const option_ids = options.map((option) => option?.id);
  if (option_ids.some((option_id) => !substantive_text(option_id))) {
    errors.push('question_request option ids must be substantive');
  }
  if (unique_values(option_ids).length !== option_ids.length) {
    errors.push('question_request option ids must be unique');
  }
  if (options.some((option) => !substantive_text(option?.label))) {
    errors.push('question_request option labels must be substantive');
  }

  return { valid: errors.length === 0, errors };
}

export function validate_resumed_answer_envelope({
  question_request,
  resumed_answer,
  expected_contract_hash,
}) {
  const request_result = validate_question_request(
    question_request,
    expected_contract_hash,
  );
  const errors = [...request_result.errors];
  if (!resumed_answer || typeof resumed_answer !== 'object') {
    return {
      valid: false,
      errors: [...errors, 'resumed_answer is required'],
    };
  }

  if (resumed_answer.contract_hash !== expected_contract_hash) {
    errors.push('resumed_answer contract_hash does not match the active delegation contract');
  }
  if (resumed_answer.question_id !== question_request?.question_id) {
    errors.push('resumed_answer question_id does not match question_request');
  }
  if (resumed_answer.domain_id !== question_request?.domain_id) {
    errors.push('resumed_answer domain_id does not match question_request');
  }
  if (resumed_answer.confirmation_state !== CONFIRMED_STATE) {
    errors.push('resumed_answer must be explicitly confirmed before recording');
  }
  if (!substantive_text(resumed_answer.user_actor)) {
    errors.push('resumed_answer user_actor is required');
  }
  if (resumed_answer.recording_owner !== SPECIALIST_OWNER) {
    errors.push('resumed_answer recording_owner must be delivery-interview');
  }

  const selected_option_ids = Array.isArray(resumed_answer.selected_option_ids)
    ? resumed_answer.selected_option_ids
    : [];
  if (!Array.isArray(resumed_answer.selected_option_ids)) {
    errors.push('resumed_answer selected_option_ids must be an array');
  }
  if (unique_values(selected_option_ids).length !== selected_option_ids.length) {
    errors.push('resumed_answer selected_option_ids must be unique');
  }
  const valid_option_ids = new Set((question_request?.options || []).map((option) => option.id));
  for (const option_id of selected_option_ids) {
    if (!valid_option_ids.has(option_id)) {
      errors.push(`resumed_answer selected option is invalid: ${option_id}`);
    }
  }
  if (question_request?.allow_multiple === false && selected_option_ids.length > 1) {
    errors.push('resumed_answer selected multiple options when allow_multiple is false');
  }

  const has_free_text = substantive_text(resumed_answer.free_text);
  if (question_request?.free_text_policy === 'required' && !has_free_text) {
    errors.push('resumed_answer free_text is required');
  }
  if (question_request?.free_text_policy === 'disallowed' && has_free_text) {
    errors.push('resumed_answer free_text is disallowed');
  }
  if (question_request?.free_text_policy !== 'required'
    && selected_option_ids.length === 0
    && !has_free_text) {
    errors.push('resumed_answer requires a selected option or permitted free text');
  }

  const structured_ui_status = normalize_structured_ui_status(
    resumed_answer.structured_ui_status,
  );
  const interaction_mode = resumed_answer.interaction_mode;

  if (structured_ui_status === 'available_representable') {
    if (!AUTHORIZED_INTERACTION_MODES.has(interaction_mode)) {
      errors.push(
        'Recording envelope must declare a Cursor HITL outcome: ask_question, acp_ask_question, or desktop_interactive',
      );
    }
    if (substantive_text(resumed_answer.fallback_reason)) {
      errors.push('fallback_reason is not allowed when a Cursor HITL surface collected the answer');
    }
  } else if (BLOCKED_UI_STATUSES.has(resumed_answer.structured_ui_status)
    || BLOCKED_UI_STATUSES.has(structured_ui_status)) {
    if (!substantive_text(resumed_answer.fallback_reason)) {
      errors.push(
        'fallback_reason is required when structured UI is cursor_hitl_surface_unspecified or unrepresentable',
      );
    }
    const reason = resumed_answer.fallback_reason || '';
    if (inventory_false_negative(reason)) {
      errors.push(
        'Tool-surface / MCP inventory absence is not proof of Cursor HITL unavailability; use structured_ui_status cursor_hitl_surface_unspecified with runbook guidance (parent Agent retry; Composer Plan forum workaround; Request ID for frontier injection bugs — do not claim official docs exclude Grok)',
      );
    }
    if (cli_questionnaire_invention(reason)) {
      errors.push(
        'Delivery OS CLI questionnaire invention is prohibited; use Cursor HITL (Desktop interactive UI or ACP cursor/ask_question)',
      );
    }
    if (structured_ui_status === 'cursor_hitl_surface_unspecified'
      || resumed_answer.structured_ui_status === 'unavailable') {
      errors.push(
        'cursor_hitl_surface_unspecified blocks answer recording; follow interview-cursor-hitl-matrix runbook (parent HITL retry / Composer Plan workaround / escalate injection bugs with Request ID) — model switch is a workaround not documented product law; do not retry forever for a literal AskQuestion tool name; prose fallback is prohibited',
      );
    } else {
      errors.push(
        'Cursor HITL surface unrepresentable blocks answer recording; prose fallback is prohibited',
      );
    }
  } else {
    errors.push('resumed_answer structured_ui_status is invalid');
  }

  return { valid: errors.length === 0, errors };
}

export function authorize_question_recording({
  question_request,
  resumed_answer,
  expected_contract_hash,
}) {
  const validation = validate_resumed_answer_envelope({
    question_request,
    resumed_answer,
    expected_contract_hash,
  });
  const errors = [...validation.errors];

  if (errors.length) {
    return {
      ok: false,
      errors,
      state: 'awaiting_confirmed_specialist_recording',
      blocker_kind: normalize_structured_ui_status(resumed_answer?.structured_ui_status)
        === 'cursor_hitl_surface_unspecified'
        ? 'cursor_hitl_surface_unspecified'
        : resumed_answer?.structured_ui_status === 'unrepresentable'
          ? 'ask_question_unrepresentable'
          : null,
    };
  }

  const option_labels = new Map(
    question_request.options.map((option) => [option.id, option.label]),
  );
  const selected_labels = resumed_answer.selected_option_ids
    .map((option_id) => option_labels.get(option_id));
  const answer_parts = [
    selected_labels.join(', '),
    substantive_text(resumed_answer.free_text) ? resumed_answer.free_text.trim() : '',
  ].filter(Boolean);

  return {
    ok: true,
    errors: [],
    state: 'confirmed_ready_to_record',
    recording_owner: SPECIALIST_OWNER,
    question_id: question_request.question_id,
    interaction_mode: resumed_answer.interaction_mode,
    structured_ui_status: resumed_answer.structured_ui_status,
    identity_assurance: 'local_operator_assertion',
    answer: {
      selected_option_ids: resumed_answer.selected_option_ids,
      free_text: substantive_text(resumed_answer.free_text)
        ? resumed_answer.free_text.trim()
        : null,
      user_actor: resumed_answer.user_actor,
      recording_value: answer_parts.join(': '),
    },
  };
}

/**
 * Build a question_request schema from brief/interview-gate catalog fields
 * for the DEC-011 structured bridge. Parent uses this for Ask questions; the scoped workflow
 * later records with the matching resumed envelope.
 */
export function build_question_request_from_catalog({
  question_id,
  domain_id,
  prompt,
  context = '',
  options = [],
  allow_multiple = false,
  free_text_policy = 'disallowed',
  contract_hash,
}) {
  return {
    question_id,
    domain_id,
    prompt,
    context: substantive_text(context) ? context : `Interview question ${question_id}`,
    options: (options || []).map((option) => ({
      id: option.id,
      label: option.label,
    })),
    allow_multiple: Boolean(allow_multiple),
    free_text_policy,
    recording_instruction: 'Parent collected via Ask questions; resume delivery-interview in record-only mode to record',
    fallback_reason_required: true,
    contract_hash,
  };
}

/**
 * Map Desktop Ask questions / ACP cursor/ask_question outcomes into a
 * RESUMED_ANSWER_ENVELOPE for structured_bridge recording.
 *
 * Desktop: selected_option_ids from the multi-choice UI.
 * ACP: selectedOptionIds (camelCase) → selected_option_ids.
 */
export function build_resumed_answer_envelope({
  question_request,
  selected_option_ids = null,
  selectedOptionIds = null,
  free_text = null,
  user_actor = 'product_owner',
  interaction_mode = 'ask_question',
  contract_hash = null,
}) {
  const from_acp = Array.isArray(selectedOptionIds);
  const resolved_ids = Array.isArray(selected_option_ids)
    ? selected_option_ids
    : (from_acp ? selectedOptionIds : []);
  let resolved_mode = AUTHORIZED_INTERACTION_MODES.has(interaction_mode)
    ? interaction_mode
    : 'ask_question';
  if (from_acp && !Array.isArray(selected_option_ids) && resolved_mode !== 'desktop_interactive') {
    resolved_mode = 'acp_ask_question';
  }

  return {
    question_id: question_request.question_id,
    domain_id: question_request.domain_id,
    contract_hash: contract_hash || question_request.contract_hash,
    selected_option_ids: resolved_ids,
    free_text: substantive_text(free_text) ? free_text.trim() : null,
    confirmation_state: CONFIRMED_STATE,
    user_actor,
    recording_owner: SPECIALIST_OWNER,
    interaction_mode: resolved_mode,
    structured_ui_status: 'available_representable',
    fallback_reason: null,
  };
}

/**
 * Map ACP CursorAskQuestionResponse answered outcome → selected_option_ids
 * for a single question_id (Delivery OS records one interview question at a time).
 */
export function map_acp_ask_question_response({
  acp_response,
  question_id,
}) {
  const outcome = acp_response?.outcome;
  if (!outcome || outcome.outcome !== 'answered') {
    return {
      ok: false,
      error: `ACP outcome is not answered: ${outcome?.outcome || 'missing'}`,
      selected_option_ids: [],
    };
  }
  const answers = Array.isArray(outcome.answers) ? outcome.answers : [];
  const match = answers.find((entry) => entry.questionId === question_id) || answers[0];
  if (!match) {
    return { ok: false, error: 'ACP answered payload has no answers', selected_option_ids: [] };
  }
  const selected_option_ids = Array.isArray(match.selectedOptionIds)
    ? match.selectedOptionIds
    : [];
  return { ok: true, selected_option_ids, question_id: match.questionId || question_id };
}

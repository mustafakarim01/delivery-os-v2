/**
 * Pure Task envelope evaluation used by hooks and tests.
 * Authority: packages/official-docs/sources/cursor/cursor-hooks.md
 */
import { PHASE_SPECIALIST_SKILLS } from './phase_registry.mjs';
import { validate_resumed_answer_envelope } from './question_bridge.mjs';

const VERIFIER_ID = 'delivery-verifier';
const INTERVIEW_SPECIALIST_ID = 'delivery-interview';
const QUESTION_REQUEST_MARKER = 'QUESTION_REQUEST_JSON';
const RESUMED_ANSWER_MARKER = 'RESUMED_ANSWER_ENVELOPE_JSON';

export function known_specialist_ids() {
  return new Set([...Object.values(PHASE_SPECIALIST_SKILLS), 'delivery-interview', VERIFIER_ID]);
}

function prompt_candidates(input) {
  return [
    input?.tool_input?.prompt,
    input?.tool_input?.task,
    input?.tool_input?.description,
    input?.prompt,
    input?.task,
  ].filter(Boolean);
}

function extract_marked_json(input, marker) {
  for (const candidate of prompt_candidates(input)) {
    if (typeof candidate !== 'string') continue;
    const match = candidate.match(new RegExp(`${marker}:\\s*(\\{[^\\n]*\\})`));
    if (!match) continue;
    try {
      return JSON.parse(match[1]);
    } catch {
      return null;
    }
  }
  return null;
}

function has_marker(input, marker) {
  return prompt_candidates(input)
    .some((candidate) => typeof candidate === 'string' && candidate.includes(`${marker}:`));
}

export function extract_delegation_envelope(input) {
  const candidates = prompt_candidates(input);
  for (const candidate of candidates) {
    if (typeof candidate !== 'string') continue;
    const match = candidate.match(/```json\s*([\s\S]*?)```/i)
      || candidate.match(/DELEGATION_ENVELOPE_JSON:\s*(\{[^\n]*\})/);
    if (!match) continue;
    try {
      return JSON.parse(match[1]);
    } catch {
      continue;
    }
  }
  if (input?.delegation_envelope && typeof input.delegation_envelope === 'object') {
    return input.delegation_envelope;
  }
  return null;
}

export function extract_question_request(input) {
  return extract_marked_json(input, QUESTION_REQUEST_MARKER);
}

export function extract_resumed_answer_envelope(input) {
  return extract_marked_json(input, RESUMED_ANSWER_MARKER);
}

function validate_interview_resume(input, envelope) {
  if (envelope.specialist_id !== INTERVIEW_SPECIALIST_ID
    || !has_marker(input, RESUMED_ANSWER_MARKER)) {
    return { valid: true, errors: [] };
  }

  if (input?.tool_input?.resume || input?.tool_input?.agentId || input?.agentId) {
    return {
      valid: false,
      errors: [
        'interview recording requires a fresh Task/Subagent execution; context-only agent resume cannot authorize mutation',
      ],
    };
  }

  const question_request = extract_question_request(input);
  const resumed_answer = extract_resumed_answer_envelope(input);
  if (!question_request) {
    return {
      valid: false,
      errors: [`${QUESTION_REQUEST_MARKER} is missing or invalid JSON`],
    };
  }
  if (!resumed_answer) {
    return {
      valid: false,
      errors: [`${RESUMED_ANSWER_MARKER} is invalid JSON`],
    };
  }

  return validate_resumed_answer_envelope({
    question_request,
    resumed_answer,
    expected_contract_hash: envelope.contract_hash,
  });
}

export function evaluate_subagent_start(input) {
  const envelope = extract_delegation_envelope(input);
  if (!envelope) {
    return { allow: false, reason: 'Task denied: missing machine-readable DELEGATION_ENVELOPE_JSON' };
  }
  const actual_specialist_id = input?.subagent_type
    || input?.tool_input?.subagent_type
    || null;
  const specialist_id = envelope.specialist_id || actual_specialist_id;
  if (!known_specialist_ids().has(specialist_id)) {
    return { allow: false, reason: `Task denied: unknown specialist ${specialist_id}` };
  }
  if (!envelope.contract_hash || !String(envelope.contract_hash).startsWith('sha256:')) {
    return { allow: false, reason: 'Task denied: envelope.contract_hash missing or invalid' };
  }
  if (envelope.specialist_id
    && actual_specialist_id
    && envelope.specialist_id !== actual_specialist_id) {
    return {
      allow: false,
      reason: `Task denied: envelope specialist ${envelope.specialist_id} != Task specialist ${actual_specialist_id}`,
    };
  }
  if (specialist_id === VERIFIER_ID && envelope.readonly !== true && envelope.verifier_readonly !== true) {
    return { allow: false, reason: 'Task denied: delivery-verifier must be readonly' };
  }
  const resume_validation = validate_interview_resume(input, {
    ...envelope,
    specialist_id,
  });
  if (!resume_validation.valid) {
    return {
      allow: false,
      reason: `Task denied: invalid interview resume payload: ${resume_validation.errors.join('; ')}`,
    };
  }
  return {
    allow: true,
    envelope: {
      ...envelope,
      specialist_id,
    },
  };
}

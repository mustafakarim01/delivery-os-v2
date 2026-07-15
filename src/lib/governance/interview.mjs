import { ANSWER_STATES, BLOCKING_ANSWER_STATES, is_known_phase } from './phases.mjs';

export const SUBSTANTIVE_ANSWER_MIN_CHARS = 8;

export function domains_for_phase(domains_doc, phase_id) {
  if (!domains_doc?.domains?.length || !phase_id) return [];
  return domains_doc.domains.filter((domain) => domain.phase_id === phase_id);
}

export function required_domains_for_phase(domains_doc, phase_id) {
  return domains_for_phase(domains_doc, phase_id).filter((domain) => domain?.required !== false);
}

export function question_belongs_to_phase(question, phase_id) {
  if (!phase_id) return true;
  if (question?.phase_id) return question.phase_id === phase_id;
  return false;
}

export function get_blocking_questions_for_phase(interview_state, phase_id, domains_doc = null) {
  if (!interview_state?.questions?.length || !phase_id) return [];
  const phase_domain_ids = new Set(
    domains_for_phase(domains_doc, phase_id).map((domain) => domain.id),
  );
  return interview_state.questions.filter((question) => {
    if (question.phase_id && question.phase_id !== phase_id) return false;
    if (!question.phase_id && question.domain && phase_domain_ids.size && !phase_domain_ids.has(question.domain)) {
      return false;
    }
    return BLOCKING_ANSWER_STATES.has(question.answer_state);
  });
}

export function create_empty_interview_state() {
  return {
    status: 'not_started',
    domains: [],
    questions: [],
  };
}

export function get_blocking_questions(interview_state) {
  if (!interview_state?.questions) return [];
  return interview_state.questions.filter((question) =>
    BLOCKING_ANSWER_STATES.has(question.answer_state),
  );
}

export function interview_is_complete(interview_state, domains_doc = null) {
  if (!interview_state) return false;
  if (get_blocking_questions(interview_state).length > 0) return false;
  if (!interview_state.questions.length) return false;
  return required_domain_gaps(interview_state, domains_doc).length === 0;
}

export function next_question_id(questions) {
  const numbers = questions
    .map((question) => Number.parseInt(String(question.id).replace('Q-', ''), 10))
    .filter((value) => Number.isFinite(value));
  const next = numbers.length ? Math.max(...numbers) + 1 : 1;
  return `Q-${String(next).padStart(3, '0')}`;
}

export function normalize_answer_state(raw_state) {
  const normalized = String(raw_state || '').trim().toLowerCase();
  const aliases = {
    answered: 'confirmed',
    confirmed: 'confirmed',
    dispute: 'disputed',
    disputed: 'disputed',
    unknown: 'unknown',
    unanswered: 'unanswered',
    na: 'not_applicable',
    'not_applicable': 'not_applicable',
    'not-applicable': 'not_applicable',
  };
  return aliases[normalized] || normalized;
}

export function answer_is_substantive(answer) {
  const normalized_answer = String(answer || '').trim();
  if (normalized_answer.length < SUBSTANTIVE_ANSWER_MIN_CHARS) return false;
  const placeholder_answers = new Set(['n/a', 'na', 'none', 'unknown', 'tbd', 'todo', '-']);
  if (placeholder_answers.has(normalized_answer.toLowerCase())) return false;
  return /[a-z0-9]/i.test(normalized_answer);
}

export function answer_state_requires_substantive_answer(answer_state) {
  return ['confirmed', 'not_applicable'].includes(answer_state);
}

export function required_domain_gaps(interview_state, domains_doc = null, phase_id = null) {
  const scoped_domains = phase_id && domains_doc?.domains?.length
    ? required_domains_for_phase(domains_doc, phase_id)
    : (domains_doc?.domains?.length
      ? domains_doc.domains.filter((domain) => domain?.required)
      : []);
  const required_domains = scoped_domains.length
    ? scoped_domains.map((domain) => domain.id)
    : (Array.isArray(interview_state?.domains) ? interview_state.domains : []);
  if (!required_domains.length) return [];

  const questions = Array.isArray(interview_state?.questions) ? interview_state.questions : [];
  return required_domains.filter((domain_id) => {
    const domain_questions = questions.filter((question) => {
      if (question.domain !== domain_id) return false;
      if (phase_id && question.phase_id && question.phase_id !== phase_id) return false;
      return true;
    });
    if (!domain_questions.length) return true;
    return !domain_questions.some(
      (question) => ['confirmed', 'not_applicable'].includes(question.answer_state)
        && answer_is_substantive(question.answer),
    );
  });
}

export function interview_complete_for_phase(interview_state, phase_id, domains_doc = null) {
  if (!phase_id || !is_known_phase(phase_id)) return false;
  if (get_blocking_questions_for_phase(interview_state, phase_id, domains_doc).length > 0) {
    return false;
  }
  const required_domains = required_domains_for_phase(domains_doc, phase_id);
  if (!required_domains.length) return true;
  return required_domain_gaps(interview_state, domains_doc, phase_id).length === 0;
}

export function interview_status_for_phase(interview_state, phase_id, domains_doc = null) {
  const required_domains = required_domains_for_phase(domains_doc, phase_id);
  if (!required_domains.length) return 'not_applicable';
  const questions = (interview_state?.questions || []).filter(
    (question) => question.phase_id === phase_id
      || required_domains.some((domain) => domain.id === question.domain),
  );
  if (!questions.length) return 'not_started';
  if (get_blocking_questions_for_phase(interview_state, phase_id, domains_doc).length) {
    return 'blocked';
  }
  if (required_domain_gaps(interview_state, domains_doc, phase_id).length) {
    return 'blocked';
  }
  return 'complete';
}

export function validate_question_answer(question, { answer_state, answer }) {
  const errors = [];
  if (!ANSWER_STATES.has(answer_state)) {
    errors.push(`question ${question?.id || 'unknown'} has unsupported answer_state ${answer_state}`);
    return errors;
  }
  if (answer_state_requires_substantive_answer(answer_state) && !answer_is_substantive(answer)) {
    errors.push(`question ${question?.id || 'unknown'} requires a substantive answer for state ${answer_state}`);
  }
  return errors;
}

export function validate_interview_state(
  interview_state,
  { domains_doc = null, enforce_required_domain_completion = true } = {},
) {
  const errors = [];
  const questions = Array.isArray(interview_state?.questions) ? interview_state.questions : [];
  for (const question of questions) {
    errors.push(...validate_question_answer(question, {
      answer_state: question.answer_state,
      answer: question.answer,
    }));
  }

  const missing_domains = required_domain_gaps(interview_state, domains_doc);
  if (enforce_required_domain_completion && missing_domains.length) {
    errors.push(`required interview domains incomplete: ${missing_domains.join(', ')}`);
  }

  if (interview_state?.status === 'complete') {
    if (!questions.length) errors.push('interview is complete without any questions');
    if (get_blocking_questions(interview_state).length) {
      errors.push('interview marked complete while blocking questions remain');
    }
    if (enforce_required_domain_completion && missing_domains.length) {
      errors.push('interview marked complete without required domain coverage');
    }
  }
  return errors;
}

export function update_interview_status(interview_state, domains_doc = null) {
  const blocking = get_blocking_questions(interview_state);
  if (!interview_state.questions.length) {
    interview_state.status = 'not_started';
  } else if (blocking.length || required_domain_gaps(interview_state, domains_doc).length) {
    interview_state.status = 'blocked';
  } else {
    interview_state.status = 'complete';
  }

  if (domains_doc?.domains?.length) {
    interview_state.phase_interview_status = interview_state.phase_interview_status || {};
    for (const domain of domains_doc.domains) {
      if (!domain.phase_id) continue;
      interview_state.phase_interview_status[domain.phase_id] = interview_status_for_phase(
        interview_state,
        domain.phase_id,
        domains_doc,
      );
    }
  }
  return interview_state;
}

export function question_prompts_from_domain(domain) {
  if (Array.isArray(domain?.questions) && domain.questions.length) {
    return domain.questions
      .map((entry) => (typeof entry === 'string' ? entry : String(entry?.prompt || '')).trim())
      .filter(Boolean);
  }
  return (domain?.seed_questions || [])
    .map((prompt) => String(prompt || '').trim())
    .filter(Boolean);
}

export function seed_questions_from_domains(domains) {
  const questions = [];
  let counter = 1;
  for (const domain of domains) {
    const prompts = question_prompts_from_domain(domain);
    for (const prompt of prompts) {
      questions.push({
        id: `Q-${String(counter).padStart(3, '0')}`,
        domain: domain.id,
        phase_id: domain.phase_id || null,
        prompt,
        answer_state: 'unanswered',
        answer: '',
        scope: {},
      });
      counter += 1;
    }
  }
  return questions;
}

export function seed_domain_questions(interview_state, domain_doc) {
  if (!domain_doc?.id) {
    throw new Error('seed_domain_questions requires a domain with id');
  }

  const questions = Array.isArray(interview_state?.questions) ? interview_state.questions : [];
  const domains = Array.isArray(interview_state?.domains) ? [...interview_state.domains] : [];
  if (!domains.includes(domain_doc.id)) {
    domains.push(domain_doc.id);
  }

  const existing_prompts = new Set(
    questions
      .filter((question) => question.domain === domain_doc.id)
      .map((question) => String(question.prompt || '').trim()),
  );

  const added = [];
  for (const prompt of question_prompts_from_domain(domain_doc)) {
    const normalized_prompt = String(prompt || '').trim();
    if (!normalized_prompt || existing_prompts.has(normalized_prompt)) {
      continue;
    }
    const question = {
      id: next_question_id(questions),
      domain: domain_doc.id,
      phase_id: domain_doc.phase_id || null,
      prompt: normalized_prompt,
      answer_state: 'unanswered',
      answer: '',
      scope: {},
    };
    questions.push(question);
    added.push(question);
    existing_prompts.add(normalized_prompt);
  }

  interview_state.domains = domains;
  interview_state.questions = questions;
  return { added, interview_state };
}

export function apply_question_answer(question, { answer_state, answer, actor }) {
  const errors = validate_question_answer(question, { answer_state, answer });
  if (errors.length) {
    throw new Error(errors[0]);
  }
  question.answer_state = answer_state;
  question.answer = String(answer || '').trim();
  if (['confirmed', 'not_applicable'].includes(answer_state)) {
    question.confirmed_by = actor;
    question.confirmed_at = new Date().toISOString();
  } else {
    delete question.confirmed_by;
    delete question.confirmed_at;
  }
  return question;
}

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  get_blocking_questions,
  interview_is_complete,
  normalize_answer_state,
  seed_questions_from_domains,
  seed_domain_questions,
  update_interview_status,
  apply_question_answer,
  validate_question_answer,
  validate_interview_state,
} from '../../src/lib/governance/interview.mjs';

test('normalize_answer_state maps aliases', () => {
  assert.equal(normalize_answer_state('answered'), 'confirmed');
  assert.equal(normalize_answer_state('na'), 'not_applicable');
});

test('blocking questions prevent interview completion', () => {
  const interview_state = {
    status: 'in_progress',
    domains: ['users_roles'],
    questions: [
      { id: 'Q-001', domain: 'users_roles', prompt: 'Who uses it?', answer_state: 'confirmed' },
      { id: 'Q-002', domain: 'workflows', prompt: 'What starts it?', answer_state: 'unknown' },
    ],
  };
  assert.equal(get_blocking_questions(interview_state).length, 1);
  assert.equal(interview_is_complete(interview_state), false);
});

test('confirmed interview becomes complete', () => {
  const interview_state = {
    status: 'in_progress',
    domains: ['users_roles'],
    questions: [
      { id: 'Q-001', domain: 'users_roles', prompt: 'Who uses it?', answer_state: 'unanswered' },
    ],
  };
  apply_question_answer(interview_state.questions[0], {
    answer_state: 'confirmed',
    answer: 'Admin and dispatcher users',
    actor: 'product_owner',
  });
  update_interview_status(interview_state);
  assert.equal(interview_state.status, 'complete');
  assert.equal(interview_is_complete(interview_state), true);
});

test('seed_questions_from_domains creates unanswered questions', () => {
  const questions = seed_questions_from_domains([
    { id: 'users_roles', seed_questions: ['Who are the users?'] },
  ]);
  assert.equal(questions.length, 1);
  assert.equal(questions[0].answer_state, 'unanswered');
});

test('validate_question_answer requires substantive confirmed answer', () => {
  const errors = validate_question_answer(
    { id: 'Q-001' },
    { answer_state: 'confirmed', answer: 'n/a' },
  );
  assert.ok(errors.some((error) => /substantive answer/.test(error)));
});

test('seed_domain_questions appends only missing prompts for a domain', () => {
  const interview_state = {
    status: 'complete',
    domains: ['users_roles'],
    questions: [
      {
        id: 'Q-001',
        domain: 'users_roles',
        prompt: 'Who are the users?',
        answer_state: 'confirmed',
        answer: 'Admins and dispatch users',
      },
    ],
  };
  const { added } = seed_domain_questions(interview_state, {
    id: 'design_constitution',
    seed_questions: [
      'What is the primary user goal on the main index or list screen?',
      'What is the primary user goal on the main index or list screen?',
    ],
  });
  assert.equal(added.length, 1);
  assert.equal(added[0].domain, 'design_constitution');
  assert.equal(interview_state.questions.length, 2);
  assert.ok(interview_state.domains.includes('design_constitution'));
});

test('validate_interview_state enforces required domain coverage', () => {
  const errors = validate_interview_state(
    {
      status: 'complete',
      domains: ['users_roles', 'workflows'],
      questions: [
        {
          id: 'Q-001',
          domain: 'users_roles',
          prompt: 'Who are users?',
          answer_state: 'confirmed',
          answer: 'Store admin and dispatch team',
        },
      ],
    },
    {
      domains_doc: {
        domains: [
          { id: 'users_roles', required: true },
          { id: 'workflows', required: true },
        ],
      },
    },
  );
  assert.ok(errors.some((error) => /required interview domains incomplete/.test(error)));
});

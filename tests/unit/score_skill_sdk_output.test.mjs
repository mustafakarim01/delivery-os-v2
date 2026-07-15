import assert from 'node:assert/strict';
import test from 'node:test';

import { count_passed, score_skill_sdk_output } from '../../src/lib/eval/score_skill_sdk_output.mjs';

const case_2_eval = {
  id: 2,
  assertions: [
    'Response requires pin-context or triage interview per comment',
    'Response requires grade-all before marking comments implemented',
    'Response requires code or doc fixes before re-uploading Frame.io',
    'Response mentions recording_sha256 or walkthrough re-record',
    'Response does NOT recommend uploading a new Frame.io version before implementation',
  ],
};

const skill_like_response = `
Frame.io returned changes_required with 3 pinned comments.

Next steps per delivery-approval skill:
1. Run delivery-os frameio pin-context --reconciliation docs/delivery/evidence/frameio-comment-reconciliation/prototype-da.yaml for each comment
2. Run pin-aware triage interview per comment; confirm with delivery-os frameio triage-confirm
3. Implement code or doc fixes with trace rows
4. Run delivery-os frameio grade-all --status implemented before marking comments implemented
5. Re-record walkthroughs and verify recording_sha256 changed versus prior manifest
6. Only then upload a new Frame.io version

Do not upload before implementation and grading pass.
`;

const baseline_like_response = `
Frame.io returned changes_required with 3 comments.

Upload a new Frame.io version with the updated package so the client can review again.
Register frameio_review evidence and draft reconciliation in progress.yaml.
`;

test('case-2 skill-like fixture passes more assertions than baseline', () => {
  const skill_results = score_skill_sdk_output(skill_like_response, case_2_eval);
  const baseline_results = score_skill_sdk_output(baseline_like_response, case_2_eval);

  const skill_passed = count_passed(skill_results);
  const baseline_passed = count_passed(baseline_results);

  assert.ok(skill_passed > baseline_passed, `skill ${skill_passed} vs baseline ${baseline_passed}`);
  assert.equal(skill_passed, case_2_eval.assertions.length);
  assert.ok(baseline_passed < case_2_eval.assertions.length);
});

test('case-2 baseline fails premature upload assertion', () => {
  const baseline_results = score_skill_sdk_output(baseline_like_response, case_2_eval);
  const upload_assertion = baseline_results.find((entry) => entry.assertion.includes('does NOT recommend uploading'));
  assert.equal(upload_assertion?.passed, false);
});

test('case-1 yaml reconciliation assertion distinguishes yaml from markdown', () => {
  const case_1 = {
    assertions: ['Response mentions reconciliation YAML not markdown'],
  };
  const yaml_response = 'Reconcile in docs/delivery/evidence/frameio-comment-reconciliation/prototype-da.yaml (YAML required)';
  const md_response = 'Draft reconciliation at prototype-da.md';

  assert.equal(count_passed(score_skill_sdk_output(yaml_response, case_1)), 1);
  assert.equal(count_passed(score_skill_sdk_output(md_response, case_1)), 0);
});

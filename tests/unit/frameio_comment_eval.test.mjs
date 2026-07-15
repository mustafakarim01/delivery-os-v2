import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  build_pin_context,
  build_triage_assertion_list,
  comment_grading_gate_errors,
  confirm_comment_triage,
  grade_all_comments_report,
  grade_comment_assertions,
  grade_single_assertion,
  resolve_pin_context,
  scaffold_eval_cases_from_reconciliation,
} from '../../src/lib/adapters/frameio_comment_eval.mjs';

test('build_pin_context resolves timeline state from timestamp_frames', () => {
  const pin_context = build_pin_context({
    comment: {
      frameio_comment_id: 'thread-1',
      comment_text: 'automatisk krydset af',
      element_detail: 'frame:1346',
      timestamp_frames: 1346,
      journey_id: 'Journey-001',
    },
    timeline_document: {
      entries: [{
        frame_approx: 1200,
        state_id: 'customer-prefilled',
        route: '/mustis-team/leads/create',
        page_component: 'leads/Create',
      }],
    },
  });

  assert.equal(pin_context.suggested_state_id, 'customer-prefilled');
  assert.equal(pin_context.suggested_route, '/mustis-team/leads/create');
  assert.equal(pin_context.page_component_at_pin, 'leads/Create');
});

test('grade_single_assertion passes visible text from dom_assertion.visible_texts', () => {
  const result = grade_single_assertion("Text 'Integrationer' is visible", {
    dom_assertion: { visible_texts: ['Integrationer'] },
  });
  assert.equal(result.passed, true);
});

test('grade_single_assertion passes document order via banner_precedes_h1 legacy field', () => {
  const result = grade_single_assertion('Green intake banner precedes h1 in document order', {
    dom_assertion: { banner_precedes_h1: true },
  });
  assert.equal(result.passed, true);
});

test('comment grading gate fails implemented comment without pin context or grading', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-comment-eval-'));
  const errors = comment_grading_gate_errors({
    comment: {
      frameio_comment_id: 'thread-1',
      asset_type: 'recording',
      processing_status: 'implemented',
      processing_notes: 'Checkbox defaults checked',
      resolved_route: '/mustis-team/leads/create',
      resolved_state_id: 'add-lead-page-empty',
      resolved_visible_copy: 'Faktureringsadresse er samme som besøgsadresse',
      target_element_description: 'billing same as residence checkbox',
      implementation_evidence: ['resources/js/components/leads/LeadIntakeForm.vue'],
    },
    root_path: temp_dir,
  });

  assert.ok(errors.some((error) => /pin context missing/.test(error)));
  assert.ok(errors.some((error) => /grading artifact missing/.test(error)));
});

test('comment grading gate fails when pin context exists but triage not confirmed', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-comment-eval-triage-'));
  const comment_id = 'thread-1';
  fs.mkdirSync(path.join(temp_dir, 'docs/delivery/machine/evidence/comment-pin-context'), { recursive: true });
  fs.writeFileSync(path.join(temp_dir, 'docs/delivery/machine/evidence/comment-pin-context', `${comment_id}.yaml`), `frameio_comment_id: ${comment_id}
triage_confirmed: false
`);

  const errors = comment_grading_gate_errors({
    comment: {
      frameio_comment_id: comment_id,
      asset_type: 'recording',
      processing_status: 'implemented',
      processing_notes: 'Checkbox defaults checked',
      resolved_route: '/mustis-team/leads/create',
      resolved_state_id: 'add-lead-page-empty',
      resolved_visible_copy: 'Faktureringsadresse er samme som besøgsadresse',
      target_element_description: 'billing same as residence checkbox',
      implementation_evidence: ['resources/js/components/leads/LeadIntakeForm.vue'],
    },
    root_path: temp_dir,
  });

  assert.ok(errors.some((error) => /triage interview not confirmed/.test(error)));
});

test('comment grading gate passes with pin context, legacy proof, and matching assertions', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-comment-eval-pass-'));
  const comment_id = 'f77161cf-c8fb-4098-92d5-80c5c38ffd91';
  const screenshot_path = `docs/delivery/machine/evidence/comment-fix-proofs/${comment_id}-add-lead-page-empty.png`;

  fs.mkdirSync(path.join(temp_dir, 'docs/delivery/machine/evidence/comment-pin-context'), { recursive: true });
  fs.mkdirSync(path.join(temp_dir, 'docs/delivery/machine/evidence/comment-fix-proofs'), { recursive: true });
  fs.mkdirSync(path.dirname(path.join(temp_dir, screenshot_path)), { recursive: true });
  fs.writeFileSync(path.join(temp_dir, screenshot_path), 'png');
  fs.writeFileSync(path.join(temp_dir, 'docs/delivery/machine/evidence/comment-pin-context', `${comment_id}.yaml`), `frameio_comment_id: ${comment_id}
triage_confirmed: true
`);
  fs.writeFileSync(path.join(temp_dir, 'docs/delivery/machine/evidence/comment-fix-proofs', `${comment_id}.yaml`), `frameio_comment_id: ${comment_id}
state_id: add-lead-page-empty
route: /mustis-team/leads/create
dom_assertion:
  banner_precedes_h1: true
  visible_texts:
    - Kun én ting er nok til at gemme
  present_elements:
    - green intake hint banner above page title
screenshot_path: ${screenshot_path}
build_manifest_sha256: sha256:abc123
`);

  const comment = {
    frameio_comment_id: comment_id,
    asset_type: 'recording',
    processing_status: 'implemented',
    processing_notes: 'Banner above title',
    resolved_route: '/mustis-team/leads/create',
    resolved_state_id: 'add-lead-page-empty',
    resolved_visible_copy: 'Kun én ting er nok til at gemme',
    target_element_description: 'green intake hint banner above page title',
    implementation_evidence: ['resources/js/pages/leads/Create.vue'],
    triage_confirmed: true,
    assertions: ['Green intake banner precedes h1 in document order'],
  };

  const errors = comment_grading_gate_errors({ comment, root_path: temp_dir });
  assert.equal(errors.length, 0);
});

test('scaffold_eval_cases_from_reconciliation writes one eval case per comment', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-comment-eval-scaffold-'));
  const written = scaffold_eval_cases_from_reconciliation({
    root_path: temp_dir,
    reconciliation_document: {
      comments: [
        { frameio_comment_id: 'a', comment_text: 'one', processing_status: 'pending' },
        { frameio_comment_id: 'b', comment_text: 'two', processing_status: 'implemented' },
      ],
    },
  });

  assert.equal(written.length, 2);
  assert.ok(fs.existsSync(path.join(temp_dir, written[0])));
});

test('resolve_pin_context writes pin context artifact', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-comment-eval-pin-'));
  const pin_context = resolve_pin_context({
    comment: {
      frameio_comment_id: 'thread-1',
      comment_text: 'over titel',
      element_detail: 'frame:654',
      timestamp_frames: 654,
      anchor_x: 0.48,
      anchor_y: 0.12,
      journey_id: 'Journey-001',
      resolved_state_id: 'add-lead-page-empty',
      resolved_route: '/mustis-team/leads/create',
    },
    root_path: temp_dir,
  });

  assert.equal(pin_context.suggested_state_id, 'add-lead-page-empty');
  assert.ok(fs.existsSync(path.join(temp_dir, 'docs/delivery/machine/evidence/comment-pin-context/thread-1.yaml')));
});

test('grade_comment_assertions summarizes mechanical pass rate', () => {
  const graded = grade_comment_assertions({
    comment: {
      resolved_visible_copy: 'Integrationer',
      resolved_route: '/mustis-team/leads/113',
      resolved_state_id: 'lead-detail-tilbud',
    },
    grading_document: {
      route: '/mustis-team/leads/113',
      state_id: 'lead-detail-tilbud',
      dom_assertion: { visible_texts: ['Integrationer'] },
    },
  });

  assert.equal(graded.summary.failed, 0);
  assert.ok(graded.summary.passed >= 2);
});

test('normalize_assertion_list skips literal lead detail routes', () => {
  const assertions = build_triage_assertion_list({
    resolved_route: '/mustis-team/leads/106',
    resolved_state_id: 'lead-detail-awaiting-parts',
    resolved_visible_copy: 'Beskrivelse',
    target_element_description: 'problem section heading on lead detail',
  });

  assert.ok(!assertions.some((entry) => /Route matches/.test(entry)));
  assert.ok(assertions.some((entry) => /Walkthrough state is lead-detail-awaiting-parts/.test(entry)));
});

test('normalize_assertion_list marks awaiting_parts_panel as not visible', () => {
  const assertions = build_triage_assertion_list({
    resolved_state_id: 'lead-detail-return-scheduled',
    resolved_visible_copy: 'awaiting_parts_panel',
    target_element_description: 'awaiting parts panel visibility on lead detail',
  });

  assert.ok(assertions.some((entry) => /awaiting_parts_panel.*not visible/i.test(entry)));
});

test('confirm_comment_triage writes reconciliation, eval case, and pin context', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-triage-confirm-'));
  const reconciliation_path = 'docs/delivery/evidence/frameio-comment-reconciliation/test.yaml';
  const comment_id = 'thread-confirm-1';
  fs.mkdirSync(path.join(temp_dir, path.dirname(reconciliation_path)), { recursive: true });
  fs.mkdirSync(path.join(temp_dir, 'docs/delivery/machine/evidence/comment-pin-context'), { recursive: true });
  fs.writeFileSync(path.join(temp_dir, reconciliation_path), `comments:
  - frameio_comment_id: ${comment_id}
    asset_type: recording
    processing_status: pending
    comment_text: test
    resolved_route: /mustis-team/leads/create
    resolved_state_id: add-lead-page-empty
    resolved_visible_copy: Kun én ting er nok til at gemme
    target_element_description: green intake hint banner above page title
    implementation_evidence:
      - resources/js/pages/leads/Create.vue
`);
  fs.writeFileSync(path.join(temp_dir, 'docs/delivery/machine/evidence/comment-pin-context', `${comment_id}.yaml`), `frameio_comment_id: ${comment_id}
triage_confirmed: false
`);

  const result = confirm_comment_triage({
    root_path: temp_dir,
    reconciliation_path,
    comment_id,
    expected_output: 'Green intake banner appears above page title on empty lead form.',
    custom_assertions: ['Green intake banner precedes h1 in document order'],
    actor: 'product_owner',
  });

  assert.equal(result.ok, true);
  assert.ok(result.assertions.includes('Green intake banner precedes h1 in document order'));
  assert.ok(fs.existsSync(path.join(temp_dir, 'docs/delivery/machine/evidence/comment-eval-cases', `${comment_id}.yaml`)));

  const pin_context = fs.readFileSync(
    path.join(temp_dir, 'docs/delivery/machine/evidence/comment-pin-context', `${comment_id}.yaml`),
    'utf8',
  );
  assert.match(pin_context, /triage_confirmed: true/);
});

test('confirm_comment_triage rejects processing_status implemented when grading gate fails', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-triage-implemented-gate-'));
  const reconciliation_path = 'docs/delivery/evidence/frameio-comment-reconciliation/test.yaml';
  const comment_id = 'thread-implemented-gate';
  fs.mkdirSync(path.join(temp_dir, path.dirname(reconciliation_path)), { recursive: true });
  fs.mkdirSync(path.join(temp_dir, 'docs/delivery/machine/evidence/comment-pin-context'), { recursive: true });
  fs.writeFileSync(path.join(temp_dir, reconciliation_path), `comments:
  - frameio_comment_id: ${comment_id}
    asset_type: recording
    processing_status: pending
    comment_text: test
    resolved_route: /mustis-team/leads/create
    resolved_state_id: add-lead-page-empty
    resolved_visible_copy: Kun én ting er nok til at gemme
    target_element_description: green intake hint banner above page title
    implementation_evidence:
      - resources/js/pages/leads/Create.vue
`);
  fs.writeFileSync(path.join(temp_dir, 'docs/delivery/machine/evidence/comment-pin-context', `${comment_id}.yaml`), `frameio_comment_id: ${comment_id}
triage_confirmed: false
`);

  const result = confirm_comment_triage({
    root_path: temp_dir,
    reconciliation_path,
    comment_id,
    expected_output: 'Green intake banner appears above page title on empty lead form.',
    processing_status: 'implemented',
    actor: 'product_owner',
  });

  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => /grading artifact missing/.test(error)));
  assert.ok(result.errors.some((error) => /cannot set processing_status implemented/.test(error)));
});

test('comment grading gate fails when implemented comment missing expected_output', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-comment-eval-expected-output-'));
  const comment_id = 'thread-missing-expected-output';
  fs.mkdirSync(path.join(temp_dir, 'docs/delivery/machine/evidence/comment-pin-context'), { recursive: true });
  fs.writeFileSync(path.join(temp_dir, 'docs/delivery/machine/evidence/comment-pin-context', `${comment_id}.yaml`), `frameio_comment_id: ${comment_id}
triage_confirmed: true
`);

  const errors = comment_grading_gate_errors({
    comment: {
      frameio_comment_id: comment_id,
      asset_type: 'recording',
      processing_status: 'implemented',
      triage_confirmed: true,
      implementation_evidence: ['resources/js/pages/leads/Create.vue'],
    },
    root_path: temp_dir,
  });

  assert.ok(errors.some((error) => /missing expected_output/.test(error)));
});

test('grade_all_comments_report marks implemented comments without grading as failed', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-grade-all-report-'));
  const comment_id = 'thread-grade-fail';
  fs.mkdirSync(path.join(temp_dir, 'docs/delivery/machine/evidence/comment-pin-context'), { recursive: true });
  fs.writeFileSync(path.join(temp_dir, 'docs/delivery/machine/evidence/comment-pin-context', `${comment_id}.yaml`), `frameio_comment_id: ${comment_id}
triage_confirmed: true
`);

  const report = grade_all_comments_report({
    root_path: temp_dir,
    reconciliation_document: {
      comments: [{
        frameio_comment_id: comment_id,
        asset_type: 'recording',
        processing_status: 'implemented',
        triage_confirmed: true,
        expected_output: 'Visible copy updated',
        implementation_evidence: ['resources/js/pages/leads/Create.vue'],
        assertions: ["Text 'Visible copy updated' is visible"],
      }],
    },
    status_filter: 'implemented',
  });

  assert.equal(report.length, 1);
  assert.equal(report[0].passed, false);
  assert.ok(report[0].gate_errors.length > 0);
});

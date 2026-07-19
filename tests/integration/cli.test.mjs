import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const cli_path = path.join(package_root, 'src/cli/delivery-os.mjs');

function run_cli(cwd, args) {
  return execFileSync('node', [cli_path, ...args], { cwd, encoding: 'utf8' });
}

function run_cli_expect_fail(cwd, args) {
  try {
    execFileSync('node', [cli_path, ...args], { cwd, encoding: 'utf8' });
    return false;
  } catch {
    return true;
  }
}

function write_yaml_file(root_path, relative_path, document) {
  const absolute_path = path.join(root_path, relative_path);
  fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
  fs.writeFileSync(absolute_path, YAML.stringify(document));
  return relative_path;
}

function load_progress(root_path) {
  return YAML.parse(
    fs.readFileSync(path.join(root_path, 'docs/delivery/progress.yaml'), 'utf8'),
  );
}

function create_migration_journal(root_path, migration_id = 'test-import') {
  const relative_path = `.delivery-os/migrations/${migration_id}/journal.jsonl`;
  const absolute_path = path.join(root_path, relative_path);
  fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
  let previous_event_sha256 = null;
  const events = [
    { event: 'migration_started', target_version: '3.0.0' },
    { event: 'migration_completed', actions: 0 },
  ].map((event, index) => {
    const event_without_hash = {
      ...event,
      recorded_at: `2026-07-19T00:00:0${index}.000Z`,
      previous_event_sha256,
    };
    const event_sha256 = `sha256:${crypto.createHash('sha256')
      .update(JSON.stringify(event_without_hash)).digest('hex')}`;
    previous_event_sha256 = event_sha256;
    return { ...event_without_hash, event_sha256 };
  });
  fs.writeFileSync(absolute_path, `${events.map(JSON.stringify).join('\n')}\n`);
  return relative_path;
}

test('init and interview seed create canonical state', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-'));
  run_cli(temp_dir, ['init']);
  const output = run_cli(temp_dir, ['interview', 'seed']);
  assert.match(output, /seeded/);
  const progress = fs.readFileSync(path.join(temp_dir, 'docs/delivery/progress.yaml'), 'utf8');
  assert.match(progress, /interview:/);
  assert.match(progress, /questions:/);
});

test('CLI help documents structured and audited legacy recording modes', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-help-'));
  const output = run_cli(temp_dir, ['help']);
  assert.match(output, /--recording-mode structured_bridge/);
  assert.match(output, /--question-request <path>/);
  assert.match(output, /--resumed-answer <path>/);
  assert.match(output, /--contract-hash <sha256:\.\.\.>/);
  assert.match(output, /--recording-mode legacy_non_bridge/);
  assert.match(output, /--legacy-source legacy_import\|migration/);
  assert.match(output, /--legacy-reason/);
});

test('legacy intake preserves existing classifications', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-'));
  const docs_dir = path.join(temp_dir, 'docs');
  fs.mkdirSync(docs_dir, { recursive: true });
  fs.writeFileSync(path.join(docs_dir, 'old-requirements.md'), '# Old requirements\n');
  run_cli(temp_dir, ['init']);
  run_cli(temp_dir, ['legacy-intake']);
  const legacy_path = path.join(temp_dir, 'docs/delivery/legacy-source-map.yaml');
  let legacy = fs.readFileSync(legacy_path, 'utf8');
  legacy = legacy.replace('unknown_status', 'approved_requirement');
  fs.writeFileSync(legacy_path, legacy);
  fs.writeFileSync(path.join(docs_dir, 'old-requirements.md'), '# Old requirements updated\n');
  run_cli(temp_dir, ['legacy-intake']);
  const updated = fs.readFileSync(legacy_path, 'utf8');
  assert.match(updated, /approved_requirement/);
});

test('interview seed is non-destructive unless forced', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-interview-seed-'));
  run_cli(temp_dir, ['init']);
  run_cli(temp_dir, ['interview', 'seed']);
  const migration_journal = create_migration_journal(temp_dir);
  run_cli(temp_dir, [
    'question', 'answer', 'Q-001',
    '--state', 'confirmed',
    '--recording-mode', 'legacy_non_bridge',
    '--legacy-source', 'legacy_import',
    '--legacy-reason', 'Fixture imports a pre-bridge confirmed interview answer.',
    '--answer', 'Admins and dispatch users complete this flow',
    '--actor', 'migration_operator',
    '--migration-journal', migration_journal,
  ]);
  const no_force_output = run_cli(temp_dir, ['interview', 'seed']);
  assert.match(no_force_output, /already seeded/);
  const progress_after_no_force = fs.readFileSync(path.join(temp_dir, 'docs/delivery/progress.yaml'), 'utf8');
  assert.match(progress_after_no_force, /Admins and dispatch users/);
  run_cli(temp_dir, ['interview', 'seed', '--force']);
  const progress_after_force = fs.readFileSync(path.join(temp_dir, 'docs/delivery/progress.yaml'), 'utf8');
  assert.doesNotMatch(progress_after_force, /Admins and dispatch users/);
});

test('question answer enforces strict answer states and substantive confirmed answers', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-interview-answer-'));
  run_cli(temp_dir, ['init']);
  run_cli(temp_dir, ['interview', 'seed']);
  assert.equal(
    run_cli_expect_fail(temp_dir, [
      'question', 'answer', 'Q-001',
      '--state', 'invented_state',
      '--answer', 'A valid sentence answer for testing',
    ]),
    true,
  );
  assert.equal(
    run_cli_expect_fail(temp_dir, [
      'question', 'answer', 'Q-001',
      '--state', 'confirmed',
      '--answer', 'n/a',
    ]),
    true,
  );
});

test('confirmed question answer requires bridge authorization and rejects tampering before mutation', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-question-bridge-'));
  run_cli(temp_dir, ['init']);
  run_cli(temp_dir, ['interview', 'seed']);
  const question = load_progress(temp_dir).interview.questions[0];
  const brief = JSON.parse(run_cli(temp_dir, ['brief', '--json']));
  const contract_hash = brief.delegation.contract_hash;
  const request_path = write_yaml_file(
    temp_dir,
    'docs/delivery/internal/question-request.yaml',
    {
      question_id: question.id,
      domain_id: question.domain,
      prompt: question.prompt,
      context: 'This answer is required for the active interview gate.',
      options: [
        { id: 'admins_dispatch', label: 'Admins and dispatch users' },
        { id: 'admins_only', label: 'Administrators only' },
      ],
      allow_multiple: false,
      free_text_policy: 'allowed',
      recording_instruction: 'Resume delivery-interview and authorize before recording.',
      fallback_reason_required: true,
      contract_hash,
    },
  );
  const valid_envelope = {
    question_id: question.id,
    domain_id: question.domain,
    contract_hash,
    selected_option_ids: ['admins_dispatch'],
    free_text: null,
    confirmation_state: 'confirmed',
    user_actor: 'product_owner',
    recording_owner: 'delivery-interview',
    interaction_mode: 'ask_question',
    structured_ui_status: 'available_representable',
    fallback_reason: null,
  };

  const assert_unmutated = () => {
    const current = load_progress(temp_dir).interview.questions[0];
    assert.equal(current.answer_state, 'unanswered');
    assert.equal(current.answer, '');
  };
  const run_bridge = (resumed_path, supplied_hash = contract_hash) => run_cli_expect_fail(
    temp_dir,
    [
      'question', 'answer', question.id,
      '--state', 'confirmed',
      '--recording-mode', 'structured_bridge',
      '--question-request', request_path,
      '--resumed-answer', resumed_path,
      '--contract-hash', supplied_hash,
    ],
  );

  assert.equal(run_cli_expect_fail(temp_dir, [
    'question', 'answer', question.id,
    '--state', 'confirmed',
    '--answer', 'Admins and dispatch users',
  ]), true);
  assert_unmutated();

  const wrong_hash_path = write_yaml_file(
    temp_dir,
    'docs/delivery/internal/resumed-wrong-hash.yaml',
    { ...valid_envelope, contract_hash: `sha256:${'b'.repeat(64)}` },
  );
  assert.equal(run_bridge(wrong_hash_path), true);
  assert_unmutated();

  const wrong_owner_path = write_yaml_file(
    temp_dir,
    'docs/delivery/internal/resumed-wrong-owner.yaml',
    { ...valid_envelope, recording_owner: 'delivery-router-parent' },
  );
  assert.equal(run_bridge(wrong_owner_path), true);
  assert_unmutated();

  const unconfirmed_path = write_yaml_file(
    temp_dir,
    'docs/delivery/internal/resumed-unconfirmed.yaml',
    { ...valid_envelope, confirmation_state: 'unconfirmed' },
  );
  assert.equal(run_bridge(unconfirmed_path), true);
  assert_unmutated();

  const invalid_option_path = write_yaml_file(
    temp_dir,
    'docs/delivery/internal/resumed-invalid-option.yaml',
    { ...valid_envelope, selected_option_ids: ['invented'] },
  );
  assert.equal(run_bridge(invalid_option_path), true);
  assert_unmutated();

  const missing_fallback_path = write_yaml_file(
    temp_dir,
    'docs/delivery/internal/resumed-missing-fallback.yaml',
    {
      ...valid_envelope,
      interaction_mode: 'prose_fallback',
      structured_ui_status: 'unavailable',
      fallback_reason: '',
    },
  );
  assert.equal(run_bridge(missing_fallback_path), true);
  assert_unmutated();

  const valid_path = write_yaml_file(
    temp_dir,
    'docs/delivery/internal/resumed-valid.yaml',
    valid_envelope,
  );
  assert.equal(
    run_bridge(valid_path, `sha256:${'c'.repeat(64)}`),
    true,
  );
  assert_unmutated();
  assert.equal(run_cli_expect_fail(temp_dir, [
    'question', 'answer', question.id,
    '--state', 'confirmed',
    '--recording-mode', 'structured_bridge',
    '--question-request', request_path,
    '--resumed-answer', valid_path,
    '--contract-hash', contract_hash,
    '--answer', 'Tampered direct answer',
  ]), true);
  assert_unmutated();

  const output = run_cli(temp_dir, [
    'question', 'answer', question.id,
    '--state', 'confirmed',
    '--recording-mode', 'structured_bridge',
    '--question-request', request_path,
    '--resumed-answer', valid_path,
    '--contract-hash', contract_hash,
    '--actor', 'product_owner',
  ]);
  assert.match(output, /updated Q-001 -> confirmed/);
  const recorded = load_progress(temp_dir).interview.questions[0];
  assert.equal(recorded.answer_state, 'confirmed');
  assert.equal(recorded.answer, 'Admins and dispatch users');
  assert.equal(recorded.confirmed_by, 'product_owner');
  const bridge_events = fs.readFileSync(
    path.join(temp_dir, 'docs/delivery/audit/events.jsonl'),
    'utf8',
  );
  assert.match(bridge_events, /structured_bridge/);
  assert.match(bridge_events, /delivery-interview/);
  assert.match(bridge_events, new RegExp(contract_hash.replace(':', '\\:')));
});

test('legacy non-bridge confirmed recording is explicit and audited', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-question-legacy-'));
  run_cli(temp_dir, ['init']);
  run_cli(temp_dir, ['interview', 'seed']);
  const migration_journal = create_migration_journal(temp_dir);

  assert.equal(run_cli_expect_fail(temp_dir, [
    'question', 'answer', 'Q-001',
    '--state', 'confirmed',
    '--recording-mode', 'legacy_non_bridge',
    '--legacy-source', 'migration',
    '--answer', 'Migrated confirmed answer',
    '--actor', 'migration_operator',
  ]), true);
  assert.equal(load_progress(temp_dir).interview.questions[0].answer_state, 'unanswered');

  run_cli(temp_dir, [
    'question', 'answer', 'Q-001',
    '--state', 'confirmed',
    '--recording-mode', 'legacy_non_bridge',
    '--legacy-source', 'migration',
    '--legacy-reason', 'Importing a pre-bridge confirmed interview record.',
    '--answer', 'Migrated confirmed answer',
    '--actor', 'migration_operator',
    '--migration-journal', migration_journal,
  ]);
  const recorded = load_progress(temp_dir).interview.questions[0];
  assert.equal(recorded.answer_state, 'confirmed');
  assert.equal(recorded.confirmed_by, 'migration_operator');

  const events = fs.readFileSync(
    path.join(temp_dir, 'docs/delivery/audit/events.jsonl'),
    'utf8',
  );
  assert.match(events, /question_answer_legacy_non_bridge/);
  assert.match(events, /Importing a pre-bridge confirmed interview record/);
});

test('journey scoped commands require registry authority', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-registry-authority-'));
  run_cli(temp_dir, ['init']);
  const journey_dir = path.join(temp_dir, 'docs/delivery/journeys/Journey-001-checkout-order-confirmation');
  fs.mkdirSync(journey_dir, { recursive: true });
  fs.writeFileSync(path.join(journey_dir, 'journey-spec.md'), '# Journey\n');
  assert.equal(
    run_cli_expect_fail(temp_dir, [
      'journey', 'artifact', 'add',
      '--journey', 'Journey-001',
      '--type', 'journey_markdown',
      '--path', 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/journey-spec.md',
    ]),
    true,
  );
  fs.writeFileSync(path.join(temp_dir, 'docs/delivery/registry.yaml'), YAML.stringify({
    version: 2,
    journeys: { 'Journey-001': { title: 'Checkout order confirmation', status: 'in_progress', feature_ids: [] } },
    features: {},
  }));
  const output = run_cli(temp_dir, [
    'journey', 'artifact', 'add',
    '--journey', 'Journey-001',
    '--type', 'journey_markdown',
    '--path', 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/journey-spec.md',
  ]);
  assert.match(output, /registered journey artifact/);
});

test('interview start does not regress complete status', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-interview-start-complete-'));
  run_cli(temp_dir, ['init']);
  const progress_path = path.join(temp_dir, 'docs/delivery/progress.yaml');
  const progress = YAML.parse(fs.readFileSync(progress_path, 'utf8'));
  progress.interview = {
    status: 'complete',
    domains: ['users_roles'],
    questions: [
      {
        id: 'Q-001',
        domain: 'users_roles',
        prompt: 'Who are users?',
        answer_state: 'confirmed',
        answer: 'Dispatch operators and admin users',
      },
    ],
  };
  fs.writeFileSync(progress_path, YAML.stringify(progress));
  const output = run_cli(temp_dir, ['interview', 'start']);
  assert.match(output, /interview complete/);
  const updated = YAML.parse(fs.readFileSync(progress_path, 'utf8'));
  assert.equal(updated.interview.status, 'complete');
});

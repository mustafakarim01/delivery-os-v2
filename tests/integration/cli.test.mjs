import test from 'node:test';
import assert from 'node:assert/strict';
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

test('init and interview seed create canonical state', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-'));
  run_cli(temp_dir, ['init']);
  const output = run_cli(temp_dir, ['interview', 'seed']);
  assert.match(output, /seeded/);
  const progress = fs.readFileSync(path.join(temp_dir, 'docs/delivery/progress.yaml'), 'utf8');
  assert.match(progress, /interview:/);
  assert.match(progress, /questions:/);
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
  run_cli(temp_dir, [
    'question', 'answer', 'Q-001',
    '--state', 'confirmed',
    '--answer', 'Admins and dispatch users complete this flow',
    '--actor', 'product_owner',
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

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { is_known_phase, phase_can_advance } from '../../src/lib/schema/validate.mjs';
import { install_plugin_assets } from '../../src/lib/sync/install_plugin.mjs';
import { write_valid_png_fixture } from '../fixtures/helpers/validation_fixtures.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const cli_path = path.join(package_root, 'src/cli/delivery-os.mjs');

function run_cli(cwd, args) {
  return execFileSync('node', [cli_path, ...args], { cwd, encoding: 'utf8' });
}

test('unknown phase is rejected by phase_can_advance', () => {
  const progress = {
    phases: {},
    interview: { questions: [] },
    invalidations: [],
    project: { adapter_locked: true },
  };
  const gate = phase_can_advance(progress, '99_fake_phase', { config_exists: true });
  assert.equal(gate.allowed, false);
  assert.match(gate.reason, /unknown phase/);
  assert.equal(is_known_phase('99_fake_phase'), false);
});

test('install-plugin copies specialist subagents to .cursor/agents', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-agents-'));
  install_plugin_assets(temp_dir, { dry_run: false });
  const orchestrator = path.join(temp_dir, '.cursor', 'agents', 'delivery-orchestrator.md');
  const verifier = path.join(temp_dir, '.cursor', 'agents', 'delivery-verifier.md');
  assert.ok(fs.existsSync(orchestrator));
  assert.ok(fs.existsSync(verifier));
  const content = fs.readFileSync(orchestrator, 'utf8');
  assert.match(content, /^---\r?\nname: delivery-orchestrator/m);
  assert.match(content, /readonly: false/);
  const verifier_content = fs.readFileSync(verifier, 'utf8');
  assert.match(verifier_content, /readonly: true/);
});

test('sync-cursor dry-run does not write files', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-sync-'));
  const result = install_plugin_assets(temp_dir, { dry_run: true });
  assert.equal(result.dry_run, true);
  assert.ok(result.actions.length > 0);
  assert.equal(fs.existsSync(path.join(temp_dir, '.cursor', 'skills', 'delivery-router', 'SKILL.md')), false);
});

test('validate is read-only without --stamp', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-validate-'));
  run_cli(temp_dir, ['init']);
  run_cli(temp_dir, ['interview', 'seed']);
  const before = fs.readFileSync(path.join(temp_dir, 'docs/delivery/progress.yaml'), 'utf8');
  try {
    run_cli(temp_dir, ['validate']);
  } catch {
    // expected to fail strict validation on fresh project
  }
  const after = fs.readFileSync(path.join(temp_dir, 'docs/delivery/progress.yaml'), 'utf8');
  assert.equal(before, after);
});

test('legacy intake tombstones missing classified sources', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-legacy-'));
  const docs_dir = path.join(temp_dir, 'docs');
  fs.mkdirSync(docs_dir, { recursive: true });
  fs.writeFileSync(path.join(docs_dir, 'old.md'), '# old\n');
  run_cli(temp_dir, ['init']);
  run_cli(temp_dir, ['legacy-intake']);
  const legacy_path = path.join(temp_dir, 'docs/delivery/legacy-source-map.yaml');
  let legacy = fs.readFileSync(legacy_path, 'utf8');
  legacy = legacy.replace('unknown_status', 'approved_requirement');
  fs.writeFileSync(legacy_path, legacy);
  fs.unlinkSync(path.join(docs_dir, 'old.md'));
  run_cli(temp_dir, ['legacy-intake']);
  const updated = fs.readFileSync(legacy_path, 'utf8');
  assert.match(updated, /approved_requirement/);
  assert.match(updated, /exists: false/);
});

test('invalidate resolve requires remediation evidence and replacement approval', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-inv-'));
  run_cli(temp_dir, ['init']);
  let threw = false;
  try {
    run_cli(temp_dir, ['invalidate', 'resolve', 'INV-001']);
  } catch {
    threw = true;
  }
  assert.equal(threw, true);
});

test('journey invalidation resolves with journey scoped approval flow', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-journey-inv-'));
  run_cli(temp_dir, ['init']);
  fs.writeFileSync(path.join(temp_dir, 'docs/delivery/registry.yaml'), YAML.stringify({
    version: 2,
    journeys: {
      'Journey-001': { title: 'Journey 001', status: 'in_progress', feature_ids: ['Feature-001'] },
    },
    features: {
      'Feature-001': { title: 'Feature 001', journey_id: 'Journey-001', status: 'in_progress' },
    },
  }));
  fs.writeFileSync(path.join(temp_dir, 'docs/change.md'), '# change\n');
  write_valid_png_fixture(path.join(temp_dir, 'docs/delivery/evidence/journey-proof.png'));
  fs.writeFileSync(path.join(temp_dir, 'docs/delivery/README.md'), '# readme\n');

  run_cli(temp_dir, [
    'invalidate',
    '--artifact', 'docs/change.md',
    '--scope-type', 'journey',
    '--scope-ref', 'Journey-001',
    '--reason', 'journey changed',
  ]);
  run_cli(temp_dir, [
    'evidence', 'add',
    '--path', 'docs/delivery/evidence/journey-proof.png',
    '--type', 'screenshot',
    '--journey', 'Journey-001',
  ]);
  run_cli(temp_dir, [
    'approve',
    '--scope-type', 'journey',
    '--scope-ref', 'Journey-001',
    '--actor', 'product_owner',
    '--artifact', 'docs/delivery/README.md',
  ]);

  const progress_before_resolve = YAML.parse(
    fs.readFileSync(path.join(temp_dir, 'docs/delivery/progress.yaml'), 'utf8'),
  );
  const invalidation_id = progress_before_resolve.invalidations[0].id;
  const evidence_id = progress_before_resolve.evidence.at(-1).id;
  const approval_id = progress_before_resolve.approvals.at(-1).id;

  run_cli(temp_dir, [
    'invalidate', 'resolve', invalidation_id,
    '--evidence', evidence_id,
    '--approval', approval_id,
  ]);

  const progress_after_resolve = YAML.parse(
    fs.readFileSync(path.join(temp_dir, 'docs/delivery/progress.yaml'), 'utf8'),
  );
  assert.equal(progress_after_resolve.invalidations[0].resolved, true);
  assert.equal(progress_after_resolve.journeys['Journey-001'].status, 'approved');
});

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

test('journey artifact add registers all required artifact types', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-journey-cli-'));
  const journey_dir = path.join(temp_dir, 'docs/delivery/journeys/Journey-001-checkout-order-confirmation');
  fs.mkdirSync(journey_dir, { recursive: true });
  const markdown = path.join(journey_dir, 'journey-spec.md');
  fs.writeFileSync(markdown, '# Journey\n');
  run_cli(temp_dir, ['init']);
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
  const progress = fs.readFileSync(path.join(temp_dir, 'docs/delivery/progress.yaml'), 'utf8');
  assert.match(progress, /journey_markdown/);
});

test('evidence add rejects markdown file spoofed as screenshot', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-journey-cli-spoof-'));
  run_cli(temp_dir, ['init']);
  const spoof_path = path.join(temp_dir, 'docs/delivery/evidence/desktop.png');
  fs.mkdirSync(path.dirname(spoof_path), { recursive: true });
  fs.writeFileSync(spoof_path, '# not a real image\n- markdown only\n');
  assert.equal(
    run_cli_expect_fail(temp_dir, [
      'evidence', 'add',
      '--path', 'docs/delivery/evidence/desktop.png',
      '--type', 'screenshot',
      '--phase', '07_prototype_visual_ux_review',
      '--viewport', 'desktop',
    ]),
    true,
  );
});

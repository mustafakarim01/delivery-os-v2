#!/usr/bin/env node
// @delivery-os/managed version=2.9.0
/**
 * Wrapper around existing Frame.io upload scripts in the project.
 * Runs delivery-os frameio pre-upload-check before upload unless --skip-preflight.
 * Usage: node scripts/push_frameio_package.mjs [--manifest <path>] [--reconciliation <path.yaml>] [--skip-preflight]
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const project_root = process.cwd();
const args = process.argv.slice(2);

function get_flag(name) {
  const index = args.indexOf(name);
  if (index === -1) return null;
  return args[index + 1] || null;
}

function resolve_delivery_os_cli() {
  const candidates = [
    path.join(project_root, 'node_modules', '@delivery-os', 'toolkit', 'src', 'cli', 'delivery-os.mjs'),
    path.join(project_root, '..', 'delivery-os-v2', 'src', 'cli', 'delivery-os.mjs'),
    path.join(project_root, '..', '..', 'delivery-os-v2', 'src', 'cli', 'delivery-os.mjs'),
  ];
  return candidates.find((candidate) => fs.existsSync(candidate)) || null;
}

const manifest = get_flag('--manifest');
const reconciliation = get_flag('--reconciliation')
  || 'docs/delivery/evidence/frameio-comment-reconciliation/prototype-da-2026-07-12.yaml';
const skip_preflight = args.includes('--skip-preflight');

const delivery_os_cli = resolve_delivery_os_cli();

if (!skip_preflight && delivery_os_cli) {
  const preflight_args = [
    delivery_os_cli,
    'frameio',
    'pre-upload-check',
    '--reconciliation',
    reconciliation,
  ];
  if (manifest) {
    preflight_args.push('--manifest', manifest);
  }

  const preflight = spawnSync(process.execPath, preflight_args, {
    cwd: project_root,
    stdio: 'inherit',
    env: process.env,
  });

  if (preflight.status !== 0) {
    console.error('\nFrame.io pre-upload-check failed. Fix reconciliation/grading before upload.');
    console.error('Remediation: delivery-os frameio grade-all --reconciliation', reconciliation, '--status implemented');
    process.exit(preflight.status ?? 1);
  }
}

const upload_candidates = [
  path.join(project_root, 'scripts', 'delivery', 'upload-frameio-package.mjs'),
  path.join(project_root, 'scripts', 'upload-frameio-package.mjs'),
];

const upload_script = upload_candidates.find((candidate) => fs.existsSync(candidate));
if (!upload_script) {
  console.error('No Frame.io upload script found in project scripts/');
  process.exit(1);
}

const upload_args = [upload_script];
if (manifest) upload_args.push('--manifest', manifest);

const result = spawnSync('node', upload_args, { cwd: project_root, stdio: 'inherit' });
process.exit(result.status ?? 1);

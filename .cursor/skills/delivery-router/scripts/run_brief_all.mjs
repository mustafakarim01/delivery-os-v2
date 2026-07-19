#!/usr/bin/env node
// @delivery-os/managed version=3.0.0
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const project_root = process.cwd();
const cli_candidates = [
  path.join(project_root, 'scripts', 'delivery-os.mjs'),
  path.join(path.dirname(fileURLToPath(import.meta.url)), '../../../../../src/cli/delivery-os.mjs'),
];

const cli_path = cli_candidates.find((candidate) => {
  try {
    return !!candidate && spawnSync('node', ['--check', candidate], { stdio: 'ignore' }).status === 0;
  } catch {
    return false;
  }
}) || cli_candidates[0];

const args = process.argv.slice(2);
const as_json = args.includes('--json');
const brief_args = ['brief', '--all', ...(as_json ? ['--json'] : [])];

const result = spawnSync('node', [cli_path, ...brief_args], {
  cwd: project_root,
  encoding: 'utf8',
});

if (result.status !== 0) {
  process.stderr.write(result.stderr || result.stdout || 'delivery-os brief --all failed\n');
  process.exit(result.status || 1);
}

process.stdout.write(result.stdout);

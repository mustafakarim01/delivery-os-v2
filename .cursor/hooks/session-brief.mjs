#!/usr/bin/env node
// @delivery-os/managed version=2.9.0
import { spawnSync } from 'node:child_process';
import path from 'node:path';

const project_root = process.cwd();
const cli_path = path.join(project_root, 'scripts', 'delivery-os.mjs');
const result = spawnSync('node', [cli_path, 'brief', '--quiet'], {
  cwd: project_root,
  encoding: 'utf8',
});

if (result.status === 0 && result.stdout.trim()) {
  process.stdout.write(JSON.stringify({
    continue: true,
    additional_context: result.stdout.trim(),
  }));
} else {
  process.stdout.write(JSON.stringify({ continue: true }));
}

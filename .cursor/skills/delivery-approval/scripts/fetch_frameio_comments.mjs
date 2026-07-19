#!/usr/bin/env node
// @delivery-os/managed version=3.0.0
/**
 * Fetch Frame.io V4 comments (paginated) and write JSON snapshot.
 * Usage: node scripts/fetch_frameio_comments.mjs --account-id <id> --file-id <id> [--out <path>] [--fixture <path>]
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const project_root = process.cwd();
const toolkit_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../../..');
const args = process.argv.slice(2);

function resolve_delivery_os_cli() {
  const candidates = [
    path.join(toolkit_root, 'src', 'cli', 'delivery-os.mjs'),
    path.join(project_root, 'node_modules', '@delivery-os', 'toolkit', 'src', 'cli', 'delivery-os.mjs'),
    path.join(project_root, '..', 'delivery-os-v2', 'src', 'cli', 'delivery-os.mjs'),
    path.join(project_root, '..', '..', 'delivery-os-v2', 'src', 'cli', 'delivery-os.mjs'),
  ];
  return candidates.find((candidate) => fs.existsSync(candidate)) || null;
}

const delivery_os_cli = resolve_delivery_os_cli();
if (!delivery_os_cli) {
  console.error('delivery-os CLI not found; install @delivery-os/toolkit or link delivery-os-v2');
  process.exit(1);
}

const child_args = [delivery_os_cli, 'frameio', 'fetch-comments', ...args];
const result = spawnSync(process.execPath, child_args, {
  cwd: project_root,
  stdio: 'inherit',
  env: process.env,
});
process.exit(result.status ?? 1);

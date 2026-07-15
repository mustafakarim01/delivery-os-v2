#!/usr/bin/env node
// @delivery-os/managed version=2.9.0
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function resolve_cli_path() {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const candidates = [
    path.resolve(here, '../src/cli/delivery-os.mjs'),
    path.resolve(here, '../../src/cli/delivery-os.mjs'),
    path.resolve(process.cwd(), 'node_modules/@delivery-os/toolkit/src/cli/delivery-os.mjs'),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  throw new Error('unable to locate delivery-os CLI');
}

const cli_path = resolve_cli_path();
const result = spawnSync(process.execPath, [cli_path, ...process.argv.slice(2)], { stdio: 'inherit' });
process.exit(result.status ?? 1);

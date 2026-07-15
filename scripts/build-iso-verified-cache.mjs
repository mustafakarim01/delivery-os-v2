#!/usr/bin/env node
/**
 * Build verified ISO industry-standard cache files from public official sources.
 * Alias for build-verified-source-cache.mjs (ISO subset).
 */
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const script_dir = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const result = spawnSync(process.execPath, [path.join(script_dir, 'build-verified-source-cache.mjs'), ...args], {
  stdio: 'inherit',
});
process.exit(result.status ?? 1);

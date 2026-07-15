#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const cli_path = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'cli', 'delivery-os.mjs');
const project_root = process.cwd();
const args = process.argv.slice(2);

const interview_args = [cli_path, 'frameio', 'interview'];
if (args.includes('--force')) interview_args.push('--force');
const actor_flag_index = args.indexOf('--actor');
if (actor_flag_index >= 0 && args[actor_flag_index + 1]) {
  interview_args.push('--actor', args[actor_flag_index + 1]);
}

const result = spawnSync('node', interview_args, { cwd: project_root, stdio: 'inherit', encoding: 'utf8' });
process.exit(result.status ?? 1);

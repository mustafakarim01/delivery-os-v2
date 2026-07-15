#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const progress_files = [
  path.join(package_root, 'packages/delivery-os-plugin/skills/delivery-router/evals/sdk/progress.json'),
  path.join(package_root, 'packages/delivery-os-plugin/skills/delivery-ui-ux-review/evals/sdk/progress.json'),
  path.join(package_root, 'packages/delivery-os-plugin/skills/delivery-approval/evals/sdk/progress.json'),
  path.join(package_root, 'packages/delivery-os-plugin/skills/delivery-journey-artifacts/evals/sdk/progress.json'),
  path.join(package_root, 'packages/delivery-os-plugin/skills/delivery-implementation/evals/sdk/progress.json'),
];

function format_progress(file_path) {
  if (!fs.existsSync(file_path)) return null;
  const data = JSON.parse(fs.readFileSync(file_path, 'utf8'));
  const label = path.basename(path.dirname(path.dirname(file_path)));
  const pct = data.total_steps
    ? Math.round((data.completed_steps / data.total_steps) * 100)
    : 0;
  return `[${label}] ${data.completed_steps}/${data.total_steps} (${pct}%) — ${data.message || data.status || 'idle'}`;
}

function print_all() {
  console.clear();
  console.log('SDK eval progress — refresh every 2s (Ctrl+C to stop)\n');
  for (const file_path of progress_files) {
    const line = format_progress(file_path);
    console.log(line || `[${path.basename(path.dirname(path.dirname(file_path)))}] not started`);
  }
}

print_all();
setInterval(print_all, 2000);

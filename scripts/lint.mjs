#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root_path = process.cwd();
const lint_targets = [
  'src/cli/delivery-os.mjs',
  'scripts/delivery-os-wrapper.mjs',
  'scripts/validate-fixture.mjs',
];

function collect_modules(relative_path) {
  const absolute_path = path.join(root_path, relative_path);
  for (const entry of fs.readdirSync(absolute_path, { withFileTypes: true })) {
    const child_path = path.join(relative_path, entry.name);
    if (entry.isDirectory()) collect_modules(child_path);
    else if (entry.name.endsWith('.mjs')) lint_targets.push(child_path);
  }
}

collect_modules('src/lib');
const errors = [];
for (const relative_path of lint_targets.sort()) {
  const result = spawnSync(process.execPath, ['--check', relative_path], {
    cwd: root_path,
    encoding: 'utf8',
  });
  if (result.status !== 0) {
    errors.push(`${relative_path}: ${result.stderr || result.stdout}`);
  }
}

if (errors.length > 0) {
  process.stderr.write(`${errors.join('\n')}\n`);
  process.exit(1);
}
console.log(`syntax valid: ${lint_targets.length} modules`);

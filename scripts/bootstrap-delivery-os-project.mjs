#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { run_setup_wizard, format_setup_report } from '../src/lib/setup/orchestrate.mjs';

const TOOLKIT_RELATIVE = '../cursor-workspace/delivery-os-v2';

function run(command, cwd, { allow_fail = false } = {}) {
  const result = spawnSync(command, {
    cwd,
    shell: true,
    stdio: 'inherit',
    encoding: 'utf8',
  });
  if (result.status !== 0 && !allow_fail) {
    throw new Error(`command failed (${result.status}): ${command}`);
  }
  return result.status ?? 1;
}

function read_json(file_path) {
  return JSON.parse(fs.readFileSync(file_path, 'utf8'));
}

function write_json(file_path, value) {
  fs.writeFileSync(file_path, `${JSON.stringify(value, null, 4)}\n`);
}

function ensure_package_json(project_root) {
  const package_path = path.join(project_root, 'package.json');
  const pkg = read_json(package_path);
  pkg.devDependencies ||= {};
  pkg.devDependencies['@delivery-os/toolkit'] = `file:${TOOLKIT_RELATIVE}`;

  const scripts = {
    delivery: 'node scripts/delivery-os.mjs',
    'delivery:status': 'node scripts/delivery-os.mjs status',
    'delivery:validate': 'node scripts/delivery-os.mjs validate',
    'delivery:doctor': 'node scripts/delivery-os.mjs doctor',
    'delivery:setup': 'node scripts/delivery-os.mjs setup',
    'delivery:legacy-intake': 'node scripts/delivery-os.mjs legacy-intake',
    'delivery:iteration-close': 'node scripts/delivery-os.mjs iteration-close',
    'delivery:sync': 'node scripts/delivery-os.mjs install-plugin',
    'delivery:interview': 'node scripts/delivery-os.mjs interview start',
    'delivery:approve': 'node scripts/delivery-os.mjs approve',
  };
  pkg.scripts = { ...pkg.scripts, ...scripts };
  write_json(package_path, pkg);
}

const project_root = path.resolve(process.argv[2] || process.cwd());
if (!fs.existsSync(path.join(project_root, 'docs', 'delivery', 'progress.yaml'))) {
  console.error(`missing docs/delivery/progress.yaml in ${project_root}`);
  process.exit(1);
}

const project_name = path.basename(project_root);
console.log(`\n=== Bootstrapping ${project_name} via setup wizard ===\n`);

ensure_package_json(project_root);
run('npm install', project_root);

const result = await run_setup_wizard(project_root, {
  non_interactive: true,
  resume: true,
  frameio_enabled: true,
  install_enforcement: true,
});

console.log(format_setup_report(result));
if (!result.setup_complete) process.exit(1);

console.log(`\n=== Completed ${project_name} ===\n`);

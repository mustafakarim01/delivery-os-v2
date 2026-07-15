#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { is_git_repo } from '../src/lib/setup/detect.mjs';
import { discover_delivery_repos } from './lib/discover_delivery_repos.mjs';

const github_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

function parse_args(argv) {
  const repos = [];
  let dry_run = true;
  let confirm = false;
  let prune = false;
  let skip_legacy = false;

  for (const arg of argv) {
    if (arg === '--dry-run') {
      dry_run = true;
      continue;
    }
    if (arg === '--confirm') {
      confirm = true;
      dry_run = false;
      continue;
    }
    if (arg === '--prune') {
      prune = true;
      continue;
    }
    if (arg === '--skip-legacy') {
      skip_legacy = true;
      continue;
    }
    if (!arg.startsWith('--')) repos.push(arg);
  }

  return {
    repos: repos.length ? repos : discover_delivery_repos(github_root),
    dry_run,
    confirm,
    prune,
    skip_legacy,
  };
}

const { repos, dry_run, confirm, prune, skip_legacy } = parse_args(process.argv.slice(2));
const failures = [];

if (!dry_run && !confirm) {
  console.error('refusing multi-repo sync without --confirm');
  process.exit(1);
}

console.log(`${dry_run ? 'dry-run candidate allowlist' : 'confirmed apply'} for ${repos.length} repo(s):`);
for (const repo_name of repos) console.log(`- ${repo_name}`);

if (prune && !confirm) {
  console.error('refusing --prune without --confirm');
  process.exit(1);
}

for (const repo_name of repos) {
  const project_root = path.join(github_root, repo_name);
  const progress_path = path.join(project_root, 'docs', 'delivery', 'progress.yaml');
  const cli_path = path.join(project_root, 'scripts', 'delivery-os.mjs');

  if (!fs.existsSync(cli_path)) {
    if (skip_legacy) {
      console.log(`skip ${repo_name}: no scripts/delivery-os.mjs`);
      continue;
    }
    failures.push(`${repo_name}: missing scripts/delivery-os.mjs`);
    continue;
  }

  if (!fs.existsSync(progress_path)) {
    console.log(`skip ${repo_name}: missing docs/delivery/progress.yaml`);
    continue;
  }

  console.log(`\n=== install-plugin ${repo_name} ===`);
  const args = ['scripts/delivery-os.mjs', 'install-plugin', '--install-enforcement'];
  if (is_git_repo(project_root)) args.push('--pre-commit');
  if (dry_run) args.push('--dry-run');
  if (prune) args.push('--prune');

  const result = spawnSync('node', args, { cwd: project_root, stdio: 'inherit', encoding: 'utf8' });
  if (result.status !== 0) {
    failures.push(`${repo_name}: install-plugin failed`);
  }
}

if (failures.length) {
  console.error('\nSync failures:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`\nall repos synced (${repos.length} scanned)`);

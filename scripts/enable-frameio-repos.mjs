#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_ENABLE_REPOS,
  DEFAULT_EXCLUDE_REPOS,
} from './lib/frameio_defaults.mjs';

const github_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const cli_path = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'cli', 'delivery-os.mjs');

function run(command, cwd) {
  const result = spawnSync(command, { cwd, shell: true, stdio: 'inherit', encoding: 'utf8' });
  if (result.status !== 0) {
    throw new Error(`command failed (${result.status}): ${command}`);
  }
}

function parse_args(argv) {
  const repos = [];
  const excludes = new Set(DEFAULT_EXCLUDE_REPOS);
  for (const arg of argv) {
    if (arg.startsWith('--exclude=')) {
      excludes.add(arg.slice('--exclude='.length));
      continue;
    }
    if (!arg.startsWith('--')) repos.push(arg);
  }
  return {
    target_repos: (repos.length ? repos : DEFAULT_ENABLE_REPOS).filter((repo) => !excludes.has(repo)),
  };
}

const { target_repos } = parse_args(process.argv.slice(2));
const results = [];

for (const repo_name of target_repos) {
  const project_root = path.join(github_root, repo_name);
  if (!fs.existsSync(project_root)) {
    console.error(`skip ${repo_name}: directory not found`);
    continue;
  }

  console.log(`\n=== Enabling Frame.io in ${repo_name} via setup wizard ===\n`);
  const args = [
    cli_path,
    'setup',
    '--non-interactive',
    '--resume',
    '--frameio-enabled',
  ];

  const result = spawnSync('node', args, { cwd: project_root, stdio: 'inherit', encoding: 'utf8' });
  if (result.status !== 0) {
    throw new Error(`setup failed for ${repo_name}`);
  }

  results.push({
    project_name: repo_name,
    needs_interview: true,
  });
}

console.log('\n=== Summary ===\n');
for (const result of results) {
  console.log(
    `${result.project_name}: frameio enabled — run delivery-os frameio interview in that repo before uploads`,
  );
}

console.log(`\nExcluded: ${DEFAULT_EXCLUDE_REPOS.join(', ')}\n`);

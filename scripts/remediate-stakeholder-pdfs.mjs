#!/usr/bin/env node
/**
 * Regenerate stakeholder PDF packages across delivery repos.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const toolkit_root = path.resolve(__dirname, '..');
const cli_path = path.join(toolkit_root, 'src/cli/delivery-os.mjs');

const TARGET_REPOS = [
  'app.a-brain',
  'app.byenshvidevareservice',
  'app.brammersfestmad',
  'app.forenica',
  'app.gasmanden',
];

function run_delivery_os(repo_root, args) {
  const result = spawnSync(process.execPath, [cli_path, ...args], {
    cwd: repo_root,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
    env: {
      ...process.env,
      DELIVERY_OS_ROOT: repo_root,
    },
  });
  return {
    ok: result.status === 0,
    status: result.status ?? 1,
    stdout: result.stdout || '',
    stderr: result.stderr || '',
  };
}

function has_review_pdfs(repo_root) {
  const review_root = path.join(repo_root, 'docs/delivery/review/journeys');
  if (!fs.existsSync(review_root)) return false;
  return fs.readdirSync(review_root, { withFileTypes: true })
    .some((entry) => entry.isDirectory()
      && entry.name.startsWith('Journey-')
      && fs.existsSync(path.join(review_root, entry.name, 'client-brief.pdf')));
}

const github_root = path.resolve(toolkit_root, '../..');
const reports = [];

for (const repo_name of TARGET_REPOS) {
  const repo_root = path.join(github_root, repo_name);
  const repo_report = { repo: repo_name, skipped: false, steps: [] };

  if (!fs.existsSync(repo_root)) {
    repo_report.skipped = true;
    repo_report.reason = 'missing repo path';
    reports.push(repo_report);
    continue;
  }

  if (!has_review_pdfs(repo_root)) {
    repo_report.skipped = true;
    repo_report.reason = 'no review PDFs';
    reports.push(repo_report);
    continue;
  }

  for (const step of [
    ['generate', 'da-locales-enrichment', '--overwrite-existing'],
    ['generate', 'journey-client-locales', '--overwrite-existing'],
    ['sync', 'journey-review-package'],
    ['qa', 'journey-review-packages'],
  ]) {
    const result = run_delivery_os(repo_root, step);
    repo_report.steps.push({
      command: step.join(' '),
      ok: result.ok,
      status: result.status,
      output_tail: `${result.stdout}\n${result.stderr}`.trim().split('\n').slice(-8).join('\n'),
    });
    if (!result.ok) {
      repo_report.failed = true;
      break;
    }
  }

  reports.push(repo_report);
}

console.log(JSON.stringify({ ok: reports.every((r) => r.skipped || !r.failed), reports }, null, 2));
process.exit(reports.every((r) => r.skipped || !r.failed) ? 0 : 1);

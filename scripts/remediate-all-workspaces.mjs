#!/usr/bin/env node
if (process.env.DELIVERY_OS_PO_OVERRIDE_TOKEN !== 'explicit_po_authorization') {
  console.error(
    'remediate-all-workspaces.mjs is archived. Set DELIVERY_OS_PO_OVERRIDE_TOKEN=explicit_po_authorization only after explicit product-owner authorization.',
  );
  process.exit(1);
}
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { remediate_repo } from './remediate-documentation-first.mjs';

const toolkit_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const workspaces_path = path.join(process.env.HOME, '.delivery-os', 'workspaces.yaml');

function list_active_repos() {
  const registry = YAML.parse(fs.readFileSync(workspaces_path, 'utf8'));
  return Object.entries(registry.projects || {})
    .filter(([, project]) => project.active && project.has_progress)
    .map(([name, project]) => ({ name, path: project.path }));
}

function write_evidence_manifest(repo_root, report) {
  const date = new Date().toISOString().slice(0, 10);
  const manifest_path = path.join(repo_root, 'docs', 'delivery', 'evidence', `documentation-first-compliance-${date}.md`);
  const before_count = (report.validate_before?.output || '').split('\n').filter((line) => line.startsWith('- ')).length;
  const after_pass = report.validate_after?.exit_code === 0;
  const content = `> Audience: internal (AI/machine)

# Documentation-first compliance — ${report.repo}

Date: ${date}

## Result

${after_pass ? '**PASS** — `npm run delivery:validate -- --validation-mode ci` exit 0' : '**FAIL** — see blockers below'}

## Before/after

- Validate errors before: ${before_count}
- Validate exit before: ${report.validate_before?.exit_code}
- Validate exit after: ${report.validate_after?.exit_code ?? 'not run'}

## Files created

${report.files_created.map((file) => `- ${file}`).join('\n') || '- none'}

## Files moved

${report.files_moved.map((move) => `- ${move.from} → ${move.to}`).join('\n') || '- none'}

## Commands run

${report.commands_run.map((cmd) => `- \`${cmd}\``).join('\n') || '- none'}

## Warnings

${report.warnings.map((warning) => `- ${warning}`).join('\n') || '- none'}

## Final validate output

\`\`\`
${report.validate_after?.output || report.validate_before?.output || 'n/a'}
\`\`\`
`;
  fs.mkdirSync(path.dirname(manifest_path), { recursive: true });
  fs.writeFileSync(manifest_path, content);
  return manifest_path;
}

function main() {
  const only = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
  const repos = only.length
    ? only.map((repo_path) => ({ name: path.basename(repo_path), path: path.resolve(repo_path) }))
    : list_active_repos();

  const results = [];
  for (const repo of repos) {
    process.stderr.write(`remediating ${repo.name}...\n`);
    try {
      const report = remediate_repo(repo.path, { dry_run: false });
      const manifest_path = write_evidence_manifest(repo.path, report);
      results.push({
        repo: repo.name,
        path: repo.path,
        pass: report.validate_after?.exit_code === 0,
        exit_code: report.validate_after?.exit_code,
        warnings: report.warnings,
        manifest: manifest_path,
        output_tail: (report.validate_after?.output || '').split('\n').slice(-8).join('\n'),
      });
    } catch (error) {
      results.push({
        repo: repo.name,
        path: repo.path,
        pass: false,
        exit_code: 1,
        warnings: [error.message],
        manifest: null,
        output_tail: String(error.stack || error.message),
      });
    }
  }

  const summary = {
    total: results.length,
    pass: results.filter((result) => result.pass).length,
    fail: results.filter((result) => !result.pass).length,
    results,
  };
  console.log(JSON.stringify(summary, null, 2));
}

main();

#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { populate_complete_interview } from '../tests/fixtures/helpers/validation_fixtures.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cli_path = path.join(package_root, 'src/cli/delivery-os.mjs');

function build_valid_config() {
  return {
    delivery_os: { version: '2.5.1', source: 'npm', install_mode: 'synced' },
    project: { name: 'fixture-project', type: 'web_app' },
    stack: {
      framework: { name: 'next', version: '15' },
      language: { name: 'typescript' },
      package_manager: { name: 'pnpm' },
      styling: { name: 'tailwindcss' },
      ui: { component_library: 'shadcn' },
      testing: { unit: 'vitest', e2e: 'playwright' },
    },
    standards: {
      official_docs_required: true,
      accessibility_target: 'wcag_2_2_aa',
      visual_review_required: true,
      refactor_review_required: true,
      education_briefs_required: true,
    },
    adapters: {
      github: { repository: 'org/repo', default_branch: 'main', checks_required: true },
      browser_evidence: { capture_root: 'docs/delivery/evidence', desktop_required: true, mobile_required: true },
      approval_files: { root_path: 'docs/delivery/approvals', client_signoff_required: true },
      external_feedback: { provider: 'linear', project_ref: 'LIN-1' },
      frameio: { enabled: false, account_id: 'acct-1', project_id: 'proj-1' },
    },
  };
}

function run_cli(cwd, args) {
  execFileSync('node', [cli_path, ...args], { cwd, stdio: 'inherit' });
}

const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-validate-fixture-'));
try {
  run_cli(temp_dir, ['init']);
  fs.writeFileSync(path.join(temp_dir, 'delivery.config.yaml'), YAML.stringify(build_valid_config()));
  run_cli(temp_dir, ['adapter', 'lock', '--actor', 'product_owner']);
  populate_complete_interview(path.join(temp_dir, 'docs/delivery/progress.yaml'));
  run_cli(temp_dir, ['validate']);
  console.log(`validate-fixture passed in ${temp_dir}`);
} finally {
  fs.rmSync(temp_dir, { recursive: true, force: true });
}

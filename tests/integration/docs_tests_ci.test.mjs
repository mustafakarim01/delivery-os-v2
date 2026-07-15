import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { install_repo_enforcement } from '../../src/lib/sync/install_enforcement.mjs';
import { install_plugin_assets } from '../../src/lib/sync/install_plugin.mjs';
import { migrate_progress_v2 } from '../../src/lib/setup/migrate.mjs';
import { read_yaml, write_yaml } from '../../src/lib/schema/loader.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const cli_path = path.join(package_root, 'src/cli/delivery-os.mjs');
const package_json = JSON.parse(fs.readFileSync(path.join(package_root, 'package.json'), 'utf8'));

function run_cli(cwd, args) {
  return execFileSync('node', [cli_path, ...args], { cwd, encoding: 'utf8' });
}

test('docs and generated docs stay aligned with current CLI examples', () => {
  const version = package_json.version;
  const docs_to_check = [
    'README.md',
    'SETUP_GUIDE.md',
    'generated-docs/delivery-os-project-files-guide.md',
    'generated-docs/delivery-os-project-files-guide.html',
    'generated-docs/delivery-os-v2-explain-like-im-5.md',
    'generated-docs/delivery-os-v2-explain-like-im-5.html',
    'generated-docs/delivery-os-v2-explain-with-file-references.md',
    'generated-docs/delivery-os-v2-explain-with-file-references.html',
    'packages/templates/prompt-cards/delivery-router-plan-mode.md',
    'packages/adapters/frameio/README.md',
  ];

  for (const relative_path of docs_to_check) {
    const full_path = path.join(package_root, relative_path);
    if (!fs.existsSync(full_path)) continue;
    const content = fs.readFileSync(full_path, 'utf8');
    assert.doesNotMatch(content, /delivery-os evidence add[^\n]*--file\b/);
    assert.doesNotMatch(content, /delivery-os journey artifact add[^\n]*--file\b/);
  }

  const versioned_docs = [
    'generated-docs/delivery-os-v2-explain-like-im-5.md',
    'generated-docs/delivery-os-v2-explain-like-im-5.html',
    'generated-docs/delivery-os-v2-explain-with-file-references.md',
    'generated-docs/delivery-os-v2-explain-with-file-references.html',
  ];
  const escaped_version = version.replaceAll('.', '\\.');
  for (const relative_path of versioned_docs) {
    const full_path = path.join(package_root, relative_path);
    if (!fs.existsSync(full_path)) continue;
    const content = fs.readFileSync(full_path, 'utf8');
    assert.match(content, new RegExp(`version ${escaped_version}`));
  }

  const setup_guide = fs.readFileSync(path.join(package_root, 'SETUP_GUIDE.md'), 'utf8');
  assert.match(setup_guide, /--artifact-role/);
  assert.match(setup_guide, /--no-ci/);
  assert.match(setup_guide, /--no-managed-gitignore/);

  const frameio_doc = fs.readFileSync(path.join(package_root, 'packages/adapters/frameio/README.md'), 'utf8');
  assert.match(frameio_doc, /frameio-manifests\/\*\.json/);
  assert.match(frameio_doc, /review_closed:\s*true/);
});

test('install-enforcement supports managed CI and gitignore modes', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-docs-ci-enforcement-'));
  fs.mkdirSync(path.join(temp_dir, '.git/hooks'), { recursive: true });

  const result = install_repo_enforcement(temp_dir, {
    ci_mode: 'off',
    gitignore_mode: 'managed',
    pre_commit: false,
  });

  assert.equal(result.ci_mode, 'off');
  assert.equal(result.gitignore_mode, 'managed');
  assert.equal(fs.existsSync(path.join(temp_dir, '.github/workflows/delivery-os-validate.yml')), false);

  const gitignore_path = path.join(temp_dir, '.gitignore');
  assert.equal(fs.existsSync(gitignore_path), true);
  const gitignore = fs.readFileSync(gitignore_path, 'utf8');
  assert.match(gitignore, /@delivery-os\/managed:start gitignore\.delivery-os\.append/);
  assert.match(gitignore, /\.frameio-upload\.local\.json/);
});

test('install-plugin forwards enforcement mode flags', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-docs-ci-sync-'));
  const result = install_plugin_assets(temp_dir, {
    install_enforcement: true,
    ci_mode: 'off',
    gitignore_mode: 'off',
  });

  assert.ok(result.actions.length > 0);
  assert.equal(fs.existsSync(path.join(temp_dir, '.github/workflows/delivery-os-validate.yml')), false);
  assert.equal(fs.existsSync(path.join(temp_dir, '.gitignore')), false);
});

test('install-enforcement CLI exposes no-ci and no-managed-gitignore flags', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-docs-ci-cli-'));
  const output = run_cli(temp_dir, ['install-enforcement', '--dry-run', '--no-ci', '--no-managed-gitignore']);
  const result = JSON.parse(output);
  assert.equal(result.ci_mode, 'off');
  assert.equal(result.gitignore_mode, 'off');
  assert.equal(result.actions.some((action) => action.path?.endsWith('delivery-os-validate.yml')), false);
  assert.equal(result.actions.some((action) => action.path?.endsWith('.gitignore')), false);
});

test('v1 migration backfill links approvals to migration artifact', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-docs-ci-migrate-'));
  const progress_path = path.join(temp_dir, 'docs/delivery/progress.yaml');
  fs.mkdirSync(path.dirname(progress_path), { recursive: true });
  write_yaml(progress_path, {
    version: 1,
    project: {
      name: 'legacy-demo',
      current_phase: '03_future_state_journeys_features',
    },
    phases: {
      '00_project_setup': { status: 'approved', approved_by: 'product_owner', approved_at: '2026-01-10' },
      '02_research_and_standards': { status: 'approved', approved_by: 'product_owner', approved_at: '2026-01-11' },
      '01_discovery_current_state': { status: 'blocked' },
    },
  });

  const result = migrate_progress_v2(temp_dir, { dry_run: false });
  assert.equal(result.skipped, false);

  const migrated_progress = read_yaml(progress_path);
  const migration_artifact_path = path.join(temp_dir, 'docs/delivery/approvals/v1-migration-approvals.md');
  assert.equal(fs.existsSync(migration_artifact_path), true);
  const artifact_content = fs.readFileSync(migration_artifact_path, 'utf8');
  assert.match(artifact_content, /00_project_setup/);
  assert.match(artifact_content, /02_research_and_standards/);

  const migrated_approvals = migrated_progress.approvals.filter((approval) => approval.approval_source === 'v1_migration');
  assert.equal(migrated_approvals.length, 2);
  for (const approval of migrated_approvals) {
    assert.equal(approval.artifacts[0].path, 'docs/delivery/approvals/v1-migration-approvals.md');
    assert.match(approval.artifacts[0].hash, /^sha256:[a-f0-9]{64}$/);
  }
});

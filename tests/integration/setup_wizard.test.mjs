import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { run_setup_wizard } from '../../src/lib/setup/orchestrate.mjs';
import { write_yaml } from '../../src/lib/schema/loader.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

function build_valid_config(project_name) {
  return {
    delivery_os: { version: '2.5.1', source: 'local', install_mode: 'synced' },
    project: { name: project_name, type: 'web_app' },
    stack: {
      framework: { name: 'next', version: '15' },
      language: { name: 'typescript' },
      package_manager: { name: 'npm' },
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

test('setup wizard completes greenfield dry-run without writes', async () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-setup-greenfield-'));
  const result = await run_setup_wizard(temp_dir, {
    dry_run: true,
    non_interactive: true,
    skip_frameio: true,
    install_enforcement: false,
    resume: false,
  });

  assert.equal(result.mode, 'greenfield');
  assert.equal(result.dry_run, true);
  assert.ok(result.steps_run.some((step) => step.id === 'init'));
  assert.ok(result.steps_run.some((step) => step.id === 'scaffold_config'));
  assert.equal(fs.existsSync(path.join(temp_dir, 'docs', 'delivery', 'progress.yaml')), false);
});

test('setup wizard resumes complete repo without rerunning steps', async () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-setup-resume-'));
  const project_name = path.basename(temp_dir);
  const delivery_dir = path.join(temp_dir, 'docs', 'delivery');
  fs.mkdirSync(delivery_dir, { recursive: true });

  write_yaml(path.join(delivery_dir, 'progress.yaml'), {
    version: 2,
    delivery_os: { version: '2.5.1', source: 'local' },
    project: { name: project_name, current_phase: '00_project_setup', adapter_locked: true },
    phases: { '00_project_setup': { status: 'in_progress' } },
    journeys: {},
    features: {},
    interview: {
      status: 'in_progress',
      domains: ['users'],
      questions: [{ id: 'Q-001', domain: 'users', prompt: 'Who?', answer_state: 'unanswered' }],
    },
    artifacts: {},
    approvals: [],
    evidence: [],
    invalidations: [],
    reviews: [],
    issues: {},
    education: {},
    technical_debt: [],
  });
  write_yaml(path.join(delivery_dir, 'registry.yaml'), { version: 2, journeys: {}, features: {} });
  write_yaml(path.join(delivery_dir, 'legacy-source-map.yaml'), { version: 1, status: 'classified', sources: [] });
  write_yaml(path.join(temp_dir, 'delivery.config.yaml'), build_valid_config(project_name));
  fs.mkdirSync(path.join(temp_dir, '.cursor'), { recursive: true });
  fs.writeFileSync(path.join(temp_dir, '.cursor', 'delivery-os-manifest.json'), '{}');

  const result = await run_setup_wizard(temp_dir, {
    non_interactive: true,
    skip_frameio: true,
    resume: true,
    install_enforcement: false,
  });

  assert.equal(result.resumed, true);
  assert.equal(result.setup_complete, true);
  assert.equal(result.steps_run.length, 0);
});

test('setup wizard fails non-interactive when frameio parent folder is missing', async () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-setup-frameio-'));
  const project_name = path.basename(temp_dir);
  const delivery_dir = path.join(temp_dir, 'docs', 'delivery');
  fs.mkdirSync(delivery_dir, { recursive: true });
  write_yaml(path.join(delivery_dir, 'progress.yaml'), {
    version: 2,
    delivery_os: { version: '2.5.1', source: 'local' },
    project: { name: project_name, current_phase: '00_project_setup', adapter_locked: false },
    phases: { '00_project_setup': { status: 'in_progress' } },
    journeys: {},
    features: {},
    interview: { status: 'not_started', domains: [], questions: [] },
    artifacts: {},
    approvals: [],
    evidence: [],
    invalidations: [],
    reviews: [],
    issues: {},
    education: {},
    technical_debt: [],
  });
  write_yaml(path.join(delivery_dir, 'registry.yaml'), { version: 2, journeys: {}, features: {} });
  write_yaml(path.join(delivery_dir, 'legacy-source-map.yaml'), { version: 1, status: 'classified', sources: [] });
  write_yaml(path.join(temp_dir, 'delivery.config.yaml'), {
    ...build_valid_config(project_name),
    adapters: {
      ...build_valid_config(project_name).adapters,
      frameio: {
        enabled: true,
        account_id: '3ee35dcc-5372-4c23-ab1c-06b7a6fb4095',
        project_id: '4cd475c0-dd06-448c-b3d2-1bb73c559e88',
        review_link_policy: 'required_for_client_phases',
        required_for_client_phases: true,
      },
    },
  });

  const result = await run_setup_wizard(temp_dir, {
    non_interactive: true,
    frameio_enabled: true,
    resume: false,
    install_enforcement: false,
  });

  assert.equal(result.setup_complete, false);
  assert.ok(result.errors.some((error) => /interview|configure_frameio|folder hierarchy/.test(error)));
});

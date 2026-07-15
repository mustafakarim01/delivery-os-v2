import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DELIVERY_OS_VERSION } from '../governance/phases.mjs';
import { read_yaml, write_yaml } from '../schema/loader.mjs';
import { exists } from '../utils/fs.mjs';
import {
  default_frameio_adapter_block,
  disabled_frameio_adapter_block,
} from './frameio_local.mjs';
import { is_git_repo } from './detect.mjs';
import { apply_stack_template, detect_stack_kind } from './stack_templates.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

export function github_repository(project_root, project_name) {
  if (is_git_repo(project_root)) {
    try {
      const url = execSync('git remote get-url origin', {
        cwd: project_root,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      }).trim();
      const match = url.match(/github\.com[:/](.+?)(?:\.git)?$/i);
      if (match) return match[1];
    } catch {
      // fall through
    }
  }

  const composer_path = path.join(project_root, 'composer.json');
  if (exists(composer_path)) {
    const composer = JSON.parse(fs.readFileSync(composer_path, 'utf8'));
    if (composer.name && composer.name.includes('/')) {
      const [org, repo] = composer.name.split('/');
      if (org !== 'laravel') {
        return `${org}/${repo.replace(/^app-/, 'app.')}`;
      }
    }
  }

  return `a-round/${project_name}`;
}

export function detect_stack_signals(project_root) {
  const pkg = exists(path.join(project_root, 'package.json'))
    ? JSON.parse(fs.readFileSync(path.join(project_root, 'package.json'), 'utf8'))
    : {};
  const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
  const signals = {
    framework: null,
    framework_version: null,
    language: 'typescript',
    package_manager: 'npm',
    styling: null,
    ui_runtime: null,
    ui_runtime_version: null,
    unit_test: null,
    e2e_test: null,
  };

  if (deps.next) {
    signals.framework = 'next';
    signals.framework_version = deps.next;
    signals.language = 'typescript';
  } else if (fs.existsSync(path.join(project_root, 'config', 'shopify.theme.toml'))
    || fs.existsSync(path.join(project_root, 'shopify.theme.toml'))
    || deps['@shopify/cli']) {
    signals.framework = 'shopify';
    signals.framework_version = 'online-store-2.0';
    signals.language = 'liquid';
    signals.unit_test = 'theme-check';
  } else if (fs.existsSync(path.join(project_root, 'wp-config.php'))
    || fs.existsSync(path.join(project_root, 'wp-config-sample.php'))) {
    signals.framework = 'wordpress';
    signals.framework_version = '^6';
    signals.language = 'php';
    signals.unit_test = 'phpunit';
  } else if (exists(path.join(project_root, 'composer.json'))) {
    signals.framework = 'laravel';
    signals.framework_version = '^13';
    signals.language = 'php';
    signals.ui_runtime = deps.vue ? 'vue' : null;
    signals.ui_runtime_version = deps.vue || null;
    signals.unit_test = 'pest';
  }

  if (deps.react) {
    signals.ui_runtime = 'react';
    signals.ui_runtime_version = deps.react;
  }
  if (deps.vue && !signals.ui_runtime) {
    signals.ui_runtime = 'vue';
    signals.ui_runtime_version = deps.vue;
  }
  if (deps['@inertiajs/vue3'] || deps['@inertiajs/react']) {
    signals.ui_component_library = signals.ui_runtime === 'vue' ? 'inertia-vue' : 'inertia-react';
  }
  if (deps.tailwindcss) {
    signals.styling = 'tailwindcss';
  }
  if (deps['@playwright/test']) signals.e2e_test = 'playwright';
  if (deps.vitest) signals.unit_test = 'vitest';
  if (exists(path.join(project_root, 'pnpm-lock.yaml'))) signals.package_manager = 'pnpm';
  else if (exists(path.join(project_root, 'yarn.lock'))) signals.package_manager = 'yarn';

  return signals;
}

function load_config_template() {
  return read_yaml(path.join(package_root, 'packages', 'templates', 'delivery.config.yaml'));
}

export function build_delivery_config({
  project_root,
  project_name,
  github_repo,
  frameio_enabled = true,
}) {
  const signals = detect_stack_signals(project_root);
  const template = load_config_template();

  const config = {
    delivery_os: {
      version: DELIVERY_OS_VERSION,
      source: 'local',
      install_mode: 'synced',
    },
    layout: {
      mode: 'split',
      review_root: 'docs/delivery/review',
      machine_root: 'docs/delivery/machine',
    },
    project: {
      name: project_name,
      type: template.project?.type || 'web_app',
    },
    stack: {
      framework: {
        name: signals.framework || template.stack?.framework?.name || 'replace-me',
        version: signals.framework_version || template.stack?.framework?.version || 'replace-me',
      },
      language: { name: signals.language || template.stack?.language?.name || 'typescript' },
      package_manager: { name: signals.package_manager || template.stack?.package_manager?.name || 'npm' },
      styling: {
        name: signals.styling || template.stack?.styling?.name || 'tailwindcss',
        ...(signals.styling ? {} : { version: template.stack?.styling?.version }),
      },
      ui: {
        component_library: signals.ui_component_library || template.stack?.ui?.component_library || 'replace-me',
        ...(signals.ui_runtime ? { runtime: signals.ui_runtime, runtime_version: signals.ui_runtime_version } : {}),
      },
      testing: {
        unit: signals.unit_test || template.stack?.testing?.unit || 'replace-me',
        e2e: signals.e2e_test || template.stack?.testing?.e2e || 'playwright',
      },
    },
    standards: template.standards || {
      official_docs_required: true,
      accessibility_target: 'wcag_2_2_aa',
      visual_review_required: true,
      refactor_review_required: true,
      education_briefs_required: true,
      custom_code_naming: 'snake_case',
      public_api_naming_exceptions_allowed: true,
    },
    adapters: {
      github: {
        repository: github_repo,
        default_branch: 'main',
        checks_required: true,
      },
      browser_evidence: template.adapters?.browser_evidence || {
        capture_root: 'docs/delivery/machine/evidence',
        desktop_required: true,
        mobile_required: true,
      },
      approval_files: template.adapters?.approval_files || {
        root_path: 'docs/delivery/machine/approvals',
        client_signoff_required: true,
      },
      external_feedback: {
        provider: signals.framework === 'laravel' ? 'github_issues' : (template.adapters?.external_feedback?.provider || 'linear'),
        project_ref: github_repo,
      },
      frameio: frameio_enabled
        ? default_frameio_adapter_block({ enabled: true })
        : disabled_frameio_adapter_block(),
    },
  };

  return apply_stack_template(config, detect_stack_kind(project_root));
}

export function scaffold_from_detect(project_root, { dry_run = false } = {}) {
  const config_path = path.join(project_root, 'delivery.config.yaml');
  if (exists(config_path)) {
    return { skipped: true, reason: 'delivery.config.yaml already exists' };
  }
  const project_name = path.basename(project_root);
  const github_repo = github_repository(project_root, project_name);
  const config = build_delivery_config({
    project_root,
    project_name,
    github_repo,
    frameio_enabled: false,
  });
  if (!dry_run) write_yaml(config_path, config);
  return { skipped: false, config, detected_stack: config.project?.detected_stack || detect_stack_kind(project_root) };
}

export function scaffold_delivery_config(ctx, { dry_run = false } = {}) {
  if (exists(ctx.config_path)) {
    return { skipped: true, reason: 'delivery.config.yaml already exists' };
  }

  const github_repo = github_repository(ctx.project_root, ctx.project_name);
  const frameio_enabled = ctx.options.frameio_enabled ?? true;
  const config = build_delivery_config({
    project_root: ctx.project_root,
    project_name: ctx.project_name,
    github_repo,
    frameio_enabled,
  });

  if (!dry_run) {
    write_yaml(ctx.config_path, config);
  }

  return { skipped: false, config, github_repo };
}

export function merge_frameio_adapter_setting(ctx, frameio_enabled, { dry_run = false } = {}) {
  if (!exists(ctx.config_path)) {
    throw new Error('missing delivery.config.yaml');
  }
  const config = read_yaml(ctx.config_path);
  config.adapters ||= {};
  config.adapters.frameio = frameio_enabled
    ? default_frameio_adapter_block({ enabled: true })
    : disabled_frameio_adapter_block();
  if (!dry_run) write_yaml(ctx.config_path, config);
  return config;
}

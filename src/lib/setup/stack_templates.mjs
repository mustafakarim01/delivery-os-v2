import fs from 'node:fs';
import path from 'node:path';

export const STACK_TEMPLATE_IDS = ['laravel', 'shopify', 'nextjs', 'wordpress', 'static_site', 'generic'];

export function detect_stack_kind(project_root) {
  const pkg_path = path.join(project_root, 'package.json');
  const composer_path = path.join(project_root, 'composer.json');
  const pkg = fs.existsSync(pkg_path)
    ? JSON.parse(fs.readFileSync(pkg_path, 'utf8'))
    : {};
  const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };

  if (fs.existsSync(path.join(project_root, 'config', 'shopify.theme.toml'))
    || fs.existsSync(path.join(project_root, 'shopify.theme.toml'))
    || deps['@shopify/cli']) {
    return 'shopify';
  }

  if (fs.existsSync(path.join(project_root, 'wp-config.php'))
    || fs.existsSync(path.join(project_root, 'wp-config-sample.php'))) {
    return 'wordpress';
  }

  if (deps.next) return 'nextjs';

  if (fs.existsSync(composer_path)) {
    const composer = JSON.parse(fs.readFileSync(composer_path, 'utf8'));
    if (String(composer.name || '').includes('laravel') || fs.existsSync(path.join(project_root, 'artisan'))) {
      return 'laravel';
    }
  }

  if (fs.existsSync(path.join(project_root, 'index.html'))
    && !fs.existsSync(pkg_path)
    && !fs.existsSync(composer_path)) {
    return 'static_site';
  }

  return 'generic';
}

export function stack_template_overrides(stack_kind) {
  const templates = {
    laravel: {
      framework: { name: 'laravel', version: '^13' },
      language: { name: 'php' },
      testing: { unit: 'pest', e2e: 'playwright' },
      external_feedback: { provider: 'github_issues' },
    },
    shopify: {
      framework: { name: 'shopify', version: 'online-store-2.0' },
      language: { name: 'liquid' },
      testing: { unit: 'theme-check', e2e: 'playwright' },
      external_feedback: { provider: 'github_issues' },
    },
    nextjs: {
      framework: { name: 'next', version: '^15' },
      language: { name: 'typescript' },
      testing: { unit: 'vitest', e2e: 'playwright' },
      external_feedback: { provider: 'linear' },
    },
    wordpress: {
      framework: { name: 'wordpress', version: '^6' },
      language: { name: 'php' },
      testing: { unit: 'phpunit', e2e: 'playwright' },
      external_feedback: { provider: 'github_issues' },
    },
    static_site: {
      framework: { name: 'static', version: '1' },
      language: { name: 'html' },
      testing: { unit: 'none', e2e: 'playwright' },
      external_feedback: { provider: 'github_issues' },
    },
    generic: {
      framework: { name: 'generic', version: '1' },
      language: { name: 'typescript' },
      testing: { unit: 'vitest', e2e: 'playwright' },
      external_feedback: { provider: 'linear' },
    },
  };

  return templates[stack_kind] || templates.generic;
}

export function apply_stack_template(config, stack_kind) {
  const overrides = stack_template_overrides(stack_kind);
  config.stack ||= {};
  config.stack.framework = { ...config.stack.framework, ...overrides.framework };
  config.stack.language = { ...config.stack.language, ...overrides.language };
  config.stack.testing = { ...config.stack.testing, ...overrides.testing };
  config.adapters ||= {};
  config.adapters.external_feedback = {
    ...config.adapters.external_feedback,
    ...overrides.external_feedback,
  };
  config.project ||= {};
  config.project.detected_stack = stack_kind;
  return config;
}

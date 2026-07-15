import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { read_yaml, write_yaml } from '../schema/loader.mjs';
import { mkdirp } from '../utils/fs.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

export const DEFAULT_REGISTRY_DIR = path.join(os.homedir(), '.delivery-os');
export const DEFAULT_REGISTRY_PATH = path.join(DEFAULT_REGISTRY_DIR, 'workspaces.yaml');
export const DEFAULT_GITHUB_SCAN_ROOT = path.join(os.homedir(), 'Documents', 'GitHub');
export const GOLDEN_PROJECT_NAME = 'app.byenshvidevareservice';

export function default_registry(toolkit_path = package_root) {
  return {
    version: 1,
    toolkit: {
      path: toolkit_path,
      link_mode: 'file',
    },
    projects: {},
  };
}

export function registry_path(custom_path = null) {
  return custom_path || process.env.DELIVERY_OS_WORKSPACES_PATH || DEFAULT_REGISTRY_PATH;
}

export function load_workspace_registry(custom_path = null) {
  const file_path = registry_path(custom_path);
  if (!fs.existsSync(file_path)) {
    return default_registry();
  }
  const registry = read_yaml(file_path);
  registry.version ||= 1;
  registry.toolkit ||= { path: package_root, link_mode: 'file' };
  registry.projects ||= {};
  return registry;
}

export function save_workspace_registry(registry, custom_path = null) {
  const file_path = registry_path(custom_path);
  mkdirp(path.dirname(file_path));
  write_yaml(file_path, registry);
  return file_path;
}

export function detect_stack_signals(project_root) {
  const composer_path = path.join(project_root, 'composer.json');
  const package_json_path = path.join(project_root, 'package.json');

  if (fs.existsSync(composer_path)) {
    try {
      const composer = JSON.parse(fs.readFileSync(composer_path, 'utf8'));
      if (composer.require?.['laravel/framework']) return 'laravel';
    } catch {
      // ignore
    }
  }

  if (fs.existsSync(path.join(project_root, 'shopify.theme.toml'))
    || fs.existsSync(path.join(project_root, 'config', 'settings_schema.json'))) {
    return 'shopify';
  }

  if (fs.existsSync(path.join(project_root, 'wp-config.php'))
    || fs.existsSync(path.join(project_root, 'wordpress', 'wp-config.php'))) {
    return 'wordpress';
  }

  if (fs.existsSync(package_json_path)) {
    try {
      const pkg = JSON.parse(fs.readFileSync(package_json_path, 'utf8'));
      const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
      if (deps.next || deps.nuxt) return 'node_frontend';
    } catch {
      // ignore
    }
  }

  return 'unknown';
}

export function infer_herd_domain(project_name) {
  return `${project_name}.test`;
}

export function project_entry_from_path(project_path, options = {}) {
  const absolute_path = path.resolve(project_path);
  const name = options.name || path.basename(absolute_path);
  const progress_path = path.join(absolute_path, 'docs', 'delivery', 'progress.yaml');
  const has_progress = fs.existsSync(progress_path);
  const stack = options.stack || detect_stack_signals(absolute_path);

  return {
    path: absolute_path,
    stack,
    herd_domain: options.herd_domain || (stack === 'laravel' || stack === 'wordpress' ? infer_herd_domain(name) : null),
    golden: name === GOLDEN_PROJECT_NAME,
    active: options.active ?? (name === GOLDEN_PROJECT_NAME),
    has_progress,
    discovered_at: new Date().toISOString(),
  };
}

export function discover_github_projects(scan_root = DEFAULT_GITHUB_SCAN_ROOT, options = {}) {
  if (!fs.existsSync(scan_root)) return [];

  const discovered = [];
  for (const entry of fs.readdirSync(scan_root, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const project_path = path.join(scan_root, entry.name);
    const progress_path = path.join(project_path, 'docs', 'delivery', 'progress.yaml');
    if (!fs.existsSync(progress_path)) continue;
    discovered.push(project_entry_from_path(project_path, {
      active: options.activate_all ? true : entry.name === GOLDEN_PROJECT_NAME,
    }));
  }

  return discovered.sort((left, right) => left.path.localeCompare(right.path));
}

export function merge_discovered_projects(registry, discovered_projects, options = {}) {
  const updated = structuredClone(registry);
  for (const project of discovered_projects) {
    const name = path.basename(project.path);
    const existing = updated.projects[name] || {};
    updated.projects[name] = {
      ...existing,
      ...project,
      golden: name === GOLDEN_PROJECT_NAME,
      active: options.activate_all
        ? true
        : (options.preserve_active ? existing.active : project.active),
    };
  }
  return updated;
}

export function register_project(registry, project_path, options = {}) {
  const updated = structuredClone(registry);
  const entry = project_entry_from_path(project_path, options);
  const name = path.basename(entry.path);
  updated.projects[name] = {
    ...(updated.projects[name] || {}),
    ...entry,
    ...options.overrides,
  };
  return { registry: updated, name, entry: updated.projects[name] };
}

export function link_project_package_json(project_root, toolkit_path, link_mode = 'file') {
  const package_json_path = path.join(project_root, 'package.json');
  if (!fs.existsSync(package_json_path)) {
    throw new Error(`missing package.json in ${project_root}`);
  }

  const pkg = JSON.parse(fs.readFileSync(package_json_path, 'utf8'));
  pkg.devDependencies ||= {};
  const dependency_value = link_mode === 'file'
    ? `file:${toolkit_path}`
    : '@delivery-os/toolkit';
  pkg.devDependencies['@delivery-os/toolkit'] = dependency_value;

  const delivery_scripts = {
    delivery: 'node scripts/delivery-os.mjs',
    'delivery:status': 'node scripts/delivery-os.mjs status',
    'delivery:validate': 'node scripts/delivery-os.mjs validate',
    'delivery:doctor': 'node scripts/delivery-os.mjs doctor',
    'delivery:setup': 'node scripts/delivery-os.mjs setup',
    'delivery:legacy-intake': 'node scripts/delivery-os.mjs legacy-intake',
    'delivery:iteration-close': 'node scripts/delivery-os.mjs iteration-close',
    'delivery:sync': 'node scripts/delivery-os.mjs install-plugin',
    'delivery:install-plugin': 'node scripts/delivery-os.mjs install-plugin',
    'delivery:brief': 'node scripts/delivery-os.mjs brief',
    'delivery:brief:all': 'node scripts/delivery-os.mjs brief --all',
    'delivery:interview': 'node scripts/delivery-os.mjs interview start',
    'delivery:approve': 'node scripts/delivery-os.mjs approve',
  };
  pkg.scripts = { ...pkg.scripts, ...delivery_scripts };
  fs.writeFileSync(package_json_path, `${JSON.stringify(pkg, null, 2)}\n`);
  return { package_json_path, dependency_value };
}

export function list_active_projects(registry) {
  return Object.entries(registry.projects || {})
    .filter(([, project]) => project.active)
    .map(([name, project]) => ({ name, ...project }));
}

export function resolve_project(registry, name_or_path) {
  if (!name_or_path) return null;
  const by_name = registry.projects?.[name_or_path];
  if (by_name) return { name: name_or_path, ...by_name };

  const absolute = path.resolve(name_or_path);
  for (const [name, project] of Object.entries(registry.projects || {})) {
    if (path.resolve(project.path) === absolute) return { name, ...project };
  }
  return null;
}

export function get_toolkit_path(registry) {
  return registry.toolkit?.path || package_root;
}

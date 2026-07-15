import fs from 'node:fs';
import path from 'node:path';
import {
  DEFAULT_GITHUB_SCAN_ROOT,
  DEFAULT_REGISTRY_PATH,
  discover_github_projects,
  get_toolkit_path,
  link_project_package_json,
  load_workspace_registry,
  merge_discovered_projects,
  register_project,
  save_workspace_registry,
  list_active_projects,
  resolve_project,
} from './registry.mjs';
import { sync_cursor_assets } from '../sync/sync_cursor.mjs';
import { install_plugin_assets } from '../sync/install_plugin.mjs';
import {
  compute_workspace_router,
  format_workspace_router_markdown,
} from './workspace_router.mjs';

function get_flag(args, flag_name) {
  const index = args.indexOf(flag_name);
  if (index === -1) return null;
  return args[index + 1] || null;
}

export function workspace_discover(args = []) {
  const scan_root = get_flag(args, '--scan-root') || DEFAULT_GITHUB_SCAN_ROOT;
  const activate_all = args.includes('--activate-all');
  const registry = load_workspace_registry();
  const discovered = discover_github_projects(scan_root, { activate_all });
  const updated = merge_discovered_projects(registry, discovered, { activate_all });
  const saved_path = save_workspace_registry(updated);
  console.log(`discovered ${discovered.length} project(s) under ${scan_root}`);
  console.log(`registry saved: ${saved_path}`);
  for (const project of discovered) {
    console.log(`- ${path.basename(project.path)} active=${project.active} golden=${project.golden}`);
  }
}

export function workspace_register(args = []) {
  const project_path = args.find((arg) => !arg.startsWith('--'));
  if (!project_path) throw new Error('usage: delivery-os workspace register <project-path> [--active|--inactive] [--golden]');
  const registry = load_workspace_registry();
  const { registry: updated, name, entry } = register_project(registry, project_path, {
    active: args.includes('--inactive') ? false : (args.includes('--active') ? true : undefined),
    overrides: args.includes('--golden') ? { golden: true, active: true } : {},
  });
  const saved_path = save_workspace_registry(updated);
  console.log(`registered ${name} at ${entry.path}`);
  console.log(`registry saved: ${saved_path}`);
}

export function workspace_link(args = []) {
  const target = args.find((arg) => !arg.startsWith('--'));
  if (!target) throw new Error('usage: delivery-os workspace link <project-name|path>');
  const registry = load_workspace_registry();
  const project = resolve_project(registry, target);
  if (!project) throw new Error(`unknown project in registry: ${target}`);
  const toolkit_path = get_toolkit_path(registry);
  const result = link_project_package_json(project.path, toolkit_path, registry.toolkit?.link_mode || 'file');
  console.log(`linked ${path.basename(project.path)} to ${result.dependency_value}`);
}

export function workspace_sync(args = []) {
  const target = args.find((arg) => !arg.startsWith('--'));
  if (!target) throw new Error('usage: delivery-os workspace sync <project-name|path>');
  const registry = load_workspace_registry();
  const project = resolve_project(registry, target);
  if (!project) throw new Error(`unknown project in registry: ${target}`);
  const dry_run = args.includes('--dry-run');
  const install_enforcement = args.includes('--install-enforcement');
  const pre_commit = args.includes('--pre-commit');
  const use_plugin = !args.includes('--legacy-sync');

  if (use_plugin) {
    const result = install_plugin_assets(project.path, {
      dry_run,
      install_enforcement,
      pre_commit,
      herd_domain: project.herd_domain || null,
      stack: project.stack || null,
    });
    console.log(JSON.stringify(result, null, 2));
    return;
  }

  const result = sync_cursor_assets(project.path, { dry_run, install_enforcement, pre_commit });
  console.log(JSON.stringify(result, null, 2));
}

export function workspace_link_all(args = []) {
  const registry = load_workspace_registry();
  const active_projects = list_active_projects(registry);
  for (const project of active_projects) {
    const result = link_project_package_json(project.path, get_toolkit_path(registry), registry.toolkit?.link_mode || 'file');
    console.log(`linked ${project.name} -> ${result.dependency_value}`);
  }
}

export function workspace_sync_all(args = []) {
  const registry = load_workspace_registry();
  const active_projects = list_active_projects(registry);
  for (const project of active_projects) {
    console.log(`\n=== syncing ${project.name} ===`);
    workspace_sync([project.name, ...args.filter((arg) => arg.startsWith('--'))]);
  }
}

export function workspace_router(args = []) {
  const as_json = args.includes('--json');
  const quiet = args.includes('--quiet');
  const include_inactive = args.includes('--include-inactive');
  if (!args.includes('--all') && !include_inactive) {
    throw new Error('usage: delivery-os workspace router --all [--json] [--quiet] [--include-inactive]');
  }

  const registry = load_workspace_registry();
  const workspace_router_result = compute_workspace_router({
    registry,
    active_only: !include_inactive,
  });

  if (as_json) {
    console.log(JSON.stringify(workspace_router_result, null, 2));
    return;
  }
  if (quiet) {
    for (const entry of workspace_router_result.summary.priority_queue) {
      console.log(`${entry.name}\t${entry.phase_id || 'none'}\t${entry.blocker_count}\t${entry.next_step}`);
    }
    return;
  }
  console.log(format_workspace_router_markdown(workspace_router_result));
}

export function workspace_status() {
  const registry = load_workspace_registry();
  console.log(`registry: ${DEFAULT_REGISTRY_PATH}`);
  console.log(`toolkit: ${get_toolkit_path(registry)}`);
  const projects = Object.entries(registry.projects || {});
  console.log(`projects: ${projects.length}`);
  for (const [name, project] of projects) {
    console.log(`- ${name} active=${project.active} golden=${project.golden} stack=${project.stack} path=${project.path}`);
  }
}

export function ensure_default_registry() {
  const registry_file = DEFAULT_REGISTRY_PATH;
  let registry = load_workspace_registry();
  const golden_path = path.join(DEFAULT_GITHUB_SCAN_ROOT, 'app.byenshvidevareservice');
  if (fs.existsSync(golden_path)) {
    const registered = register_project(registry, golden_path, { active: true, golden: true });
    registry = registered.registry;
  }
  const discovered = discover_github_projects(DEFAULT_GITHUB_SCAN_ROOT, { activate_all: false });
  registry = merge_discovered_projects(registry, discovered, { preserve_active: true });
  save_workspace_registry(registry);
  return registry;
}

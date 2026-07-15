import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { mkdirp } from '../utils/fs.mjs';
import { DELIVERY_OS_VERSION } from '../governance/phases.mjs';
import {
  install_cli_script,
  is_managed_file,
} from './sync_cursor.mjs';
import {
  install_repo_enforcement,
  preflight_install_enforcement,
} from './install_enforcement.mjs';
import { with_managed_header } from './managed_header.mjs';
import { exists } from '../utils/fs.mjs';
import { read_yaml } from '../schema/loader.mjs';
import { is_frameio_enabled } from '../adapters/frameio.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const plugin_root = path.join(package_root, 'packages', 'delivery-os-plugin');

function sha256_file(file_path) {
  return crypto.createHash('sha256').update(fs.readFileSync(file_path)).digest('hex');
}

function list_files_recursive(source_dir, prefix = '') {
  const files = [];
  if (!fs.existsSync(source_dir)) return files;
  for (const entry of fs.readdirSync(source_dir, { withFileTypes: true })) {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    const absolute = path.join(source_dir, entry.name);
    if (entry.isDirectory()) files.push(...list_files_recursive(absolute, relative));
    else files.push({ relative, absolute, hash: sha256_file(absolute) });
  }
  return files;
}

export function plugin_source_root() {
  return plugin_root;
}

export function build_plugin_manifest() {
  const skills = list_files_recursive(path.join(plugin_root, 'skills')).map((file) => ({ kind: 'skill', ...file }));
  const agents = list_files_recursive(path.join(plugin_root, 'agents')).map((file) => ({ kind: 'agent', ...file }));
  const rules = list_files_recursive(path.join(plugin_root, 'rules')).map((file) => ({ kind: 'rule', ...file }));
  const hooks = list_files_recursive(path.join(plugin_root, 'hooks')).map((file) => ({ kind: 'hook', ...file }));
  const prompt_cards = list_files_recursive(path.join(package_root, 'packages', 'templates', 'prompt-cards'))
    .map((file) => ({ kind: 'prompt_card', ...file }));
  const plugin_manifest = path.join(plugin_root, '.cursor-plugin', 'plugin.json');
  const files = [...skills, ...agents, ...rules, ...hooks, ...prompt_cards];
  if (fs.existsSync(plugin_manifest)) {
    files.push({
      kind: 'plugin_manifest',
      relative: '.cursor-plugin/plugin.json',
      absolute: plugin_manifest,
      hash: sha256_file(plugin_manifest),
    });
  }
  return {
    version: DELIVERY_OS_VERSION,
    generated_at: new Date().toISOString(),
    plugin_name: 'delivery-os',
    files,
  };
}

function target_path_for_plugin_file(project_root, file) {
  if (file.kind === 'skill') return path.join(project_root, '.cursor', 'skills', file.relative);
  if (file.kind === 'agent') return path.join(project_root, '.cursor', 'agents', file.relative);
  if (file.kind === 'rule') return path.join(project_root, '.cursor', 'rules', file.relative);
  if (file.kind === 'hook') {
    if (file.relative === 'hooks.json') {
      return path.join(project_root, '.cursor', 'hooks.json');
    }
    return path.join(project_root, '.cursor', 'hooks', file.relative);
  }
  if (file.kind === 'prompt_card') return path.join(project_root, '.cursor', 'prompt-cards', file.relative);
  if (file.kind === 'plugin_manifest') return path.join(project_root, '.cursor-plugin', 'plugin.json');
  throw new Error(`unsupported plugin file kind ${file.kind}`);
}

function copy_plugin_file(source_path, target_path, dry_run) {
  let content = fs.readFileSync(source_path, 'utf8');
  if (/\.(md|mdc|mjs|js|sh)$/i.test(target_path)) {
    content = with_managed_header(content, DELIVERY_OS_VERSION, target_path);
  }
  if (!dry_run) {
    mkdirp(path.dirname(target_path));
    fs.writeFileSync(target_path, content);
    if (/\.(mjs|js|sh)$/i.test(target_path)) {
      try {
        fs.chmodSync(target_path, 0o755);
      } catch {
        // ignore chmod failures on unsupported platforms
      }
    }
  }
  return { action: dry_run ? 'write' : 'write', target_path };
}

function build_mcp_config({ herd_domain = null, stack = null, frameio_enabled = true } = {}) {
  const config = {
    mcpServers: {},
    _delivery_os_notes: {
      browser_mcp: 'cursor-ide-browser — enable in Cursor Settings > MCP (user-global or project)',
      herd_mcp: 'user-herd — Laravel Herd MCP for local .test site metadata',
      herd_site_url: herd_domain ? `https://${herd_domain}` : 'https://__HERD_DOMAIN__',
    },
  };
  if (frameio_enabled) {
    config.mcpServers.frameio = {
      url: 'https://next.developer.frame.io/_mcp/server',
    };
  } else {
    config._delivery_os_notes.frameio_mcp = 'Frame.io adapter disabled in delivery.config.yaml — use repo-native review policy; do not add Frame.io MCP.';
  }
  if (stack === 'shopify') {
    config._delivery_os_notes.shopify_mcp = 'user-shopify-dev-mcp — enable in Cursor Settings > MCP for Theme Check and theme dev';
    config._delivery_os_notes.shopify_theme_check = 'Run node .cursor/skills/delivery-implementation/scripts/run_theme_check.mjs in theme directory';
  }
  return config;
}

function render_mcp_template(project_root, options = {}) {
  const config = build_mcp_config({
    herd_domain: options.herd_domain || null,
    stack: options.stack || null,
    frameio_enabled: options.frameio_enabled !== false,
  });
  const target_path = path.join(project_root, '.cursor', 'mcp.json');
  return { content: `${JSON.stringify(config, null, 2)}\n`, target_path };
}

function resolve_frameio_enabled_for_project(project_root, options = {}) {
  if (options.frameio_enabled === true || options.frameio_enabled === false) {
    return options.frameio_enabled;
  }
  const config_path = path.join(project_root, 'delivery.config.yaml');
  if (!exists(config_path)) return true;
  return is_frameio_enabled(read_yaml(config_path));
}

function prune_stale_plugin_files(project_root, manifest, dry_run) {
  const actions = [];
  for (const [target_kind, manifest_kind] of [
    ['skills', 'skill'],
    ['agents', 'agent'],
    ['rules', 'rule'],
    ['prompt-cards', 'prompt_card'],
  ]) {
    const target_root = path.join(project_root, '.cursor', target_kind);
    if (!fs.existsSync(target_root)) continue;
    const managed_targets = new Set(
      manifest.files
        .filter((file) => file.kind === manifest_kind)
        .map((file) => path.join(target_root, file.relative)),
    );
    for (const entry of list_files_recursive(target_root)) {
      const absolute = entry.absolute;
      if (!managed_targets.has(absolute) && is_managed_file(absolute)) {
        actions.push({ action: dry_run ? 'prune' : 'delete', target_path: absolute });
        if (!dry_run) fs.unlinkSync(absolute);
      }
    }
  }
  return actions;
}

export { build_mcp_config };

export function install_plugin_assets(project_root, options = {}) {
  const dry_run = Boolean(options.dry_run);
  const install_enforcement = Boolean(options.install_enforcement);
  const pre_commit = Boolean(options.pre_commit);
  const prune = Boolean(options.prune);
  const herd_domain = options.herd_domain || null;
  const stack = options.stack || null;

  if (install_enforcement) {
    preflight_install_enforcement(project_root, {
      pre_commit,
      ci_mode: options.ci_mode,
      gitignore_mode: options.gitignore_mode,
    });
  }

  const manifest = build_plugin_manifest();
  const actions = [];

  for (const file of manifest.files) {
    const target_path = target_path_for_plugin_file(project_root, file);
    actions.push(copy_plugin_file(file.absolute, target_path, dry_run));
  }

  const rendered_mcp = render_mcp_template(project_root, {
    herd_domain,
    stack,
    frameio_enabled: resolve_frameio_enabled_for_project(project_root, options),
  });
  if (!dry_run) {
    mkdirp(path.dirname(rendered_mcp.target_path));
    fs.writeFileSync(rendered_mcp.target_path, rendered_mcp.content);
  }
  actions.push({ action: dry_run ? 'write' : 'write', target_path: rendered_mcp.target_path });

  const manifest_path = path.join(project_root, '.cursor', 'delivery-os-plugin-manifest.json');
  if (!dry_run) {
    mkdirp(path.dirname(manifest_path));
    fs.writeFileSync(manifest_path, JSON.stringify(manifest, null, 2));
  }

  const legacy_manifest_path = path.join(project_root, '.cursor', 'delivery-os-manifest.json');
  if (!dry_run) {
    fs.writeFileSync(legacy_manifest_path, JSON.stringify({
      version: manifest.version,
      generated_at: manifest.generated_at,
      plugin_name: manifest.plugin_name,
      source: 'delivery-os-plugin',
      file_count: manifest.files.length,
    }, null, 2));
  }

  if (prune) {
    actions.push(...prune_stale_plugin_files(project_root, manifest, dry_run));
  }

  const cli_action = install_cli_script(project_root, { dry_run, backup: !dry_run });
  actions.push(cli_action);

  let enforcement_result = null;
  if (install_enforcement) {
    enforcement_result = install_repo_enforcement(project_root, {
      dry_run,
      pre_commit,
      ci_mode: options.ci_mode,
      gitignore_mode: options.gitignore_mode,
    });
    actions.push(...enforcement_result.actions);
  }

  return {
    dry_run,
    plugin_root,
    manifest_path,
    actions,
    synced_at: new Date().toISOString(),
    skills_target: path.join(project_root, '.cursor', 'skills'),
    agents_target: path.join(project_root, '.cursor', 'agents'),
    rules_target: path.join(project_root, '.cursor', 'rules'),
    prompt_cards_target: path.join(project_root, '.cursor', 'prompt-cards'),
    cli_target: cli_action.cli_target,
    enforcement: enforcement_result,
  };
}

export function ensure_plugin_scaffold() {
  const required_paths = [
    path.join(plugin_root, '.cursor-plugin', 'plugin.json'),
    path.join(plugin_root, 'mcp.json'),
    path.join(plugin_root, 'README.md'),
  ];
  return required_paths.every((file_path) => fs.existsSync(file_path));
}

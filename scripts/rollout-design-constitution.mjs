#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  workspace_discover,
  workspace_link_all,
  workspace_sync_all,
} from '../src/lib/workspace/commands.mjs';
import {
  ensure_constitution_config,
  load_progress_document,
  project_needs_constitution_gate,
  read_project_config,
  scaffold_constitution_artifacts,
  scaffold_delivery_config_if_missing,
} from '../src/lib/governance/constitution_rollout.mjs';
import { detect_layout_from_disk } from '../src/lib/governance/delivery_layout.mjs';
import { assess_design_constitution_gate } from '../src/lib/governance/design_constitution.mjs';
import { load_workspace_registry, list_active_projects } from '../src/lib/workspace/registry.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cli_path = path.join(package_root, 'src/cli/delivery-os.mjs');

function run_cli(cwd, args) {
  return execFileSync('node', [cli_path, ...args], { cwd, encoding: 'utf8' }).trim();
}

function parse_args(argv) {
  return {
    dry_run: argv.includes('--dry-run'),
    scan_root: argv.includes('--scan-root')
      ? argv[argv.indexOf('--scan-root') + 1]
      : path.join(process.env.HOME || '', 'Documents', 'GitHub'),
    scaffold_gate_projects: !argv.includes('--skip-scaffold'),
    skip_plugin: argv.includes('--skip-plugin'),
    skip_interview: argv.includes('--skip-interview'),
  };
}

function main() {
  const options = parse_args(process.argv.slice(2));
  const discover_args = ['--scan-root', options.scan_root, '--activate-all'];
  if (options.dry_run) discover_args.push('--dry-run');

  console.log('=== Design Constitution rollout ===');
  workspace_discover(discover_args.filter((arg) => arg !== '--dry-run'));
  workspace_link_all([]);

  if (!options.skip_plugin) {
    const sync_args = options.dry_run ? ['--dry-run'] : [];
    workspace_sync_all(sync_args);
  }

  const registry = load_workspace_registry();
  const projects = list_active_projects(registry);
  const summary = {
    projects: projects.length,
    interview_seeded: 0,
    config_created: 0,
    config_updated: 0,
    scaffolded: 0,
    gate_active: 0,
    gate_pass: 0,
    gate_fail: 0,
    failures: [],
  };

  for (const project of projects) {
    const project_path = project.path;

    const scaffold_config = scaffold_delivery_config_if_missing(project_path, { dry_run: options.dry_run });
    if (scaffold_config.created) summary.config_created += 1;

    const { config } = read_project_config(project_path);
    if (!config) {
      summary.failures.push(`${project.name}: missing delivery.config.yaml`);
      continue;
    }

    const config_result = ensure_constitution_config(project_path, { dry_run: options.dry_run });
    if (config_result.changed) summary.config_updated += 1;

    if (!options.skip_interview) {
      try {
        if (!options.dry_run) {
          const output = run_cli(project_path, ['interview', 'seed', '--domain', 'design_constitution']);
          if (/seeded \d+ question/.test(output)) summary.interview_seeded += 1;
        }
      } catch (error) {
        summary.failures.push(`${project.name}: interview seed failed — ${error.message}`);
      }
    }

    const layout = detect_layout_from_disk(project_path, config);
    const progress = load_progress_document(project_path, layout);

    if (options.scaffold_gate_projects && progress && project_needs_constitution_gate(progress)) {
      const scaffold_result = scaffold_constitution_artifacts(project_path, {
        dry_run: options.dry_run,
        layout,
        config,
      });
      if (scaffold_result.created.length) summary.scaffolded += 1;

      if (!options.dry_run) {
        const gate = assess_design_constitution_gate(progress, project_path, {
          layout,
          config,
        });
        summary.gate_active += 1;
        if (gate.valid) summary.gate_pass += 1;
        else {
          summary.gate_fail += 1;
          summary.failures.push(`${project.name}: ${gate.errors.join('; ')}`);
        }
      }
    }
  }

  console.log('\n=== Rollout summary ===');
  console.log(JSON.stringify(summary, null, 2));

  if (summary.failures.length && !options.dry_run) {
    const hard_failures = summary.failures.filter((message) => !/gate|red-team|interview domain|screen spec|missing docs/.test(message));
    if (hard_failures.length) {
      process.exit(1);
    }
  }
}

main();

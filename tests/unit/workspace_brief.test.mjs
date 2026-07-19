import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  default_registry,
  discover_github_projects,
  infer_herd_domain,
  link_project_package_json,
  merge_discovered_projects,
  register_project,
} from '../../src/lib/workspace/registry.mjs';
import { compute_delivery_brief } from '../../src/lib/brief/compute_brief.mjs';
import { diagnose_frameio_config } from '../../src/lib/setup/frameio_doctor.mjs';
import { read_yaml, validate_document } from '../../src/lib/schema/loader.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

test('workspace registry registers project with herd domain', () => {
  const registry = default_registry(package_root);
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-registry-'));
  const { registry: updated, name } = register_project(registry, temp_dir, { active: true });
  assert.equal(name, path.basename(temp_dir));
  assert.equal(updated.projects[name].active, true);
  assert.equal(infer_herd_domain(name), `${name}.test`);
});

test('workspace link writes file dependency to package.json', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-link-'));
  const package_json_path = path.join(temp_dir, 'package.json');
  fs.writeFileSync(package_json_path, JSON.stringify({ name: 'test-project' }, null, 2));
  const result = link_project_package_json(temp_dir, package_root, 'file');
  assert.match(result.dependency_value, /^file:/);
  const pkg = JSON.parse(fs.readFileSync(package_json_path, 'utf8'));
  assert.ok(pkg.devDependencies['@delivery-os/toolkit']);
  assert.ok(pkg.scripts['delivery:brief']);
  assert.ok(pkg.scripts['delivery:brief:all']);
});

test('compute_delivery_brief returns structured phase and work plan', () => {
  const golden = path.join(os.homedir(), 'Documents', 'GitHub', 'app.byenshvidevareservice');
  if (!fs.existsSync(path.join(golden, 'docs', 'delivery', 'progress.yaml'))) {
    return;
  }
  let progress;
  try {
    progress = read_yaml(path.join(golden, 'docs', 'delivery', 'progress.yaml'));
  } catch {
    return;
  }
  const config = fs.existsSync(path.join(golden, 'delivery.config.yaml'))
    ? read_yaml(path.join(golden, 'delivery.config.yaml'))
    : null;
  const registry = fs.existsSync(path.join(golden, 'docs', 'delivery', 'registry.yaml'))
    ? read_yaml(path.join(golden, 'docs', 'delivery', 'registry.yaml'))
    : null;
  const brief = compute_delivery_brief({
    project_root: golden,
    progress,
    config,
    registry,
    project_name: 'app.byenshvidevareservice',
    frameio_doctor: diagnose_frameio_config(golden, config),
    legacy_map_exists: false,
    legacy_needs_classification: false,
  });
  assert.ok(brief.phase?.id);
  assert.ok(Array.isArray(brief.work_plan));
  assert.ok(brief.work_plan.length > 0);
  assert.ok(brief.delegation?.contract_hash);
  assert.ok(Array.isArray(brief.mcp_actions));
  if (brief.design_rationale?.gate_active) {
    assert.ok(['ok', 'needs_sync', 'invalid'].includes(brief.design_rationale.status));
  }
});

test('compute_delivery_brief output validates against brief.schema.json', () => {
  const golden = path.join(os.homedir(), 'Documents', 'GitHub', 'app.byenshvidevareservice');
  if (!fs.existsSync(path.join(golden, 'docs', 'delivery', 'progress.yaml'))) {
    return;
  }
  let progress;
  try {
    progress = read_yaml(path.join(golden, 'docs', 'delivery', 'progress.yaml'));
  } catch {
    return;
  }
  const config = fs.existsSync(path.join(golden, 'delivery.config.yaml'))
    ? read_yaml(path.join(golden, 'delivery.config.yaml'))
    : null;
  const registry = fs.existsSync(path.join(golden, 'docs', 'delivery', 'registry.yaml'))
    ? read_yaml(path.join(golden, 'docs', 'delivery', 'registry.yaml'))
    : null;
  const brief = compute_delivery_brief({
    project_root: golden,
    progress,
    config,
    registry,
    project_name: 'app.byenshvidevareservice',
    frameio_doctor: diagnose_frameio_config(golden, config),
    legacy_map_exists: false,
    legacy_needs_classification: false,
  });
  const result = validate_document('brief.schema.json', brief);
  assert.equal(result.valid, true, result.errors.join('; '));
});

test('frameio doctor detects project_id drift', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-frameio-'));
  fs.writeFileSync(path.join(temp_dir, 'delivery.config.yaml'), `adapters:
  frameio:
    enabled: true
    account_id: account-a
    project_id: project-config
`);
  fs.writeFileSync(path.join(temp_dir, '.frameio-upload.local.json'), JSON.stringify({
    account_id: 'account-a',
    parent_folder_id: 'folder-1',
    project_view_id: 'project-view',
  }, null, 2));
  const config = read_yaml(path.join(temp_dir, 'delivery.config.yaml'));
  const result = diagnose_frameio_config(temp_dir, config);
  assert.equal(result.valid, false);
  assert.match(result.errors.join('\n'), /project_id drift/);
});

test('discover github projects finds progress.yaml repos when scan root exists', () => {
  const scan_root = path.join(os.homedir(), 'Documents', 'GitHub');
  if (!fs.existsSync(scan_root)) return;
  const discovered = discover_github_projects(scan_root, { activate_all: false });
  assert.ok(discovered.length > 0);
  const merged = merge_discovered_projects(default_registry(package_root), discovered);
  assert.ok(Object.keys(merged.projects).length > 0);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { detect_setup_mode, detect_setup_status } from '../../src/lib/setup/detect.mjs';
import {
  resolve_parent_folder_id,
  seed_frameio_local_cache,
  validate_frameio_local_cache,
} from '../../src/lib/setup/frameio_local.mjs';
import { write_yaml } from '../../src/lib/schema/loader.mjs';

test('detect_setup_mode returns greenfield when progress is missing', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-setup-'));
  const progress_path = path.join(temp_dir, 'docs', 'delivery', 'progress.yaml');
  assert.equal(detect_setup_mode({ project_root: temp_dir, progress_path }), 'greenfield');
});

test('detect_setup_mode returns migrate for v1 progress', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-setup-'));
  const delivery_dir = path.join(temp_dir, 'docs', 'delivery');
  fs.mkdirSync(delivery_dir, { recursive: true });
  const progress_path = path.join(delivery_dir, 'progress.yaml');
  write_yaml(progress_path, { version: 1, project: { current_phase: '00_project_setup' }, phases: {} });
  assert.equal(detect_setup_mode({ project_root: temp_dir, progress_path }), 'migrate');
});

test('frameio local cache validation fails when interview hierarchy is missing', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-setup-'));
  seed_frameio_local_cache(temp_dir, 'demo-repo');
  const result = validate_frameio_local_cache(temp_dir, { frameio_enabled: true });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /interview|parent_folder_id/.test(error)));
});

test('resolve_parent_folder_id prefers explicit value', () => {
  const resolved = resolve_parent_folder_id('app.a-brain', { parent_folder_id: 'cache-id' }, 'explicit-id');
  assert.equal(resolved, 'explicit-id');
});

test('detect_setup_status reports missing setup steps', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-setup-'));
  const status = detect_setup_status({
    project_root: temp_dir,
    progress_path: path.join(temp_dir, 'docs', 'delivery', 'progress.yaml'),
    registry_path: path.join(temp_dir, 'docs', 'delivery', 'registry.yaml'),
    legacy_map_path: path.join(temp_dir, 'docs', 'delivery', 'legacy-source-map.yaml'),
    config_path: path.join(temp_dir, 'delivery.config.yaml'),
    manifest_path: path.join(temp_dir, '.cursor', 'delivery-os-manifest.json'),
  });
  assert.equal(status.setup_complete, false);
  assert.ok(status.missing_steps.includes('init'));
  assert.ok(status.missing_steps.includes('scaffold_config'));
});

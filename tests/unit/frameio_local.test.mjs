import test from 'node:test';
import assert from 'node:assert/strict';

import {
  PROGRAMMERING_FOLDER_NAME,
  format_hierarchy_path,
  is_frameio_interview_complete,
  normalize_folder_hierarchy,
  resolve_parent_folder_id,
  validate_frameio_local_cache,
  write_frameio_interview_cache,
} from '../../src/lib/setup/frameio_local.mjs';
import {
  resolve_default_application_name,
  resolve_default_client_name,
} from '../../src/lib/setup/frameio_interview.mjs';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

function build_complete_hierarchy(overrides = {}) {
  return {
    client_folder_id: 'client-folder-id',
    client_folder_name: 'Gasmanden',
    programmering_folder_id: 'programmering-folder-id',
    programmering_folder_name: PROGRAMMERING_FOLDER_NAME,
    application_folder_id: 'application-folder-id',
    application_folder_name: 'app.gasmanden',
    ...overrides,
  };
}

test('resolve_default_client_name prefers human project name over repo slug', () => {
  assert.equal(
    resolve_default_client_name({ repo_name: 'app.gasmanden', project_name: 'Gasmanden' }),
    'Gasmanden',
  );
  assert.equal(
    resolve_default_client_name({ repo_name: 'app.gasmanden', project_name: 'app.gasmanden' }),
    'gasmanden',
  );
});

test('resolve_default_application_name uses repo basename', () => {
  assert.equal(
    resolve_default_application_name({ repo_name: 'app.gasmanden' }),
    'app.gasmanden',
  );
});

test('write_frameio_interview_cache aliases parent_folder_id to application leaf folder', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-frameio-local-'));
  const hierarchy = build_complete_hierarchy();

  const { cache } = write_frameio_interview_cache(temp_dir, {
    hierarchy,
    actor: 'product_owner',
  });

  assert.equal(cache.parent_folder_id, hierarchy.application_folder_id);
  assert.equal(cache.upload_folder_id, hierarchy.application_folder_id);
  assert.equal(cache.folder_hierarchy.project_folder_id, hierarchy.application_folder_id);
  assert.equal(is_frameio_interview_complete(cache), true);
});

test('normalize_folder_hierarchy maps legacy project_folder keys to application_folder', () => {
  const normalized = normalize_folder_hierarchy({
    client_folder_name: 'Gasmanden',
    programmering_folder_name: PROGRAMMERING_FOLDER_NAME,
    project_folder_id: 'leaf-id',
    project_folder_name: 'app.gasmanden',
  });

  assert.equal(normalized.application_folder_id, 'leaf-id');
  assert.equal(normalized.application_folder_name, 'app.gasmanden');
});

test('validate_frameio_local_cache rejects legacy parent_folder_id-only cache', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-frameio-legacy-'));
  fs.writeFileSync(
    path.join(temp_dir, '.frameio-upload.local.json'),
    `${JSON.stringify({
      parent_folder_id: '63235462-e623-4362-81df-325a34dd4538',
      project_label: 'app.gasmanden',
    }, null, 2)}\n`,
  );

  const result = validate_frameio_local_cache(temp_dir, { frameio_enabled: true });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /frameio interview/.test(error)));
});

test('resolve_parent_folder_id prefers upload_folder_id over legacy parent_folder_id', () => {
  const resolved = resolve_parent_folder_id('app.gasmanden', {
    parent_folder_id: 'legacy-id',
    upload_folder_id: 'leaf-id',
  });
  assert.equal(resolved, 'leaf-id');
});

test('format_hierarchy_path renders client / programmering / application path', () => {
  const rendered = format_hierarchy_path(build_complete_hierarchy());
  assert.equal(rendered, 'Gasmanden / 5. Programmering / app.gasmanden');
});

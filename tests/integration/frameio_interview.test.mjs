import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import {
  PROGRAMMERING_FOLDER_NAME,
  validate_frameio_local_cache,
  write_frameio_interview_cache,
} from '../../src/lib/setup/frameio_local.mjs';

test('confirmed interview cache passes validation with application folder leaf', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-frameio-interview-'));
  write_frameio_interview_cache(temp_dir, {
    hierarchy: {
      client_folder_id: 'client-1',
      client_folder_name: 'Client X',
      programmering_folder_id: 'prog-1',
      programmering_folder_name: PROGRAMMERING_FOLDER_NAME,
      application_folder_id: 'application-1',
      application_folder_name: 'app.client-x',
    },
    actor: 'product_owner',
  });

  const validation = validate_frameio_local_cache(temp_dir, { frameio_enabled: true });
  assert.equal(validation.valid, true);

  const cache = JSON.parse(fs.readFileSync(path.join(temp_dir, '.frameio-upload.local.json'), 'utf8'));
  assert.equal(cache.upload_folder_id, 'application-1');
  assert.equal(cache.parent_folder_id, 'application-1');
  assert.equal(cache.folder_hierarchy.application_folder_name, 'app.client-x');
});

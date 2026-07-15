import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import {
  diagnose_frameio_config,
  FRAMEIO_SHARED_PROJECT_ROOT_FOLDER_ID,
} from '../../src/lib/setup/frameio_doctor.mjs';
import {
  PROGRAMMERING_FOLDER_NAME,
  write_frameio_interview_cache,
} from '../../src/lib/setup/frameio_local.mjs';
import { read_yaml, write_yaml } from '../../src/lib/schema/loader.mjs';

function seed_frameio_project(temp_dir, cache) {
  write_yaml(path.join(temp_dir, 'delivery.config.yaml'), {
    adapters: {
      frameio: {
        enabled: true,
        account_id: '3ee35dcc-5372-4c23-ab1c-06b7a6fb4095',
        project_id: '4cd475c0-dd06-448c-b3d2-1bb73c559e88',
      },
    },
  });
  fs.writeFileSync(
    path.join(temp_dir, '.frameio-upload.local.json'),
    `${JSON.stringify(cache, null, 2)}\n`,
  );
}

test('frameio doctor errors when parent_folder_id is a-round project root', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-frameio-root-'));
  seed_frameio_project(temp_dir, {
    account_id: '3ee35dcc-5372-4c23-ab1c-06b7a6fb4095',
    parent_folder_id: FRAMEIO_SHARED_PROJECT_ROOT_FOLDER_ID,
    project_label: 'app.gasmanden',
  });

  const config = read_yaml(path.join(temp_dir, 'delivery.config.yaml'));
  const result = diagnose_frameio_config(temp_dir, config, { project_name: 'app.gasmanden' });

  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /a-round project root|interview/.test(error)));
});

test('frameio doctor accepts confirmed hierarchy cache', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-frameio-gasmanden-'));
  write_yaml(path.join(temp_dir, 'delivery.config.yaml'), {
    adapters: {
      frameio: {
        enabled: true,
        account_id: '3ee35dcc-5372-4c23-ab1c-06b7a6fb4095',
        project_id: '4cd475c0-dd06-448c-b3d2-1bb73c559e88',
      },
    },
  });
  write_frameio_interview_cache(temp_dir, {
    hierarchy: {
      client_folder_id: 'client-folder-id',
      client_folder_name: 'Gasmanden',
      programmering_folder_id: 'programmering-folder-id',
      programmering_folder_name: PROGRAMMERING_FOLDER_NAME,
      application_folder_id: '63235462-e623-4362-81df-325a34dd4538',
      application_folder_name: 'app.gasmanden',
    },
    project_label: 'app.gasmanden',
    actor: 'product_owner',
  });

  const config = read_yaml(path.join(temp_dir, 'delivery.config.yaml'));
  const result = diagnose_frameio_config(temp_dir, config, { project_name: 'app.gasmanden' });

  assert.equal(result.valid, true);
  assert.equal(result.details.hierarchy_path, 'Gasmanden / 5. Programmering / app.gasmanden');
});

test('frameio doctor rejects incomplete hierarchy', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-frameio-incomplete-'));
  seed_frameio_project(temp_dir, {
    parent_folder_id: '63235462-e623-4362-81df-325a34dd4538',
    project_label: 'app.gasmanden',
  });

  const config = read_yaml(path.join(temp_dir, 'delivery.config.yaml'));
  const result = diagnose_frameio_config(temp_dir, config, { project_name: 'app.gasmanden' });

  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /interview/.test(error)));
});

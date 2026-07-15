#!/usr/bin/env node
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const push_script = path.join(
  package_root,
  'packages/delivery-os-plugin/skills/delivery-approval/scripts/push_frameio_package.mjs',
);

function link_toolkit(project_root) {
  const toolkit_link = path.join(project_root, 'node_modules', '@delivery-os', 'toolkit');
  fs.mkdirSync(path.dirname(toolkit_link), { recursive: true });
  fs.symlinkSync(package_root, toolkit_link, 'dir');
}

test('push_frameio_package aborts upload when pre-upload-check fails', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-push-preflight-'));
  link_toolkit(temp_dir);

  const reconciliation_path = 'docs/delivery/evidence/frameio-comment-reconciliation/test.yaml';
  const comment_id = 'thread-push-preflight';
  fs.mkdirSync(path.join(temp_dir, path.dirname(reconciliation_path)), { recursive: true });
  fs.mkdirSync(path.join(temp_dir, 'scripts'), { recursive: true });
  fs.writeFileSync(path.join(temp_dir, reconciliation_path), `comments:
  - frameio_comment_id: ${comment_id}
    asset_type: recording
    processing_status: implemented
    triage_confirmed: true
    expected_output: Visible copy updated
    implementation_evidence:
      - resources/js/pages/leads/Create.vue
`);
  fs.writeFileSync(path.join(temp_dir, 'scripts', 'upload-frameio-package.mjs'), `import fs from 'node:fs';
fs.writeFileSync('upload-ran.marker', 'yes');
`);

  const result = spawnSync('node', [
    push_script,
    '--reconciliation',
    reconciliation_path,
  ], {
    cwd: temp_dir,
    encoding: 'utf8',
  });

  assert.notEqual(result.status, 0);
  assert.equal(fs.existsSync(path.join(temp_dir, 'upload-ran.marker')), false);
});

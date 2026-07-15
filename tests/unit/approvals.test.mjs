import test from 'node:test';
import assert from 'node:assert/strict';
import { revalidate_approval_hashes, create_approval_record } from '../../src/lib/governance/approvals.mjs';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

test('revalidate_approval_hashes detects stale artifact content', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-hash-'));
  const artifact_path = path.join(temp_dir, 'docs/delivery/README.md');
  fs.mkdirSync(path.dirname(artifact_path), { recursive: true });
  fs.writeFileSync(artifact_path, 'version 1');
  const approval = create_approval_record({
    approvals: [],
    scope_type: 'phase',
    scope_ref: '00_project_setup',
    decision: 'approved',
    actor: 'product_owner',
    artifact_paths: ['docs/delivery/README.md'],
    root_path: temp_dir,
  });
  fs.writeFileSync(artifact_path, 'version 2');
  const errors = revalidate_approval_hashes({ approvals: [approval] }, temp_dir);
  assert.ok(errors.some((error) => /stale hash/i.test(error)));
});

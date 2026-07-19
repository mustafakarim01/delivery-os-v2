import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  authorize_state_mutation,
  verify_state_mutation_receipts,
  write_yaml_state_with_receipt,
} from '../../src/lib/governance/state_mutation.mjs';

test('deterministic state mutation writes atomically and chains receipts', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-state-'));
  const relative_path = 'docs/delivery/progress.yaml';
  const authorization = authorize_state_mutation({
    root_path,
    command_name: 'question_answer',
    actor: 'product_owner',
    target_paths: [relative_path],
  });
  assert.equal(authorization.ok, true, authorization.errors.join('; '));

  write_yaml_state_with_receipt({
    root_path,
    relative_path,
    document: { version: 3, state: 'blocked' },
    authorization,
  });
  write_yaml_state_with_receipt({
    root_path,
    relative_path,
    document: { version: 3, state: 'ready' },
    authorization,
  });

  const verification = verify_state_mutation_receipts(root_path);
  assert.equal(verification.valid, true, verification.errors.join('; '));
  assert.equal(verification.count, 2);
});

test('deterministic state mutation rejects unknown commands and path escape', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-state-'));
  const authorization = authorize_state_mutation({
    root_path,
    command_name: 'unregistered_command',
    actor: 'builder',
    target_paths: ['../outside.yaml'],
  });

  assert.equal(authorization.ok, false);
  assert.ok(authorization.errors.some((error) => /unknown mutation command/.test(error)));
  assert.ok(authorization.errors.some((error) => /escapes repository root/.test(error)));
});

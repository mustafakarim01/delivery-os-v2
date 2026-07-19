import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { sha256_file, verify_proof_registry } from '../../src/lib/governance/proof_registry.mjs';

function write_fixture(root_path, relative_path, content) {
  const absolute_path = path.join(root_path, relative_path);
  fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
  fs.writeFileSync(absolute_path, content);
  return sha256_file(absolute_path);
}

test('proof registry verifies only complete hash-valid four-cell claims', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-proof-'));
  const source_hash = write_fixture(root_path, 'docs/vendor.md', 'official source');
  const code_hash = write_fixture(root_path, 'src/example.mjs', 'export const value = true;\n');
  const test_hash = write_fixture(root_path, 'evidence/test.json', '{"exit_code":0}\n');
  const runtime_hash = write_fixture(root_path, 'evidence/runtime.json', '{"observed":"pass"}\n');
  const observed_at = '2026-07-19T12:00:00.000Z';

  const result = verify_proof_registry({
    root_path,
    sources: [{
      source_id: 'SRC-CURSOR_HOOKS',
      authority_type: 'vendor_documentation',
      publisher: 'Cursor',
      canonical_url: 'https://cursor.com/docs/hooks',
      version_scope: 'retrieved 2026-07-19',
      retrieved_at: observed_at,
      retrieval_method: 'direct_http',
      cache_path: 'docs/vendor.md',
      content_sha256: source_hash,
      fidelity: 'full',
      status: 'accepted',
      accepted_by: 'product_owner',
      accepted_at: observed_at,
      refresh_trigger: 'Cursor hook documentation changes',
    }],
    environments: [{
      environment_id: 'ENV-DESKTOP',
      surface: 'desktop_agent',
      product: 'Cursor',
      product_version: '2026-07-19',
      operating_system: 'macOS',
      support_status: 'required',
      observed_at,
    }],
    claims: [{
      claim_id: 'CLAIM-HOOKS',
      statement: 'The observed hook contract matches the documented payload.',
      claim_type: 'technical',
      owner: 'delivery_os_maintainer',
      official_authority: {
        source_ids: ['SRC-CURSOR_HOOKS'],
        anchors: ['preToolUse'],
      },
      code_trace: [{
        path: 'src/example.mjs',
        symbol: 'value',
        content_sha256: code_hash,
      }],
      automated_tests: [{
        path: 'tests/example.test.mjs',
        command: 'node --test tests/example.test.mjs',
        result_path: 'evidence/test.json',
        result_sha256: test_hash,
        exit_code: 0,
        executed_at: observed_at,
      }],
      runtime_acceptance: [{
        environment_id: 'ENV-DESKTOP',
        procedure: 'Invoke the documented hook.',
        expected: 'Documented payload is observed.',
        observed: 'Documented payload was observed.',
        evidence_path: 'evidence/runtime.json',
        evidence_sha256: runtime_hash,
        observed_at,
        status: 'pass',
      }],
      status: 'verified',
      blockers: [],
    }],
  });

  assert.equal(result.valid, true, result.errors.join('; '));
});

test('proof registry blocks summary authority and failed runtime evidence', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-proof-'));
  const source_hash = write_fixture(root_path, 'docs/vendor.md', 'summary');
  const code_hash = write_fixture(root_path, 'src/example.mjs', 'export const value = false;\n');
  const test_hash = write_fixture(root_path, 'evidence/test.json', '{}\n');
  const runtime_hash = write_fixture(root_path, 'evidence/runtime.json', '{}\n');
  const observed_at = '2026-07-19T12:00:00.000Z';

  const result = verify_proof_registry({
    root_path,
    sources: [{
      source_id: 'SRC-CURSOR_HOOKS',
      authority_type: 'vendor_documentation',
      publisher: 'Cursor',
      canonical_url: 'https://cursor.com/docs/hooks',
      version_scope: 'current',
      retrieved_at: observed_at,
      retrieval_method: 'direct_http',
      cache_path: 'docs/vendor.md',
      content_sha256: source_hash,
      fidelity: 'summary',
      status: 'proposed',
      refresh_trigger: 'documentation changes',
    }],
    environments: [{
      environment_id: 'ENV-DESKTOP',
      surface: 'desktop_agent',
      product: 'Cursor',
      product_version: 'unknown',
      operating_system: 'macOS',
      support_status: 'blocked',
      observed_at,
    }],
    claims: [{
      claim_id: 'CLAIM-HOOKS',
      statement: 'Unsupported claim.',
      claim_type: 'technical',
      owner: 'delivery_os_maintainer',
      official_authority: { source_ids: ['SRC-CURSOR_HOOKS'], anchors: ['hooks'] },
      code_trace: [{ path: 'src/example.mjs', symbol: 'value', content_sha256: code_hash }],
      automated_tests: [{
        path: 'tests/example.test.mjs',
        command: 'node --test',
        result_path: 'evidence/test.json',
        result_sha256: test_hash,
        exit_code: 0,
        executed_at: observed_at,
      }],
      runtime_acceptance: [{
        environment_id: 'ENV-DESKTOP',
        procedure: 'Attempt runtime check.',
        expected: 'Pass.',
        observed: 'Unavailable.',
        evidence_path: 'evidence/runtime.json',
        evidence_sha256: runtime_hash,
        observed_at,
        status: 'blocked',
      }],
      status: 'blocked',
      blockers: ['runtime unavailable'],
    }],
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /no accepted full-fidelity authority/.test(error)));
  assert.ok(result.errors.some((error) => /runtime environment blocked/.test(error)));
});

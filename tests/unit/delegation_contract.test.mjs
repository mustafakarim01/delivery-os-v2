import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root_path = process.cwd();
const contract_paths = [
  'packages/delivery-os-plugin/skills/delivery-router/SKILL.md',
  'packages/cursor-skills/delivery-router/SKILL.md',
  '.cursor/skills/delivery-router/SKILL.md',
];

test('v3 router scopes subagents without claiming identity authorization', () => {
  for (const relative_path of contract_paths) {
    const content = fs.readFileSync(path.join(root_path, relative_path), 'utf8');
    assert.match(content, /custom subagents provide scoped context/i);
    assert.match(content, /does not prove identity|do not prove identity/i);
    assert.match(content, /deterministic Delivery OS CLI/i);
    assert.match(content, /Run the readonly verifier/i);
    assert.match(content, /Ask questions|cursor\/ask_question/i);
    assert.doesNotMatch(content, /DELIVERY_OS_LEASE_ID|delegation-gate|activates its lease/i);
  }
});

test('canonical router and generated legacy mirror have identical substance', () => {
  const canonical = fs.readFileSync(path.join(root_path, contract_paths[0]), 'utf8');
  const mirror = fs.readFileSync(path.join(root_path, contract_paths[1]), 'utf8');
  assert.equal(mirror, canonical);
});

test('installed router differs only by managed header normalization', () => {
  const canonical = fs.readFileSync(path.join(root_path, contract_paths[0]), 'utf8');
  const installed = fs.readFileSync(path.join(root_path, contract_paths[2]), 'utf8');
  const normalize = (content) => content.replace(
    /# @delivery-os\/managed version=\d+\.\d+\.\d+\n+/,
    '',
  );
  assert.equal(normalize(installed), normalize(canonical));
});

test('active plugin hook configuration excludes retired delegation gate', () => {
  for (const relative_path of [
    'packages/delivery-os-plugin/hooks/hooks.json',
    '.cursor/hooks.json',
  ]) {
    const content = fs.readFileSync(path.join(root_path, relative_path), 'utf8');
    assert.doesNotMatch(content, /delegation-gate/);
  }
});

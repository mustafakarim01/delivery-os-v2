import test from 'node:test';
import assert from 'node:assert/strict';
import { has_managed_header, with_managed_header } from '../../src/lib/sync/managed_header.mjs';

test('managed header preserves SKILL frontmatter at byte zero', () => {
  const content = [
    '---',
    'name: delivery-router',
    'description: Route delivery work.',
    '---',
    '# Delivery Router',
    '',
  ].join('\n');

  const managed = with_managed_header(content, '2.5.1', 'SKILL.md');
  assert.ok(managed.startsWith('---\nname: delivery-router'));
  assert.ok(managed.includes('\n# @delivery-os/managed version=2.5.1\n# Delivery Router'));
  assert.equal(has_managed_header(managed), true);
});

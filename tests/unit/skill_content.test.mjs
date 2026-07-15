import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const repo_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const skills_root = path.join(repo_root, 'packages/cursor-skills');

function read_skill(skill_name) {
  return fs.readFileSync(path.join(skills_root, skill_name, 'SKILL.md'), 'utf8');
}

test('canonical skills reject stale all-journey Frame.io package guidance', () => {
  const skill_names = [
    'delivery-approval',
    'delivery-handoff',
    'delivery-journey-artifacts',
    'delivery-router',
    'delivery-ui-ux-review',
  ];
  const stale_patterns = [
    /every journey in `registry\.yaml`/i,
    /every registry journey/i,
    /per registry journey/i,
    /all registry journeys/i,
  ];

  for (const skill_name of skill_names) {
    const content = read_skill(skill_name);
    for (const pattern of stale_patterns) {
      assert.doesNotMatch(content, pattern, `${skill_name} contains stale package guidance`);
    }
  }
});

test('canonical skills preserve boundary and Danish PDF package standards', () => {
  const journey_artifacts = read_skill('delivery-journey-artifacts');
  const approval = read_skill('delivery-approval');
  const ui_ux_review = read_skill('delivery-ui-ux-review');

  assert.match(journey_artifacts, /journey-client\.da\.md/);
  assert.match(journey_artifacts, /PDF package version and date must match the Frame\.io package version/);
  assert.match(journey_artifacts, /Markdown tables.*render semantically/i);
  assert.match(journey_artifacts, /boundary.*fake_media_allowed: false.*do not fabricate, regenerate, register, or upload/is);

  assert.match(approval, /every non-waived journey in `registry\.yaml`/);
  assert.match(approval, /must not include boundary-waived media/i);
  assert.match(ui_ux_review, /raw pipe-table Markdown/i);
});

test('canonical skills reject zero-comments-as-signoff and folder-as-review-id guidance', () => {
  const approval = read_skill('delivery-approval');
  const router = read_skill('delivery-router');
  const handoff = read_skill('delivery-handoff');
  const combined_content = [approval, router, handoff].join('\n');

  assert.match(combined_content, /Zero comments.*not client signoff/is);
  assert.match(combined_content, /zero observed comments.*client sign-off/is);
  assert.match(combined_content, /Do not substitute.*folder ID.*true review ID/is);
  const zero_comment_lines = combined_content
    .split('\n')
    .filter((line) => /zero (observed )?comments/i.test(line));
  assert.ok(zero_comment_lines.length > 0);
  for (const line of zero_comment_lines) {
    assert.match(line, /not|do not|cannot/i);
  }
});

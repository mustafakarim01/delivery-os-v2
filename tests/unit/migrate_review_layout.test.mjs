import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { migrate_review_layout } from '../../src/lib/governance/migrate_review_layout.mjs';

test('migrate review layout moves flat journey files into review and internal folders', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-migrate-'));
  const journey_dir = path.join(temp_dir, 'docs/delivery/journeys/Journey-001-checkout-order-confirmation');
  fs.mkdirSync(journey_dir, { recursive: true });
  fs.writeFileSync(path.join(journey_dir, 'journey-spec.md'), 'spec');
  fs.writeFileSync(path.join(journey_dir, 'journey-client.da.md'), 'client');
  fs.writeFileSync(path.join(journey_dir, 'visual-flow.mmd'), 'flow');

  const result = migrate_review_layout(temp_dir);
  assert.equal(result.ok, true);
  assert.ok(result.moved_count >= 3);
  assert.ok(fs.existsSync(path.join(journey_dir, 'internal/journey-spec.md')));
  assert.ok(fs.existsSync(path.join(journey_dir, 'internal/visual-flow.mmd')));
  assert.ok(fs.existsSync(path.join(journey_dir, 'review/journey-client.da.md')));
  assert.equal(fs.existsSync(path.join(journey_dir, 'journey-spec.md')), false);
});

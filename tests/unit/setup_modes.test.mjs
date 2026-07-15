import test from 'node:test';
import assert from 'node:assert/strict';
import {
  apply_setup_mode_to_options,
  resolve_setup_mode,
} from '../../src/lib/setup/setup_modes.mjs';

test('resolve_setup_mode returns light profile', () => {
  const mode = resolve_setup_mode('light');
  assert.equal(mode.id, 'light');
  assert.equal(mode.skip_frameio, true);
  assert.equal(mode.seed_interview, false);
});

test('apply_setup_mode_to_options merges light settings', () => {
  const profile = resolve_setup_mode('light');
  const options = apply_setup_mode_to_options({ actor: 'product_owner' }, profile);
  assert.equal(options.setup_mode, 'light');
  assert.equal(options.skip_frameio, true);
  assert.equal(options.install_enforcement, false);
});

test('full mode enables frameio and pre_commit', () => {
  const profile = resolve_setup_mode('full');
  assert.equal(profile.frameio_enabled, true);
  assert.equal(profile.pre_commit, true);
});

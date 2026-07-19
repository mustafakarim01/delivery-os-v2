import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  build_mcp_config,
  install_plugin_assets,
  verify_plugin_install,
} from '../../src/lib/sync/install_plugin.mjs';

function list_relative_files(root_path, current_path = root_path) {
  return fs.readdirSync(current_path, { withFileTypes: true })
    .sort((left, right) => left.name.localeCompare(right.name))
    .flatMap((entry) => {
      const absolute_path = path.join(current_path, entry.name);
      if (entry.isDirectory()) return list_relative_files(root_path, absolute_path);
      return [path.relative(root_path, absolute_path)];
    });
}

function is_distributable_skill_path(relative_path) {
  if (!/(^|\/)evals\//.test(relative_path)) return true;
  if (/(^|\/)evals\/(sdk|with_skill|without_skill)(\/|$)/.test(relative_path)) return false;
  return !/(^|\/)(output|progress|report|trigger-report)\.json$/.test(relative_path);
}

test('canonical plugin installs portable drift-free generated assets', () => {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-plugin-v3-'));
  fs.writeFileSync(path.join(root_path, 'delivery.config.yaml'), 'adapters:\n  frameio:\n    enabled: false\n');
  install_plugin_assets(root_path, { frameio_enabled: false });

  const verification = verify_plugin_install(root_path);
  const manifest_text = fs.readFileSync(
    path.join(root_path, '.cursor', 'delivery-os-plugin-manifest.json'),
    'utf8',
  );
  assert.equal(verification.valid, true, verification.errors.join('; '));
  assert.doesNotMatch(manifest_text, /"absolute"|\/Users\//);
  assert.equal(JSON.parse(manifest_text).canonical_source, 'packages/delivery-os-plugin');
});

test('project MCP configuration contains only documented mcpServers root', () => {
  assert.deepEqual(build_mcp_config({ frameio_enabled: false }), { mcpServers: {} });
  assert.deepEqual(build_mcp_config({ frameio_enabled: true }), {
    mcpServers: {
      frameio: { url: 'https://next.developer.frame.io/_mcp/server' },
    },
  });
});

test('legacy cursor-skills mirror is generated exactly from canonical plugin skills', () => {
  const canonical_root = path.join(process.cwd(), 'packages', 'delivery-os-plugin', 'skills');
  const mirror_root = path.join(process.cwd(), 'packages', 'cursor-skills');
  const canonical_files = list_relative_files(canonical_root)
    .filter(is_distributable_skill_path);
  const mirror_files = list_relative_files(mirror_root);
  assert.deepEqual(mirror_files, canonical_files);
  for (const relative_path of canonical_files) {
    assert.equal(
      fs.readFileSync(path.join(mirror_root, relative_path), 'utf8'),
      fs.readFileSync(path.join(canonical_root, relative_path), 'utf8'),
      `generated skill drift: ${relative_path}`,
    );
  }
});

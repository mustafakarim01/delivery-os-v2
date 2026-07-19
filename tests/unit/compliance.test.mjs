import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build_mcp_config } from '../../src/lib/sync/install_plugin.mjs';
import { run_setup_compliance_checks } from '../../src/lib/compliance/setup_compliance.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

test('build_mcp_config emits only documented mcpServers configuration', () => {
  const config = build_mcp_config({ herd_domain: 'app.example.test' });
  assert.ok(config.mcpServers.frameio.url.includes('frame.io'));
  assert.deepEqual(Object.keys(config), ['mcpServers']);
  assert.equal(config.mcpServers['cursor-ide-browser'], undefined);
});

test('build_mcp_config omits frameio MCP when adapter disabled', () => {
  const config = build_mcp_config({ herd_domain: 'app.forenica.test', frameio_enabled: false });
  assert.equal(config.mcpServers.frameio, undefined);
  assert.deepEqual(config, { mcpServers: {} });
});

test('build_mcp_config does not invent native or user MCP server definitions', () => {
  const config = build_mcp_config({ stack: 'shopify' });
  assert.equal(config.mcpServers['user-shopify-dev-mcp'], undefined);
  assert.deepEqual(Object.keys(config), ['mcpServers']);
});

test('plugin hooks.json uses documented audit hooks without retired delegation gate', () => {
  const hooks_path = path.join(package_root, 'packages/delivery-os-plugin/hooks/hooks.json');
  const hooks_config = JSON.parse(fs.readFileSync(hooks_path, 'utf8'));
  assert.equal(hooks_config.version, 1);
  assert.equal(hooks_config.hooks.sessionStart[0].command, 'node hooks/session-brief.mjs');
  assert.doesNotMatch(JSON.stringify(hooks_config), /delegation-gate/);
  assert.ok(hooks_config.hooks.preToolUse.some((entry) => (
    entry.command === 'node hooks/cursor-audit.mjs preToolUse'
      && entry.failClosed === undefined
  )));
  assert.ok(!fs.existsSync(path.join(package_root, 'packages/delivery-os-plugin/hooks/delegation-gate.mjs')));
  assert.ok(fs.existsSync(path.join(package_root, 'packages/delivery-os-plugin/hooks/cursor-audit.mjs')));
});

test('setup compliance checks pass for current toolkit', () => {
  const report = run_setup_compliance_checks();
  if (!report.summary.ok) {
    const failures = report.checks.filter((check) => check.status === 'fail');
    assert.fail(failures.map((check) => `${check.id}: ${check.message}`).join('\n'));
  }
  assert.equal(report.summary.failed, 0);
});

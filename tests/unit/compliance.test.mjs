import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build_mcp_config } from '../../src/lib/sync/install_plugin.mjs';
import { run_setup_compliance_checks } from '../../src/lib/compliance/setup_compliance.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

test('build_mcp_config references native cursor browser and herd MCPs', () => {
  const config = build_mcp_config({ herd_domain: 'app.example.test' });
  assert.ok(config.mcpServers.frameio.url.includes('frame.io'));
  assert.match(config._delivery_os_notes.browser_mcp, /cursor-ide-browser/);
  assert.match(config._delivery_os_notes.herd_mcp, /user-herd/);
  assert.equal(config._delivery_os_notes.herd_site_url, 'https://app.example.test');
  assert.equal(config.mcpServers['cursor-ide-browser'], undefined);
});

test('build_mcp_config omits frameio MCP when adapter disabled', () => {
  const config = build_mcp_config({ herd_domain: 'app.forenica.test', frameio_enabled: false });
  assert.equal(config.mcpServers.frameio, undefined);
  assert.match(config._delivery_os_notes.frameio_mcp, /disabled/);
});

test('build_mcp_config adds shopify notes when stack is shopify', () => {
  const config = build_mcp_config({ stack: 'shopify' });
  assert.match(config._delivery_os_notes.shopify_mcp, /user-shopify-dev-mcp/);
  assert.match(config._delivery_os_notes.shopify_theme_check, /run_theme_check/);
});

test('plugin hooks.json parses and references session-brief script', () => {
  const hooks_path = path.join(package_root, 'packages/delivery-os-plugin/hooks/hooks.json');
  const hooks_config = JSON.parse(fs.readFileSync(hooks_path, 'utf8'));
  assert.equal(hooks_config.version, 1);
  assert.equal(hooks_config.hooks.sessionStart[0].command, 'node .cursor/hooks/session-brief.mjs');
});

test('setup compliance checks pass for current toolkit', () => {
  const report = run_setup_compliance_checks();
  if (!report.summary.ok) {
    const failures = report.checks.filter((check) => check.status === 'fail');
    assert.fail(failures.map((check) => `${check.id}: ${check.message}`).join('\n'));
  }
  assert.equal(report.summary.failed, 0);
});

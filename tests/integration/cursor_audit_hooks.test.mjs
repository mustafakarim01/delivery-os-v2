import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

const hook_path = path.resolve('packages/delivery-os-plugin/hooks/cursor-audit.mjs');
const hooks_config_path = path.resolve('packages/delivery-os-plugin/hooks/hooks.json');
const official_events = [
  'workspaceOpen',
  'sessionStart',
  'sessionEnd',
  'beforeSubmitPrompt',
  'afterAgentResponse',
  'afterAgentThought',
  'preCompact',
  'stop',
  'preToolUse',
  'postToolUse',
  'postToolUseFailure',
  'beforeShellExecution',
  'afterShellExecution',
  'beforeMCPExecution',
  'afterMCPExecution',
  'beforeReadFile',
  'afterFileEdit',
  'beforeTabFileRead',
  'afterTabFileEdit',
  'subagentStart',
  'subagentStop',
];

function run_hook(project_root, event_name, extra = {}) {
  const input = {
    hook_event_name: event_name,
    conversation_id: 'hook-contract',
    session_id: 'hook-contract',
    generation_id: 'generation-1',
    runtime_kind: 'desktop',
    workspace_roots: [project_root],
    ...extra,
  };
  return spawnSync(process.execPath, [hook_path, event_name], {
    input: JSON.stringify(input),
    encoding: 'utf8',
    cwd: project_root,
  });
}

test('plugin registers every officially documented hook surface', () => {
  const config = JSON.parse(fs.readFileSync(hooks_config_path, 'utf8'));
  for (const event_name of official_events) {
    assert.ok(config.hooks[event_name]?.length, `missing hook ${event_name}`);
    assert.ok(
      config.hooks[event_name].some((entry) => entry.command.includes('cursor-audit.mjs')),
      `missing audit collector for ${event_name}`,
    );
  }
  for (const event_name of [
    'beforeSubmitPrompt',
    'preToolUse',
    'beforeShellExecution',
    'beforeMCPExecution',
    'beforeReadFile',
    'beforeTabFileRead',
    'subagentStart',
  ]) {
    const collector = config.hooks[event_name]
      .find((entry) => entry.command.includes('cursor-audit.mjs'));
    assert.equal(
      collector.failClosed,
      undefined,
      `${event_name} audit collection must not become an authorization gate`,
    );
  }
});

test('collector returns valid per-event response shapes and closes a session', () => {
  const project_root = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-hook-contract-'));
  fs.mkdirSync(path.join(project_root, 'docs', 'delivery'), { recursive: true });
  for (const event_name of official_events) {
    const result = run_hook(project_root, event_name, {
      transcript_path: null,
      status: event_name === 'stop' ? 'completed' : undefined,
    });
    assert.equal(result.status, 0, `${event_name}: ${result.stderr}`);
    const output = result.stdout.trim() ? JSON.parse(result.stdout) : {};
    if (event_name === 'beforeSubmitPrompt') assert.equal(output.continue, true);
    if ([
      'preToolUse',
      'beforeShellExecution',
      'beforeMCPExecution',
      'beforeReadFile',
      'beforeTabFileRead',
    ].includes(event_name)) {
      assert.equal(output.permission, 'allow', event_name);
    }
    if (event_name === 'sessionStart') assert.equal(output.env.DELIVERY_OS_CURSOR_AUDIT, 'enabled');
    if (event_name === 'workspaceOpen') assert.deepEqual(output.pluginPaths, []);
  }
  const manifest_path = path.join(
    project_root,
    'docs',
    'delivery',
    'audit',
    'cursor-sessions',
    'hook-contract.yaml',
  );
  assert.equal(fs.existsSync(manifest_path), true);
});

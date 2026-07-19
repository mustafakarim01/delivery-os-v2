import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import {
  append_cursor_audit_event,
  cursor_audit_paths,
  load_cursor_audit_session,
  purge_cursor_audit,
  redact_cursor_payload,
  verify_cursor_audit_chain,
} from '../../src/lib/governance/cursor_audit.mjs';
import {
  compute_cursor_audit_coverage,
  verify_cursor_audit_blobs,
} from '../../src/lib/governance/cursor_audit_coverage.mjs';
import { cursor_audit_workspace_command } from '../../src/lib/governance/cursor_audit_commands.mjs';

function temporary_project() {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-cursor-audit-'));
  fs.mkdirSync(path.join(root_path, 'docs', 'delivery'), { recursive: true });
  spawnSync('git', ['init', '--quiet'], { cwd: root_path });
  return root_path;
}

function base_event(overrides = {}) {
  return {
    conversation_id: 'conversation-1',
    generation_id: 'generation-1',
    hook_event_name: 'preToolUse',
    runtime_kind: 'desktop',
    workspace_roots: ['/tmp/project'],
    tool_use_id: 'tool-1',
    ...overrides,
  };
}

test('redacts secret keys and secret-bearing strings recursively', () => {
  const result = redact_cursor_payload({
    authorization: 'Bearer should-never-survive',
    nested: {
      message: 'token=super-secret-value',
      safe: 'visible',
    },
  });
  assert.equal(result.value.authorization, '[REDACTED]');
  assert.match(result.value.nested.message, /\[REDACTED\]/);
  assert.equal(result.value.nested.safe, 'visible');
  assert.ok(result.redaction_count >= 2);
});

test('metadata-only capture excludes prompt, command, and file content', () => {
  const root_path = temporary_project();
  append_cursor_audit_event(root_path, base_event({
    prompt: 'secret prompt body',
    command: 'deploy --token secret',
    file_content: 'private source',
    tool_name: 'Shell',
    tool_use_id: 'tool-sensitive',
    user_email: 'operator@example.com',
    workspace_roots: [root_path],
  }), { capture_content: 'metadata_only' });
  const event = load_cursor_audit_session(root_path, 'conversation-1').events[0];
  assert.equal(event.payload.tool_name, 'Shell');
  assert.equal(event.payload.tool_use_id, 'tool-sensitive');
  assert.equal(event.payload.prompt, undefined);
  assert.equal(event.payload.command, undefined);
  assert.equal(event.payload.file_content, undefined);
  assert.equal(event.user_email, null);
  assert.deepEqual(event.workspace_roots, []);

  append_cursor_audit_event(root_path, base_event({
    conversation_id: 'metadata-stop',
    hook_event_name: 'stop',
  }), { capture_content: 'metadata_only' });
  const stop_event = load_cursor_audit_session(root_path, 'metadata-stop').events[0];
  assert.equal(stop_event.payload.delivery_os_git_state.changed_files, undefined);
  assert.equal(typeof stop_event.payload.delivery_os_git_state.changed_files_digest, 'string');
});

test('appends a continuous chain and externalizes oversized redacted payloads', () => {
  const root_path = temporary_project();
  append_cursor_audit_event(root_path, base_event({
    content: `password=hidden ${'x'.repeat(4096)}`,
  }), { blob_threshold_bytes: 1024 });
  append_cursor_audit_event(root_path, base_event({
    hook_event_name: 'postToolUse',
    result: { ok: true },
  }), { blob_threshold_bytes: 1024 });

  const { events } = load_cursor_audit_session(root_path, 'conversation-1');
  assert.equal(events.length, 2);
  assert.equal(events[1].previous_record_digest, events[0].record_digest);
  assert.equal(verify_cursor_audit_chain(events).valid, true);
  assert.equal(verify_cursor_audit_blobs(root_path, events).valid, true);
  assert.equal(events[0].payload.content.artifact_role, 'cursor_audit_blob');
});

test('detects record and blob tampering', () => {
  const root_path = temporary_project();
  append_cursor_audit_event(root_path, base_event({
    content: 'x'.repeat(4096),
  }), { blob_threshold_bytes: 1024 });
  const loaded = load_cursor_audit_session(root_path, 'conversation-1');
  const [event] = loaded.events;
  event.payload.injected = true;
  assert.equal(verify_cursor_audit_chain([event]).valid, false);

  const clean = load_cursor_audit_session(root_path, 'conversation-1').events;
  const paths = cursor_audit_paths(root_path);
  const blob_path = path.join(paths.raw_abs, clean[0].payload.content.relative_path);
  fs.writeFileSync(blob_path, 'not-gzip');
  assert.equal(verify_cursor_audit_blobs(root_path, clean).valid, false);
});

test('captures transcript blobs and reports transcript absence explicitly', () => {
  const root_path = temporary_project();
  const transcript_path = path.join(root_path, 'transcript.jsonl');
  fs.writeFileSync(transcript_path, '{"role":"user","text":"password=hidden"}\n');
  append_cursor_audit_event(root_path, base_event({
    conversation_id: 'with-transcript',
    hook_event_name: 'stop',
    transcript_path,
  }), { capture_transcripts: true });
  append_cursor_audit_event(root_path, base_event({
    conversation_id: 'without-transcript',
    hook_event_name: 'stop',
    transcript_path: null,
  }), { capture_transcripts: true });
  const captured = load_cursor_audit_session(root_path, 'with-transcript').events[0];
  const absent = load_cursor_audit_session(root_path, 'without-transcript').events[0];
  assert.equal(captured.transcript.status, 'captured');
  assert.equal(absent.transcript.status, 'unavailable');
  assert.equal(absent.transcript.reason, 'transcript_path_null');
});

test('blocks transcript capture outside the project root', () => {
  const root_path = temporary_project();
  const external_root = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-external-transcript-'));
  const transcript_path = path.join(external_root, 'transcript.jsonl');
  fs.writeFileSync(transcript_path, '{"role":"user","text":"outside"}\n');
  append_cursor_audit_event(root_path, base_event({
    conversation_id: 'external-transcript',
    hook_event_name: 'stop',
    transcript_path,
  }), { capture_transcripts: true });
  const event = load_cursor_audit_session(root_path, 'external-transcript').events[0];
  assert.equal(event.transcript.status, 'blocked_by_policy');
  assert.equal(event.transcript.reason, 'transcript_path_outside_project');
});

test('pairs tool events and preserves runtime-specific blind spots', () => {
  const root_path = temporary_project();
  for (const event of [
    base_event({ hook_event_name: 'sessionStart' }),
    base_event({ hook_event_name: 'preToolUse', tool_use_id: 'tool-1' }),
    base_event({ hook_event_name: 'postToolUse', tool_use_id: 'tool-1' }),
    base_event({ hook_event_name: 'stop', status: 'completed' }),
  ]) {
    append_cursor_audit_event(root_path, event);
  }
  const events = load_cursor_audit_session(root_path, 'conversation-1').events;
  const coverage = compute_cursor_audit_coverage(root_path, events);
  assert.equal(coverage.unmatched_operations.length, 0);
  assert.equal(coverage.observable_complete, true);
  assert.ok(coverage.known_blind_spots.some((entry) => entry.includes('AskQuestion')));

  const cloud_root = temporary_project();
  append_cursor_audit_event(cloud_root, base_event({
    conversation_id: 'cloud-1',
    hook_event_name: 'stop',
    runtime_kind: 'cloud',
  }));
  const cloud_events = load_cursor_audit_session(cloud_root, 'cloud-1').events;
  const cloud_coverage = compute_cursor_audit_coverage(cloud_root, cloud_events);
  assert.equal(cloud_coverage.missing_events.length, 0);
  assert.ok(cloud_coverage.known_blind_spots.some((entry) => entry.includes('early read-only')));
});

test('serializes concurrent hook writers without chain forks', async () => {
  const root_path = temporary_project();
  const module_url = pathToFileURL(path.resolve(
    'src/lib/governance/cursor_audit.mjs',
  )).href;
  const child_source = `
    import { append_cursor_audit_event } from ${JSON.stringify(module_url)};
    append_cursor_audit_event(${JSON.stringify(root_path)}, {
      conversation_id: 'concurrent',
      generation_id: 'generation-1',
      hook_event_name: 'afterAgentThought',
      runtime_kind: 'desktop',
      text: process.argv[1]
    });
  `;
  await Promise.all(Array.from({ length: 12 }, (_, index) => new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['--input-type=module', '-e', child_source, String(index)], {
      cwd: path.resolve('.'),
      stdio: 'ignore',
    });
    child.on('error', reject);
    child.on('exit', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`audit child exited ${code}`));
    });
  })));
  const { events } = load_cursor_audit_session(root_path, 'concurrent');
  assert.equal(events.length, 12);
  assert.equal(verify_cursor_audit_chain(events).valid, true);
});

test('workspace index centralizes metadata and pointers without raw payloads', () => {
  const root_path = temporary_project();
  append_cursor_audit_event(root_path, base_event({
    conversation_id: 'workspace-session',
    hook_event_name: 'stop',
    runtime_kind: 'cloud',
    secret: 'must-not-appear-in-index',
  }));
  const registry_path = path.join(root_path, 'workspaces.yaml');
  const index_path = path.join(root_path, 'workspace-index.json');
  fs.writeFileSync(registry_path, [
    'version: 1',
    'projects:',
    '  fixture:',
    `    path: ${JSON.stringify(root_path)}`,
    '    active: true',
    '',
  ].join('\n'));
  const prior_registry = process.env.DELIVERY_OS_WORKSPACES_PATH;
  const prior_index = process.env.DELIVERY_OS_CURSOR_AUDIT_INDEX_PATH;
  const prior_log = console.log;
  process.env.DELIVERY_OS_WORKSPACES_PATH = registry_path;
  process.env.DELIVERY_OS_CURSOR_AUDIT_INDEX_PATH = index_path;
  console.log = () => {};
  try {
    const result = cursor_audit_workspace_command(['--json']);
    assert.equal(result.raw_content_centralized, false);
    assert.equal(result.projects[0].sessions[0].conversation_id, 'workspace-session');
    const serialized = fs.readFileSync(index_path, 'utf8');
    assert.doesNotMatch(serialized, /must-not-appear-in-index/);
  } finally {
    console.log = prior_log;
    if (prior_registry === undefined) delete process.env.DELIVERY_OS_WORKSPACES_PATH;
    else process.env.DELIVERY_OS_WORKSPACES_PATH = prior_registry;
    if (prior_index === undefined) delete process.env.DELIVERY_OS_CURSOR_AUDIT_INDEX_PATH;
    else process.env.DELIVERY_OS_CURSOR_AUDIT_INDEX_PATH = prior_index;
  }
});

test('purge removes only raw sessions older than the explicit cutoff', () => {
  const root_path = temporary_project();
  append_cursor_audit_event(root_path, base_event({ conversation_id: 'expired-session' }));
  const loaded = load_cursor_audit_session(root_path, 'expired-session');
  const [event] = loaded.events;
  event.observed_at = '2020-01-01T00:00:00.000Z';
  fs.writeFileSync(loaded.ledger_path, `${JSON.stringify(event)}\n`);
  const result = purge_cursor_audit(root_path, '2021-01-01');
  assert.deepEqual(result.removed, ['expired-session']);
  assert.equal(fs.existsSync(loaded.ledger_path), false);
});

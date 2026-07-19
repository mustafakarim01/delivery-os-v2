#!/usr/bin/env node
// @delivery-os/managed version=3.0.0
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

let hook_input = {};
try {
  hook_input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}');
} catch {
  hook_input = {};
}
const project_root = hook_input?.workspace_roots?.[0]
  || process.env.CURSOR_PROJECT_DIR
  || process.cwd();
const session_ref = String(
  hook_input.conversation_id
  || hook_input.session_id
  || process.env.CURSOR_TRACE_ID
  || '',
);
const runtime_mode = process.env.DELIVERY_OS_RUNTIME_MODE || 'desktop_agent';
const cli_path = path.join(project_root, 'scripts', 'delivery-os.mjs');
const result = spawnSync('node', [cli_path, 'brief', '--quiet'], {
  cwd: project_root,
  encoding: 'utf8',
  env: {
    ...process.env,
    DELIVERY_OS_SESSION_REF: session_ref,
    DELIVERY_OS_RUNTIME_MODE: runtime_mode,
  },
});
const capability_notice = [
  'Cursor rules, skills, custom subagents, and hooks provide guidance and observation; they do not establish actor identity or mutation authority.',
  'All Delivery OS state changes must use public CLI commands with schema validation, state preconditions, atomic writes, and hashed receipts.',
  'For interview question_request, record only after an observed Cursor HITL surface returns an explicit schema-valid confirmation envelope; never infer answers or accept prose fallback.',
  'A confirmation envelope is a local operator assertion, not a cryptographic Cursor identity attestation; independently verify stakeholder authority before using it as release proof.',
].join(' ');

if (result.status === 0 && result.stdout.trim()) {
  process.stdout.write(JSON.stringify({
    continue: true,
    env: {
      DELIVERY_OS_SESSION_REF: session_ref,
      DELIVERY_OS_RUNTIME_MODE: runtime_mode,
    },
    additional_context: `${result.stdout.trim()}\n\n${capability_notice}`,
  }));
} else {
  process.stdout.write(JSON.stringify({
    continue: true,
    env: {
      DELIVERY_OS_SESSION_REF: session_ref,
      DELIVERY_OS_RUNTIME_MODE: runtime_mode,
    },
    additional_context: [
      `Delivery OS brief unavailable (exit ${result.status ?? 'spawn_error'}); canonical governance state was not loaded.`,
      capability_notice,
    ].join(' '),
  }));
}

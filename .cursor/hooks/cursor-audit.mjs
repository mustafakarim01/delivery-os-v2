#!/usr/bin/env node
// @delivery-os/managed version=3.0.0
/**
 * Full local Cursor hook collector.
 * Authority: packages/official-docs/sources/cursor/cursor-hooks.md
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

function read_stdin() {
  try {
    return fs.readFileSync(0, 'utf8');
  } catch {
    return '';
  }
}

function resolve_project_root(input) {
  return input?.workspace_roots?.[0]
    || input?.cwd
    || process.env.CURSOR_PROJECT_DIR
    || process.cwd();
}

function resolve_toolkit_root(project_root) {
  const hook_dir = path.dirname(new URL(import.meta.url).pathname);
  const candidates = [
    path.resolve(project_root, 'node_modules/@delivery-os/toolkit'),
    path.resolve(hook_dir, '../..'),
    path.resolve(hook_dir, '../../..'),
  ];
  return candidates.find((candidate) => (
    fs.existsSync(path.join(candidate, 'src/lib/governance/cursor_audit.mjs'))
  )) || null;
}

function response_for(event_name, project_root, input) {
  if (event_name === 'sessionStart') {
    return {
      env: {
        DELIVERY_OS_CURSOR_AUDIT: 'enabled',
        DELIVERY_OS_CURSOR_AUDIT_SESSION: String(
          input.conversation_id || input.session_id || 'unknown',
        ),
      },
    };
  }
  if (event_name === 'beforeSubmitPrompt') return { continue: true };
  if ([
    'preToolUse',
    'beforeShellExecution',
    'beforeMCPExecution',
    'beforeReadFile',
    'beforeTabFileRead',
  ].includes(event_name)) {
    return { permission: 'allow' };
  }
  if (event_name === 'workspaceOpen') return { pluginPaths: [] };
  return {};
}

function runtime_dependencies_available(toolkit_root) {
  return ['yaml', 'ajv'].every((package_name) => (
    fs.existsSync(path.join(toolkit_root, 'node_modules', package_name, 'package.json'))
  ));
}

function append_bootstrap_gap(project_root, event_name, input) {
  const output_dir = path.join(project_root, 'docs', 'delivery', 'runtime', 'cursor-audit');
  const output_path = path.join(output_dir, 'bootstrap-gaps.jsonl');
  fs.mkdirSync(output_dir, { recursive: true });
  fs.appendFileSync(output_path, `${JSON.stringify({
    recorded_at: new Date().toISOString(),
    event_name,
    conversation_id: input.conversation_id || input.session_id || null,
    generation_id: input.generation_id || null,
    cursor_version: input.cursor_version || null,
    reason: 'toolkit_runtime_dependencies_unavailable',
    assurance: 'evidence_gap_only',
  })}\n`, { mode: 0o600 });
  fs.chmodSync(output_path, 0o600);
}

async function main() {
  const raw = read_stdin();
  let input;
  try {
    input = raw.trim() ? JSON.parse(raw) : {};
  } catch {
    process.stderr.write('cursor-audit: invalid JSON input\n');
    process.exit(2);
  }

  const event_name = process.argv[2] || input.hook_event_name || 'unknown';
  const project_root = resolve_project_root(input);
  const toolkit_root = resolve_toolkit_root(project_root);
  if (!toolkit_root) {
    process.stderr.write('cursor-audit: Delivery OS toolkit not found\n');
    process.exit(2);
  }
  if (process.env.DELIVERY_OS_FORCE_AUDIT_BOOTSTRAP === '1'
    || !runtime_dependencies_available(toolkit_root)) {
    append_bootstrap_gap(project_root, event_name, input);
    process.stdout.write(JSON.stringify(response_for(event_name, project_root, input)));
    return;
  }

  const [{ append_cursor_audit_event }, { close_cursor_audit_session }, { read_yaml }] = await Promise.all([
    import(pathToFileURL(path.join(
      toolkit_root,
      'src/lib/governance/cursor_audit.mjs',
    )).href),
    import(pathToFileURL(path.join(
      toolkit_root,
      'src/lib/governance/cursor_audit_coverage.mjs',
    )).href),
    import(pathToFileURL(path.join(
      toolkit_root,
      'src/lib/schema/loader.mjs',
    )).href),
  ]);
  let config = {};
  const config_path = path.join(project_root, 'delivery.config.yaml');
  if (fs.existsSync(config_path)) config = read_yaml(config_path);
  const policy = config.cursor_audit || {};
  if (policy.enabled === false) {
    process.stdout.write(JSON.stringify(response_for(event_name, project_root, input)));
    return;
  }

  const appended = append_cursor_audit_event(project_root, {
    ...input,
    hook_event_name: event_name,
  }, {
    config,
    capture_content: policy.capture_content || 'metadata_only',
    capture_transcripts: policy.capture_transcripts !== false,
    blob_threshold_bytes: policy.blob_threshold_bytes,
    redaction: { custom_patterns: policy.custom_redaction_patterns || [] },
  });
  if (['stop', 'sessionEnd'].includes(event_name)) {
    close_cursor_audit_session(
      project_root,
      appended.record.conversation_id,
      { config },
    );
  }
  process.stdout.write(JSON.stringify(response_for(event_name, project_root, input)));
}

main().catch((error) => {
  process.stderr.write(`cursor-audit: ${error.stack || error.message}\n`);
  process.exit(2);
});

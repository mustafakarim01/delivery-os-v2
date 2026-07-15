import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
let env_local_loaded = false;

export function load_env_local() {
  if (env_local_loaded) return;
  env_local_loaded = true;
  const env_path = path.join(package_root, '.env.local');
  if (!fs.existsSync(env_path)) return;
  const content = fs.readFileSync(env_path, 'utf8');
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = value;
  }
}

export function assert_node_version_for_sdk() {
  const major = Number.parseInt(process.versions.node.split('.')[0], 10);
  if (major >= 22) return;
  console.error(
    `SDK evals require Node >= 22 (current: ${process.versions.node}). `
    + 'Run: nvm use 22 && npm run eval:router:sdk',
  );
  process.exit(1);
}

export function should_require_sdk() {
  return process.env.EVAL_REQUIRE_SDK === '1'
    || process.env.GITHUB_EVENT_LABELS?.includes('run-sdk-evals');
}

export function resolve_api_key() {
  load_env_local();
  return process.env.CURSOR_API_KEY || null;
}

export function skip_sdk_evals_or_exit({ label = 'SDK evals' } = {}) {
  const api_key = resolve_api_key();
  if (api_key) return { api_key, skipped: false };

  const message = `CURSOR_API_KEY not set; skipping ${label}`;
  console.log(message);
  if (should_require_sdk()) {
    console.error('EVAL_REQUIRE_SDK=1 or run-sdk-evals label requires CURSOR_API_KEY');
    process.exit(1);
  }
  process.exit(0);
}

export function write_eval_artifact(output_dir, relative_dir, filename, payload) {
  const dir = path.join(output_dir, relative_dir);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, filename), JSON.stringify(payload, null, 2));
}

export function read_eval_artifact(output_dir, relative_dir, filename) {
  const file_path = path.join(output_dir, relative_dir, filename);
  if (!fs.existsSync(file_path)) return null;
  return JSON.parse(fs.readFileSync(file_path, 'utf8'));
}

export function should_resume_eval_artifacts() {
  return process.env.EVAL_FORCE !== '1';
}

export function create_eval_progress_tracker({
  eval_name,
  output_dir,
  golden_project,
  total_steps,
}) {
  const progress_path = path.join(output_dir, 'progress.json');
  const started_at = new Date().toISOString();
  let completed_steps = 0;

  function write(state) {
    const payload = {
      eval_name,
      golden_project,
      started_at,
      updated_at: new Date().toISOString(),
      completed_steps,
      total_steps,
      ...state,
    };
    fs.mkdirSync(output_dir, { recursive: true });
    fs.writeFileSync(progress_path, JSON.stringify(payload, null, 2));
    return payload;
  }

  function log(message, state = {}) {
    const line = `[${new Date().toISOString()}] [${eval_name}] ${message}`;
    console.log(line);
    return write({ message, ...state });
  }

  function step_done(message, state = {}) {
    completed_steps += 1;
    return log(message, { ...state, completed_steps });
  }

  write({ message: 'starting', status: 'running' });
  return { log, step_done, write, progress_path };
}

export async function run_agent_prompt({
  prompt,
  setting_sources,
  golden_project,
  model = 'composer-2.5',
  api_key,
}) {
  const { Agent } = await import('@cursor/sdk');
  const result = await Agent.prompt(prompt, {
    apiKey: api_key,
    model: { id: model },
    local: {
      cwd: golden_project,
      settingSources: setting_sources,
    },
  });
  return {
    status: result.status,
    text: result.result || '',
    run_id: result.id || null,
    error: result.error || null,
  };
}

export function parse_skill_description(skill_md) {
  const match = skill_md.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return '';
  const description_line = match[1]
    .split('\n')
    .find((line) => line.startsWith('description:'));
  if (!description_line) return '';
  return description_line.replace(/^description:\s*/, '').trim();
}

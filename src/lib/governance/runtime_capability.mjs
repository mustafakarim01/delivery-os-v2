/**
 * Runtime capability registry for observed Cursor interaction results (DEC-011).
 *
 * A returned custom-subagent result can support an execution observation.
 * Hook order and producer identity never authorize or certify execution.
 * HITL is never a capability-bus gate:
 *   - interview_ready is deprecated and always false (not a gate)
 *   - hitl_status is attempt_required | observed_after_ui (diagnostic)
 *   - session_attested --ask-question is diagnostic inventory only
 *   - subagentStart never certifies HITL by inheritance
 *
 * Authority: DEC-011 and packages/official-docs/sources/cursor/cursor-hooks.md
 *           packages/official-docs/sources/cursor/cursor-agent-overview.md
 *           packages/official-docs/sources/cursor/cursor-acp.md
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import YAML from 'yaml';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';

export const RUNTIME_MODES = Object.freeze([
  'desktop_agent',
  'desktop_plan',
  'cli_acp',
  'cloud',
  'unknown',
]);

export const EVIDENCE_SOURCES = Object.freeze([
  'declared',
  'session_attested',
  'observed',
]);

export const HITL_STATUSES = Object.freeze([
  'attempt_required',
  'observed_after_ui',
]);

function sha256_object(value) {
  return `sha256:${crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex')}`;
}

function now_iso() {
  return new Date().toISOString();
}

export function capability_registry_rel(layout) {
  if (layout?.is_split) return `${layout.machine_root}/runtime/capability-registry.yaml`;
  return 'docs/delivery/runtime/capability-registry.yaml';
}

export function empty_capability_registry() {
  return {
    artifact_role: 'runtime_capability_registry',
    generated_at: now_iso(),
    revision: 3,
    runtimes: {},
  };
}

export function load_capability_registry(root_path, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const relative = capability_registry_rel(layout);
  const absolute_path = resolve_repo_path(root_path, relative);
  if (!fs.existsSync(absolute_path)) {
    return { found: false, document: empty_capability_registry(), absolute_path, layout, relative };
  }
  return {
    found: true,
    document: YAML.parse(fs.readFileSync(absolute_path, 'utf8')),
    absolute_path,
    layout,
    relative,
  };
}

export function save_capability_registry(root_path, document, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const relative = capability_registry_rel(layout);
  const absolute_path = resolve_repo_path(root_path, relative);
  fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
  document.generated_at = now_iso();
  document.revision = 3;
  fs.writeFileSync(absolute_path, YAML.stringify(document));
  return { absolute_path, relative };
}

function empty_layer() {
  return {
    task_tool_available: false,
    pre_tool_use_hooks: false,
    subagent_start_hooks: false,
    fail_closed_hooks: false,
    ask_question_available: false,
    execution_correlation_stable: false,
    at: null,
    notes: null,
    evidence_digest: null,
    session_ref: null,
  };
}

function normalize_runtime_entry(runtime_mode, raw = {}) {
  if (raw.declared || raw.observed || raw.session_attested) {
    return {
      runtime_mode,
      declared: { ...empty_layer(), ...(raw.declared || {}) },
      session_attested: { ...empty_layer(), ...(raw.session_attested || {}) },
      observed: { ...empty_layer(), ...(raw.observed || {}) },
    };
  }
  const legacy_source = raw.evidence_source || 'declared';
  const layer = {
    task_tool_available: Boolean(raw.task_tool_available),
    pre_tool_use_hooks: Boolean(raw.pre_tool_use_hooks),
    subagent_start_hooks: Boolean(raw.subagent_start_hooks),
    fail_closed_hooks: Boolean(raw.fail_closed_hooks),
    ask_question_available: Boolean(raw.ask_question_available),
    execution_correlation_stable: Boolean(raw.execution_correlation_stable),
    at: raw.probed_at || null,
    notes: raw.notes || null,
    evidence_digest: raw.evidence_digest || null,
  };
  const entry = {
    runtime_mode,
    declared: empty_layer(),
    session_attested: empty_layer(),
    observed: empty_layer(),
  };
  if (legacy_source === 'observed') entry.observed = layer;
  else if (legacy_source === 'session_attested') entry.session_attested = layer;
  else entry.declared = layer;
  return entry;
}

function derive_entry(entry) {
  const observed = entry.observed || empty_layer();
  const session = entry.session_attested || empty_layer();
  const declared = entry.declared || empty_layer();
  const agent_execution_allowed = Boolean(
    observed.task_tool_available
    && observed.task_execution_id,
  );
  // Diagnostic only — never a mutation or identity gate.
  const ask_question_available = Boolean(observed.ask_question_available);
  const hitl_status = ask_question_available ? 'observed_after_ui' : 'attempt_required';
  return {
    ...entry,
    task_tool_available: Boolean(observed.task_tool_available),
    pre_tool_use_hooks: Boolean(observed.pre_tool_use_hooks),
    subagent_start_hooks: Boolean(observed.subagent_start_hooks),
    fail_closed_hooks: Boolean(observed.fail_closed_hooks),
    execution_correlation_stable: Boolean(observed.execution_correlation_stable),
    ask_question_available,
    session_attested_ask_question_diagnostic: Boolean(session.ask_question_available),
    agent_execution_allowed,
    hitl_status,
    // Deprecated capability-bus field — always false; never gate delegation.
    interview_ready: false,
    evidence_source: agent_execution_allowed
      ? 'observed'
      : (session.at ? 'session_attested' : (declared.at ? 'declared' : 'unproven')),
    declared_only_claim: Boolean(declared.at && !observed.at),
  };
}

function write_layer(probe = {}, notes = null) {
  return {
    task_tool_available: Boolean(probe.task_tool_available),
    pre_tool_use_hooks: Boolean(probe.pre_tool_use_hooks),
    subagent_start_hooks: Boolean(probe.subagent_start_hooks),
    fail_closed_hooks: Boolean(probe.fail_closed_hooks),
    ask_question_available: Boolean(probe.ask_question_available),
    execution_correlation_stable: Boolean(probe.execution_correlation_stable),
    at: now_iso(),
    notes: notes || probe.notes || null,
    evidence_digest: sha256_object(probe || {}),
    session_ref: probe.session_ref || null,
    task_execution_id: probe.task_execution_id || null,
  };
}

/**
 * CLI / inventory probe. Never certifies agent execution or HITL.
 */
export function record_capability_probe({
  root_path,
  runtime_mode,
  probe,
  evidence_source = 'declared',
  options = {},
}) {
  if (!RUNTIME_MODES.includes(runtime_mode)) {
    return { ok: false, error: `unsupported runtime_mode ${runtime_mode}` };
  }
  if (!EVIDENCE_SOURCES.includes(evidence_source)) {
    return { ok: false, error: `unsupported evidence_source ${evidence_source}` };
  }
  const loaded = load_capability_registry(root_path, options);
  const document = loaded.document;
  const current = normalize_runtime_entry(
    runtime_mode,
    document.runtimes?.[runtime_mode] || {},
  );
  const layer = write_layer(probe);
  if (evidence_source === 'observed') current.observed = layer;
  else if (evidence_source === 'session_attested') current.session_attested = layer;
  else current.declared = layer;

  const entry = derive_entry(current);
  document.runtimes[runtime_mode] = entry;
  const saved = save_capability_registry(root_path, document, { ...options, layout: loaded.layout });
  return { ok: true, entry, ...saved };
}

/**
 * Record an observed custom-subagent result.
 */
export function record_observed_runtime_evidence({
  root_path,
  runtime_mode = 'desktop_agent',
  task_execution_id = null,
  session_ref = null,
  ask_question_available = null, // ignored — hooks cannot certify HITL
  notes = null,
  options = {},
}) {
  void ask_question_available;
  const loaded = load_capability_registry(root_path, options);
  const document = loaded.document;
  const current = normalize_runtime_entry(
    runtime_mode,
    document.runtimes?.[runtime_mode] || {},
  );
  // Preserve prior observed_after_ui from record_observed_hitl_outcome only.
  const previous_observed_ask = Boolean(current.observed?.ask_question_available);
  current.observed = write_layer({
    task_tool_available: Boolean(task_execution_id),
    pre_tool_use_hooks: false,
    subagent_start_hooks: false,
    fail_closed_hooks: false,
    ask_question_available: previous_observed_ask,
    execution_correlation_stable: Boolean(task_execution_id),
    task_execution_id,
    session_ref,
    notes: notes || 'Observed from a returned Cursor custom-subagent result',
  });
  const entry = derive_entry(current);
  document.runtimes[runtime_mode] = entry;
  const saved = save_capability_registry(root_path, document, { ...options, layout: loaded.layout });
  return { ok: true, entry, ...saved };
}

/**
 * Record that parent Desktop Ask questions or ACP cursor/ask_question succeeded
 * in this session. Diagnostic only — does not set interview_ready or authorize
 * recording by itself (a schema-valid confirmed bridge envelope is required).
 */
export function record_observed_hitl_outcome({
  root_path,
  runtime_mode = 'desktop_agent',
  session_ref = null,
  interaction_mode = 'ask_question',
  notes = null,
  options = {},
}) {
  const loaded = load_capability_registry(root_path, options);
  const document = loaded.document;
  const current = normalize_runtime_entry(
    runtime_mode,
    document.runtimes?.[runtime_mode] || {},
  );
  const prior = current.observed || empty_layer();
  current.observed = write_layer({
    task_tool_available: prior.task_tool_available,
    pre_tool_use_hooks: prior.pre_tool_use_hooks,
    subagent_start_hooks: prior.subagent_start_hooks,
    fail_closed_hooks: prior.fail_closed_hooks,
    ask_question_available: true,
    execution_correlation_stable: prior.execution_correlation_stable,
    task_execution_id: prior.task_execution_id,
    session_ref: session_ref || prior.session_ref,
    notes: notes || `Observed parent HITL via ${interaction_mode} (DEC-011 diagnostic)`,
  });
  const entry = derive_entry(current);
  document.runtimes[runtime_mode] = entry;
  const saved = save_capability_registry(root_path, document, { ...options, layout: loaded.layout });
  return { ok: true, entry, ...saved };
}

export function assess_runtime_capability(root_path, runtime_mode = 'unknown', options = {}) {
  const loaded = load_capability_registry(root_path, options);
  const raw = loaded.document?.runtimes?.[runtime_mode] || null;
  if (!raw) {
    return {
      status: 'attempt_required',
      agent_execution_allowed: false,
      ask_question_available: false,
      hitl_status: 'attempt_required',
      interview_ready: false,
      blockers: [{
        kind: 'runtime_capability_attempt_required',
        severity: 'diagnostic',
        message: `Runtime ${runtime_mode} has no current-session custom-subagent result`,
        remediation: 'Invoke the scoped custom subagent and retain the returned runtime result; hooks and CLI inventory are diagnostic only.',
      }],
      entry: null,
    };
  }
  const entry = derive_entry(normalize_runtime_entry(runtime_mode, raw));
  const requested_session_ref = options.session_ref
    || process.env.DELIVERY_OS_SESSION_REF
    || null;
  const observed_session_ref = entry.observed?.session_ref || null;
  const current_session_observed = Boolean(
    requested_session_ref
    && observed_session_ref
    && requested_session_ref === observed_session_ref,
  );
  const current_agent_execution_allowed = Boolean(
    entry.agent_execution_allowed && current_session_observed,
  );
  const current_ask_question_available = Boolean(
    requested_session_ref
    && entry.observed?.session_ref === requested_session_ref
    && entry.observed?.ask_question_available,
  );
  const hitl_status = current_ask_question_available ? 'observed_after_ui' : 'attempt_required';
  const blockers = [];
  if (!current_agent_execution_allowed) {
    blockers.push({
      kind: 'runtime_capability_attempt_required',
      severity: 'diagnostic',
      message: requested_session_ref
        ? `Runtime ${runtime_mode} has no custom-subagent result for session ${requested_session_ref}`
        : `Runtime ${runtime_mode} capability is late-bound; no active session identity was supplied`,
      remediation: 'Invoke the scoped custom subagent and retain its returned runtime result.',
    });
  }
  return {
    status: current_agent_execution_allowed ? 'ready' : 'attempt_required',
    agent_execution_allowed: current_agent_execution_allowed,
    ask_question_available: current_ask_question_available,
    hitl_status,
    interview_ready: false,
    blockers,
    entry: {
      ...entry,
      current_session_observed,
      hitl_status,
    },
  };
}

/**
 * HITL is attempt-in-flow (DEC-011 parent-asks-first). It never authorizes mutations.
 * interview_ready is always false.
 */
export function assess_interview_readiness(root_path, runtime_mode = 'unknown', options = {}) {
  const assessment = assess_runtime_capability(root_path, runtime_mode, options);
  const blockers = [...assessment.blockers];
  if (assessment.hitl_status !== 'observed_after_ui') {
    blockers.push({
      kind: 'ask_question_attempt_required',
      severity: 'diagnostic',
      message: 'Parent Ask questions (or ACP cursor/ask_question) is attempt-in-flow after brief shows open interview questions',
      remediation: 'Parent Agent asks first via Cursor Ask questions using brief/interview-gate prompts; record only through the schema-valid CLI contract. See docs/delivery/runbooks/interview-cursor-hitl-matrix.md (DEC-011).',
    });
  }
  return {
    ...assessment,
    interview_ready: false,
    hitl_status: assessment.hitl_status || 'attempt_required',
    blockers,
    status: 'attempt_required',
  };
}

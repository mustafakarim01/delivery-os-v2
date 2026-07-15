import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { compute_delivery_brief } from '../brief/compute_brief.mjs';
import { detect_layout_from_disk } from '../governance/delivery_layout.mjs';
import { collect_router_validation_errors } from '../governance/router_validation.mjs';
import { get_blocking_questions } from '../governance/interview.mjs';
import { get_unresolved_invalidations } from '../governance/invalidations.mjs';
import { read_audit_events, validate_audit_coverage } from '../governance/audit.mjs';
import { validate_progress_document, validate_registry_document, validate_config_document } from '../schema/validate.mjs';
import { revalidate_evidence_hashes } from '../governance/evidence.mjs';
import { validate_full_config } from '../adapters/validate_config.mjs';
import { validate_locked_config_integrity } from '../adapters/validate_config_integrity.mjs';
import { diagnose_frameio_config } from '../setup/frameio_doctor.mjs';
import { load_interview_domains } from '../brief/load_project_brief.mjs';
import { PHASES } from '../governance/phases.mjs';
import { parse as parse_yaml } from 'yaml';
import { validate_full_journey_media_required } from '../governance/handoff_media.mjs';
import { po_chat_audit_gate_errors } from '../governance/po_chat_audit.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

const AUDIT_DIMENSIONS = [
  { id: 'A', label: 'Governance integrity' },
  { id: 'B', label: 'Interview & requirements truth' },
  { id: 'C', label: 'Journey / feature documentation-first' },
  { id: 'D', label: 'Workplace & discovery reality' },
  { id: 'E', label: 'Client-facing media & review theater' },
  { id: 'F', label: 'Implementation trace vs code' },
  { id: 'G', label: 'Runtime / UX viability' },
  { id: 'H', label: 'Handoff readiness' },
];

const FALSE_PASS_PATTERNS = [
  {
    id: 'FP-001',
    label: 'Frame.io zero comments treated as signoff',
    skill: 'delivery-approval',
    hunt: 'review_closed or client_signoff without po_explicit_approval or chat audit evidence',
  },
  {
    id: 'FP-002',
    label: 'Placeholder media passes hash checks',
    skill: 'delivery-journey-artifacts',
    hunt: 'client-brief.pdf or walkthrough.mp4 with trivial/stale/English-only content',
  },
  {
    id: 'FP-003',
    label: 'Approval without audit event',
    skill: 'delivery-orchestrator',
    hunt: 'progress.approvals entries missing matching audit log events',
  },
  {
    id: 'FP-004',
    label: 'Implementation trace without honest code',
    skill: 'delivery-implementation',
    hunt: 'trace_rows present but changed_files are stub/TODO-only',
  },
  {
    id: 'FP-005',
    label: 'Terminal phase with incomplete setup',
    skill: 'delivery-router',
    hunt: 'phase 13 approved while router validation reports setup incomplete',
  },
  {
    id: 'FP-006',
    label: 'Workplace validation theater',
    skill: 'delivery-workplace-validation',
    hunt: 'phase 04 approved without meeting complete in workplace-validation.yaml',
  },
];

export { AUDIT_DIMENSIONS, FALSE_PASS_PATTERNS };

export function detect_false_pass_findings({ progress, project_root, config, registry }) {
  const findings = [];
  if (!progress) return findings;

  for (const phase_id of ['07_prototype_visual_ux_review', '08_prototype_approval', '12_production_visual_ux_review', '13_client_handoff']) {
    const reconciliation_records = (progress.evidence || []).filter(
      (record) => record.type === 'feedback_reconciliation' && record.scope?.phase === phase_id,
    );
    for (const record of reconciliation_records) {
      const signoff = record.scope?.review_closed === true
        || record.scope?.client_signoff_obtained === true
        || record.scope?.product_owner_signoff_obtained === true
        || record.scope?.po_explicit_approval === true;
      if (!signoff) continue;
      const chat_audit_records = (progress.evidence || []).filter(
        (item) => item.type === 'po_chat_audit' && item.scope?.phase === phase_id,
      );
      if (!chat_audit_records.length) {
        findings.push({
          finding_id: `FP-001-${phase_id}`,
          severity: 'P0',
          label: FALSE_PASS_PATTERNS[0].label,
          status: 'open',
          false_pass_pattern_id: 'FP-001',
          evidence: [phase_id, record.path],
        });
      }
    }
  }

  const audit_errors = validate_audit_coverage(progress, project_root);
  if (audit_errors.length) {
    findings.push({
      finding_id: 'FP-003-audit-coverage',
      severity: 'P1',
      label: FALSE_PASS_PATTERNS[2].label,
      status: 'open',
      false_pass_pattern_id: 'FP-003',
      evidence: audit_errors.slice(0, 5),
    });
  }

  if (progress.phases?.['04_workplace_journey_validation']?.status === 'approved' && project_root) {
    const layout = detect_layout_from_disk(project_root, config);
    const workplace_path = path.join(project_root, layout.workplace_validation_rel || 'docs/delivery/research/workplace-validation.yaml');
    if (fs.existsSync(workplace_path)) {
      try {
        const workplace_doc = read_yaml_sync(workplace_path);
        if (workplace_doc?.meeting?.status !== 'complete') {
          findings.push({
            finding_id: 'FP-006-workplace',
            severity: 'P1',
            label: FALSE_PASS_PATTERNS[5].label,
            status: 'open',
            false_pass_pattern_id: 'FP-006',
            evidence: [workplace_path],
          });
        }
      } catch {
        // parse errors handled elsewhere
      }
    }
  }

  if (progress.phases?.['13_client_handoff']?.status === 'approved' && registry && config) {
    const full_media = validate_full_journey_media_required(progress, registry, config, {
      phase_id: '13_client_handoff',
    });
    if (!full_media.valid) {
      findings.push({
        finding_id: 'FP-002-handoff-media',
        severity: 'P0',
        label: 'Handoff approved without full journey media',
        status: 'open',
        false_pass_pattern_id: 'FP-002',
        evidence: full_media.errors.slice(0, 5),
      });
    }
  }

  for (const phase_id of ['07_prototype_visual_ux_review', '08_prototype_approval', '12_production_visual_ux_review', '13_client_handoff']) {
    if (progress.phases?.[phase_id]?.status === 'approved' && project_root) {
      const chat_errors = po_chat_audit_gate_errors(progress, project_root, phase_id);
      if (chat_errors.length) {
        findings.push({
          finding_id: `FP-001-approved-${phase_id}`,
          severity: 'P0',
          label: 'Approved client-facing phase missing po_chat_audit',
          status: 'open',
          false_pass_pattern_id: 'FP-001',
          evidence: chat_errors,
        });
      }
    }
  }

  return findings;
}

function exists(file_path) {
  return fs.existsSync(file_path);
}

function read_yaml_sync(file_path) {
  return parse_yaml(fs.readFileSync(file_path, 'utf8'));
}

function phase_index(phase_id) {
  if (!phase_id) return -1;
  return PHASES.indexOf(phase_id);
}

function collect_validation_errors({
  project_root,
  validation_mode,
  progress,
  config,
  registry,
  interview_domains,
  layout,
  config_path,
  legacy_map_path,
}) {
  const errors = [];
  errors.push(...layout.validate_structure_errors());

  if (progress) {
    const progress_result = validate_progress_document(progress, {
      require_interview_complete_for_discovery: true,
      require_adapter_lock: true,
      require_audit: true,
      config_exists: exists(config_path),
      config,
      registry,
      interview_domains,
      root_path: project_root,
      validation_mode,
      layout,
    });
    if (!progress_result.valid) errors.push(...progress_result.errors);
    errors.push(...revalidate_evidence_hashes(progress, project_root, { validation_mode }));
  }

  if (registry) {
    const registry_result = validate_registry_document(registry);
    if (!registry_result.valid) errors.push(...registry_result.errors.map((error) => `registry ${error}`));
  }

  if (exists(config_path)) {
    const config_data = config || read_yaml_sync(config_path);
    const config_result = validate_config_document(config_data);
    if (!config_result.valid) errors.push(...config_result.errors.map((error) => `config ${error}`));
    if (progress?.project?.adapter_locked) {
      errors.push(...validate_locked_config_integrity(progress, config_path, config_data));
    } else {
      const full_config_result = validate_full_config(config_data);
      if (!full_config_result.valid) {
        errors.push(...full_config_result.errors.map((error) => `config ${error}`));
      }
    }
  }

  if (validation_mode === 'router' && progress) {
    errors.push(...collect_router_validation_errors({
      project_root,
      progress,
      config,
      registry,
      interview_domains,
      legacy_map_exists: exists(legacy_map_path),
      legacy_needs_classification: exists(legacy_map_path)
        ? read_yaml_sync(legacy_map_path).status === 'needs_classification'
        : false,
    }));
  }

  return errors;
}

function build_conditional_commands({ progress, config, project_root }) {
  const commands = [];
  const current_phase = progress?.project?.current_phase;
  const phase_num = phase_index(current_phase);
  const frameio_enabled = Boolean(config?.adapters?.frameio?.enabled);
  const app_surfaces = progress?.app_surfaces?.records?.length > 0;
  const layout = detect_layout_from_disk(project_root, config);
  const review_journeys_root = path.join(project_root, layout.journeys_review_parent_rel || 'docs/delivery/review/journeys');
  const has_client_media = exists(review_journeys_root)
    && fs.readdirSync(review_journeys_root, { withFileTypes: true }).some((entry) => entry.isDirectory());

  if (frameio_enabled) {
    commands.push({ id: 'frameio_doctor', command: 'delivery-os frameio doctor', reason: 'Frame.io enabled in delivery.config.yaml' });
  }

  if (phase_num >= 2 || app_surfaces) {
    commands.push(
      { id: 'app_surface_scan', command: 'delivery-os app-surface scan', reason: 'Phase ≥ 02 or app surfaces exist' },
      { id: 'app_surface_validate', command: 'delivery-os app-surface validate', reason: 'Phase ≥ 02 or app surfaces exist' },
    );
  }

  if (phase_num >= 7 || has_client_media) {
    commands.push(
      { id: 'qa_journey_review_packages', command: 'delivery-os qa journey-review-packages', reason: 'Phase ≥ 07 or client-facing media exists' },
      { id: 'qa_walkthrough_content', command: 'delivery-os qa walkthrough-content', reason: 'Phase ≥ 07 or client-facing media exists' },
      { id: 'qa_walkthrough_recording', command: 'delivery-os qa walkthrough-recording', reason: 'Phase ≥ 07 or client-facing media exists' },
    );
  }

  const wcag_script = path.join(project_root, '.cursor/skills/delivery-ui-ux-review/scripts/validate_wcag_aa.mjs');
  if (exists(wcag_script)) {
    commands.push({
      id: 'wcag_aa',
      command: `node .cursor/skills/delivery-ui-ux-review/scripts/validate_wcag_aa.mjs --project-root .`,
      reason: 'WCAG validator script present',
    });
  }

  return commands;
}

function run_command_capture(project_root, command_line) {
  const result = spawnSync(command_line, {
    cwd: project_root,
    encoding: 'utf8',
    shell: true,
    env: process.env,
  });
  return {
    command: command_line,
    exit_code: result.status ?? 1,
    stdout: result.stdout || '',
    stderr: result.stderr || '',
  };
}

function build_governance_signals({ progress, project_root }) {
  const signals = [];
  if (!progress) {
    signals.push({ kind: 'missing_progress', severity: 'P0', message: 'docs/delivery/progress.yaml missing or unreadable' });
    return signals;
  }

  const blocking_questions = get_blocking_questions(progress.interview);
  if (blocking_questions.length) {
    signals.push({
      kind: 'blocking_interview',
      severity: 'P0',
      message: `${blocking_questions.length} blocking interview question(s)`,
      evidence: blocking_questions.map((q) => q.id),
    });
  }

  const unresolved = get_unresolved_invalidations(progress.invalidations);
  if (unresolved.length) {
    signals.push({
      kind: 'unresolved_invalidations',
      severity: 'P0',
      message: `${unresolved.length} unresolved invalidation(s)`,
      evidence: unresolved.map((item) => item.id),
    });
  }

  const audit_errors = validate_audit_coverage(progress, project_root);
  if (audit_errors.length) {
    signals.push({
      kind: 'missing_audit_events',
      severity: 'P1',
      message: `${audit_errors.length} approval(s) missing audit events`,
      evidence: audit_errors,
    });
  }

  for (const [phase_id, phase_state] of Object.entries(progress.phases || {})) {
    if (phase_state?.status === 'approved' && !phase_state.approval_id) {
      signals.push({
        kind: 'approved_without_approval_id',
        severity: 'P0',
        message: `Phase ${phase_id} approved without approval_id`,
        evidence: [phase_id],
      });
    }
  }

  return signals;
}

function build_coverage_matrix({ progress, config }) {
  const current_phase = progress?.project?.current_phase;
  const phase_num = phase_index(current_phase);

  return AUDIT_DIMENSIONS.map((dimension) => {
    let status = 'unknown';
    let notes = 'Requires Phase 2 agent audit';

    if (dimension.id === 'F' && phase_num >= 0 && phase_num < 9) {
      status = 'n/a';
      notes = 'Before implementation planning';
    }
    if (dimension.id === 'G') {
      status = 'unknown';
      notes = 'Requires runnable app and browser walk';
    }
    if (dimension.id === 'H' && phase_num >= 0 && phase_num < 12) {
      status = 'n/a';
      notes = 'Before production visual review / handoff';
    }

    return { ...dimension, status, notes };
  });
}

export function compute_viability_audit({
  project_root,
  run_baseline = false,
  cli_path = path.join(package_root, 'src/cli/delivery-os.mjs'),
}) {
  const interview_domains = load_interview_domains();
  const config_path = path.join(project_root, 'delivery.config.yaml');
  const config = exists(config_path) ? read_yaml_sync(config_path) : null;
  const layout = detect_layout_from_disk(project_root, config);
  const progress_path = layout.progress_abs();
  const registry_path = layout.registry_abs();
  const legacy_map_path = layout.legacy_map_abs();
  const progress = exists(progress_path) ? read_yaml_sync(progress_path) : null;
  const registry = exists(registry_path) ? read_yaml_sync(registry_path) : null;

  const validation_results = {};
  for (const mode of ['local', 'ci', 'router']) {
    validation_results[mode] = {
      ok: false,
      errors: collect_validation_errors({
        project_root,
        validation_mode: mode,
        progress,
        config,
        registry,
        interview_domains,
        layout,
        config_path,
        legacy_map_path,
      }),
    };
    validation_results[mode].ok = validation_results[mode].errors.length === 0;
  }

  const frameio_doctor = diagnose_frameio_config(project_root, config);
  const brief = compute_delivery_brief({
    project_root,
    progress,
    config,
    registry,
    frameio_doctor,
    interview_domains,
    legacy_map_exists: exists(legacy_map_path),
    legacy_needs_classification: exists(legacy_map_path)
      ? read_yaml_sync(legacy_map_path).status === 'needs_classification'
      : false,
  });

  const baseline_commands = [
    { id: 'brief', command: `node "${cli_path}" brief --json` },
    { id: 'status', command: `node "${cli_path}" status` },
    { id: 'validate_local', command: `node "${cli_path}" validate --validation-mode local` },
    { id: 'validate_ci', command: `node "${cli_path}" validate --validation-mode ci` },
    { id: 'validate_router', command: `node "${cli_path}" validate --validation-mode router` },
  ];

  const conditional_commands = build_conditional_commands({ progress, config, project_root });
  const command_runs = {};

  if (run_baseline) {
    for (const entry of [...baseline_commands, ...conditional_commands]) {
      command_runs[entry.id] = run_command_capture(project_root, entry.command);
    }
  }

  const governance_signals = build_governance_signals({ progress, project_root });
  const audit_events_count = read_audit_events(project_root).length;
  const findings = detect_false_pass_findings({ progress, project_root, config, registry });

  return {
    generated_at: new Date().toISOString(),
    skill: 'delivery-viability-audit',
    project_root,
    claimed_phase: progress?.project?.current_phase || null,
    specialist_skill: brief?.phase?.specialist_skill || 'delivery-viability-audit',
    mechanical_validate: {
      local: validation_results.local.ok,
      ci: validation_results.ci.ok,
      router: validation_results.router.ok,
    },
    validation_errors: {
      local: validation_results.local.errors,
      ci: validation_results.ci.errors,
      router: validation_results.router.errors,
    },
    brief_blockers: brief?.blockers || [],
    governance_signals,
    audit_events_count,
    conditional_commands,
    baseline_commands,
    command_runs: run_baseline ? command_runs : null,
    false_pass_patterns: FALSE_PASS_PATTERNS,
    audit_dimensions: AUDIT_DIMENSIONS,
    coverage_matrix: build_coverage_matrix({ progress, config }),
    phase_2_instructions: {
      output_template: '.cursor/skills/delivery-viability-audit/assets/output-template.md',
      paste_prompt: '.cursor/skills/delivery-viability-audit/assets/paste-prompt.md',
      audit_dimensions: '.cursor/skills/delivery-viability-audit/references/audit-dimensions.md',
    },
    phase_3_instructions: {
      remediation_interview: '.cursor/skills/delivery-viability-audit/references/remediation-interview.md',
      rule: 'Do not edit until user confirms remediation plan after Phase 3 interview',
    },
    findings,
    open_p0_p1_count: findings.filter(
      (finding) => finding.status === 'open' && ['P0', 'P1'].includes(finding.severity),
    ).length,
    unknowns: [],
    suggested_remediation_phases: [],
  };
}

export function viability_audit_enforce_fails(result) {
  return (result?.open_p0_p1_count || 0) > 0 || result?.findings?.some(
    (finding) => finding.status === 'open' && finding.severity === 'P0',
  );
}

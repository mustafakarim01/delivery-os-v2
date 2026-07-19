import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PHASES, PHASE_LABELS } from '../governance/phases.mjs';
import { get_blocking_questions } from '../governance/interview.mjs';
import { compute_next_step } from '../governance/next_step.mjs';
import { PHASE_REQUIRED_EVIDENCE, CLIENT_FACING_PHASES, validate_phase_evidence } from '../governance/phase_evidence.mjs';
import { detect_setup_status } from '../setup/detect.mjs';
import { detect_layout_from_disk } from '../governance/delivery_layout.mjs';
import { resolve_project } from '../workspace/registry.mjs';
import { list_boundary_journey_ids, list_media_journey_ids } from '../governance/media_package.mjs';
import { assess_design_rationale_health } from '../governance/design_rationale_health.mjs';
import {
  build_meeting_prompt,
  load_workplace_validation,
  meeting_is_completed,
} from '../governance/workplace_validation.mjs';
import { resolve_current_phase_readme } from '../governance/phase_docs.mjs';
import { PHASE_DOC_RELATIVE, PHASE_SPECIALIST_SKILLS } from '../governance/phase_registry.mjs';
import {
  build_delegation_contract,
  build_delegation_work_plan_steps,
} from './build_delegation_contract.mjs';
import { summarize_cursor_audit } from '../governance/cursor_audit_coverage.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

const OFFICIAL_DOC_PATHS = {
  agentskills_spec: 'packages/official-docs/sources/agentskills/agentskills-spec.md',
  agentskills_best_practices: 'packages/official-docs/sources/agentskills/agentskills-best-practices.md',
  cursor_skills: 'packages/official-docs/sources/cursor/cursor-skills.md',
  cursor_mcp: 'packages/official-docs/sources/cursor/cursor-mcp.md',
  wcag_22: 'packages/official-docs/sources/wcag/wcag-22-spec.md',
  wai_aria_apg: 'packages/official-docs/sources/wai/wai-aria-apg.md',
  tailwind_responsive: 'packages/official-docs/sources/tailwind/tailwind-responsive-design.md',
  tailwind_theme: 'packages/official-docs/sources/tailwind/tailwind-theme.md',
  shadcn_docs: 'packages/official-docs/sources/shadcn/shadcn-introduction.md',
  inertia_forms: 'packages/official-docs/sources/inertia/inertia-forms.md',
  frameio_comments: 'packages/official-docs/sources/frameio/frameio-comments-list.mdx',
  herd_installation: 'packages/official-docs/sources/laravel/herd-installation.md',
  shopify_theme_check: 'packages/official-docs/sources/shopify/shopify-theme-check.md',
};

const STACK_OFFICIAL_DOCS = {
  laravel: ['herd_installation', 'inertia_forms', 'tailwind_responsive', 'tailwind_theme', 'shadcn_docs'],
  shopify: ['shopify_theme_check'],
  wordpress: ['herd_installation'],
  unknown: [],
};

const DESIGN_PHASE_IDS = new Set([
  '05_prototype_planning',
  '06_prototype_build',
  '07_prototype_visual_ux_review',
  '12_production_visual_ux_review',
]);

function resolve_current_phase(progress) {
  const explicit = progress?.project?.current_phase;
  if (explicit && PHASES.includes(explicit)) return explicit;

  for (const phase_id of PHASES) {
    const status = progress?.phases?.[phase_id]?.status;
    if (status === 'in_progress' || status === 'blocked') return phase_id;
  }
  return explicit || null;
}

function list_journeys(registry) {
  return Object.keys(registry?.journeys || {}).sort();
}

function list_features(registry) {
  return Object.keys(registry?.features || {}).sort();
}

function build_quality_bar(config, stack) {
  const standards = config?.standards || {};
  return {
    accessibility_target: standards.accessibility_target || 'WCAG 2.2 AA',
    visual_review_required: standards.visual_review_required !== false,
    refactor_review_required: standards.refactor_review_required !== false,
    official_docs_required: standards.official_docs_required !== false,
    custom_code_naming: standards.custom_code_naming || 'snake_case',
    stack,
  };
}

function build_mcp_actions({ phase_id, project_entry, config, frameio_enabled }) {
  const actions = [];

  if (project_entry?.herd_domain) {
    actions.push({
      server: 'cursor-ide-browser',
      action: 'browser_navigate',
      url: `https://${project_entry.herd_domain}`,
      reason: 'Open local Herd site for UI review and screenshot capture',
    });
  }

  actions.push({
    server: 'user-herd',
    action: 'get_all_sites',
    reason: 'Resolve Herd site metadata for local development',
  });

  if (config?.stack?.primary === 'shopify' || project_entry?.stack === 'shopify') {
    actions.push({
      server: 'user-shopify-dev-mcp',
      action: 'theme_dev',
      reason: 'Run Shopify theme development checks when applicable',
    });
  }

  if (frameio_enabled && CLIENT_FACING_PHASES.has(phase_id)) {
    actions.push({
      server: 'frameio',
      action: 'use_official_mcp',
      url: 'https://next.developer.frame.io/_mcp/server',
      reason: 'Push review package, wait for user review, fetch comments via V4 API',
    });
  }

  return actions;
}

function build_official_doc_refs(stack, phase_id) {
  const keys = new Set(['agentskills_spec', 'cursor_skills', 'cursor_mcp']);
  for (const key of STACK_OFFICIAL_DOCS[stack] || []) keys.add(key);
  if (DESIGN_PHASE_IDS.has(phase_id)) {
    keys.add('wai_aria_apg');
    keys.add('tailwind_responsive');
    keys.add('tailwind_theme');
    keys.add('shadcn_docs');
    keys.add('inertia_forms');
  }
  if (phase_id === '07_prototype_visual_ux_review' || phase_id === '12_production_visual_ux_review') {
    keys.add('wcag_22');
  }
  if (CLIENT_FACING_PHASES.has(phase_id)) {
    keys.add('frameio_comments');
  }

  return [...keys].map((key) => ({
    key,
    path: path.join(package_root, OFFICIAL_DOC_PATHS[key]),
    source: OFFICIAL_DOC_PATHS[key],
  })).filter((entry) => fs.existsSync(entry.path));
}

export function build_blockers({
  next_step,
  setup_status,
  blocking_questions,
  frameio_doctor,
}) {
  const blockers = [];

  if (setup_status && !setup_status.setup_complete) {
    blockers.push({
      kind: 'setup_incomplete',
      message: `Setup incomplete: ${(setup_status.missing_steps || []).join(', ') || 'unknown step'}`,
      remediation: 'delivery-os setup',
    });
  }

  for (const question of blocking_questions) {
    blockers.push({
      kind: 'interview_blocking',
      message: `${question.id}: ${question.prompt}`,
      remediation: `DEC-011 parent-asks-first: parent Agent invokes Cursor AskQuestion for ${question.id} using brief/interview-gate prompts/options, validates the local operator envelope, and records through the deterministic structured_bridge CLI contract; ACP cursor/ask_question is the durable alternate; if no structured surface appears, stop with cursor_hitl_surface_unspecified; delivery-interview may verify but does not provide identity authority`,
    });
  }

  if (frameio_doctor?.errors?.length) {
    for (const error of frameio_doctor.errors) {
      blockers.push({
        kind: 'frameio_drift',
        message: error,
        remediation: 'delivery-os frameio interview',
      });
    }
  }

  if (next_step?.title && /Repair|Unblock|Complete|Run legacy|Run the Delivery OS setup wizard/.test(next_step.title)) {
    blockers.push({
      kind: 'next_step_gate',
      message: next_step.title,
      remediation: next_step.action,
    });
  }

  return blockers;
}

function build_scoped_action({
  phase_id,
  specialist_skill,
  journeys,
  boundary_journeys,
  media_journeys,
  herd_domain,
}) {
  if (phase_id === '07_prototype_visual_ux_review') {
    const journey_scope = journeys.length ? journeys.join(', ') : 'active registry journeys';
    const herd_url = herd_domain ? `https://${herd_domain}` : 'the Herd .test domain';
    const boundary_note = boundary_journeys.length
      ? ` For boundary journeys (${boundary_journeys.join(', ')}), complete boundary exception review via future-state docs and registered exception artifacts — do not fabricate prototype media.`
      : '';
    const media_note = media_journeys.length
      ? ` Capture desktop and mobile browser evidence for media journeys (${media_journeys.join(', ')}) at ${herd_url}.`
      : '';
    return `Delegate via Task tool to subagent ${specialist_skill} for all registry journeys (${journey_scope}):${media_note}${boundary_note} Specialist applies docs/delivery/reviews/visual-review-rubric.yaml, completes WCAG 2.2 AA accessibility review, then parent delegates delivery-verifier before any approval claim.`;
  }
  if (phase_id === '08_prototype_approval') {
    return `Delegate via Task tool to subagent ${specialist_skill}: complete Frame.io review loop (push package, wait for stakeholder review, fetch comments, draft feedback_reconciliation with review_closed: true), then parent delegates delivery-verifier before delivery-os approve --phase 08_prototype_approval.`;
  }
  if (phase_id === '12_production_visual_ux_review') {
    const journey_scope = journeys.length ? journeys.join(', ') : 'active registry journeys';
    const boundary_note = boundary_journeys.length
      ? ` Boundary journeys (${boundary_journeys.join(', ')}): boundary exception review only.`
      : '';
    return `Delegate via Task tool to subagent ${specialist_skill} for all registry journeys (${journey_scope}): capture production desktop and mobile evidence where applicable, apply visual-review-rubric.yaml, complete accessibility review; parent delegates delivery-verifier before approval.${boundary_note}`;
  }
  return `Delegate via Task tool to subagent ${specialist_skill} for ${phase_id}; specialist reads .cursor/skills/${specialist_skill}/SKILL.md before any mutation.`;
}

function build_approval_gaps({ progress, config, phase_id }) {
  const gaps = [];
  if (!progress || !phase_id) return gaps;

  const phase = progress.phases?.[phase_id];
  if (phase?.status !== 'approved') {
    gaps.push({
      kind: 'phase_not_approved',
      message: `${phase_id} status is ${phase?.status || 'unknown'} — approval required before downstream phases`,
      remediation: `delivery-os approve --phase ${phase_id}`,
    });
  }

  const evidence_result = validate_phase_evidence(progress, phase_id, config);
  for (const error of evidence_result.errors || []) {
    gaps.push({
      kind: 'missing_evidence',
      message: error,
      remediation: 'delivery-os evidence add --phase ' + phase_id,
    });
  }

  if (config?.adapters?.frameio?.enabled && CLIENT_FACING_PHASES.has(phase_id)) {
    const phase_evidence = (progress.evidence || []).filter((record) => record.scope?.phase === phase_id);
    const reconciliation = phase_evidence.find((record) => record.type === 'feedback_reconciliation');
    if (!reconciliation) {
      gaps.push({
        kind: 'frameio_reconciliation',
        message: `${phase_id} missing feedback_reconciliation evidence (reconciled: false, review_closed: false)`,
        remediation: 'Complete Frame.io review loop and register reconciliation evidence',
      });
    } else {
      if (reconciliation.scope?.reconciled !== true) {
        gaps.push({
          kind: 'frameio_reconciliation',
          message: `${phase_id} feedback_reconciliation has reconciled: false`,
          remediation: 'Reconcile all comment threads before approval',
        });
      }
      if (reconciliation.scope?.review_closed !== true) {
        gaps.push({
          kind: 'frameio_reconciliation',
          message: `${phase_id} missing explicit review_closed: true on reconciliation record`,
          remediation: 'Obtain stakeholder signoff and set review_closed: true',
        });
      }
    }
  }

  const phase_index = PHASES.indexOf(phase_id);
  if (phase_index >= 0 && phase_index + 1 < PHASES.length) {
    const next_phase = PHASES[phase_index + 1];
    const next_status = progress.phases?.[next_phase]?.status;
    if (next_status === 'blocked') {
      gaps.push({
        kind: 'downstream_blocked',
        message: `${next_phase} is blocked until ${phase_id} is approved`,
        remediation: `Complete ${phase_id} and run delivery-os approve --phase ${phase_id}`,
      });
    }
  }

  return gaps;
}

function build_work_plan({
  phase_id,
  specialist_skill,
  journeys,
  boundary_journeys,
  media_journeys,
  phase_requirements,
  mcp_actions,
  frameio_enabled,
  herd_domain,
  design_rationale,
  delegation,
}) {
  const steps = [];

  if (delegation?.required) {
    steps.push(...build_delegation_work_plan_steps(delegation));
  }

  if (design_rationale?.status && design_rationale.status !== 'ok') {
    if (design_rationale.remediation_steps?.length) {
      for (const remediation_step of design_rationale.remediation_steps) {
        steps.push(`Specialist-owned design rationale remediation: ${remediation_step}`);
      }
    } else if (design_rationale.blockers?.length) {
      steps.push('Specialist resolves design rationale blockers before downstream phase work');
    }
  }

  steps.push(
    'Read docs/delivery/documentation-first-policy.md',
    'Review human-facing artifacts via docs/delivery/REVIEW-INDEX.md',
  );
  if (phase_id) {
    steps.push(`Read phase guide: ${PHASE_DOC_RELATIVE(phase_id)}/README.md`);
    steps.push(`Review phase interview gate: ${PHASE_DOC_RELATIVE(phase_id)}/interview-gate.yaml`);
    steps.push(`Agent CLI reference: ${PHASE_DOC_RELATIVE(phase_id)}/ai-commands.md`);
  }

  if (journeys.length) {
    steps.push(`Scope journeys: ${journeys.join(', ')}`);
  }

  if (phase_id === '03_future_state_journeys_features') {
    steps.push('Ensure every journey step has feature_ids and every feature has feature_markdown + feature_official_doc_refs artifacts');
  }

  if (phase_id === '09_implementation_planning' || phase_id === '10_implementation') {
    steps.push('Map every code change to journey_id, feature_id, acceptance criteria, and official_doc_refs in implementation-trace.yaml');
  }

  if (phase_requirements?.required_feature_artifact_types?.length) {
    steps.push(`Collect required feature artifact types: ${phase_requirements.required_feature_artifact_types.join(', ')}`);
  }

  if (phase_requirements?.evidence_requirements?.length) {
    steps.push(`Collect required evidence types: ${phase_requirements.evidence_requirements.map((item) => item.types.join('|')).join('; ')}`);
  }

  if (phase_id === '07_prototype_visual_ux_review' || phase_id === '12_production_visual_ux_review') {
    steps.push('Apply docs/delivery/reviews/visual-review-rubric.yaml for every registry journey (media capture or boundary_review)');
    if (boundary_journeys.length) {
      steps.push(`Boundary journeys (${boundary_journeys.join(', ')}): review future-state docs and boundary-journey-exception.yaml — no fabricated media`);
    }
    if (media_journeys.length) {
      steps.push(`Media journeys (${media_journeys.join(', ')}): capture desktop + mobile evidence when applicable`);
    }
  }

  if (herd_domain && media_journeys.length) {
    steps.push(`Capture browser evidence at https://${herd_domain} (desktop + mobile when required)`);
  } else if (herd_domain && phase_id !== '07_prototype_visual_ux_review' && phase_id !== '12_production_visual_ux_review') {
    steps.push(`Capture browser evidence at https://${herd_domain} (desktop + mobile when required)`);
  }

  if (frameio_enabled && CLIENT_FACING_PHASES.has(phase_id)) {
    steps.push('Push Frame.io package, ask user to review, wait for "done", fetch comments, draft reconciliation');
  }

  if (mcp_actions.length) {
    steps.push(`Execute MCP actions: ${mcp_actions.map((item) => item.server).join(', ')}`);
  }

  steps.push('Run delivery-os validate before requesting phase approval');
  return steps;
}

export function compute_delivery_brief({
  project_root,
  progress,
  config,
  registry,
  workspace_registry = null,
  project_name = null,
  frameio_doctor = null,
  interview_domains = null,
  legacy_map_exists = false,
  legacy_needs_classification = false,
}) {
  const progress_exists = Boolean(progress);
  const config_exists = Boolean(config);
  const adapter_locked = Boolean(progress?.project?.adapter_locked);
  const layout = detect_layout_from_disk(project_root, config);
  const setup_status = detect_setup_status({
    project_root,
    progress_path: layout.progress_abs(),
    registry_path: layout.registry_abs(),
    legacy_map_path: layout.legacy_map_abs(),
    config_path: path.join(project_root, 'delivery.config.yaml'),
  });

  const next_step = compute_next_step({
    progress_exists,
    progress,
    legacy_map_exists,
    legacy_needs_classification,
    config_exists,
    adapter_locked,
    setup_status,
    config,
    registry,
    root_path: project_root,
    interview_domains,
  });

  const blocking_questions = progress?.interview
    ? get_blocking_questions(progress.interview)
    : [];

  const phase_id = resolve_current_phase(progress);
  const stack = resolve_stack_label(config);
  const project_entry = workspace_registry
    ? resolve_project(workspace_registry, project_name || path.basename(project_root))
    : null;
  const frameio_enabled = Boolean(config?.adapters?.frameio?.enabled);
  const doc_language = config?.project?.doc_language || 'en';
  const journeys = list_journeys(registry);
  const features = list_features(registry);
  const boundary_journeys = list_boundary_journey_ids(registry, progress);
  const media_journeys = list_media_journey_ids(registry, progress);
  const phase_requirements = phase_id ? PHASE_REQUIRED_EVIDENCE[phase_id] : null;
  const specialist_skill = phase_id ? PHASE_SPECIALIST_SKILLS[phase_id] : 'delivery-router';
  const mcp_actions = build_mcp_actions({
    phase_id,
    project_entry,
    config,
    frameio_enabled,
  });
  const design_rationale = assess_design_rationale_health(project_root, {
    progress,
    registry,
    config,
  });
  const blockers = build_blockers({
    next_step,
    setup_status,
    blocking_questions,
    frameio_doctor,
  });
  if (design_rationale.blockers?.length) {
    blockers.push(...design_rationale.blockers);
  }
  const approval_gaps = build_approval_gaps({ progress, config, phase_id });
  const delegation = build_delegation_contract({
    project_root,
    phase_id,
    blockers,
    progress,
    journeys,
    features,
    design_rationale,
    workspace_mode: false,
  });
  if (delegation.delegation_blockers?.length) {
    blockers.push(...delegation.delegation_blockers);
  }
  const future_state_approved = progress?.phases?.['03_future_state_journeys_features']?.status === 'approved';
  const workplace_phase_active = ['blocked', 'in_progress'].includes(
    progress?.phases?.['04_workplace_journey_validation']?.status,
  );
  const workplace_validation = project_root ? load_workplace_validation(project_root) : null;
  const meeting_prompt = (
    future_state_approved
    && workplace_phase_active
    && !meeting_is_completed(workplace_validation)
  ) ? build_meeting_prompt(workplace_validation) : null;
  const scoped_action = phase_id
    ? build_scoped_action({
        phase_id,
        specialist_skill: delegation.specialist?.id || specialist_skill,
        journeys,
        boundary_journeys,
        media_journeys,
        herd_domain: project_entry?.herd_domain || null,
      })
    : next_step.action;

  const phase_doc_path = phase_id && project_root
    ? resolve_current_phase_readme(project_root, phase_id)
    : null;
  const cursor_audit_sessions = project_root ? summarize_cursor_audit(project_root) : [];
  const latest_cursor_audit = cursor_audit_sessions[0] || null;

  return {
    version: 1,
    generated_at: new Date().toISOString(),
    project: {
      name: project_name || path.basename(project_root),
      root: project_root,
      doc_language,
      stack,
      herd_domain: project_entry?.herd_domain || null,
      golden: Boolean(project_entry?.golden),
    },
    phase: phase_id
      ? {
          id: phase_id,
          label: PHASE_LABELS[phase_id] || phase_id,
          status: progress?.phases?.[phase_id]?.status || 'unknown',
          effective_status: blockers.length > 0 ? 'blocked' : (progress?.phases?.[phase_id]?.status || 'unknown'),
          specialist_skill: delegation.specialist?.id || specialist_skill,
          doc_path: phase_doc_path ? path.relative(project_root, phase_doc_path) : `${PHASE_DOC_RELATIVE(phase_id)}/README.md`,
          interview_gate_path: `${PHASE_DOC_RELATIVE(phase_id)}/interview-gate.yaml`,
          ai_commands_path: `${PHASE_DOC_RELATIVE(phase_id)}/ai-commands.md`,
        }
      : null,
    next_step: {
      title: next_step.title,
      why: next_step.why,
      action: scoped_action,
      blocked_from: next_step.blocked_from,
      phase_doc_path: next_step.phase_doc_path || (phase_id ? `${PHASE_DOC_RELATIVE(phase_id)}/README.md` : null),
    },
    scope: {
      journeys,
      features,
      boundary_journeys,
      media_journeys,
      journey_count: journeys.length,
      feature_count: features.length,
    },
    requirements: {
      evidence: phase_requirements?.evidence_requirements || [],
      journey_artifact_types: phase_requirements?.required_journey_artifact_types || [],
    },
    quality_bar: build_quality_bar(config, stack),
    cursor_audit: latest_cursor_audit
      ? {
          conversation_id: latest_cursor_audit.conversation_id,
          observable_complete: latest_cursor_audit.observable_complete,
          observable_coverage_percent: latest_cursor_audit.observable_coverage_percent,
          transcript_status: latest_cursor_audit.transcript_status,
          missing_events: latest_cursor_audit.missing_events,
          known_blind_spots: latest_cursor_audit.known_blind_spots,
          terminal_digest: latest_cursor_audit.terminal_digest,
        }
      : {
          observable_complete: false,
          observable_coverage_percent: 0,
          missing_events: ['No Cursor audit session has been observed.'],
          known_blind_spots: [],
        },
    official_docs: build_official_doc_refs(stack, phase_id),
    mcp_actions,
    blockers,
    approval_gaps,
    design_rationale,
    delegation,
    work_plan: build_work_plan({
      phase_id,
      specialist_skill: delegation.specialist?.id || specialist_skill,
      journeys,
      boundary_journeys,
      media_journeys,
      phase_requirements,
      mcp_actions,
      frameio_enabled,
      herd_domain: project_entry?.herd_domain || null,
      design_rationale,
      delegation,
    }),
    delegation,
    frameio: {
      enabled: frameio_enabled,
      workflow: frameio_enabled
        ? ['push_package', 'notify_user_review', 'wait_for_user_done', 'fetch_comments', 'draft_reconciliation', 'confirm_signoff']
        : [],
      doctor: frameio_doctor,
    },
    setup: setup_status,
    meeting_prompt: meeting_prompt
      ? {
          ...meeting_prompt,
          journey_validation_checklist: journeys.map((journey) => ({
            journey_id: journey.id,
            title: journey.title,
            tasks: [
              'Confirm business flow against future-state happy path',
              'Walk physical workplace flow and handoff points',
              'Record gaps in workplace-validation.yaml',
            ],
          })),
        }
      : null,
  };
}

function detect_stack_from_config(config) {
  if (!config?.stack) return null;
  if (config.stack.primary) return String(config.stack.primary);
  if (typeof config.stack.framework === 'string') return config.stack.framework;
  if (config.stack.framework?.name) return String(config.stack.framework.name);
  if (config.stack.platform === 'shopify') return 'shopify';
  if (config.stack.platform === 'wordpress') return 'wordpress';
  return null;
}

function resolve_stack_label(config) {
  return detect_stack_from_config(config) || 'unknown';
}

export function format_brief_markdown(brief) {
  const lines = [
    '## Delivery OS brief',
    brief.next_step.title,
    '',
    '## Phase',
    brief.phase ? `${brief.phase.id} — ${brief.phase.label} (${brief.phase.status})` : 'unknown',
    '',
    '## Specialist subagent',
    brief.delegation?.specialist?.id || brief.phase?.specialist_skill || 'delivery-router',
    '',
    '## Verifier subagent',
    brief.delegation?.verifier?.id || 'delivery-verifier',
    '',
    '## Delegation contract',
    brief.delegation
      ? `- Mode: ${brief.delegation.mode}\n- Required: ${brief.delegation.required}\n- Ready: ${brief.delegation.delegation_ready}\n- Contract hash: ${brief.delegation.contract_hash}`
      : '- unavailable',
    '',
    '## Cursor audit health',
    `- Observable coverage: ${brief.cursor_audit?.observable_coverage_percent ?? 0}%`,
    `- Observable complete: ${brief.cursor_audit?.observable_complete === true}`,
    `- Transcript: ${brief.cursor_audit?.transcript_status || 'unavailable'}`,
    ...((brief.cursor_audit?.missing_events || []).map((gap) => `- Gap: ${gap}`)),
    ...((brief.cursor_audit?.known_blind_spots || []).map((gap) => `- Platform blind spot: ${gap}`)),
    '',
    '## Why this is next',
    brief.next_step.why,
    '',
    '## Scope',
    `- Journeys (${brief.scope.journey_count}): ${brief.scope.journeys.join(', ') || 'none'}`,
    ...(brief.scope.boundary_journeys?.length
      ? [`- Boundary journeys (media waived): ${brief.scope.boundary_journeys.join(', ')}`]
      : []),
    ...(brief.scope.media_journeys?.length
      ? [`- Media journeys: ${brief.scope.media_journeys.join(', ')}`]
      : []),
    `- Features (${brief.scope.feature_count}): ${brief.scope.features.join(', ') || 'none'}`,
    `- Doc language: ${brief.project.doc_language}`,
    brief.project.herd_domain ? `- Herd domain: https://${brief.project.herd_domain}` : '- Herd domain: not configured',
    '',
    '## Quality bar',
    `- Accessibility: ${brief.quality_bar.accessibility_target}`,
    `- Visual review required: ${brief.quality_bar.visual_review_required}`,
    `- Stack: ${brief.quality_bar.stack}`,
    '',
    '## Design rationale',
    brief.design_rationale?.gate_active
      ? `- Gate active: yes — status ${brief.design_rationale.status}`
      : '- Gate active: no',
    ...(brief.design_rationale?.drift_files?.length
      ? brief.design_rationale.drift_files.map((entry) => `- Drift: ${entry.path} (${entry.reason})`)
      : []),
    ...(brief.design_rationale?.remediation_steps?.length
      ? brief.design_rationale.remediation_steps.map((step) => `- Remediation: \`${step}\``)
      : ['- Remediation: none']),
    '',
    '## Work plan',
    ...brief.work_plan.map((step) => `- ${step}`),
    '',
    '## MCP actions',
    ...(brief.mcp_actions.length
      ? brief.mcp_actions.map((action) => `- ${action.server}: ${action.action}${action.url ? ` → ${action.url}` : ''}`)
      : ['- none']),
    '',
    '## Blockers',
    ...(brief.blockers.length
      ? brief.blockers.map((blocker) => `- ${blocker.message} → \`${blocker.remediation}\``)
      : ['- none']),
    '',
    '## Approval gaps',
    ...(brief.approval_gaps?.length
      ? brief.approval_gaps.map((gap) => `- ${gap.message} → \`${gap.remediation}\``)
      : ['- none']),
    '',
    '## Official docs',
    ...(brief.official_docs.length
      ? brief.official_docs.map((doc) => `- ${doc.source}`)
      : ['- none']),
    '',
    '## Blocked from',
    brief.next_step.blocked_from,
  ];
  if (brief.frameio?.enabled) {
    lines.push('', '## Frame.io workflow', ...brief.frameio.workflow.map((step) => `- ${step}`));
  }
  return lines.join('\n');
}

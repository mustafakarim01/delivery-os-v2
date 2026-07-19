#!/usr/bin/env node
/**
 * Generates phases/* at repository root from canonical phase metadata.
 * Run: node scripts/generate-phase-docs.mjs
 *
 * product-owner-guide.md: generated for phases 01–13; phases 00 and 02 are hand-maintained.
 * subagents/: human-language instruction mirrors generated for all phases.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { PHASES, PHASE_LABELS } from '../src/lib/governance/phases.mjs';
import { PHASE_SPECIALIST_SKILLS } from '../src/lib/governance/phase_registry.mjs';
import { PHASE_REQUIRED_EVIDENCE } from '../src/lib/governance/phase_evidence.mjs';
import { parse_phase_output_contract, write_phase_subagents } from './lib/phase-subagent-docs.mjs';
import { write_product_owner_guide } from './lib/phase-po-guide.mjs';
import { readme_rule_line } from './lib/official-doc-excerpt.mjs';
import {
  load_interview_domains,
  domain_prompts,
} from './lib/interview-domains.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const standards_snapshot_path = path.join(
  package_root,
  'docs/delivery/research/standards-snapshot.yaml',
);
const snapshot_external_rules = fs.existsSync(standards_snapshot_path)
  ? (YAML.parse(fs.readFileSync(standards_snapshot_path, 'utf8')).standards || [])
    .filter((standard) => ['official_docs', 'industry_standard'].includes(standard.source_type))
    .map((standard) => ({
      rule_id: standard.standard_id,
      description: standard.topic || standard.standard_id,
      authority: standard.source_type,
      source_url: standard.source_url,
      toolkit_cache_path: standard.toolkit_cache_path,
      research_notes: standard.implementation_rule,
      recommendation: 'keep',
    }))
  : [];

const PHASE_CONTENT = {
  '00_project_setup': {
    purpose: 'Initialize project governance: delivery.config.yaml, progress.yaml, registry.yaml, Cursor plugin installation (skills, rules, hooks), and phase specialist subagents in `.cursor/agents/`.',
    starts_when: 'A new or existing repo adopts Delivery OS.',
    ends_when: 'Setup wizard completes, adapter is locked, and plugin assets (including subagents) are installed.',
    steps: [
      'Install @delivery-os/toolkit and run delivery-os install-plugin (copies skills, rules, hooks, and subagents to `.cursor/`).',
      'Run delivery-os init --from-detect to scaffold docs/delivery/ and phases/.',
      'Run delivery-os setup with full governance mode.',
      'Lock adapter when stack and adapters are agreed.',
      'Confirm `.cursor/agents/` contains phase specialist subagents and `delivery-verifier` (manifest rule `cursor_subagents_delegation`).',
    ],
    artifacts: [
      'delivery.config.yaml',
      'docs/delivery/progress.yaml',
      'docs/delivery/registry.yaml',
      '.cursor/skills/',
      '.cursor/rules/',
      '.cursor/agents/',
      'phases/00_project_setup/subagents/',
    ],
    po_role: 'Awareness only — no decisions required in this phase. See product-owner-guide.md.',
    ai_role: 'Run setup wizard, install plugin (skills + subagents), validate, lock adapter; delegate phase work via `/delivery-router` → specialist subagent.',
  },
  '01_discovery_current_state': {
    purpose: 'Document how the business works today: users, workflows, systems, and critical journeys — without treating legacy docs as truth.',
    starts_when: 'Phase 00 is approved.',
    ends_when: 'Discovery artifacts exist, phase 01 interview is confirmed, and phase is approved.',
    steps: [
      'Run delivery-os legacy-intake and classify legacy sources.',
      'Answer phase 01 interview (users, workflows, existing systems, integrations).',
      'Produce existing-systems-map.yaml and critical-journeys.yaml.',
      'Capture current-state evidence (screenshots, recordings).',
    ],
    artifacts: ['docs/delivery/discovery/existing-systems-map.yaml', 'docs/delivery/discovery/critical-journeys.yaml'],
    po_role: 'Confirm interview answers reflect real business operations.',
    ai_role: 'Run legacy intake, discovery skill, evidence registration.',
  },
  '02_research_and_standards': {
    purpose: 'Capture authoritative standards (framework docs, accessibility, design tokens) in standards-snapshot.yaml before any journey or feature design.',
    starts_when: 'Phase 01 is approved and phase 02 interview is confirmed.',
    ends_when: 'standards-snapshot.yaml is recorded and phase is approved.',
    steps: [
      'Detect project stack from delivery.config.yaml.',
      'Fetch or cite official documentation URLs for the stack.',
      'Create docs/delivery/research/standards-snapshot.yaml with standard_id entries.',
      'Create design-standards-decision.yaml and role-registry.yaml when design authority applies.',
      'Answer phase 02 interview (design standards authority).',
      'Register research_standards_snapshot evidence and approve phase.',
    ],
    artifacts: ['docs/delivery/research/standards-snapshot.yaml', 'docs/delivery/research/design-standards-decision.yaml'],
    po_role: 'Validate accessibility level, stack standards, and design authority choices.',
    ai_role: 'Research official docs, draft snapshot, register evidence, run validate.',
  },
  '03_future_state_journeys_features': {
    purpose: 'Design future-state journeys and features with documentation-first mapping: every step links to a documented feature with official doc refs.',
    starts_when: 'Phase 02 is approved and phase 03 interview is confirmed.',
    ends_when: 'future-state-spec.yaml, journey/feature docs, and required artifacts are registered.',
    steps: [
      'Answer phase 03 interview (data, permissions, validation, edge cases).',
      'Draft future-state-spec.yaml with journey_specs and feature_specs.',
      'Create journey markdown and design rationale per journey.',
      'Create feature markdown, official-doc-refs, and design rationale per feature.',
      'Run delivery-os validate --validation-mode ci.',
    ],
    artifacts: ['docs/delivery/future-state/future-state-spec.yaml', 'docs/delivery/journeys/*/internal/', 'docs/delivery/features/*/internal/'],
    po_role: 'Review future-state drafts; formal stakeholder confirmation deferred to phase 04.',
    ai_role: 'Draft specs, register journey/feature artifacts, validate coverage.',
  },
  '04_workplace_journey_validation': {
    purpose: 'Validate future-state journeys against real workplace operations in an on-site or live session with the client.',
    starts_when: 'Phase 03 is approved and phase 04 interview is confirmed.',
    ends_when: 'Workplace meeting completed, journeys confirmed or revised, phase approved.',
    steps: [
      'Answer phase 04 interview (workplace validation expectations).',
      'Schedule workplace validation meeting via delivery-os workplace-validation.',
      'Walk through each critical journey with client staff.',
      'Record confirmations, disputes, and required revisions.',
      'Update future-state docs if workplace findings require changes.',
    ],
    artifacts: ['docs/delivery/workplace-validation/workplace-validation.yaml'],
    po_role: 'Attend or delegate workplace meeting; confirm journeys match reality.',
    ai_role: 'Prepare meeting prompt, record outcomes, update specs, register evidence.',
  },
  '05_prototype_planning': {
    purpose: 'Plan prototype scope, screens, and design constitution before any prototype code is written.',
    starts_when: 'Phase 04 is approved and phase 05 interview is confirmed.',
    ends_when: 'Prototype plan artifact registered and phase approved.',
    steps: [
      'Answer phase 05 interview (design constitution, prototype scope).',
      'Run delivery-design-constitution skill for screen specs and red-team audit.',
      'Produce prototype plan linking journeys to prototype surfaces.',
      'Register prototype_plan evidence.',
    ],
    artifacts: ['docs/delivery/prototype/prototype-plan.yaml'],
    po_role: 'Confirm design constitution decisions and prototype scope.',
    ai_role: 'Run design constitution interview, draft plan, register evidence.',
  },
  '06_prototype_build': {
    purpose: 'Build working prototype UI with visual flows and capture build evidence.',
    starts_when: 'Phase 05 is approved and phase 06 interview is confirmed.',
    ends_when: 'Prototype surfaces built, journey_visual_flow artifacts registered, build evidence captured.',
    steps: [
      'Answer phase 06 interview (build assumptions, screen-spec confirmations).',
      'Implement prototype per approved plan and design constitution.',
      'Create journey visual flows.',
      'Capture prototype build screenshots/recordings.',
    ],
    artifacts: ['docs/delivery/journeys/*/internal/visual-flow.yaml', 'docs/delivery/evidence/'],
    po_role: 'Review prototype informally; formal UX review in phase 07.',
    ai_role: 'Build prototype, register visual flows, capture evidence.',
  },
  '07_prototype_visual_ux_review': {
    purpose: 'Blocking prototype UI/UX review: desktop/mobile screenshots, WCAG AA checklist, visual rubric.',
    starts_when: 'Phase 06 is approved and phase 07 interview is confirmed.',
    ends_when: 'Desktop/mobile visual review and accessibility report evidence registered.',
    steps: [
      'Answer phase 07 interview (UX review criteria, Frame.io upload location, accessibility expectations).',
      'Capture desktop and mobile screenshots via browser MCP.',
      'Run WCAG 6-item AA checklist validator.',
      'Complete visual review rubric per journey.',
      'Register prototype_visual_review and accessibility_report evidence.',
    ],
    artifacts: ['docs/delivery/evidence/prototype-visual-review.yaml', 'docs/delivery/reviews/visual-review-rubric.yaml'],
    po_role: 'Review prototype visuals; may participate in Frame.io review in phase 08.',
    ai_role: 'Run delivery-ui-ux-review skill, browser evidence, WCAG validator.',
  },
  '08_prototype_approval': {
    purpose: 'Formal stakeholder prototype approval with evidence; Frame.io reconciliation when enabled.',
    starts_when: 'Phase 07 is approved and phase 08 interview is confirmed.',
    ends_when: 'Prototype client review evidence and approvals recorded.',
    steps: [
      'Answer phase 08 interview (prototype approval path, signoff requirements).',
      'Upload to Frame.io when configured; reconcile feedback.',
      'Record prototype_client_review evidence.',
      'Obtain formal phase approval via delivery-os approve.',
    ],
    artifacts: ['docs/delivery/approvals/prototype-approval.yaml'],
    po_role: 'Explicit prototype signoff; po_explicit_video_approval when walkthrough required.',
    ai_role: 'Frame.io sync, reconciliation, evidence registration, approval recording.',
  },
  '09_implementation_planning': {
    purpose: 'Plan implementation with trace rows linking journey, feature, acceptance criteria, and official doc refs.',
    starts_when: 'Phase 08 is approved and phase 09 interview is confirmed.',
    ends_when: 'implementation-plan.yaml and implementation-trace.yaml drafted.',
    steps: [
      'Answer phase 09 interview (implementation scope, trace expectations).',
      'Create implementation plan per approved prototype.',
      'Draft implementation-trace.yaml with trace rows.',
      'Register implementation_plan evidence.',
    ],
    artifacts: ['docs/delivery/implementation/implementation-plan.yaml', 'docs/delivery/implementation/implementation-trace.yaml'],
    po_role: 'Confirm implementation scope matches approved prototype.',
    ai_role: 'Draft plan and trace, validate official doc refs on trace rows.',
  },
  '10_implementation': {
    purpose: 'Implement production code per trace rows with tests and CI checks.',
    starts_when: 'Phase 09 is approved and phase 10 interview is confirmed.',
    ends_when: 'Code merged, test_result and github_check evidence registered.',
    steps: [
      'Answer phase 10 interview (implementation assumptions, integration behavior).',
      'Implement features per trace rows with official doc refs.',
      'Run test suite and CI checks.',
      'Register implementation_test_result and github_check evidence.',
    ],
    artifacts: ['Application code', 'docs/delivery/implementation/implementation-trace.yaml'],
    po_role: 'Available for scope questions; does not write code.',
    ai_role: 'Implement per delivery-implementation skill, run tests, register evidence.',
  },
  '11_refactor_and_code_quality_review': {
    purpose: 'Review touched surfaces for code quality, stale code, and refactor debt before production UX review.',
    starts_when: 'Phase 10 is approved and phase 11 interview is confirmed.',
    ends_when: 'Refactor review complete, test and github evidence re-confirmed.',
    steps: [
      'Answer phase 11 interview (refactor scope, quality bar).',
      'Run delivery-refactor-quality skill on touched surfaces.',
      'Remediate blocking quality issues.',
      'Register refactor_quality evidence.',
    ],
    artifacts: ['docs/delivery/evidence/refactor-quality-review.yaml'],
    po_role: 'Approve quality bar exceptions if any.',
    ai_role: 'Run refactor review, fix debt, register evidence.',
  },
  '12_production_visual_ux_review': {
    purpose: 'Production UI/UX review with stricter thresholds than prototype; desktop/mobile and WCAG evidence.',
    starts_when: 'Phase 11 is approved and phase 12 interview is confirmed.',
    ends_when: 'Production visual and accessibility evidence registered.',
    steps: [
      'Answer phase 12 interview (production UX criteria, production signoff path).',
      'Capture production desktop/mobile screenshots.',
      'Run WCAG checklist on production surfaces.',
      'Complete production visual rubric.',
      'Register production_visual_review evidence.',
    ],
    artifacts: ['docs/delivery/evidence/production-visual-review.yaml'],
    po_role: 'Production visual signoff; Frame.io when enabled.',
    ai_role: 'Run delivery-ui-ux-review on production, browser evidence, WCAG.',
  },
  '13_client_handoff': {
    purpose: 'Prepare client handoff package: journey PDFs, walkthrough videos, signoffs, unresolved issues.',
    starts_when: 'Phase 12 is approved and phase 13 interview is confirmed.',
    ends_when: 'Handoff package complete, walkthrough QA passed, stakeholder signoff recorded.',
    steps: [
      'Answer phase 13 interview (recovery, support, launch expectations).',
      'Run delivery-os qa walkthrough-content and walkthrough-recording.',
      'Ensure unique journey PDF and walkthrough per journey.',
      'Produce client-handoff.yaml with walkthrough_video_paths under review/journeys/.',
      'Obtain final signoff via delivery-os approve.',
    ],
    artifacts: ['docs/delivery/handoff/client-handoff.yaml', 'docs/delivery/review/journeys/*/walkthrough.mp4'],
    po_role: 'Final handoff signoff; po_explicit_video_approval per journey.',
    ai_role: 'QA preflight, handoff package, evidence, approval recording.',
  },
};

function phase_artifacts(content, phase_id) {
  const subagents_path = `phases/${phase_id}/subagents/`;
  if (content.artifacts.some((artifact) => artifact.endsWith('/subagents/'))) {
    return content.artifacts;
  }
  return [...content.artifacts, subagents_path];
}

const MANIFEST_RULES = {
  '00_project_setup': [
    { rule_id: 'cursor_plugin_install', description: 'Install Cursor plugin via delivery-os install-plugin', authority: 'official_docs', source_url: 'https://cursor.com/docs/reference/plugins', toolkit_cache_path: 'packages/official-docs/sources/cursor/cursor-plugins-ref.md', recommendation: 'keep' },
    { rule_id: 'cursor_rules_governance', description: 'Managed .mdc rules guide agent behavior', authority: 'official_docs', source_url: 'https://cursor.com/docs/rules', toolkit_cache_path: 'packages/official-docs/sources/cursor/cursor-rules.md', recommendation: 'keep' },
    { rule_id: 'setup_wizard', description: 'delivery-os setup orchestrates init, config, adapter lock', authority: 'delivery_os_policy', recommendation: 'relabel_policy_only' },
    { rule_id: 'cursor_subagents_delegation', description: 'Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents', authority: 'official_docs', source_url: 'https://cursor.com/docs/subagents', toolkit_cache_path: 'packages/official-docs/sources/cursor/cursor-subagents.md', recommendation: 'keep' },
    { rule_id: 'progress_yaml_canonical', description: 'progress.yaml is canonical machine state', authority: 'delivery_os_policy', recommendation: 'relabel_policy_only' },
  ],
  '02_research_and_standards': [
    {
      rule_id: 'standards_snapshot',
      description: 'Phase 02 requires standards-snapshot.yaml with official doc refs',
      authority: 'delivery_os_policy',
      research_notes: 'Delivery OS enforces a bounded authority registry before journey/feature work; follows ISO 9241-210 specify-solution-criteria after phase 01 context-of-use discovery.',
      recommendation: 'relabel_policy_only',
    },
    {
      rule_id: 'documentation_first',
      description: 'No journey/feature without official doc refs',
      authority: 'delivery_os_policy',
      research_notes: 'Delivery OS operationalizes vendor/standards authority: WCAG techniques come from documented sources; framework behavior from vendor docs cited in phase 02 snapshot.',
      recommendation: 'relabel_policy_only',
    },
    {
      rule_id: 'online_source_verification_limits',
      description: 'Treat network verification warnings as fail-open diagnostics, not live authority proof',
      authority: 'delivery_os_policy',
      research_notes: 'Normative claims rely on fetched cache content, recorded hashes, and direct source checks. Network HEAD/availability warnings do not prove or disprove source content and must not be presented as live validator proof.',
      recommendation: 'relabel_policy_only',
    },
    { rule_id: 'laravel_release_and_support_policy', description: 'Detect exact Laravel versions and risk-gate unsupported or security-only majors', authority: 'official_docs', source_url: 'https://laravel.com/docs/13.x/releases', toolkit_cache_path: 'packages/official-docs/sources/laravel/laravel-13-releases.md', research_notes: 'Laravel 13 released 2026-03-17 and requires PHP >=8.3; Laravel 12 security support ends 2027-02-24. Re-check the versioned support table before implementation and handoff.', recommendation: 'keep' },
    { rule_id: 'php_support_lifecycle', description: 'Detect exact PHP runtimes and compare them with PHP support status', authority: 'official_docs', source_url: 'https://www.php.net/supported-versions.php', toolkit_cache_path: 'packages/official-docs/sources/php/php-supported-versions.md', research_notes: 'The PHP project distinguishes active support, security-fixes-only, and end-of-life branches.', recommendation: 'keep' },
    { rule_id: 'composer_lock_authority', description: 'Use composer.lock for exact installed PHP dependency versions', authority: 'official_docs', source_url: 'https://getcomposer.org/doc/01-basic-usage.md', toolkit_cache_path: 'packages/official-docs/sources/composer/composer-basic-usage.md', research_notes: 'composer.json declares constraints while a valid composer.lock records exact resolved versions.', recommendation: 'keep' },
    { rule_id: 'composer_platform_detection', description: 'Detect PHP and extension requirements and verify deployment platform compatibility', authority: 'official_docs', source_url: 'https://getcomposer.org/doc/articles/composer-platform-dependencies.md', toolkit_cache_path: 'packages/official-docs/sources/composer/composer-platform-dependencies.md', research_notes: 'Use Composer platform packages and check-platform-reqs; do not infer hosting compatibility from local resolution alone.', recommendation: 'keep' },
    { rule_id: 'frontend_lockfile_detection', description: 'Detect the frontend package manager and exact dependency versions from its lockfile', authority: 'official_docs', source_url: 'https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/', toolkit_cache_path: 'packages/official-docs/sources/npm/npm-package-lock.md', research_notes: 'npm documents package-lock.json as the exact generated dependency tree; alternative managers require their matching first-party lockfile docs.', recommendation: 'keep' },
    { rule_id: 'laravel_test_layers', description: 'Select Laravel test layers according to behavior and risk', authority: 'official_docs', source_url: 'https://laravel.com/docs/13.x/testing', toolkit_cache_path: 'packages/official-docs/sources/laravel/laravel-13-testing.md', research_notes: 'Laravel distinguishes Unit and Feature suites and provides HTTP, database, console, browser, mocking, and related test facilities.', recommendation: 'keep' },
    { rule_id: 'laravel_http_tests', description: 'Verify Laravel request and response behavior with first-party HTTP test APIs', authority: 'official_docs', source_url: 'https://laravel.com/docs/13.x/http-tests', toolkit_cache_path: 'packages/official-docs/sources/laravel/laravel-13-http-tests.md', recommendation: 'keep' },
    { rule_id: 'laravel_database_tests', description: 'Isolate database tests with the strategy appropriate to the runtime boundary', authority: 'official_docs', source_url: 'https://laravel.com/docs/13.x/database-testing', toolkit_cache_path: 'packages/official-docs/sources/laravel/laravel-13-database-testing.md', research_notes: 'RefreshDatabase uses transactions where valid; migrations and truncation provide fuller resets at greater cost.', recommendation: 'keep' },
    { rule_id: 'laravel_browser_tests', description: 'Use the detected first-party browser test path for browser-visible Laravel behavior', authority: 'official_docs', source_url: 'https://laravel.com/docs/13.x/dusk', toolkit_cache_path: 'packages/official-docs/sources/laravel/laravel-13-dusk.md', research_notes: 'Dusk browser requests cannot rely on RefreshDatabase transactions.', recommendation: 'keep' },
    { rule_id: 'laravel_deployment_operations', description: 'Apply Laravel deployment optimization, health, and process reload guidance', authority: 'official_docs', source_url: 'https://laravel.com/docs/13.x/deployment', toolkit_cache_path: 'packages/official-docs/sources/laravel/laravel-13-deployment.md', research_notes: 'Laravel documents optimize, the health route, and reload; exact build and rollback commands remain hosting-platform specific.', recommendation: 'keep' },
    { rule_id: 'laravel_isolated_migrations', description: 'Prevent concurrent multi-server migration execution where deployment nodes can race', authority: 'official_docs', source_url: 'https://laravel.com/docs/13.x/migrations', toolkit_cache_path: 'packages/official-docs/sources/laravel/laravel-13-migrations.md', research_notes: 'Laravel migration isolation depends on an atomic shared cache lock.', recommendation: 'keep' },
    { rule_id: 'laravel_queues_after_commit', description: 'Defer transaction-dependent queued work until database commit', authority: 'official_docs', source_url: 'https://laravel.com/docs/13.x/queues', toolkit_cache_path: 'packages/official-docs/sources/laravel/laravel-13-queues.md', research_notes: 'Use connection after_commit or scoped afterCommit behavior when queued work depends on committed records.', recommendation: 'keep' },
    { rule_id: 'whatwg_html_authority', description: 'Use the WHATWG HTML Living Standard for HTML semantics and browser behavior', authority: 'industry_standard', source_url: 'https://html.spec.whatwg.org/multipage/', toolkit_cache_path: 'packages/official-docs/sources/whatwg/html-living-standard.md', research_notes: 'Record retrieval date because WHATWG HTML is continuously maintained.', recommendation: 'keep' },
    { rule_id: 'ietf_http_semantics', description: 'Use IETF RFC 9110 / STD 97 for HTTP semantics', authority: 'industry_standard', source_url: 'https://www.rfc-editor.org/rfc/rfc9110.html', toolkit_cache_path: 'packages/official-docs/sources/ietf/rfc-9110-http-semantics.md', research_notes: 'RFC 9110 defines semantics shared by HTTP versions.', recommendation: 'keep' },
    { rule_id: 'accessibility_iterative_lifecycle', description: 'Integrate accessibility requirements and user involvement throughout iterative delivery', authority: 'industry_standard', source_url: 'https://www.w3.org/WAI/planning/involving-users/', toolkit_cache_path: 'packages/official-docs/sources/wai/wai-involving-users.md', research_notes: 'W3C advises addressing accessibility from the earliest stage and throughout design and development; this does not prescribe a sequential lifecycle.', recommendation: 'keep' },
    { rule_id: 'owasp_samm_lifecycle_security', description: 'Apply risk-driven security activities throughout the complete software lifecycle', authority: 'industry_standard', source_url: 'https://owaspsamm.org/about/', toolkit_cache_path: 'packages/official-docs/sources/owasp/owasp-samm-about.md', research_notes: 'OWASP SAMM is technology- and process-agnostic, evolutive, and risk-driven.', recommendation: 'keep' },
    { rule_id: 'software_lifecycle_process_flexibility', description: 'Treat Delivery OS phases as governance checkpoints rather than a universal mandated lifecycle order', authority: 'industry_standard', source_url: 'https://www.iso.org/standard/90219.html', toolkit_cache_path: 'packages/official-docs/sources/iso/iso-12207-2026-public-scope.md', research_notes: 'The public ISO/IEC/IEEE 12207:2026 scope permits concurrent, iterative, recursive, and incremental process application. No paid clauses were accessed or reproduced.', recommendation: 'keep' },
    {
      rule_id: 'stack_standards_mirror',
      description: 'Record adapter-specific vendor documentation in standards-snapshot.yaml',
      authority: 'official_docs',
      source_url: 'https://herd.laravel.com/docs/macos/getting-started/installation',
      toolkit_cache_path: 'packages/official-docs/sources/laravel/herd-installation.md',
      toolkit_cache_paths: [
        'packages/official-docs/sources/tailwind/tailwind-theme.md',
        'packages/official-docs/sources/shopify/shopify-theme-check.md',
      ],
      research_notes: 'Laravel/Herd, Tailwind theme, and Shopify Theme Check are example toolkit mirrors; each project cites its locked adapter vendor docs.',
      recommendation: 'keep',
    },
    {
      rule_id: 'human_centred_design_authority',
      description: 'Confirm design standards authority after context-of-use discovery via human-centred design',
      authority: 'industry_standard',
      source_url: 'https://www.iso.org/standard/77520.html',
      toolkit_cache_path: 'packages/official-docs/sources/iso/iso-9241-210-context-of-use.md',
      toolkit_cache_paths: [
        'packages/official-docs/sources/iso/iso-9241-210-context-of-use.md',
        'packages/official-docs/sources/iso/iso-9241-11-context-of-use.md',
      ],
      research_notes: 'ISO 9241-210:2019 + ISO 9241-11:2018 — fetched public abstracts + SEVOCAB',
      recommendation: 'keep',
    },
    {
      rule_id: 'wcag_accessibility_floor',
      description: 'WCAG 2.2 AA as accessibility standard option',
      authority: 'industry_standard',
      source_url: 'https://www.w3.org/TR/WCAG22/',
      toolkit_cache_path: 'packages/official-docs/sources/wcag/wcag-22-spec.md',
      recommendation: 'keep',
    },
    {
      rule_id: 'design_tokens_format',
      description: 'W3C Design Tokens Format for visual identity specs',
      authority: 'industry_standard',
      source_url: 'https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/',
      toolkit_cache_path: 'packages/official-docs/sources/design_tokens/w3c-dtcg-format-2025.10.md',
      recommendation: 'keep',
    },
    {
      rule_id: 'wai_aria_interaction_patterns',
      description: 'WAI-ARIA APG for interaction standards in the snapshot',
      authority: 'industry_standard',
      source_url: 'https://www.w3.org/WAI/ARIA/apg/',
      toolkit_cache_path: 'packages/official-docs/sources/wai/wai-aria-apg.md',
      recommendation: 'keep',
    },
  ],
  '01_discovery_current_state': [
    {
      rule_id: 'legacy_intake',
      description: 'Evaluate and trace legacy documentation sources before reuse per ISO/IEC/IEEE 29148 §6.3',
      authority: 'industry_standard',
      source_url: 'https://www.iso.org/standard/72089.html',
      toolkit_cache_path: 'packages/official-docs/sources/iso/iso-29148-requirements.md',
      research_notes: 'ISO/IEC/IEEE 29148:2018 — fetched public abstract + SEVOCAB; stakeholder needs source evaluation; clause refs verified via EVS preview TOC at validate time.',
      recommendation: 'keep',
    },
    {
      rule_id: 'operational_concept',
      description: 'Document business context and operational concept for existing systems per ISO/IEC/IEEE 15288',
      authority: 'industry_standard',
      source_url: 'https://www.iso.org/standard/81702.html',
      toolkit_cache_path: 'packages/official-docs/sources/iso/iso-15288-current-system.md',
      research_notes: 'ISO/IEC/IEEE 15288:2023 — fetched public abstract + SEVOCAB; clause refs 6.4.1–6.4.2 verified via EVS preview TOC at validate time.',
      recommendation: 'keep',
    },
    {
      rule_id: 'context_of_use',
      description: 'Document users, tasks, and environment per ISO 9241-210 context of use before specification',
      authority: 'industry_standard',
      source_url: 'https://www.iso.org/standard/77520.html',
      toolkit_cache_path: 'packages/official-docs/sources/iso/iso-9241-210-context-of-use.md',
      toolkit_cache_paths: [
        'packages/official-docs/sources/iso/iso-9241-210-context-of-use.md',
        'packages/official-docs/sources/iso/iso-9241-11-context-of-use.md',
      ],
      research_notes: 'ISO 9241-210:2019 + ISO 9241-11:2018 context of use — fetched public abstracts + SEVOCAB.',
      recommendation: 'keep',
    },
  ],
  '03_future_state_journeys_features': [
    { rule_id: 'journey_feature_mapping', description: 'Every journey step maps to documented feature with official doc refs', authority: 'delivery_os_policy', recommendation: 'relabel_policy_only' },
    { rule_id: 'feature_official_doc_refs', description: 'Each feature requires feature_official_doc_refs artifact', authority: 'delivery_os_policy', recommendation: 'relabel_policy_only' },
    { rule_id: 'requirements_traceability', description: 'Structured requirements in future-state-spec.yaml', authority: 'industry_standard', source_url: 'https://www.iso.org/standard/72089.html', toolkit_cache_path: 'packages/official-docs/sources/iso/iso-29148-requirements.md', research_notes: 'ISO/IEC/IEEE 29148:2018 — fetched public abstract + SEVOCAB; structured requirements and traceability', recommendation: 'keep' },
  ],
  '04_workplace_journey_validation': [
    { rule_id: 'workplace_meeting', description: 'On-site or live validation of journeys with client staff', authority: 'delivery_os_policy', recommendation: 'relabel_policy_only' },
    { rule_id: 'usability_validation', description: 'Validate designs against real context of use', authority: 'industry_standard', source_url: 'https://www.iso.org/standard/77520.html', toolkit_cache_path: 'packages/official-docs/sources/iso/iso-9241-210-context-of-use.md', toolkit_cache_paths: ['packages/official-docs/sources/iso/iso-9241-210-context-of-use.md', 'packages/official-docs/sources/iso/iso-9241-11-context-of-use.md'], research_notes: 'ISO 9241-210:2019 + ISO 9241-11:2018 — fetched public abstracts + SEVOCAB', recommendation: 'keep' },
  ],
  '05_prototype_planning': [
    { rule_id: 'design_constitution', description: 'Product design constitution before prototype approval', authority: 'delivery_os_policy', recommendation: 'relabel_policy_only' },
    { rule_id: 'prototype_plan_artifact', description: 'Registered prototype_plan evidence', authority: 'delivery_os_policy', recommendation: 'relabel_policy_only' },
  ],
  '06_prototype_build': [
    { rule_id: 'journey_visual_flow', description: 'Visual flow artifact per journey', authority: 'delivery_os_policy', recommendation: 'relabel_policy_only' },
    { rule_id: 'tailwind_responsive', description: 'Responsive layout per Tailwind docs when stack uses Tailwind', authority: 'official_docs', source_url: 'https://tailwindcss.com/docs/responsive-design', toolkit_cache_path: 'packages/official-docs/sources/tailwind/tailwind-responsive-design.md', recommendation: 'keep' },
  ],
  '07_prototype_visual_ux_review': [
    { rule_id: 'frameio_location_interview', description: 'Frame.io folder location confirmed in phase 07 interview before stakeholder uploads', authority: 'delivery_os_policy', recommendation: 'relabel_policy_only' },
    { rule_id: 'wcag_aa_checklist', description: 'Scoped 6-item WCAG 2.2 AA checklist', authority: 'industry_standard', source_url: 'https://www.w3.org/TR/WCAG22/', toolkit_cache_path: 'packages/official-docs/sources/wcag/wcag-22-spec.md', recommendation: 'keep' },
    { rule_id: 'wai_aria_patterns', description: 'ARIA APG for interaction patterns', authority: 'industry_standard', source_url: 'https://www.w3.org/WAI/ARIA/apg/', toolkit_cache_path: 'packages/official-docs/sources/wai/wai-aria-apg.md', recommendation: 'keep' },
    { rule_id: 'desktop_mobile_evidence', description: 'Desktop and mobile screenshot evidence required', authority: 'delivery_os_policy', recommendation: 'relabel_policy_only' },
  ],
  '08_prototype_approval': [
    { rule_id: 'frameio_reconciliation', description: 'Frame.io comment reconciliation when enabled', authority: 'official_docs', source_url: 'https://next.developer.frame.io/platform/api-reference/comments/index.mdx', toolkit_cache_path: 'packages/official-docs/sources/frameio/frameio-comments-list.mdx', recommendation: 'keep' },
    { rule_id: 'cli_only_approval', description: 'Approvals recorded via delivery-os approve only', authority: 'delivery_os_policy', recommendation: 'relabel_policy_only' },
  ],
  '09_implementation_planning': [
    { rule_id: 'implementation_trace', description: 'Trace rows link journey, feature, acceptance criteria, official doc refs', authority: 'delivery_os_policy', recommendation: 'relabel_policy_only' },
    { rule_id: 'adapter_lock', description: 'Adapter locked before implementation phases', authority: 'delivery_os_policy', recommendation: 'relabel_policy_only' },
  ],
  '10_implementation': [
    { rule_id: 'stack_official_docs', description: 'Implement per project standards-snapshot and stack docs', authority: 'official_docs', source_url: 'https://herd.laravel.com/docs/macos/getting-started/installation', toolkit_cache_path: 'packages/official-docs/sources/laravel/herd-installation.md', recommendation: 'keep' },
    { rule_id: 'shopify_theme_check', description: 'Shopify Theme Check when stack is Shopify', authority: 'official_docs', source_url: 'https://shopify.dev/docs/storefronts/themes/tools/theme-check/index', toolkit_cache_path: 'packages/official-docs/sources/shopify/shopify-theme-check.md', recommendation: 'keep' },
    { rule_id: 'test_and_ci_evidence', description: 'test_result and github_check evidence required', authority: 'delivery_os_policy', recommendation: 'relabel_policy_only' },
  ],
  '11_refactor_and_code_quality_review': [
    { rule_id: 'refactor_quality_review', description: 'Code quality review before production UX', authority: 'delivery_os_policy', recommendation: 'relabel_policy_only' },
  ],
  '12_production_visual_ux_review': [
    { rule_id: 'production_wcag', description: 'Production WCAG AA checklist', authority: 'industry_standard', source_url: 'https://www.w3.org/TR/WCAG22/', toolkit_cache_path: 'packages/official-docs/sources/wcag/wcag-22-spec.md', recommendation: 'keep' },
    { rule_id: 'stricter_production_rubric', description: 'Stricter visual rubric thresholds than prototype', authority: 'delivery_os_policy', recommendation: 'relabel_policy_only' },
  ],
  '13_client_handoff': [
    { rule_id: 'walkthrough_qa', description: 'Walkthrough content and recording QA before handoff', authority: 'delivery_os_policy', recommendation: 'relabel_policy_only' },
    { rule_id: 'unique_journey_media', description: 'Unique PDF and walkthrough per journey', authority: 'delivery_os_policy', recommendation: 'relabel_policy_only' },
    { rule_id: 'handoff_signoff', description: 'stakeholder-walkthrough-signoff with po_explicit_video_approval', authority: 'delivery_os_policy', recommendation: 'relabel_policy_only' },
  ],
};

const CURSOR_SUBAGENTS_RULE = {
  rule_id: 'cursor_subagents_delegation',
  description: 'Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents',
  authority: 'official_docs',
  source_url: 'https://cursor.com/docs/subagents',
  toolkit_cache_path: 'packages/official-docs/sources/cursor/cursor-subagents.md',
  recommendation: 'keep',
};

const HAND_AUTHORED_PO_PHASES = new Set(['00_project_setup']);

function manifest_rules_for_phase(phase_id) {
  const rules = [...(MANIFEST_RULES[phase_id] || [])];
  if (phase_id === '02_research_and_standards') {
    for (const snapshot_rule of snapshot_external_rules) {
      if (snapshot_rule.toolkit_cache_path === CURSOR_SUBAGENTS_RULE.toolkit_cache_path) {
        continue;
      }
      const duplicate = rules.some((rule) => (
        rule.rule_id === snapshot_rule.rule_id
        || (rule.toolkit_cache_path
          && rule.toolkit_cache_path === snapshot_rule.toolkit_cache_path)
        || (rule.toolkit_cache_paths || []).includes(snapshot_rule.toolkit_cache_path)
      ));
      if (!duplicate) rules.push(snapshot_rule);
    }
  }
  if (phase_id !== '00_project_setup' && !rules.some((rule) => rule.rule_id === 'cursor_subagents_delegation')) {
    rules.push({ ...CURSOR_SUBAGENTS_RULE });
  }
  return rules;
}

const AI_COMMANDS = {
  '00_project_setup': ['delivery-os install-plugin', 'delivery-os init --from-detect', 'delivery-os setup --mode full --non-interactive', 'delivery-os adapter lock --actor product_owner', 'delivery-os validate'],
  '02_research_and_standards': ['delivery-os interview seed --phase 02_research_and_standards', 'delivery-os interview start --phase 02_research_and_standards', 'delivery-os evidence add --path docs/delivery/research/standards-snapshot.yaml --type approval_file --phase 02_research_and_standards', 'delivery-os validate', 'delivery-os approve --phase 02_research_and_standards --actor product_owner --artifact docs/delivery/research/standards-snapshot.yaml'],
  '01_discovery_current_state': ['delivery-os legacy-intake', 'delivery-os interview seed --phase 01_discovery_current_state', 'delivery-os interview start --phase 01_discovery_current_state', 'delivery-os evidence add --phase 01_discovery_current_state', 'delivery-os validate', 'delivery-os approve --phase 01_discovery_current_state'],
  '03_future_state_journeys_features': ['delivery-os interview seed --phase 03_future_state_journeys_features', 'delivery-os journey artifact add', 'delivery-os feature artifact add', 'delivery-os validate --validation-mode ci', 'delivery-os approve --phase 03_future_state_journeys_features'],
  '04_workplace_journey_validation': ['delivery-os interview seed --phase 04_workplace_journey_validation', 'delivery-os workplace-validation schedule', 'delivery-os workplace-validation complete', 'delivery-os evidence add --phase 04_workplace_journey_validation', 'delivery-os approve --phase 04_workplace_journey_validation'],
  '05_prototype_planning': ['delivery-os interview seed --phase 05_prototype_planning', 'delivery-os evidence add --phase 05_prototype_planning', 'delivery-os validate', 'delivery-os approve --phase 05_prototype_planning'],
  '06_prototype_build': ['delivery-os interview seed --phase 06_prototype_build', 'delivery-os journey artifact add --type journey_visual_flow', 'delivery-os evidence add --phase 06_prototype_build', 'delivery-os validate'],
  '07_prototype_visual_ux_review': ['delivery-os interview seed --phase 07_prototype_visual_ux_review', 'delivery-os qa visual-evidence', 'delivery-os evidence add --phase 07_prototype_visual_ux_review', 'delivery-os validate'],
  '08_prototype_approval': ['delivery-os interview seed --phase 08_prototype_approval', 'delivery-os frameio pre-upload-check', 'delivery-os evidence add --phase 08_prototype_approval', 'delivery-os approve --phase 08_prototype_approval'],
  '09_implementation_planning': ['delivery-os interview seed --phase 09_implementation_planning', 'delivery-os evidence add --phase 09_implementation_planning', 'delivery-os validate', 'delivery-os approve --phase 09_implementation_planning'],
  '10_implementation': ['delivery-os interview seed --phase 10_implementation', 'delivery-os validate --validation-mode ci', 'delivery-os evidence add --phase 10_implementation', 'delivery-os approve --phase 10_implementation'],
  '11_refactor_and_code_quality_review': ['delivery-os interview seed --phase 11_refactor_and_code_quality_review', 'delivery-os evidence add --phase 11_refactor_and_code_quality_review', 'delivery-os validate', 'delivery-os approve --phase 11_refactor_and_code_quality_review'],
  '12_production_visual_ux_review': ['delivery-os interview seed --phase 12_production_visual_ux_review', 'delivery-os qa visual-evidence', 'delivery-os evidence add --phase 12_production_visual_ux_review', 'delivery-os validate'],
  '13_client_handoff': ['delivery-os interview seed --phase 13_client_handoff', 'delivery-os qa walkthrough-content', 'delivery-os qa walkthrough-recording', 'delivery-os validate', 'delivery-os approve --phase 13_client_handoff'],
};

function yaml_quote(value) {
  if (value == null) return 'null';
  const string_value = String(value);
  if (/[:#\[\]{}&*!|>'"%@`]/.test(string_value) || string_value.includes('\n')) {
    return JSON.stringify(string_value);
  }
  return string_value;
}

function write_manifest(phase_id, rules) {
  const lines = ['version: 1', `phase_id: ${phase_id}`, 'rules:'];
  for (const rule of rules) {
    lines.push(`  - rule_id: ${rule.rule_id}`);
    lines.push(`    description: ${yaml_quote(rule.description)}`);
    lines.push(`    authority: ${rule.authority}`);
    if (rule.source_url) lines.push(`    source_url: ${yaml_quote(rule.source_url)}`);
    if (rule.toolkit_cache_path) lines.push(`    toolkit_cache_path: ${yaml_quote(rule.toolkit_cache_path)}`);
    if (rule.toolkit_cache_paths?.length) {
      lines.push('    toolkit_cache_paths:');
      for (const cache_path of rule.toolkit_cache_paths) {
        lines.push(`      - ${yaml_quote(cache_path)}`);
      }
    }
    if (rule.curated_summary) lines.push('    curated_summary: true');
    if (rule.research_notes) lines.push(`    research_notes: ${yaml_quote(rule.research_notes)}`);
    lines.push(`    recommendation: ${rule.recommendation}`);
    lines.push('    user_decision: keep');
  }
  return `${lines.join('\n')}\n`;
}

function write_interview_gate(phase_id, domains_doc) {
  const domains = domains_doc.filter((domain) => domain.phase_id === phase_id);
  const lines = ['version: 1', `phase_id: ${phase_id}`, 'domains:'];
  for (const domain of domains) {
    lines.push(`  - id: ${domain.id}`);
    lines.push(`    label: ${yaml_quote(domain.label)}`);
    lines.push(`    required: ${domain.required !== false}`);
    lines.push('    seed_questions:');
    for (const prompt of domain_prompts(domain)) {
      lines.push(`      - ${yaml_quote(prompt)}`);
    }
  }
  return `${lines.join('\n')}\n`;
}

function write_ai_commands(phase_id, commands) {
  const phase_notes = phase_id === '00_project_setup'
    ? '\n- `delivery-os install-plugin` copies skills, rules, hooks, and subagents to `.cursor/` (manifest rule `cursor_subagents_delegation`).\n- After plugin install, confirm `.cursor/agents/` contains phase specialist subagents and `delivery-verifier`.\n- Toolkit maintainers: `npm run subagents:generate` refreshes plugin agent definitions before `skills:sync`.\n'
    : '';
  return `# AI commands — ${PHASE_LABELS[phase_id]}

> Audience: internal (AI/machine)

You do not need to run these commands. The Cursor agent runs them on your behalf during this phase.

## Commands

${commands.map((command) => `- \`${command}\``).join('\n')}

## Notes
${phase_notes}
- Answer interview questions in chat; the agent records them with \`delivery-os question answer\`.
- Run \`delivery-os validate\` after meaningful changes.
- Use \`delivery-os approve --phase ${phase_id}\` only after evidence and interview gate are satisfied.
`;
}

function write_readme(phase_id, content, skill, evidence_config, has_interview_domains = true, manifest_rules = []) {
  const evidence_lines = evidence_config?.evidence_requirements?.map(
    (requirement) => `- \`${requirement.requirement_id}\` (${requirement.types?.join(', ') || 'evidence'})`,
  ) || ['- None required beyond phase approval'];
  const journey_artifacts = evidence_config?.required_journey_artifact_types?.length
    ? evidence_config.required_journey_artifact_types.map((type) => `- Journey artifact: \`${type}\``).join('\n')
    : '';
  const feature_artifacts = evidence_config?.required_feature_artifact_types?.length
    ? evidence_config.required_feature_artifact_types.map((type) => `- Feature artifact: \`${type}\``).join('\n')
    : '';

  const po_guide_callout = phase_id === '00_project_setup'
    ? '\n**Product owners:** read [product-owner-guide.md](./product-owner-guide.md) first. Subagents used in this phase: [subagents/](./subagents/README.md).\n'
    : `\n**Product owners:** read [product-owner-guide.md](./product-owner-guide.md). Subagents used in this phase: [subagents/](./subagents/README.md).\n`;

  const artifacts = phase_artifacts(content, phase_id);

  const external_rules = manifest_rules.filter(
    (rule) => rule.authority === 'official_docs' || rule.authority === 'industry_standard',
  );
  const policy_rules = manifest_rules.filter((rule) => rule.authority === 'delivery_os_policy');
  const official_doc_lines = external_rules.length
    ? external_rules.map((rule) => readme_rule_line(rule, package_root)).join('\n')
    : '- No external official-doc or industry-standard rules in this phase manifest.';
  const policy_doc_lines = policy_rules.length
    ? policy_rules.map((rule) => `- **\`${rule.rule_id}\`** — ${rule.description}`).join('\n')
    : '- None in this phase manifest.';

  return `# Phase ${phase_id.replace(/^\d+_/, '').replace(/_/g, ' ')} (${phase_id})

> Audience: review
${po_guide_callout}
## Purpose

${content.purpose}

## When this phase starts

${content.starts_when}

## When this phase ends

${content.ends_when}

## What happens (step by step)

${content.steps.map((step, index) => `${index + 1}. ${step}`).join('\n')}

## Artifacts produced

${artifacts.map((artifact) => `- \`${artifact}\``).join('\n')}

## Required evidence (approval gate)

${evidence_lines.join('\n')}
${journey_artifacts ? `\n${journey_artifacts}` : ''}${feature_artifacts ? `\n${feature_artifacts}` : ''}

## Interview gate

${has_interview_domains
    ? 'Before this phase begins, you must answer the questions in [interview-gate.yaml](./interview-gate.yaml). The agent asks you in chat and records answers via CLI.'
    : 'This phase has no PO interview gate — infrastructure setup only. Per-phase interviews begin in phase 01.'}
${phase_id === '07_prototype_visual_ux_review' && has_interview_domains
    ? '\n\nFrame.io upload location is confirmed in this phase\'s interview gate before stakeholder media uploads.'
    : ''}

## Roles

| Role | Responsibility |
|------|----------------|
| Product owner / stakeholder | ${content.po_role} |
| AI agent (Cursor) | ${content.ai_role} |

## Official documentation basis

See [official-doc-manifest.yaml](./official-doc-manifest.yaml) for the full research matrix. Per-rule fetched excerpts:

${official_doc_lines}

## Delivery OS policy (no external official doc)

${policy_doc_lines}

Rules marked \`authority: delivery_os_policy\` in the manifest are intentional Delivery OS governance. They are not presented as externally mandated.

## Specialist subagent

\`/delivery-router\` delegates phase work to the **\`${skill}\`** subagent (\`.cursor/agents/${skill}.md\`) with isolated context per [Cursor Subagents](https://cursor.com/docs/subagents). The subagent reads \`.cursor/skills/${skill}/SKILL.md\` as the workflow contract. After completion, delegate \`delivery-verifier\` before approval.

## For the AI agent

See [ai-commands.md](./ai-commands.md) — CLI commands the agent runs; you do not need to run these yourself.
`;
}

function load_domains_with_phases() {
  return load_interview_domains(package_root);
}

function ensure_dir(dir_path) {
  fs.mkdirSync(dir_path, { recursive: true });
}

function write_targets(base_dir) {
  const domains_doc = load_domains_with_phases();
  for (const phase_id of PHASES) {
    const phase_dir = path.join(base_dir, phase_id);
    ensure_dir(phase_dir);
    const content = PHASE_CONTENT[phase_id];
    const skill = PHASE_SPECIALIST_SKILLS[phase_id];
    const evidence_config = PHASE_REQUIRED_EVIDENCE[phase_id];
    const phase_domains = domains_doc.filter((domain) => domain.phase_id === phase_id);
    const has_interview = phase_domains.length > 0;
    const contract = parse_phase_output_contract(package_root, phase_id);

    const phase_manifest_rules = manifest_rules_for_phase(phase_id);

    fs.writeFileSync(path.join(phase_dir, 'README.md'), write_readme(phase_id, content, skill, evidence_config, has_interview, phase_manifest_rules));
    fs.writeFileSync(path.join(phase_dir, 'official-doc-manifest.yaml'), write_manifest(phase_id, phase_manifest_rules));
    fs.writeFileSync(path.join(phase_dir, 'interview-gate.yaml'), write_interview_gate(phase_id, domains_doc));
    fs.writeFileSync(path.join(phase_dir, 'ai-commands.md'), write_ai_commands(phase_id, AI_COMMANDS[phase_id] || []));

    write_phase_subagents({
      phase_id,
      base_dir,
      package_root,
      ai_commands: AI_COMMANDS[phase_id] || [],
      has_interview,
    });

    const po_guide_path = path.join(phase_dir, 'product-owner-guide.md');
    if (!HAND_AUTHORED_PO_PHASES.has(phase_id)) {
      fs.writeFileSync(po_guide_path, write_product_owner_guide({
        phase_id,
        content,
        manifest_rules: phase_manifest_rules,
        phase_domains,
        has_interview,
        contract,
      }));
    }
  }
}

function write_master_readme(base_dir) {
  const rows = PHASES.map((phase_id) => {
    const label = PHASE_LABELS[phase_id];
    const skill = PHASE_SPECIALIST_SKILLS[phase_id];
    return `| [${phase_id}](./${phase_id}/README.md) | ${label} | \`${skill}\` | [interview](./${phase_id}/interview-gate.yaml) | [manifest](./${phase_id}/official-doc-manifest.yaml) |`;
  }).join('\n');

  const readme = `# Delivery OS Phases (00–13)

> Audience: review

This is the canonical map of the Delivery OS lifecycle. Each numbered folder describes one phase completely: purpose, steps, interview gate, official documentation basis, and AI commands.

## Flow

\`\`\`mermaid
flowchart TD
  p00[00_ProjectSetup] --> p01[01_ResearchAndStandards]
  p01 --> p02[02_DiscoveryCurrentState]
  p02 --> p03[03_FutureStateJourneysFeatures]
  p03 --> p04[04_WorkplaceJourneyValidation]
  p04 --> p05[05_PrototypePlanning]
  p05 --> p06[06_PrototypeBuild]
  p06 --> p07[07_PrototypeVisualUXReview]
  p07 --> p08[08_PrototypeApproval]
  p08 --> p09[09_ImplementationPlanning]
  p09 --> p10[10_Implementation]
  p10 --> p11[11_RefactorQualityReview]
  p11 --> p12[12_ProductionVisualUXReview]
  p12 --> p13[13_ClientHandoff]
\`\`\`

Each phase has its own **interview gate**. You answer questions in chat before that phase starts; the agent records answers via CLI.

## Phase index

| Phase | Name | Specialist skill | Interview gate | Official doc manifest |
|-------|------|------------------|----------------|----------------------|
${rows}

## Research review

See [OFFICIAL_DOC_RESEARCH_REVIEW.md](./OFFICIAL_DOC_RESEARCH_REVIEW.md) for the full official-documentation audit and decision checklist.

## Related entry points

- [DAY1.md](docs/DAY1.md) — quick start
- [DELIVERY_OS_BUSINESS_FLOW.md](docs/DELIVERY_OS_BUSINESS_FLOW.md) — stakeholder guide
- [documentation-first-policy.md](docs/delivery/documentation-first-policy.md) — doc-first non-negotiables
`;
  fs.writeFileSync(path.join(base_dir, 'README.md'), readme);
}

function write_research_review(base_dir) {
  const sections = { official_docs: [], industry_standard: [], delivery_os_policy: [], none_found: [] };
  for (const phase_id of PHASES) {
    for (const rule of manifest_rules_for_phase(phase_id)) {
      const bucket = sections[rule.authority] || sections.delivery_os_policy;
      bucket.push({ phase_id, ...rule });
    }
  }

  const format_rows = (rules) => rules.map(
    (rule) => `| ${rule.phase_id} | ${rule.rule_id} | ${rule.description} | ${rule.recommendation} | keep |`,
  ).join('\n');

  const doc = `# Official Documentation Research Review

> Audience: review

Research audit for Delivery OS phases 00–13. Default \`user_decision: keep\` applied for \`delivery_os_policy\` rules pending explicit review.

## Official-doc-backed

| Phase | Rule | Description | Recommendation | Your decision |
|-------|------|-------------|----------------|---------------|
${format_rows(sections.official_docs)}

## Industry-standard-backed

| Phase | Rule | Description | Recommendation | Your decision |
|-------|------|-------------|----------------|---------------|
${format_rows(sections.industry_standard)}

## Delivery OS policy only (no external official doc)

| Phase | Rule | Description | Recommendation | Your decision |
|-------|------|-------------|----------------|---------------|
${format_rows(sections.delivery_os_policy)}

## No authority found

None — all rules classified into one of the categories above.

## Per-phase manifests

Each phase folder contains \`official-doc-manifest.yaml\` with full citations and \`toolkit_cache_path\` where cached.
`;
  fs.writeFileSync(path.join(base_dir, 'OFFICIAL_DOC_RESEARCH_REVIEW.md'), doc);
}

const toolkit_phases = path.join(package_root, 'packages/templates/phases');
const repo_phases = path.join(package_root, 'phases');

write_targets(toolkit_phases);
write_targets(repo_phases);
write_master_readme(toolkit_phases);
write_master_readme(repo_phases);
write_research_review(toolkit_phases);
write_research_review(repo_phases);

console.log(`Generated phase docs in ${repo_phases} and ${toolkit_phases}`);

#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  DELIVERY_OS_VERSION,
  DELIVERY_DIRS,
  PHASES,
} from '../lib/governance/phases.mjs';
import {
  create_empty_interview_state,
  get_blocking_questions,
  get_blocking_questions_for_phase,
  interview_is_complete,
  interview_complete_for_phase,
  domains_for_phase,
  next_question_id,
  normalize_answer_state,
  seed_questions_from_domains,
  seed_domain_questions,
  update_interview_status,
  apply_question_answer,
  validate_question_answer,
  validate_interview_state,
} from '../lib/governance/interview.mjs';
import {
  create_approval_record,
  approval_is_valid,
  approval_is_approved,
  assert_client_facing_signoff_ready,
} from '../lib/governance/approvals.mjs';
import {
  create_invalidation_record,
  get_unresolved_invalidations,
  resolve_invalidation,
} from '../lib/governance/invalidations.mjs';
import {
  build_replacement_approval_transaction,
  validate_replacement_approval_context,
} from '../lib/governance/replacement_approval.mjs';
import { create_evidence_record, revalidate_evidence_hashes } from '../lib/governance/evidence.mjs';
import { clean_scope } from '../lib/utils/sanitize.mjs';
import { compute_next_step } from '../lib/governance/next_step.mjs';
import { compute_viability_audit, viability_audit_enforce_fails } from '../lib/audit/viability_audit.mjs';
import { CLIENT_FACING_PHASES } from '../lib/governance/phase_evidence.mjs';
import {
  complete_meeting,
  confirm_journey_validation,
  load_workplace_validation,
  schedule_meeting,
  validate_workplace_validation,
  WORKPLACE_VALIDATION_PATH,
} from '../lib/governance/workplace_validation.mjs';
import {
  write_app_surface_scan,
  validate_app_surface_scan,
  scan_app_surfaces,
} from '../lib/governance/app_surface_scan.mjs';
import { migrate_project_to_2_6_0 } from '../lib/governance/migrate_phase_renumber.mjs';
import { migrate_project_to_2_9_0 } from '../lib/governance/migrate_phase_renumber_2_9.mjs';
import { migrate_phases_to_repo_root } from '../lib/governance/migrate_phases_root.mjs';
import { read_yaml, write_yaml, validate_document } from '../lib/schema/loader.mjs';
import {
  validate_progress_document,
  validate_registry_document,
  validate_config_document,
  phase_can_advance,
  is_known_phase,
} from '../lib/schema/validate.mjs';
import { list_adapter_contracts, validate_adapter_config } from '../lib/adapters/contracts.mjs';
import {
  register_approval_file,
  register_browser_evidence,
  register_browser_snapshot,
  register_external_feedback,
  register_github_check,
  register_test_result,
} from '../lib/adapters/registry.mjs';
import { validate_full_config } from '../lib/adapters/validate_config.mjs';
import { config_file_hash } from '../lib/adapters/config_hash.mjs';
import { validate_locked_config_integrity } from '../lib/adapters/validate_config_integrity.mjs';
import { is_known_invalidation_scope_type } from '../lib/governance/invalidation_scope.mjs';
import { is_known_evidence_type } from '../lib/governance/evidence_types.mjs';
import { validate_invalidation_create } from '../lib/governance/invalidation_create.mjs';
import { register_journey_artifact, JOURNEY_REQUIRED_ARTIFACT_TYPES } from '../lib/governance/journey_artifacts.mjs';
import { register_feature_artifact, FEATURE_REQUIRED_ARTIFACT_TYPES } from '../lib/governance/feature_artifacts.mjs';
import { migrate_review_layout } from '../lib/governance/migrate_review_layout.mjs';
import { detect_layout_from_disk, resolve_delivery_layout, LAYOUT_MODES } from '../lib/governance/delivery_layout.mjs';
import { migrate_split_layout } from '../lib/governance/migrate_split_layout.mjs';
import { sync_review_official_docs } from '../lib/governance/official_doc_refs_review.mjs';
import { sync_review_design_rationale } from '../lib/governance/design_rationale_review.mjs';
import { sync_journey_review_package } from '../lib/governance/journey_review_package.mjs';
import { build_journey_yaml_from_spec } from '../lib/governance/build_journey_yaml_from_spec.mjs';
import { generate_journey_client_locales } from '../lib/governance/generate_journey_client_locales.mjs';
import { enrich_da_locales } from '../lib/governance/enrich_da_locales.mjs';
import { qa_journey_review_packages } from '../lib/governance/qa_journey_review_packages.mjs';
import { qa_visual_evidence } from '../lib/governance/qa_visual_evidence.mjs';
import { qa_layout_capture } from '../lib/governance/qa_layout_capture.mjs';
import { qa_walkthrough_content } from '../lib/governance/qa_walkthrough_content.mjs';
import { qa_walkthrough_recording } from '../lib/governance/qa_walkthrough_recording.mjs';
import { evidence_file_kind_errors, journey_media_quality_error } from '../lib/governance/media_package.mjs';
import {
  registry_has_feature,
  registry_has_journey,
} from '../lib/governance/registry.mjs';
import {
  current_phase_frameio_review,
  is_canonical_frameio_manifest_path,
  register_frameio_review,
  register_feedback_reconciliation,
} from '../lib/adapters/frameio.mjs';
import { feedback_reconciliation_registration_errors } from '../lib/adapters/frameio_reconciliation.mjs';
import {
  latest_feedback_reconciliation_path,
  should_run_frameio_reupload_gate,
  validate_frameio_reupload_readiness,
} from '../lib/adapters/frameio_upload_gate.mjs';
import {
  fetch_all_frameio_comments,
  fetch_all_frameio_comments_from_fixtures,
} from '../lib/frameio/fetch_comments.mjs';
import {
  confirm_comment_triage,
  grade_all_comments_report,
  load_reconciliation_by_path,
  resolve_all_pin_contexts,
  scaffold_eval_cases_from_reconciliation,
} from '../lib/adapters/frameio_comment_eval.mjs';
import { sync_cursor_assets } from '../lib/sync/sync_cursor.mjs';
import { append_audit_event } from '../lib/governance/audit.mjs';
import { install_plugin_assets } from '../lib/sync/install_plugin.mjs';
import {
  ensure_default_registry,
  workspace_discover,
  workspace_link,
  workspace_link_all,
  workspace_register,
  workspace_status,
  workspace_sync,
  workspace_sync_all,
  workspace_router,
} from '../lib/workspace/commands.mjs';
import { format_brief_markdown } from '../lib/brief/compute_brief.mjs';
import { load_project_brief } from '../lib/brief/load_project_brief.mjs';
import {
  compute_workspace_router,
  format_workspace_router_markdown,
} from '../lib/workspace/workspace_router.mjs';
import { diagnose_frameio_config } from '../lib/setup/frameio_doctor.mjs';
import { read_frameio_local_cache } from '../lib/setup/frameio_local.mjs';
import {
  confirm_frameio_hierarchy_from_leaf,
  list_frameio_folders,
  run_frameio_location_interview,
} from '../lib/setup/frameio_interview.mjs';
import { collect_router_validation_errors } from '../lib/governance/router_validation.mjs';
import { install_repo_enforcement } from '../lib/sync/install_enforcement.mjs';
import { format_setup_report, run_setup_wizard } from '../lib/setup/orchestrate.mjs';
import { scaffold_from_detect } from '../lib/setup/scaffold_config.mjs';
import { detect_setup_status } from '../lib/setup/detect.mjs';
import { validate_downstream_impact, validate_upstream_prerequisites } from '../lib/governance/phase_exceptions.mjs';
import { normalize_repo_path, resolve_repo_path } from '../lib/utils/paths.mjs';
import { die, exists, list_files, mkdirp, now_iso, write_if_missing } from '../lib/utils/fs.mjs';
import crypto from 'node:crypto';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const root = process.cwd();
const delivery_dir = path.join(root, 'docs', 'delivery');
const config_path = path.join(root, 'delivery.config.yaml');
const manifest_path = path.join(root, '.cursor', 'delivery-os-manifest.json');
const interview_domains_path = path.join(package_root, 'packages', 'schemas', 'interview-domains.yaml');

function get_layout() {
  return detect_layout_from_disk(root, load_config());
}

function progress_path_for_layout(layout = get_layout()) {
  return layout.progress_abs();
}

function registry_path_for_layout(layout = get_layout()) {
  return layout.registry_abs();
}

function legacy_map_path_for_layout(layout = get_layout()) {
  return layout.legacy_map_abs();
}

function sha(file_path) {
  return crypto.createHash('sha256').update(fs.readFileSync(file_path)).digest('hex');
}

function load_config() {
  if (!exists(config_path)) return null;
  return read_yaml(config_path);
}

function load_registry() {
  const registry_path = registry_path_for_layout();
  if (!exists(registry_path)) return { version: 2, journeys: {}, features: {} };
  return read_yaml(registry_path);
}

function load_registry_with_authority() {
  const registry = load_registry();
  const schema_result = validate_registry_document(registry);
  if (!schema_result.valid) die(`registry validation failed: ${schema_result.errors[0]}`);
  return registry;
}

function load_interview_domains() {
  const domains_doc = read_yaml(interview_domains_path);
  if (!Array.isArray(domains_doc?.domains) || !domains_doc.domains.length) {
    die(`interview domains source is invalid: ${interview_domains_path}`);
  }
  return domains_doc;
}

function assert_evidence_file_kind(evidence_type, file_path, scope = {}) {
  const absolute_path = resolve_repo_path(root, file_path);
  const errors = evidence_file_kind_errors({
    evidence_type,
    file_path,
    absolute_path,
    scope,
    options: { root_path: root },
  });
  if (errors.length) die(errors[0]);
}

function assert_scope_ref_exists(registry, scope_type, scope_ref) {
  if (scope_type === 'phase') {
    if (!is_known_phase(scope_ref)) {
      die(`unknown phase scope ref ${scope_ref}`);
    }
    return;
  }
  if (scope_type === 'journey') {
    if (!registry_has_journey(registry, scope_ref)) {
      die(`unknown journey scope ref ${scope_ref}`);
    }
    return;
  }
  if (scope_type === 'feature') {
    if (!registry_has_feature(registry, scope_ref)) {
      die(`unknown feature scope ref ${scope_ref}`);
    }
    return;
  }
  die(`unsupported scope type ${scope_type}`);
}

function save_registry(registry) {
  write_yaml(registry_path_for_layout(), registry);
}

function load_progress() {
  const layout = get_layout();
  const progress_path = progress_path_for_layout(layout);
  if (!exists(progress_path)) die(`missing ${layout.progress_rel}; run delivery-os init`);
  return read_yaml(progress_path);
}

function save_progress(progress) {
  write_yaml(progress_path_for_layout(), progress);
}

function audit(action, payload) {
  return append_audit_event(root, { action, ...payload });
}

function create_initial_progress(project_name) {
  const phases = {};
  for (const phase_id of PHASES) {
    phases[phase_id] = {
      status: phase_id === '00_project_setup' ? 'in_progress' : 'blocked',
    };
  }
  return {
    version: 2,
    delivery_os: { version: DELIVERY_OS_VERSION, source: 'local' },
    project: {
      name: project_name,
      current_phase: '00_project_setup',
      adapter_locked: false,
    },
    phases,
    journeys: {},
    features: {},
    interview: create_empty_interview_state(),
    artifacts: {},
    approvals: [],
    evidence: [],
    invalidations: [],
    reviews: [],
    issues: {},
    education: {},
    technical_debt: [],
    app_surfaces: {
      records: [],
    },
  };
}

function copy_template_file_if_missing(relative_path) {
  const source_path = path.join(package_root, 'packages', 'templates', 'docs', 'delivery', relative_path);
  const target_path = path.join(delivery_dir, relative_path);
  if (!exists(source_path)) return;
  write_if_missing(target_path, fs.readFileSync(source_path, 'utf8'));
}

function copy_phases_template_to_repo_root() {
  const source_dir = path.join(package_root, 'packages', 'templates', 'phases');
  const target_dir = path.join(root, 'phases');
  if (!exists(source_dir)) return;
  function copy_recursive(source, target) {
    mkdirp(target);
    for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
      const source_path = path.join(source, entry.name);
      const target_path = path.join(target, entry.name);
      if (entry.isDirectory()) copy_recursive(source_path, target_path);
      else write_if_missing(target_path, fs.readFileSync(source_path, 'utf8'));
    }
  }
  copy_recursive(source_dir, target_dir);
}

function init_project(args = []) {
  mkdirp(delivery_dir);
  const project_name = path.basename(root);
  const config = load_config();
  const layout = resolve_delivery_layout(root, {
    layout: { mode: config?.layout?.mode || LAYOUT_MODES.LEGACY },
  });

  if (layout.is_split) {
    mkdirp(layout.review_root_abs);
    mkdirp(layout.machine_root_abs);
    mkdirp(path.join(layout.review_root_abs, 'journeys'));
    mkdirp(path.join(layout.review_root_abs, 'features'));
    mkdirp(path.join(layout.review_root_abs, 'handoff'));
    for (const dir_name of ['journeys', 'features', 'evidence', 'future-state', 'implementation', 'research', 'reviews', 'audit', 'approvals', 'policy']) {
      mkdirp(path.join(layout.machine_root_abs, dir_name));
    }
    copy_template_file_to(layout.machine_root_abs, 'policy/documentation-first-policy.md', 'documentation-first-policy.md');
  } else {
    copy_template_file_if_missing('README.md');
    copy_template_file_if_missing('documentation-first-policy.md');
    copy_template_file_if_missing('REVIEW-INDEX.md');
    copy_template_file_if_missing('folder-map.md');
    write_if_missing(path.join(delivery_dir, 'process-map.md'), `# Delivery Process Map\n\n${PHASES.map((phase) => `- ${phase}`).join('\n')}\n`);
    for (const dir_name of DELIVERY_DIRS) mkdirp(path.join(delivery_dir, dir_name));
    for (const relative_path of [
      'discovery/existing-systems-map.yaml',
      'discovery/critical-journeys.yaml',
      'discovery/workplace-validation.yaml',
      'discovery/workplace-validation-meeting.md',
    ]) {
      copy_template_file_if_missing(relative_path);
    }
  }

  copy_phases_template_to_repo_root();

  const progress_path = progress_path_for_layout(layout);
  const registry_path = registry_path_for_layout(layout);
  const legacy_map_path = legacy_map_path_for_layout(layout);
  if (!exists(progress_path) || fs.readFileSync(progress_path, 'utf8').trim() === '') {
    write_yaml(progress_path, create_initial_progress(project_name));
  }
  if (!exists(registry_path) || fs.readFileSync(registry_path, 'utf8').trim() === '') {
    write_yaml(registry_path, { version: 2, journeys: {}, features: {} });
  }
  write_if_missing(legacy_map_path, 'version: 1\nstatus: needs_intake\nsources: []\n');
  audit('init', { actor: 'system', ref: layout.is_split ? 'docs/delivery/review+machine' : 'docs/delivery' });
  console.log(layout.is_split
    ? 'delivery-os initialized docs/delivery/review and docs/delivery/machine'
    : 'delivery-os initialized docs/delivery');

  if (args.includes('--from-detect')) {
    const result = scaffold_from_detect(root, { dry_run: args.includes('--dry-run') });
    console.log(JSON.stringify(result, null, 2));
    if (result.error) process.exit(1);
  }
}

function copy_template_file_to(target_root, relative_target_path, template_relative_path) {
  const source_path = path.join(package_root, 'packages', 'templates', 'docs', 'delivery', template_relative_path);
  const target_path = path.join(target_root, relative_target_path);
  if (!exists(source_path)) return;
  write_if_missing(target_path, fs.readFileSync(source_path, 'utf8'));
}

function validate_project(args) {
  const stamp = args.includes('--stamp');
  const explicit_validation_mode = get_flag(args, '--validation-mode');
  const validation_mode = explicit_validation_mode
    ? String(explicit_validation_mode).toLowerCase()
    : (process.env.CI ? 'ci' : 'local');
  if (!['local', 'ci', 'router'].includes(validation_mode)) {
    die('validate supports --validation-mode local|ci|router');
  }
  const errors = [];
  const interview_domains = load_interview_domains();
  const config = load_config();
  const layout = get_layout();
  const progress_path = progress_path_for_layout(layout);
  const registry_path = registry_path_for_layout(layout);
  const legacy_map_path = legacy_map_path_for_layout(layout);
  errors.push(...layout.validate_structure_errors());

  let progress = null;
  const registry = exists(registry_path) ? read_yaml(registry_path) : null;
  if (exists(progress_path)) {
    progress = read_yaml(progress_path);
    const progress_result = validate_progress_document(progress, {
      require_interview_complete_for_discovery: true,
      require_adapter_lock: true,
      require_audit: true,
      config_exists: exists(config_path),
      config,
      registry,
      interview_domains,
      root_path: root,
      validation_mode,
      layout,
    });
    if (!progress_result.valid) errors.push(...progress_result.errors);
    errors.push(...revalidate_evidence_hashes(progress, root, { validation_mode }));
  }
  if (exists(registry_path)) {
    const registry_result = validate_registry_document(read_yaml(registry_path));
    if (!registry_result.valid) errors.push(...registry_result.errors.map((error) => `registry ${error}`));
  }
  if (exists(config_path)) {
    const config_data = read_yaml(config_path);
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
      project_root: root,
      progress,
      config,
      registry,
      interview_domains,
      legacy_map_exists: exists(legacy_map_path),
      legacy_needs_classification: exists(legacy_map_path)
        ? read_yaml(legacy_map_path).status === 'needs_classification'
        : false,
    }));
  }

  if (errors.length) {
    console.error('delivery-os validation failed:');
    for (const error of errors) console.error(`- ${error}`);
    process.exit(1);
  }

  if (stamp && progress) {
    progress.project.last_validated_at = now_iso();
    save_progress(progress);
    audit('validate_stamp', { actor: 'system', ref: progress.project.current_phase });
  }
  console.log('delivery-os validation passed');
}

function status_project() {
  const progress = load_progress();
  console.log(JSON.stringify({
    project: progress.project,
    interview: {
      status: progress.interview?.status,
      blocking_questions: get_blocking_questions(progress.interview).map((question) => question.id),
    },
    unresolved_invalidations: get_unresolved_invalidations(progress.invalidations).map((item) => item.id),
    phases: progress.phases,
  }, null, 2));
}

function doctor_project() {
  const pkg = exists(path.join(root, 'package.json')) ? JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')) : {};
  const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
  const detected = [];
  if (deps.next) detected.push(`framework: next ${deps.next}`);
  if (deps.react) detected.push(`ui-runtime: react ${deps.react}`);
  if (deps.vue) detected.push(`ui-runtime: vue ${deps.vue}`);
  if (deps['@playwright/test']) detected.push(`e2e: playwright ${deps['@playwright/test']}`);
  if (deps.tailwindcss) detected.push(`styling: tailwindcss ${deps.tailwindcss}`);
  if (exists(path.join(root, 'pnpm-lock.yaml'))) detected.push('package_manager: pnpm');
  else if (exists(path.join(root, 'yarn.lock'))) detected.push('package_manager: yarn');
  else if (exists(path.join(root, 'package-lock.json'))) detected.push('package_manager: npm');
  console.log('Detected project signals:');
  console.log(detected.length ? detected.map((item) => `- ${item}`).join('\n') : '- none detected');
  console.log('\nLock the approved adapter with: delivery-os adapter lock --actor <product_owner>');

  const config = exists(config_path) ? read_yaml(config_path) : null;
  const frameio_result = diagnose_frameio_config(root, config);
  console.log('\nFrame.io config doctor:');
  console.log(JSON.stringify(frameio_result, null, 2));
}

function legacy_intake({ force = false } = {}) {
  mkdirp(delivery_dir);
  const layout = get_layout();
  const legacy_map_path = legacy_map_path_for_layout(layout);
  const candidates = list_files(path.join(root, 'docs')).filter(
    (file_path) => !file_path.includes(`${path.sep}delivery${path.sep}`) && /\.(md|mdx|yaml|yml|json|txt)$/i.test(file_path),
  );
  const candidate_paths = new Set(candidates.map((file_path) => path.relative(root, file_path).replaceAll('\\', '/')));
  const existing = exists(legacy_map_path) ? read_yaml(legacy_map_path) : { version: 1, status: 'needs_intake', sources: [] };
  const existing_by_path = new Map((existing.sources || []).map((source) => [source.path, source]));

  const merged_sources = [];
  for (const file_path of candidates) {
    const relative_path = path.relative(root, file_path).replaceAll('\\', '/');
    const current_hash = `sha256:${sha(file_path)}`;
    const previous = existing_by_path.get(relative_path);
    merged_sources.push({
      ...(previous || {}),
      path: relative_path,
      hash: current_hash,
      exists: true,
      classification: previous?.classification || 'unknown_status',
      mapped_to: previous?.mapped_to || [],
      notes: previous?.notes || 'Review before reuse. Legacy docs are evidence, not truth.',
    });
    existing_by_path.delete(relative_path);
  }

  for (const [relative_path, previous] of existing_by_path.entries()) {
    merged_sources.push({
      ...previous,
      path: relative_path,
      exists: false,
      tombstoned_at: now_iso(),
      notes: previous.notes || 'Source missing from docs tree; preserved as classified history.',
    });
  }

  merged_sources.sort((left, right) => left.path.localeCompare(right.path));
  write_yaml(legacy_map_path, {
    version: 1,
    status: merged_sources.some((source) => source.classification === 'unknown_status') ? 'needs_classification' : 'classified',
    sources: merged_sources,
  });
  console.log(`legacy intake wrote ${path.relative(root, legacy_map_path)} with ${merged_sources.length} source(s)`);
}

function interview_seed(args = []) {
  const progress = load_progress();
  const force_seed = args.includes('--force');
  const domain_filter = get_flag(args, '--domain');
  const phase_filter = get_flag(args, '--phase');
  const domains_doc = load_interview_domains();

  if (domain_filter) {
    const domain_doc = domains_doc.domains.find((domain) => domain.id === domain_filter);
    if (!domain_doc) die(`unknown interview domain ${domain_filter}`);
    if (!progress.interview?.questions?.length) {
      progress.interview = create_empty_interview_state();
    }
    const { added } = seed_domain_questions(progress.interview, domain_doc);
    update_interview_status(progress.interview, domains_doc);
    save_progress(progress);
    audit('interview_seed_domain', { actor: 'system', ref: domain_filter, count: added.length });
    console.log(`seeded ${added.length} question(s) for domain ${domain_filter}`);
    return;
  }

  if (phase_filter) {
    if (!PHASES.includes(phase_filter)) die(`unknown phase ${phase_filter}`);
    const phase_domains = domains_for_phase(domains_doc, phase_filter);
    if (!phase_domains.length) die(`no interview domains registered for phase ${phase_filter}`);
    if (!progress.interview?.questions?.length) {
      progress.interview = create_empty_interview_state();
    }
    let added_count = 0;
    for (const domain_doc of phase_domains) {
      const { added } = seed_domain_questions(progress.interview, domain_doc);
      added_count += added.length;
    }
    update_interview_status(progress.interview, domains_doc);
    save_progress(progress);
    audit('interview_seed_phase', { actor: 'system', ref: phase_filter, count: added_count });
    console.log(`seeded ${added_count} question(s) for phase ${phase_filter}`);
    return;
  }

  if (progress.interview?.questions?.length && !force_seed) {
    console.log('interview already seeded; use --force to reseed, --phase <id>, or --domain <id>');
    return;
  }
  progress.interview = {
    status: 'in_progress',
    domains: domains_doc.domains.map((domain) => domain.id),
    questions: seed_questions_from_domains(domains_doc.domains),
    phase_interview_status: {},
  };
  update_interview_status(progress.interview, domains_doc);
  save_progress(progress);
  audit('interview_seed', { actor: 'system', ref: 'interview', count: progress.interview.questions.length });
  console.log(`seeded ${progress.interview.questions.length} interview questions across ${progress.interview.domains.length} domains`);
}

function interview_start(args = []) {
  const phase_filter = get_flag(args, '--phase');
  const progress_before = load_progress();
  if (!progress_before.interview?.questions?.length) {
    interview_seed(phase_filter ? ['--phase', phase_filter] : []);
  }

  const progress = load_progress();
  const domains_doc = load_interview_domains();
  const interview_errors = validate_interview_state(progress.interview, {
    domains_doc,
    enforce_required_domain_completion: false,
  });
  if (interview_errors.length) {
    die(interview_errors[0]);
  }

  if (progress.interview.status === 'complete' && !get_blocking_questions(progress.interview).length) {
    console.log('interview complete; no blocking questions remain');
    return;
  }

  const target_phase = phase_filter
    || progress.project?.current_phase
    || PHASES.find((phase_id) => progress.phases?.[phase_id]?.status === 'in_progress')
    || PHASES.find((phase_id) => progress.phases?.[phase_id]?.status === 'blocked')
    || '00_project_setup';

  if (phase_filter && !PHASES.includes(phase_filter)) die(`unknown phase ${phase_filter}`);

  if (interview_complete_for_phase(progress.interview, target_phase, domains_doc)) {
    console.log(`phase ${target_phase} interview complete; no blocking questions remain`);
    return;
  }

  const previous_status = progress.interview.status;
  update_interview_status(progress.interview, domains_doc);
  if (previous_status !== progress.interview.status) {
    save_progress(progress);
  }

  const blocking = get_blocking_questions_for_phase(progress.interview, target_phase, domains_doc);
  if (!blocking.length) {
    console.log(`phase ${target_phase} interview complete; no blocking questions remain`);
    return;
  }
  const next = blocking[0];
  console.log(`phase: ${target_phase}`);
  console.log(`next blocking question: ${next.id}`);
  console.log(`domain: ${next.domain}`);
  console.log(`prompt: ${next.prompt}`);
  console.log(`phase doc: phases/${target_phase}/interview-gate.yaml`);
}

function workplace_validation_status() {
  const progress = load_progress();
  const registry = load_registry();
  const document = load_workplace_validation(root);
  const result = validate_workplace_validation(root, registry);
  console.log(JSON.stringify({
    phase_status: progress.phases?.['04_workplace_journey_validation']?.status || 'unknown',
    meeting: document?.meeting || null,
    journey_validations: document?.journey_validations || [],
    coverage_summary: document?.coverage_summary || null,
    valid: result.valid,
    errors: result.errors,
  }, null, 2));
}

function workplace_validation_meeting_schedule(args) {
  const scheduled_date = get_flag(args, '--date');
  const location = get_flag(args, '--location') || 'Client workplace';
  if (!scheduled_date) {
    die('usage: delivery-os workplace-validation meeting schedule --date YYYY-MM-DD --location "Client HQ"');
  }
  const attendees = get_repeated_flag(args, '--attendee');
  const document = schedule_meeting(root, { scheduled_date, location, attendees });
  audit('workplace_validation_meeting_scheduled', {
    actor: 'product_owner',
    ref: WORKPLACE_VALIDATION_PATH,
    scheduled_date,
    location,
  });
  console.log(`workplace meeting scheduled for ${scheduled_date} at ${location}`);
}

function workplace_validation_meeting_complete() {
  const document = complete_meeting(root);
  audit('workplace_validation_meeting_completed', {
    actor: 'product_owner',
    ref: WORKPLACE_VALIDATION_PATH,
  });
  console.log(`workplace meeting marked complete (${document.journey_validations.length} journey validation row(s))`);
}

function workplace_validation_journey_confirm(args) {
  const journey_id = get_flag(args, '--journey');
  const business_flow = get_flag(args, '--business-flow');
  const physical_flow = get_flag(args, '--physical-flow');
  const critical_journey_ref = get_flag(args, '--critical-journey-ref');
  const critical_journey_refs = get_repeated_flag(args, '--critical-journey-ref');
  const notes = get_flag(args, '--notes') || '';
  if (!journey_id || !business_flow || !physical_flow) {
    die('usage: delivery-os workplace-validation journey confirm --journey Journey-001 --business-flow confirmed|rejected --physical-flow confirmed|rejected [--critical-journey-ref CJ-001] [--notes "..."]');
  }
  const document = confirm_journey_validation(root, {
    journey_id,
    critical_journey_ref,
    critical_journey_refs,
    business_flow_confirmed: business_flow,
    physical_flow_confirmed: physical_flow,
    notes,
  });
  audit('workplace_validation_journey_confirmed', {
    actor: 'product_owner',
    ref: WORKPLACE_VALIDATION_PATH,
    journey_id,
  });
  console.log(`confirmed workplace validation for ${journey_id} (${document.journey_validations.length} total row(s))`);
}

function app_surface_command(args) {
  const action = args[0];
  if (action === 'scan') {
    const result = write_app_surface_scan(root);
    if (!result.ok) die(result.errors[0]);
    console.log(`wrote ${result.output_rel} (${result.records.length} record(s), adapter ${result.adapter})`);
    return;
  }
  if (action === 'validate') {
    const progress = load_progress();
    const registry = load_registry_with_authority();
    const result = validate_app_surface_scan(progress, root, registry);
    if (!result.valid) die(result.errors.join('\n'));
    console.log('app surface scan validation passed');
    return;
  }
  die('usage: delivery-os app-surface scan|validate');
}

function workplace_validation_command(args) {
  const action = args[0];
  const nested = args[1];
  if (action === 'status') workplace_validation_status();
  else if (action === 'meeting' && nested === 'schedule') workplace_validation_meeting_schedule(args.slice(2));
  else if (action === 'meeting' && nested === 'complete') workplace_validation_meeting_complete();
  else if (action === 'journey' && nested === 'confirm') workplace_validation_journey_confirm(args.slice(2));
  else {
    die('usage: delivery-os workplace-validation status|meeting schedule|meeting complete|journey confirm');
  }
}

function migrate_command(args) {
  const target = get_flag(args, '--to');
  const dry_run = args.includes('--dry-run');
  if (target === '2.9.0') {
    const result = migrate_project_to_2_9_0(root, { dry_run });
    console.log(JSON.stringify(result, null, 2));
    return;
  }
  if (target === '2.6.0') {
    const result = migrate_project_to_2_6_0(root, { dry_run });
    console.log(JSON.stringify(result, null, 2));
    return;
  }
  if (target === 'phases-root') {
    const result = migrate_phases_to_repo_root(root, { dry_run });
    console.log(JSON.stringify(result, null, 2));
    if (!result.ok) die(result.message);
    return;
  }
  die('usage: delivery-os migrate --to 2.6.0|2.9.0|phases-root [--dry-run]');
}

function question_add(args) {
  const progress = load_progress();
  const domains_doc = load_interview_domains();
  const domain = get_flag(args, '--domain');
  const prompt = get_flag(args, '--prompt');
  if (!domain || !prompt) die('usage: delivery-os question add --domain <domain> --prompt "..."');
  const question = {
    id: next_question_id(progress.interview.questions),
    domain,
    prompt,
    answer_state: 'unanswered',
    answer: '',
    scope: {},
  };
  progress.interview.questions.push(question);
  update_interview_status(progress.interview, domains_doc);
  save_progress(progress);
  audit('question_add', { actor: get_flag(args, '--actor') || 'product_owner', ref: question.id });
  console.log(`added ${question.id}`);
}

function question_answer(args) {
  const progress = load_progress();
  const domains_doc = load_interview_domains();
  const question_id = args[0];
  const answer_state = normalize_answer_state(get_flag(args, '--state'));
  const answer = get_flag(args, '--answer') || '';
  const actor = get_flag(args, '--actor') || 'product_owner';
  const question = progress.interview.questions.find((item) => item.id === question_id);
  if (!question) die(`unknown question ${question_id}`);
  const question_errors = validate_question_answer(question, { answer_state, answer });
  if (question_errors.length) die(question_errors[0]);
  apply_question_answer(question, { answer_state, answer, actor });
  update_interview_status(progress.interview, domains_doc);
  save_progress(progress);
  audit('question_answer', { actor, ref: question_id, answer_state });
  console.log(`updated ${question_id} -> ${answer_state}`);
}

function approve_phase(args) {
  const progress = load_progress();
  const registry = load_registry_with_authority();
  const interview_domains = load_interview_domains();
  const phase_id = get_flag(args, '--phase');
  const explicit_scope_type = get_flag(args, '--scope-type');
  const explicit_scope_ref = get_flag(args, '--scope-ref');
  const scope_type = explicit_scope_type || (phase_id ? 'phase' : null);
  const scope_ref = explicit_scope_ref || phase_id;
  const actor = get_flag(args, '--actor');
  const decision = get_flag(args, '--decision') || 'approved';
  const notes = get_flag(args, '--notes') || '';
  const artifact_paths = get_repeated_flag(args, '--artifact');
  const stakeholder_requested = args.includes('--stakeholder-requested');
  const stakeholder_obtained = args.includes('--stakeholder-obtained');
  const replacement_for = get_flag(args, '--replacement-for');
  const remediation_evidence_ids = get_repeated_flag(args, '--evidence');
  if (!scope_type || !scope_ref || !actor) {
    die('usage: delivery-os approve (--phase <phase_id> | --scope-type <phase|journey|feature> --scope-ref <id>) --actor <actor> --artifact <path> [--decision approved|changes_required|rejected] [--replacement-for <invalidation_id> --evidence <evidence_id>] [--stakeholder-requested] [--stakeholder-obtained]');
  }
  if (!artifact_paths.length) die('approval requires at least one --artifact path');
  if (!is_known_invalidation_scope_type(scope_type)) die(`unsupported approval scope type ${scope_type}`);
  assert_scope_ref_exists(registry, scope_type, scope_ref);
  const config = load_config();
  const layout = get_layout();
  let replacement_validation = null;
  if (replacement_for) {
    if (decision !== 'approved') {
      die('replacement approvals must use decision approved');
    }
    const replacement_preflight = validate_replacement_approval_context({
      progress,
      invalidation_id: replacement_for,
      remediation_evidence_ids,
      scope_type,
      scope_ref,
      root_path: root,
    });
    if (!replacement_preflight.ok) die(replacement_preflight.error);
    replacement_validation = replacement_preflight.replacement_context;
  }
  if (scope_type === 'phase') {
    const gate = phase_can_advance(progress, scope_ref, {
      config_exists: exists(config_path),
      config,
      registry,
      interview_domains,
      root_path: root,
      layout,
      validation_mode: 'ci',
      require_evidence_for_approval: true,
      require_journey_artifacts_for_approval: true,
      require_official_doc_refs_for_approval: config?.standards?.official_docs_required !== false,
      replacement_validation,
    });
    if (!gate.allowed && decision === 'approved') die(`cannot approve ${scope_ref}: ${gate.reason}`);
    if (decision === 'approved' && CLIENT_FACING_PHASES.has(scope_ref)) {
      const validation_result = validate_progress_document(progress, {
        require_interview_complete_for_discovery: true,
        require_adapter_lock: true,
        require_audit: true,
        config_exists: exists(config_path),
        config,
        registry,
        interview_domains,
        root_path: root,
        validation_mode: 'ci',
        layout,
        replacement_validation,
      });
      if (!validation_result.valid) {
        append_audit_event(root, {
          action: 'approve_blocked',
          actor,
          ref: scope_ref,
          reason: validation_result.errors[0],
        });
        die(`cannot approve ${scope_ref}: CI validation failed: ${validation_result.errors[0]}`);
      }
    }
    if (decision === 'approved') {
      const signoff = assert_client_facing_signoff_ready(progress, scope_ref, stakeholder_obtained, root);
      if (!signoff.ok) die(signoff.error);
    }
  }
  if (replacement_for) {
    const transaction = build_replacement_approval_transaction({
      progress,
      invalidation_id: replacement_for,
      remediation_evidence_ids,
      scope_type,
      scope_ref,
      actor,
      artifact_paths,
      root_path: root,
      notes,
      stakeholder_requested,
      stakeholder_obtained,
    });
    if (!transaction.ok) die(transaction.error);
    save_progress(transaction.progress);
    audit('approve', {
      actor,
      ref: transaction.approval.id,
      scope_type,
      scope_ref,
      decision: 'approved',
      approval_source: 'invalidation_replacement',
      replacement_for,
    });
    audit('invalidate_resolve', {
      actor,
      ref: replacement_for,
      remediation_evidence_ids: transaction.remediation_evidence_ids,
      replacement_approval_ids: [transaction.approval.id],
      operation: 'approve_replacement',
    });
    console.log(`recorded replacement approval ${transaction.approval.id} and resolved ${replacement_for}`);
    return;
  }
  const approval = create_approval_record({
    approvals: progress.approvals,
    scope_type,
    scope_ref,
    decision,
    actor,
    actor_role: 'product_owner',
    approval_source: 'cli',
    artifact_paths,
    root_path: root,
    notes,
    stakeholder_prompt: {
      required: scope_type === 'phase' && CLIENT_FACING_PHASES.has(scope_ref),
      requested: scope_type === 'phase' ? stakeholder_requested : false,
      obtained: scope_type === 'phase' ? stakeholder_obtained : false,
      notes,
    },
  });
  if (!approval_is_valid(approval)) die('approval record failed validation');
  progress.approvals.push(approval);
  if (scope_type === 'phase') {
    progress.phases[scope_ref] = {
      ...progress.phases[scope_ref],
      status: decision === 'approved' ? 'approved' : 'changes_required',
      approved_at: approval.approved_at,
      approved_by: actor,
      approval_id: approval.id,
    };
    if (decision === 'approved') {
      const phase_index = PHASES.indexOf(scope_ref);
      const next_phase = PHASES[phase_index + 1];
      if (next_phase && progress.phases[next_phase]?.status === 'blocked') {
        progress.phases[next_phase].status = 'in_progress';
        progress.project.current_phase = next_phase;
      }
    }
  } else if (scope_type === 'journey') {
    if (!progress.journeys) progress.journeys = {};
    const current_journey_state = progress.journeys[scope_ref] || {};
    progress.journeys[scope_ref] = {
      ...current_journey_state,
      status: decision === 'approved' ? 'approved' : 'changes_required',
      approved_at: approval.approved_at,
      approved_by: actor,
      approval_id: approval.id,
    };
  } else if (scope_type === 'feature') {
    if (!progress.features) progress.features = {};
    const current_feature_state = progress.features[scope_ref] || {};
    progress.features[scope_ref] = {
      ...current_feature_state,
      status: decision === 'approved' ? 'approved' : 'changes_required',
      approved_at: approval.approved_at,
      approved_by: actor,
      approval_id: approval.id,
    }
  }
  save_progress(progress);
  audit('approve', { actor, ref: approval.id, scope_type, scope_ref, decision });
  console.log(`recorded approval ${approval.id} for ${scope_type} ${scope_ref}`);
}

function adapter_lock(args) {
  const progress = load_progress();
  const actor = get_flag(args, '--actor');
  if (!actor) die('usage: delivery-os adapter lock --actor <product_owner>');
  if (!exists(config_path)) die('missing delivery.config.yaml');
  const config = read_yaml(config_path);
  const config_result = validate_config_document(config);
  if (!config_result.valid) die('delivery.config.yaml failed schema validation');
  const adapter_result = validate_full_config(config);
  if (!adapter_result.valid) {
    console.error('adapter contract validation failed:');
    for (const error of adapter_result.errors) console.error(`- ${error}`);
    process.exit(1);
  }
  progress.project.adapter_locked = true;
  progress.project.adapter_config_hash = config_file_hash(config_path);
  save_progress(progress);
  audit('adapter_lock', { actor, ref: 'delivery.config.yaml' });
  console.log('adapter locked');
}

function phase_not_applicable(args) {
  const progress = load_progress();
  const phase_id = get_flag(args, '--phase');
  const actor = get_flag(args, '--actor');
  const reason = get_flag(args, '--reason') || '';
  const exception_artifact = get_flag(args, '--exception-artifact');
  const exception_approval_id = get_flag(args, '--approval');
  if (!phase_id || !actor || !reason || !exception_artifact || !exception_approval_id) {
    die('usage: delivery-os phase not-applicable --phase <phase_id> --actor <actor> --reason "..." --exception-artifact <path> --approval <approval_id>');
  }
  if (!is_known_phase(phase_id)) die(`unknown phase ${phase_id}`);
  const exception_path = normalize_repo_path(root, exception_artifact);
  if (!exists(resolve_repo_path(root, exception_path))) {
    die(`exception artifact missing: ${exception_path}`);
  }
  const approval = progress.approvals.find((item) => item.id === exception_approval_id);
  if (!approval_is_approved(approval)) die(`exception approval ${exception_approval_id} must be an approved product-owner approval`);
  if (approval.actor_role !== 'product_owner') {
    die(`exception approval ${exception_approval_id} must have actor_role product_owner`);
  }
  if (approval.scope?.type !== 'phase' || approval.scope?.ref !== phase_id) {
    die(`exception approval ${exception_approval_id} does not match phase ${phase_id}`);
  }
  const upstream = validate_upstream_prerequisites(progress, phase_id);
  if (!upstream.valid) die(upstream.errors[0]);
  const allow_retroactive = args.includes('--retroactive');
  const impact = validate_downstream_impact(progress, phase_id, { allow_retroactive });
  if (!impact.valid) die(impact.errors[0]);
  progress.phases[phase_id] = {
    status: 'not_applicable',
    exception_artifact: exception_path,
    exception_approval_id,
  };
  if (progress.project.current_phase === phase_id) {
    const phase_index = PHASES.indexOf(phase_id);
    for (let index = phase_index + 1; index < PHASES.length; index += 1) {
      const next_phase = PHASES[index];
      const next_status = progress.phases[next_phase]?.status;
      if (next_status === 'blocked') {
        progress.phases[next_phase].status = 'in_progress';
        progress.project.current_phase = next_phase;
        break;
      }
      if (['approved', 'not_applicable'].includes(next_status)) continue;
      break;
    }
  }
  save_progress(progress);
  audit('phase_not_applicable', { actor, ref: phase_id, reason, exception_artifact, exception_approval_id });
  console.log(`marked ${phase_id} as not_applicable`);
}

function invalidate_scope(args) {
  const from_phase = get_flag(args, '--from-phase');
  if (from_phase) {
    invalidate_from_phase(args);
    return;
  }

  const progress = load_progress();
  const upstream_artifact = get_flag(args, '--artifact');
  const scope_type = get_flag(args, '--scope-type') || 'phase';
  const scope_refs = get_repeated_flag(args, '--scope-ref');
  const reason = get_flag(args, '--reason') || 'upstream artifact changed';
  const actor = get_flag(args, '--actor') || 'product_owner';
  if (!upstream_artifact || !scope_refs.length) {
    die('usage: delivery-os invalidate --artifact <path> --scope-ref <ref> [--scope-type phase] --reason "..."');
  }
  if (!is_known_invalidation_scope_type(scope_type)) {
    die(`unsupported invalidation scope type ${scope_type}`);
  }
  const normalized_upstream_artifact = normalize_repo_path(root, upstream_artifact);
  const registry = load_registry_with_authority();
  const create_check = validate_invalidation_create(progress, registry, root, {
    upstream_artifact: normalized_upstream_artifact,
    scope_type,
    scope_refs,
  });
  if (!create_check.valid) die(create_check.errors[0]);
  const invalidation = create_invalidation_record({
    invalidations: progress.invalidations,
    upstream_artifact: normalized_upstream_artifact,
    affected_scope_type: scope_type,
    affected_scope_refs: scope_refs,
    reason,
  });
  progress.invalidations.push(invalidation);
  for (const scope_ref of scope_refs) {
    if (scope_type === 'phase' && progress.phases[scope_ref]) {
      progress.phases[scope_ref] = { status: 'blocked' };
    }
    if (scope_type === 'journey') {
      if (!progress.journeys) progress.journeys = {};
      progress.journeys[scope_ref] = { ...(progress.journeys[scope_ref] || {}), status: 'blocked' };
    }
    if (scope_type === 'feature') {
      if (!progress.features) progress.features = {};
      progress.features[scope_ref] = { ...(progress.features[scope_ref] || {}), status: 'blocked' };
    }
  }
  save_progress(progress);
  audit('invalidate', { actor, ref: invalidation.id, reason, scope_type, scope_refs });
  console.log(`created invalidation ${invalidation.id}`);
}

function invalidate_from_phase(args) {
  const from_phase = get_flag(args, '--from-phase');
  const reason = get_flag(args, '--reason') || 'phase rollback requested';
  const actor = get_flag(args, '--actor') || 'product_owner';
  const upstream_artifact = get_flag(args, '--artifact')
    || 'docs/delivery/machine/registry.yaml';

  if (!from_phase || !is_known_phase(from_phase)) {
    die('usage: delivery-os invalidate --from-phase <phase_id> --reason "..." [--artifact <path>] [--actor product_owner]');
  }

  const progress = load_progress();
  const from_index = PHASES.indexOf(from_phase);
  const scope_refs = PHASES.slice(from_index);
  const normalized_upstream_artifact = normalize_repo_path(root, upstream_artifact);
  const registry = load_registry_with_authority();
  const create_check = validate_invalidation_create(progress, registry, root, {
    upstream_artifact: normalized_upstream_artifact,
    scope_type: 'phase',
    scope_refs,
  });
  if (!create_check.valid) die(create_check.errors[0]);

  const invalidation = create_invalidation_record({
    invalidations: progress.invalidations,
    upstream_artifact: normalized_upstream_artifact,
    affected_scope_type: 'phase',
    affected_scope_refs: scope_refs,
    reason,
  });
  progress.invalidations.push(invalidation);

  for (const phase_id of scope_refs) {
    if (!progress.phases[phase_id]) continue;
    if (phase_id === from_phase) {
      progress.phases[phase_id] = { status: 'in_progress' };
    } else {
      progress.phases[phase_id] = { status: 'blocked' };
    }
  }
  progress.project.current_phase = from_phase;
  save_progress(progress);
  audit('invalidate_from_phase', { actor, ref: invalidation.id, from_phase, reason, scope_refs });
  console.log(`invalidated phases from ${from_phase}; current_phase set to ${from_phase}`);
}

function resolve_invalidation_cmd(args) {
  const progress = load_progress();
  const invalidation_id = args[0];
  const actor = get_flag(args, '--actor') || 'product_owner';
  const remediation_evidence_ids = get_repeated_flag(args, '--evidence');
  const replacement_approval_ids = get_repeated_flag(args, '--approval');
  const result = resolve_invalidation(progress, invalidation_id, {
    remediation_evidence_ids,
    replacement_approval_ids,
    root_path: root,
  });
  if (!result.ok) die(result.error);
  save_progress(progress);
  audit('invalidate_resolve', { actor, ref: invalidation_id, remediation_evidence_ids, replacement_approval_ids });
  console.log(`resolved ${invalidation_id}`);
}

function journey_artifact_add(args) {
  const progress = load_progress();
  const registry = load_registry_with_authority();
  const journey_id = get_flag(args, '--journey');
  const artifact_type = get_flag(args, '--type');
  const file_path = get_flag(args, '--path');
  const phase = get_flag(args, '--phase');
  const storage_policy = get_flag(args, '--storage-policy') || 'repo';
  const regeneration_instructions = get_flag(args, '--regeneration-instructions');
  const binary_source_manifest_path = get_flag(args, '--binary-source-manifest-path');
  const actor = get_flag(args, '--actor') || 'product_owner';
  if (!journey_id || !artifact_type || !file_path) {
    die(`usage: delivery-os journey artifact add --journey <journey_id> --type <${JOURNEY_REQUIRED_ARTIFACT_TYPES.join('|')}> --path <file> [--phase <phase>]`);
  }
  if (!JOURNEY_REQUIRED_ARTIFACT_TYPES.includes(artifact_type)) {
    die(`unsupported artifact type ${artifact_type}`);
  }
  if (!['repo', 'local_only'].includes(storage_policy)) {
    die('journey artifact add supports --storage-policy repo|local_only');
  }
  if (storage_policy === 'local_only'
    && ['journey_pdf', 'walkthrough_video'].includes(artifact_type)
    && !regeneration_instructions) {
    die('local_only journey media requires --regeneration-instructions');
  }
  assert_evidence_file_kind(artifact_type, file_path, {
    phase,
    journey_id,
    binary_source_manifest_path,
  });
  const absolute_artifact_path = resolve_repo_path(root, file_path);
  if (['journey_pdf', 'walkthrough_video'].includes(artifact_type)) {
    const quality_error = journey_media_quality_error(absolute_artifact_path, artifact_type);
    if (quality_error) die(quality_error);
  }
  normalize_repo_path(root, file_path);
  if (!registry_has_journey(registry, journey_id)) {
    die(`unknown journey ${journey_id}; register it in docs/delivery/registry.yaml before adding artifacts`);
  }
  if (!progress.journeys) progress.journeys = {};
  if (!progress.journeys[journey_id]) progress.journeys[journey_id] = { status: 'in_progress' };
  const record = register_journey_artifact({
    progress,
    root_path: root,
    journey_id,
    artifact_type,
    file_path,
    phase,
    metadata: {
      storage_policy,
      regeneration_instructions: regeneration_instructions || null,
      binary_source_manifest_path: binary_source_manifest_path || null,
    },
  });
  save_progress(progress);
  audit('journey_artifact_add', { actor, ref: record.id, journey_id, artifact_type });
  console.log(`registered journey artifact ${record.id} for ${journey_id}`);
}

function feature_artifact_add(args) {
  const progress = load_progress();
  const registry = load_registry_with_authority();
  const feature_id = get_flag(args, '--feature');
  const artifact_type = get_flag(args, '--type');
  const file_path = get_flag(args, '--path');
  const phase = get_flag(args, '--phase');
  const storage_policy = get_flag(args, '--storage-policy') || 'repo';
  const actor = get_flag(args, '--actor') || 'product_owner';
  if (!feature_id || !artifact_type || !file_path) {
    die(`usage: delivery-os feature artifact add --feature <feature_id> --type <${FEATURE_REQUIRED_ARTIFACT_TYPES.join('|')}> --path <file> [--phase <phase>]`);
  }
  if (!FEATURE_REQUIRED_ARTIFACT_TYPES.includes(artifact_type)) {
    die(`unsupported artifact type ${artifact_type}`);
  }
  if (!['repo', 'local_only'].includes(storage_policy)) {
    die('feature artifact add supports --storage-policy repo|local_only');
  }
  assert_evidence_file_kind(artifact_type, file_path, { phase, feature_id });
  normalize_repo_path(root, file_path);
  if (!registry_has_feature(registry, feature_id)) {
    die(`unknown feature ${feature_id}; register it in docs/delivery/registry.yaml before adding artifacts`);
  }
  if (!progress.features) progress.features = {};
  if (!progress.features[feature_id]) progress.features[feature_id] = { status: 'in_progress' };
  const record = register_feature_artifact({
    progress,
    root_path: root,
    feature_id,
    artifact_type,
    file_path,
    phase,
    metadata: { storage_policy },
  });
  save_progress(progress);
  audit('feature_artifact_add', { actor, ref: record.id, feature_id, artifact_type });
  console.log(`registered feature artifact ${record.id} for ${feature_id}`);
}

function migrate_split_layout_cmd(args) {
  const dry_run = args.includes('--dry-run');
  const report = migrate_split_layout(root, { dry_run });
  console.log(JSON.stringify({
    dry_run: report.dry_run,
    moves: report.moves.length,
    removed: report.removed.length,
    rewritten_files: report.rewritten_files.length,
    errors: report.errors,
  }, null, 2));
  if (!report.ok || report.errors.length) process.exit(1);
  if (!dry_run) {
    const sync_report = sync_review_official_docs(root, { dry_run: false });
    console.log(JSON.stringify({
      review_official_docs: {
        files_written: sync_report.files_written.length,
        summary_links_updated: sync_report.summary_links_updated.length,
        errors: sync_report.errors,
      },
    }, null, 2));
    if (!sync_report.ok) process.exit(1);
    const future_state_paths = [
      path.join(root, 'docs/delivery/machine/future-state/future-state-spec.yaml'),
      path.join(root, 'docs/delivery/future-state/future-state-spec.yaml'),
    ];
    if (future_state_paths.some((candidate) => fs.existsSync(candidate))) {
      sync_journey_review_package(root, { render_pdf: false })
        .then((package_report) => {
          console.log(JSON.stringify({ journey_review_package: package_report }, null, 2));
        })
        .catch((error) => console.warn(`journey-review-package post-sync skipped: ${error.message}`));
    }
    console.log('split-layout migration complete');
  }
}

function generate_journey_yaml_from_spec_cmd(args) {
  const dry_run = args.includes('--dry-run');
  const report = build_journey_yaml_from_spec(root, { dry_run });
  console.log(JSON.stringify(report, null, 2));
  if (!report.ok || report.errors.length) process.exit(1);
}

function enrich_da_locales_cmd(args) {
  const dry_run = args.includes('--dry-run');
  const overwrite_existing = args.includes('--overwrite-existing');
  const report = enrich_da_locales(root, { dry_run, overwrite_existing });
  console.log(JSON.stringify(report, null, 2));
  if (!report.ok) process.exit(1);
}

function generate_journey_client_locales_cmd(args) {
  const dry_run = args.includes('--dry-run');
  const overwrite_existing = args.includes('--overwrite-existing');
  const report = generate_journey_client_locales(root, { dry_run, overwrite_existing });
  console.log(JSON.stringify(report, null, 2));
  if (!report.ok || report.errors?.length) process.exit(1);
}

function qa_walkthrough_content_cmd(args) {
  const journey_flag_index = args.findIndex((arg) => arg === '--journey');
  const journey_id = journey_flag_index >= 0 ? args[journey_flag_index + 1] : null;
  const report = qa_walkthrough_content(root, { journey_id });
  console.log(JSON.stringify(report, null, 2));
  if (!report.ok) process.exit(1);
}

function qa_walkthrough_recording_cmd(args) {
  const journey_flag_index = args.findIndex((arg) => arg === '--journey');
  const journey_id = journey_flag_index >= 0 ? args[journey_flag_index + 1] : null;
  const report = qa_walkthrough_recording(root, { journey_id });
  console.log(JSON.stringify(report, null, 2));
  if (!report.ok) process.exit(1);
}

function qa_visual_evidence_cmd(args) {
  const journey_flag_index = args.findIndex((arg) => arg === '--journey');
  const journey_id = journey_flag_index >= 0 ? args[journey_flag_index + 1] : null;
  const report = qa_visual_evidence(root, { journey_id });
  console.log(JSON.stringify(report, null, 2));
  if (!report.ok) process.exit(1);
}

function qa_layout_capture_cmd(args) {
  const journey_flag_index = args.findIndex((arg) => arg === '--journey');
  const journey_id = journey_flag_index >= 0 ? args[journey_flag_index + 1] : null;
  const report = qa_layout_capture(root, { journey_id });
  console.log(JSON.stringify(report, null, 2));
  if (!report.ok) process.exit(1);
}

function qa_journey_review_packages_cmd(args) {
  const journey_flag_index = args.findIndex((arg) => arg === '--journey');
  const journey_id = journey_flag_index >= 0 ? args[journey_flag_index + 1] : null;
  const report = qa_journey_review_packages(root, { journey_id });
  console.log(JSON.stringify(report, null, 2));
  if (!report.ok) process.exit(1);
}

function sync_journey_review_package_cmd(args) {
  const dry_run = args.includes('--dry-run');
  const journey_flag_index = args.findIndex((arg) => arg === '--journey');
  const journey_id = journey_flag_index >= 0 ? args[journey_flag_index + 1] : null;
  const render_pdf = !args.includes('--skip-pdf');
  const preserve_review_screenshots = args.includes('--preserve-review-screenshots');
  sync_journey_review_package(root, {
    dry_run,
    journey_id,
    render_pdf,
    preserve_review_screenshots,
    config: load_config(),
  })
    .then((report) => {
      console.log(JSON.stringify(report, null, 2));
      if (!report.ok || report.errors.length) process.exit(1);
    })
    .catch((error) => die(error.message));
}

function sync_review_official_docs_cmd(args) {
  const dry_run = args.includes('--dry-run');
  const report = sync_review_official_docs(root, { dry_run });
  console.log(JSON.stringify(report, null, 2));
  if (!report.ok) process.exit(1);
  if (!dry_run) {
    const rationale_report = sync_review_design_rationale(root, { dry_run: false });
    console.log(JSON.stringify({ review_design_rationale: rationale_report }, null, 2));
    if (!rationale_report.ok) process.exit(1);
    const rationale_files_updated = [
      ...(rationale_report.feature_summaries_updated || []),
      ...(rationale_report.journey_client_updated || []),
    ];
    if (report.summary_links_updated.length > 0 || rationale_files_updated.length > 0) {
      const fix_script = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../scripts/fix-stale-hashes.mjs');
      const fix_result = spawnSync(process.execPath, [fix_script, root], { encoding: 'utf8' });
      if (fix_result.status !== 0) {
        console.error(fix_result.stderr || fix_result.stdout || 'fix-stale-hashes failed');
        process.exit(fix_result.status || 1);
      }
      console.log('refreshed evidence hashes for updated review artifacts');
    }
  }
}

function migrate_review_layout_cmd(args) {
  const dry_run = args.includes('--dry-run');
  const result = migrate_review_layout(root, { dry_run });
  console.log(JSON.stringify(result, null, 2));
  if (!result.ok) process.exit(1);
}

function evidence_add(args) {
  const progress = load_progress();
  const file_path = get_flag(args, '--path');
  const type = get_flag(args, '--type') || 'screenshot';
  const phase = get_flag(args, '--phase');
  const viewport = get_flag(args, '--viewport');
  const artifact_role = get_flag(args, '--artifact-role');
  const storage_policy = get_flag(args, '--storage-policy') || 'repo';
  const regeneration_instructions = get_flag(args, '--regeneration-instructions');
  const binary_source_manifest_path = get_flag(args, '--binary-source-manifest-path');
  const actor = get_flag(args, '--actor') || 'product_owner';
  const journey_id = get_flag(args, '--journey');
  const feature_id = get_flag(args, '--feature');
  if (!file_path) {
    die('usage: delivery-os evidence add --path <file> [--type screenshot|browser_snapshot|test_result|approval_file|github_check|external_feedback|accessibility_report|journey_markdown|journey_visual_flow|journey_pdf|walkthrough_video|feature_markdown|feature_official_doc_refs|feature_review_summary|frameio_review|feedback_reconciliation] [--phase <phase>] [--viewport desktop|mobile] [--artifact-role <role>] [--journey <journey_id>] [--feature <feature_id>] [--storage-policy repo|local_only] [--regeneration-instructions "..."] [--binary-source-manifest-path <path>] [--comment-count <n>] [--frameio-live-verified-at <iso>] [--verification-source <source>]');
  }
  if (!is_known_evidence_type(type)) die(`unsupported evidence type ${type}`);
  if (!['repo', 'local_only'].includes(storage_policy)) {
    die('evidence add supports --storage-policy repo|local_only');
  }
  if (['frameio_review', 'feedback_reconciliation'].includes(type) && !phase) {
    die(`evidence type ${type} requires --phase`);
  }
  if (type === 'frameio_review') {
    const layout = detect_layout_from_disk(root, load_config());
    if (!is_canonical_frameio_manifest_path(file_path, layout.frameio_manifest_dir_rel)) {
      die(`frameio_review evidence path must be ${layout.frameio_manifest_dir_rel}/<name>.json`);
    }
  }
  const scope = { phase, viewport, journey_id, feature_id, artifact_role };
  assert_evidence_file_kind(type, file_path, scope);
  const registry = (journey_id || feature_id) ? load_registry_with_authority() : null;
  if (journey_id && !registry_has_journey(registry, journey_id)) {
    die(`unknown journey ${journey_id}; registry authority required for journey-scoped evidence`);
  }
  if (feature_id && !registry_has_feature(registry, feature_id)) {
    die(`unknown feature ${feature_id}; registry authority required for feature-scoped evidence`);
  }
  let record;
  if (JOURNEY_REQUIRED_ARTIFACT_TYPES.includes(type)) {
    if (!journey_id) die(`evidence type ${type} requires --journey`);
    const absolute_artifact_path = resolve_repo_path(root, file_path);
    if (['journey_pdf', 'walkthrough_video'].includes(type)) {
      const quality_error = journey_media_quality_error(absolute_artifact_path, type);
      if (quality_error) die(quality_error);
    }
    if (!registry_has_journey(registry, journey_id)) {
      die(`unknown journey ${journey_id}; register it in docs/delivery/registry.yaml before adding artifacts`);
    }
    if (!progress.journeys) progress.journeys = {};
    if (!progress.journeys[journey_id]) progress.journeys[journey_id] = { status: 'in_progress' };
    if (storage_policy === 'local_only'
      && ['journey_pdf', 'walkthrough_video'].includes(type)
      && !regeneration_instructions) {
      die('local_only journey media requires --regeneration-instructions');
    }
    record = register_journey_artifact({
      progress,
      root_path: root,
      journey_id,
      artifact_type: type,
      file_path,
      phase,
      metadata: {
        ...(artifact_role ? { artifact_role } : {}),
        storage_policy,
        regeneration_instructions: regeneration_instructions || null,
        binary_source_manifest_path: binary_source_manifest_path || null,
      },
    });
  } else if (FEATURE_REQUIRED_ARTIFACT_TYPES.includes(type)) {
    if (!feature_id) die(`evidence type ${type} requires --feature`);
    if (!registry_has_feature(registry, feature_id)) {
      die(`unknown feature ${feature_id}; register it in docs/delivery/registry.yaml before adding artifacts`);
    }
    if (!progress.features) progress.features = {};
    if (!progress.features[feature_id]) progress.features[feature_id] = { status: 'in_progress' };
    record = register_feature_artifact({
      progress,
      root_path: root,
      feature_id,
      artifact_type: type,
      file_path,
      phase,
      metadata: {
        ...(artifact_role ? { artifact_role } : {}),
        storage_policy,
      },
    });
  } else if (type === 'frameio_review') {
    const review_url = get_flag(args, '--review-url');
    const frameio_review_id = get_flag(args, '--frameio-review-id');
    const frameio_asset_id = get_flag(args, '--frameio-asset-id');
    const frameio_version_id = get_flag(args, '--frameio-version-id');
    const comment_count_raw = get_flag(args, '--comment-count');
    const frameio_live_verified_at = get_flag(args, '--frameio-live-verified-at');
    const verification_source = get_flag(args, '--verification-source');
    const comment_count = Number(comment_count_raw);
    if (!review_url || !frameio_review_id || !frameio_asset_id || !frameio_version_id || !comment_count_raw || !frameio_live_verified_at || !verification_source) {
      die('frameio_review requires --review-url --frameio-review-id --frameio-asset-id --frameio-version-id --comment-count --frameio-live-verified-at --verification-source');
    }
    if (!Number.isInteger(comment_count) || comment_count < 0) {
      die('frameio_review --comment-count must be a non-negative integer');
    }

    const prior_review = current_phase_frameio_review(progress, phase);
    if (prior_review && should_run_frameio_reupload_gate({
      prior_version_id: prior_review.scope?.frameio_version_id,
      next_version_id: frameio_version_id,
    })) {
      const reconciliation_path = get_flag(args, '--reconciliation')
        || latest_feedback_reconciliation_path(progress, phase)
        || 'docs/delivery/evidence/frameio-comment-reconciliation/prototype-da-2026-07-12.yaml';
      const reupload_gate = validate_frameio_reupload_readiness({
        root_path: root,
        reconciliation_path,
        prior_manifest_path: prior_review.path,
        next_manifest_path: file_path,
        phase_id: phase,
      });
      if (!reupload_gate.valid) {
        die(`frameio re-upload gate failed:\n- ${reupload_gate.errors.join('\n- ')}`);
      }
    }

    record = register_frameio_review({
      progress,
      root_path: root,
      file_path,
      phase,
      journey_id,
      review_url,
      frameio_review_id,
      frameio_asset_id,
      frameio_version_id,
      comment_thread_ids: get_repeated_flag(args, '--comment-thread-id'),
      comment_count,
      frameio_live_verified_at,
      verification_source,
    });
  } else if (type === 'feedback_reconciliation') {
    const current_review = current_phase_frameio_review(progress, phase);
    const frameio_review_id = get_flag(args, '--frameio-review-id') || current_review?.scope?.frameio_review_id || null;
    const frameio_asset_id = get_flag(args, '--frameio-asset-id') || current_review?.scope?.frameio_asset_id || null;
    const frameio_version_id = get_flag(args, '--frameio-version-id') || current_review?.scope?.frameio_version_id || null;
    if (!frameio_review_id || !frameio_asset_id || !frameio_version_id) {
      die('feedback_reconciliation requires linked --frameio-review-id --frameio-asset-id --frameio-version-id (or a prior frameio_review in the same phase)');
    }
    const reconciled_comment_thread_ids = get_repeated_flag(args, '--reconciled-comment-thread-id');
    const registration_errors = feedback_reconciliation_registration_errors({
      root_path: root,
      file_path,
      reconciled: args.includes('--reconciled'),
      review_closed: args.includes('--review-closed'),
      reconciled_comment_thread_ids,
    });
    if (registration_errors.length) {
      die(registration_errors[0]);
    }
    record = register_feedback_reconciliation({
      progress,
      root_path: root,
      file_path,
      phase,
      journey_id,
      frameio_review_id,
      frameio_asset_id,
      frameio_version_id,
      reconciled: args.includes('--reconciled'),
      review_closed: args.includes('--review-closed'),
      reconciled_comment_thread_ids,
      unresolved_comment_ids: get_repeated_flag(args, '--unresolved-comment-id'),
      client_signoff_obtained: args.includes('--client-signoff-obtained'),
      product_owner_signoff_obtained: args.includes('--product-owner-signoff-obtained'),
      po_explicit_approval: args.includes('--po-explicit-approval'),
    });
  } else if (type === 'approval_file') record = register_approval_file({ progress, root_path: root, file_path, scope });
  else if (type === 'github_check') record = register_github_check({ progress, root_path: root, file_path, scope });
  else if (type === 'external_feedback') {
    record = register_external_feedback({
      progress,
      root_path: root,
      file_path,
      scope,
      provider: get_flag(args, '--provider') || 'external',
    });
  } else if (type === 'accessibility_report') {
    record = create_evidence_record({
      evidence_records: progress.evidence,
      type: 'accessibility_report',
      file_path,
      root_path: root,
      scope,
      adapter: 'browser_evidence',
    });
    progress.evidence.push(record);
  } else if (type === 'po_chat_audit' || type === 'viability_audit_report') {
    if (!phase) die(`evidence type ${type} requires --phase`);
    record = create_evidence_record({
      evidence_records: progress.evidence,
      type,
      file_path,
      root_path: root,
      scope: clean_scope({ phase, journey_id, feature_id, artifact_role: type }),
      adapter: 'local',
    });
    progress.evidence.push(record);
  } else if (type === 'browser_snapshot') {
    record = register_browser_snapshot({ progress, root_path: root, file_path, scope });
  } else if (type === 'test_result') {
    record = register_test_result({ progress, root_path: root, file_path, scope });
  } else if (type === 'screenshot' || type === 'recording') {
    record = register_browser_evidence({ progress, root_path: root, file_path, scope, type });
  } else {
    die(`unsupported evidence type ${type}`);
  }
  save_progress(progress);
  audit('evidence_add', { actor, ref: record.id, type: record.type, phase });
  console.log(`registered evidence ${record.id}`);
}

function adapter_list() {
  for (const contract of list_adapter_contracts()) console.log(`- ${contract.id}: ${contract.description}`);
}

function adapter_validate_cmd(args) {
  if (!exists(config_path)) die('missing delivery.config.yaml');
  const config = read_yaml(config_path);
  const adapter_id = args[0];
  const result = validate_adapter_config(adapter_id, config.adapters?.[adapter_id]);
  if (!result.valid) {
    console.error(`adapter ${adapter_id} invalid:`);
    for (const error of result.errors) console.error(`- ${error}`);
    process.exit(1);
  }
  console.log(`adapter ${adapter_id} valid`);
}

function sync_cursor(args) {
  console.error('delivery-os sync-cursor is deprecated; use delivery-os install-plugin instead');
  install_plugin(args);
}

function install_enforcement_cmd(args) {
  const dry_run = args.includes('--dry-run');
  const pre_commit = args.includes('--pre-commit');
  const ci_mode = args.includes('--no-ci') ? 'off' : 'managed';
  const gitignore_mode = args.includes('--no-managed-gitignore') ? 'off' : 'managed';
  try {
    const result = install_repo_enforcement(root, {
      dry_run,
      pre_commit,
      ci_mode,
      gitignore_mode,
    });
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    die(error.message);
  }
}

async function setup_project(args) {
  const options = {
    dry_run: args.includes('--dry-run'),
    non_interactive: args.includes('--non-interactive'),
    actor: get_flag(args, '--actor') || 'product_owner',
    install_enforcement: !args.includes('--skip-enforcement'),
    ci_mode: args.includes('--no-ci') ? 'off' : 'managed',
    gitignore_mode: args.includes('--no-managed-gitignore') ? 'off' : 'managed',
    pre_commit: args.includes('--pre-commit') ? true : (args.includes('--no-pre-commit') ? false : null),
    resume: !args.includes('--no-resume'),
    skip_frameio: args.includes('--skip-frameio'),
    force_interview_seed: args.includes('--force-interview-seed'),
    frameio_parent_folder_id: get_flag(args, '--frameio-parent-folder-id'),
    frameio_enabled: args.includes('--skip-frameio')
      ? false
      : (args.includes('--frameio-enabled') ? true : (args.includes('--frameio-disabled') ? false : null)),
    setup_mode: get_flag(args, '--mode') || 'standard',
  };

  const result = await run_setup_wizard(root, options);
  console.log(format_setup_report(result));

  if (!result.setup_complete && !options.dry_run) {
    process.exit(1);
  }
}

function audit_viability_cmd(args) {
  const run_baseline = args.includes('--run-baseline');
  const as_json = args.includes('--json');
  const enforce = args.includes('--enforce');
  const result = compute_viability_audit({
    project_root: root,
    run_baseline,
    cli_path: path.join(package_root, 'src/cli/delivery-os.mjs'),
  });
  if (as_json) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log(`Delivery OS viability audit — ${result.claimed_phase || 'unknown phase'}`);
    console.log(`Validate: local=${result.mechanical_validate.local ? 'ok' : 'fail'} ci=${result.mechanical_validate.ci ? 'ok' : 'fail'} router=${result.mechanical_validate.router ? 'ok' : 'fail'}`);
    console.log(`Governance signals: ${result.governance_signals.length}`);
    console.log(`False-pass findings: ${result.findings.length} (open P0/P1: ${result.open_p0_p1_count})`);
    console.log('Run with --json for full audit skeleton.');
  }
  if (enforce && viability_audit_enforce_fails(result)) {
    process.exit(1);
  }
}

function audit_command(subcommand, args) {
  if (subcommand === 'viability') audit_viability_cmd(args);
  else die('usage: delivery-os audit viability [--json] [--run-baseline]');
}

function iteration_close() {
  const progress = load_progress();
  console.log('Iteration close protocol:');
  console.log('- Review changed files via git diff --name-only.');
  console.log('- Map changed files to Journey/Feature scope.');
  console.log('- Recompute artifact hashes.');
  console.log('- Invalidate downstream approvals for affected scope.');
  console.log('- Run delivery-os validate.');
  const unresolved = get_unresolved_invalidations(progress.invalidations);
  if (unresolved.length) console.log(`\nUnresolved invalidations: ${unresolved.map((item) => item.id).join(', ')}`);
  const blocking = get_blocking_questions(progress.interview);
  if (blocking.length) console.log(`\nBlocking interview questions: ${blocking.map((question) => question.id).join(', ')}`);
}

function next_step() {
  const layout = get_layout();
  const progress_path = progress_path_for_layout(layout);
  const registry_path = registry_path_for_layout(layout);
  const legacy_map_path = legacy_map_path_for_layout(layout);
  const progress_exists = exists(progress_path);
  const progress = progress_exists ? read_yaml(progress_path) : null;
  const config = load_config();
  const registry = exists(registry_path) ? read_yaml(registry_path) : null;
  const interview_domains = load_interview_domains();
  const legacy_map = exists(legacy_map_path) ? read_yaml(legacy_map_path) : null;
  const legacy_needs_classification = Boolean(
    legacy_map?.status === 'needs_classification'
    || legacy_map?.status === 'needs_intake'
    || (legacy_map?.sources || []).some((source) => source.classification === 'unknown_status'),
  );
  const setup_status = detect_setup_status({
    project_root: root,
    progress_path,
    registry_path,
    legacy_map_path,
    config_path,
    manifest_path,
  });
  console.log(compute_next_step({
    progress_exists,
    progress,
    legacy_map_exists: exists(legacy_map_path),
    legacy_needs_classification,
    config_exists: exists(config_path),
    adapter_locked: Boolean(progress?.project?.adapter_locked),
    setup_status,
    config,
    registry,
    root_path: root,
    interview_domains,
  }).markdown);
}

function frameio_doctor_cmd() {
  const config = load_config();
  const result = diagnose_frameio_config(root, config, { project_name: path.basename(root) });
  console.log(JSON.stringify(result, null, 2));
  if (!result.valid && !result.skipped) process.exit(1);
}

async function frameio_interview_cmd(args) {
  const actor = get_flag(args, '--actor') || 'product_owner';
  const force = args.includes('--force');
  try {
    const result = await run_frameio_location_interview(root, { actor, force });
    console.log(JSON.stringify(result, null, 2));
    if (result.skipped) {
      console.log('Frame.io location interview already confirmed; use --force to re-run.');
    }
  } catch (error) {
    die(error.message);
  }
}

async function frameio_confirm_from_leaf_cmd(args) {
  const actor = get_flag(args, '--actor') || 'product_owner';
  const force = args.includes('--force');
  const application_folder_id = get_flag(args, '--folder-id')
    || read_frameio_local_cache(root).cache?.upload_folder_id
    || read_frameio_local_cache(root).cache?.parent_folder_id;
  if (!application_folder_id) {
    die('usage: delivery-os frameio confirm-from-leaf --folder-id <uuid> [--actor product_owner] [--force]');
  }
  try {
    const result = await confirm_frameio_hierarchy_from_leaf(root, {
      application_folder_id,
      actor,
      force,
    });
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    die(error.message);
  }
}

async function frameio_folders_list_cmd(args) {
  const parent_folder_id = get_flag(args, '--parent');
  try {
    const result = await list_frameio_folders({ parent_folder_id });
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    die(error.message);
  }
}

function load_reconciliation_for_frameio_cmd(args) {
  const reconciliation_path = get_flag(args, '--reconciliation')
    || 'docs/delivery/evidence/frameio-comment-reconciliation/prototype-da-2026-07-12.yaml';
  const loaded = load_reconciliation_by_path(root, reconciliation_path);
  if (!loaded.ok) die(loaded.error);
  if (!loaded.document) {
    die(`reconciliation artifact must be YAML for comment eval commands: ${reconciliation_path}`);
  }
  return { reconciliation_path, document: loaded.document };
}

function frameio_scaffold_eval_cmd(args) {
  const { reconciliation_path, document } = load_reconciliation_for_frameio_cmd(args);
  const written = scaffold_eval_cases_from_reconciliation({
    root_path: root,
    reconciliation_document: document,
  });
  console.log(JSON.stringify({
    reconciliation_path,
    eval_cases_written: written.length,
    paths: written,
  }, null, 2));
}

function frameio_pin_context_cmd(args) {
  const { reconciliation_path, document } = load_reconciliation_for_frameio_cmd(args);
  const comment_id = get_flag(args, '--id');
  const written = resolve_all_pin_contexts({
    root_path: root,
    reconciliation_document: document,
    comment_id_filter: comment_id,
  });
  console.log(JSON.stringify({
    reconciliation_path,
    pin_context_written: written.length,
    paths: written,
  }, null, 2));
}

function frameio_grade_all_cmd(args) {
  const { reconciliation_path, document } = load_reconciliation_for_frameio_cmd(args);
  const status_filter = get_flag(args, '--status') || 'all';
  const results = grade_all_comments_report({
    root_path: root,
    reconciliation_document: document,
    status_filter,
  });
  const summary = {
    total: results.length,
    passed: results.filter((entry) => entry.passed).length,
    failed: results.filter((entry) => !entry.passed && entry.processing_status === 'implemented').length,
    pending: results.filter((entry) => entry.processing_status !== 'implemented').length,
  };
  console.log(JSON.stringify({
    reconciliation_path,
    status_filter,
    summary,
    results,
  }, null, 2));
  if (summary.failed > 0) process.exitCode = 1;
}

function frameio_fetch_comments_cmd(args) {
  const account_id = get_flag(args, '--account-id');
  const file_id = get_flag(args, '--file-id');
  const out_path = get_flag(args, '--out') || 'docs/delivery/evidence/frameio-live-comments.json';
  const fixture_path = get_flag(args, '--fixture');
  const fixture_paths = get_repeated_flag(args, '--fixture');

  if (!fixture_path && !fixture_paths.length && (!account_id || !file_id)) {
    die('usage: delivery-os frameio fetch-comments --account-id <id> --file-id <id> [--out <path>] [--fixture <path>]');
  }

  const run_fetch = async () => {
    let snapshot;
    if (fixture_path || fixture_paths.length) {
      const paths = fixture_paths.length ? fixture_paths : [fixture_path];
      snapshot = await fetch_all_frameio_comments_from_fixtures({
        account_id: account_id || 'fixture-account',
        file_id: file_id || 'fixture-file',
        fixture_paths: paths.map((entry) => path.resolve(root, entry)),
      });
    } else {
      const token = process.env.FRAMEIO_ACCESS_TOKEN;
      if (!token) die('FRAMEIO_ACCESS_TOKEN is required unless --fixture is provided');
      snapshot = await fetch_all_frameio_comments({
        account_id,
        file_id,
        token,
      });
    }

    const absolute_out = path.resolve(root, out_path);
    fs.mkdirSync(path.dirname(absolute_out), { recursive: true });
    fs.writeFileSync(absolute_out, `${JSON.stringify(snapshot, null, 2)}\n`);
    console.log(JSON.stringify({
      out_path,
      comment_count: snapshot.comment_count,
      total_count: snapshot.total_count,
      pages_fetched: snapshot.pages_fetched,
    }, null, 2));
  };

  run_fetch().catch((error) => die(error.message));
}

function frameio_pre_upload_check_cmd(args) {
  const reconciliation_path = get_flag(args, '--reconciliation')
    || 'docs/delivery/evidence/frameio-comment-reconciliation/prototype-da-2026-07-12.yaml';
  const manifest_path = get_flag(args, '--manifest');
  const prior_manifest_path = get_flag(args, '--prior-manifest');

  const progress = read_yaml(path.join(root, 'docs/delivery/progress.yaml'));
  const phase_id = get_flag(args, '--phase') || progress?.current_phase || null;
  const prior_review = current_phase_frameio_review(progress, phase_id);
  const resolved_prior_manifest = prior_manifest_path || prior_review?.path || null;

  const gate = validate_frameio_reupload_readiness({
    root_path: root,
    reconciliation_path,
    prior_manifest_path: resolved_prior_manifest,
    next_manifest_path: manifest_path,
    phase_id,
  });

  console.log(JSON.stringify({
    reconciliation_path,
    manifest_path: manifest_path || null,
    prior_manifest_path: resolved_prior_manifest,
    valid: gate.valid,
    errors: gate.errors,
  }, null, 2));

  if (!gate.valid) process.exitCode = 1;
}

function frameio_capture_cmd(args) {
  const capture_script = path.join(root, 'scripts/delivery/capture-frameio-comment-grading.mjs');
  if (!fs.existsSync(capture_script)) {
    die(`Project capture script missing: scripts/delivery/capture-frameio-comment-grading.mjs`);
  }

  const child_args = [capture_script];
  const comment_id = get_flag(args, '--id');
  const reconciliation_path = get_flag(args, '--reconciliation');
  const status_filter = get_flag(args, '--status');

  if (comment_id) {
    child_args.push('--id', comment_id);
  } else if (args.includes('--all')) {
    child_args.push('--all');
  } else {
    child_args.push('--reconciliation', reconciliation_path
      || 'docs/delivery/evidence/frameio-comment-reconciliation/prototype-da-2026-07-12.yaml');
  }

  if (status_filter) {
    child_args.push('--status', status_filter);
  }

  const result = spawnSync(process.execPath, child_args, {
    cwd: root,
    stdio: 'inherit',
    env: process.env,
  });

  if (result.status !== 0) {
    process.exitCode = result.status ?? 1;
  }
}

function frameio_triage_confirm_cmd(args) {
  const { reconciliation_path } = load_reconciliation_for_frameio_cmd(args);
  const comment_id = get_flag(args, '--id');
  const expected_output = get_flag(args, '--expected-output');
  const actor = get_flag(args, '--actor') || 'product_owner';

  if (!comment_id || !expected_output) {
    die('usage: delivery-os frameio triage-confirm --id <frameio_comment_id> --expected-output "..." [--assertion "..."] [--resolved-route ...] [--resolved-state-id ...] [--resolved-visible-copy ...] [--target-element-description ...] [--processing-status implemented|pending] [--processing-notes "..."] [--reconciliation <path>] [--actor product_owner]');
  }

  const result = confirm_comment_triage({
    root_path: root,
    reconciliation_path,
    comment_id,
    expected_output,
    custom_assertions: get_repeated_flag(args, '--assertion'),
    resolved_route: get_flag(args, '--resolved-route'),
    resolved_state_id: get_flag(args, '--resolved-state-id'),
    resolved_visible_copy: get_flag(args, '--resolved-visible-copy'),
    target_element_description: get_flag(args, '--target-element-description'),
    processing_status: get_flag(args, '--processing-status'),
    processing_notes: get_flag(args, '--processing-notes'),
    actor,
  });

  if (!result.ok) {
    die(result.errors.join('\n'));
  }

  console.log(JSON.stringify({
    reconciliation_path,
    frameio_comment_id: comment_id,
    triage_confirmed: true,
    assertions: result.assertions,
    paths: result.paths,
  }, null, 2));
}

function brief_project(args) {
  const as_json = args.includes('--json');
  const quiet = args.includes('--quiet');
  if (args.includes('--all')) {
    brief_all_projects(args);
    return;
  }

  ensure_default_registry();
  const workspace_registry = load_workspace_registry();
  const brief = load_project_brief({
    project_root: root,
    project_name: path.basename(root),
    workspace_registry,
  });

  if (as_json) {
    console.log(JSON.stringify(brief, null, 2));
    return;
  }
  if (quiet) {
    console.log(brief.work_plan.join('\n'));
    return;
  }
  console.log(format_brief_markdown(brief));
}

function brief_all_projects(args) {
  const as_json = args.includes('--json');
  const quiet = args.includes('--quiet');
  ensure_default_registry();
  const registry = load_workspace_registry();
  const workspace_router_result = compute_workspace_router({
    registry,
    active_only: !args.includes('--include-inactive'),
  });

  if (as_json) {
    console.log(JSON.stringify(workspace_router_result, null, 2));
    return;
  }
  if (quiet) {
    for (const entry of workspace_router_result.summary.priority_queue) {
      console.log(`${entry.name}\t${entry.phase_id || 'none'}\t${entry.blocker_count}\t${entry.next_step}`);
    }
    return;
  }
  console.log(format_workspace_router_markdown(workspace_router_result));
}

function load_workspace_registry(custom_path = null) {
  const registry_path_file = custom_path || process.env.DELIVERY_OS_WORKSPACES_PATH || path.join(process.env.HOME || '', '.delivery-os', 'workspaces.yaml');
  if (!exists(registry_path_file)) return null;
  return read_yaml(registry_path_file);
}

function install_plugin(args) {
  ensure_default_registry();
  const workspace_registry = load_workspace_registry();
  const config = load_config();
  const project = workspace_registry
    ? Object.values(workspace_registry.projects || {}).find((entry) => path.resolve(entry.path) === path.resolve(root))
    : null;
  try {
    const result = install_plugin_assets(root, {
      dry_run: args.includes('--dry-run'),
      prune: args.includes('--prune'),
      install_enforcement: args.includes('--install-enforcement'),
      pre_commit: args.includes('--pre-commit'),
      ci_mode: args.includes('--no-ci') ? 'off' : 'managed',
      gitignore_mode: args.includes('--no-managed-gitignore') ? 'off' : 'managed',
      herd_domain: project?.herd_domain || null,
      stack: project?.stack || config?.stack?.primary || config?.stack?.platform || null,
    });
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    die(error.message);
  }
}

function workspace_command(subcommand, args) {
  ensure_default_registry();
  if (subcommand === 'discover') workspace_discover(args);
  else if (subcommand === 'register') workspace_register(args);
  else if (subcommand === 'link') workspace_link(args);
  else if (subcommand === 'link-all') workspace_link_all(args);
  else if (subcommand === 'sync') workspace_sync(args);
  else if (subcommand === 'sync-all') workspace_sync_all(args);
  else if (subcommand === 'router') workspace_router(args);
  else if (subcommand === 'status') workspace_status();
  else die('usage: delivery-os workspace discover|register|link|link-all|sync|sync-all|router|status');
}

function install_plugin_all(args) {
  ensure_default_registry();
  const registry = load_workspace_registry();
  if (!registry) die('workspace registry missing');
  const failures = [];
  let installed = 0;
  for (const [name, project] of Object.entries(registry.projects || {})) {
    if (!project.active) continue;
    console.log(`\n=== install-plugin ${name} ===`);
    try {
      const result = install_plugin_assets(project.path, {
        dry_run: args.includes('--dry-run'),
        install_enforcement: args.includes('--install-enforcement'),
        pre_commit: args.includes('--pre-commit'),
        herd_domain: project.herd_domain || null,
        stack: project.stack || null,
      });
      console.log(JSON.stringify(result, null, 2));
      installed += 1;
    } catch (error) {
      failures.push({ name, message: error.message });
      console.error(error.message);
    }
  }
  console.log(`\ninstall-plugin --all complete: installed=${installed} failed=${failures.length}`);
  if (failures.length) {
    console.log(JSON.stringify({ failures }, null, 2));
    process.exitCode = 1;
  }
}

function doctor_all(args) {
  ensure_default_registry();
  const registry = load_workspace_registry();
  if (!registry) die('workspace registry missing');
  for (const [name, project] of Object.entries(registry.projects || {})) {
    if (!project.active) continue;
    const config_path_local = path.join(project.path, 'delivery.config.yaml');
    const config = exists(config_path_local) ? read_yaml(config_path_local) : null;
    const result = diagnose_frameio_config(project.path, config);
    console.log(`\n=== ${name} ===`);
    console.log(JSON.stringify(result, null, 2));
  }
}

function get_flag(args, flag_name) {
  const index = args.indexOf(flag_name);
  if (index === -1) return null;
  return args[index + 1] || null;
}

function get_repeated_flag(args, flag_name) {
  const values = [];
  for (let index = 0; index < args.length; index += 1) {
    if (args[index] === flag_name) values.push(args[index + 1]);
  }
  return values;
}

function print_help() {
  console.log(`delivery-os ${DELIVERY_OS_VERSION}
usage:
  delivery-os init [--from-detect] [--dry-run]
  delivery-os validate [--stamp] [--validation-mode local|ci]
  delivery-os status
  delivery-os doctor
  delivery-os legacy-intake [--force]
  delivery-os interview seed [--force] [--phase <phase_id>] [--domain <domain_id>]|start [--phase <phase_id>]
  delivery-os question add --domain <domain> --prompt "..."
  delivery-os question answer <id> --state confirmed|unknown|disputed|not_applicable --answer "..." --actor product_owner
  delivery-os approve (--phase <phase_id> | --scope-type <phase|journey|feature> --scope-ref <id>) --actor <actor> --artifact <path> [--decision approved|changes_required|rejected] [--replacement-for <invalidation_id> --evidence <evidence_id>] [--stakeholder-requested] [--stakeholder-obtained]
  delivery-os adapter lock --actor <product_owner>
  delivery-os phase not-applicable --phase <phase_id> --actor <actor> --reason "..." --exception-artifact <path> --approval <approval_id>
  delivery-os invalidate --artifact <path> --scope-ref <ref> [--scope-type phase|journey|feature] --reason "..."
  delivery-os invalidate --from-phase <phase_id> --reason "..." [--artifact <path>] [--actor product_owner]
  delivery-os invalidate resolve <id> --evidence <evidence_id> --approval <approval_id>
  delivery-os journey artifact add --journey <journey_id> --type journey_markdown|journey_visual_flow|journey_pdf|walkthrough_video --path <file> [--storage-policy repo|local_only] [--regeneration-instructions "..."] [--binary-source-manifest-path <path>]
  delivery-os feature artifact add --feature <feature_id> --type feature_markdown|feature_official_doc_refs|feature_review_summary --path <file> [--phase <phase>]
  delivery-os migrate --to 2.6.0|2.9.0|phases-root [--dry-run]
  delivery-os migrate review-layout [--dry-run]
  delivery-os migrate split-layout [--dry-run]
  delivery-os workplace-validation status
  delivery-os workplace-validation meeting schedule --date YYYY-MM-DD --location "Client HQ" [--attendee "Name"]
  delivery-os workplace-validation meeting complete
  delivery-os workplace-validation journey confirm --journey Journey-001 --business-flow confirmed|rejected --physical-flow confirmed|rejected [--critical-journey-ref CJ-001] [--notes "..."]
  delivery-os app-surface scan|validate
  delivery-os sync review-official-docs [--dry-run]
  delivery-os sync journey-review-package [--dry-run] [--journey Journey-XXX] [--skip-pdf]
  delivery-os generate journey-yaml-from-spec [--dry-run]
  delivery-os generate da-locales-enrichment [--dry-run] [--overwrite-existing]
  delivery-os generate journey-client-locales [--dry-run] [--overwrite-existing]
  delivery-os qa journey-review-packages [--journey Journey-XXX]
  delivery-os qa visual-evidence [--journey Journey-XXX]
  delivery-os qa layout-capture [--journey Journey-XXX]
  delivery-os qa walkthrough-content [--journey Journey-XXX]
  delivery-os qa walkthrough-recording [--journey Journey-XXX]
  delivery-os evidence add --path <file> [--type browser_snapshot|test_result|frameio_review|feedback_reconciliation|feature_markdown|...] [--journey <journey_id>] [--feature <feature_id>] [--storage-policy repo|local_only] [--regeneration-instructions "..."] [--binary-source-manifest-path <path>] [--review-url <url>] [--frameio-review-id <id> --frameio-asset-id <id> --frameio-version-id <id> --comment-count <n> --frameio-live-verified-at <iso> --verification-source <source>]
  delivery-os adapter list|validate <id>
  delivery-os sync-cursor [--dry-run] [--prune] [--install-enforcement] [--pre-commit] [--no-ci] [--no-managed-gitignore]
  delivery-os install-plugin [--dry-run] [--install-enforcement] [--pre-commit]
  delivery-os install-plugin --all [--dry-run] [--install-enforcement] [--pre-commit]
  delivery-os brief [--json] [--quiet]
  delivery-os brief --all [--json] [--quiet] [--include-inactive]
  delivery-os frameio doctor
  delivery-os frameio interview [--actor product_owner] [--force]
  delivery-os frameio confirm-from-leaf [--folder-id <uuid>] [--actor product_owner] [--force]
  delivery-os frameio folders list [--parent <folder_id>]
  delivery-os frameio scaffold-eval [--reconciliation <path>]
  delivery-os frameio pin-context [--reconciliation <path>] [--id <frameio_comment_id>]
  delivery-os frameio grade-all [--reconciliation <path>] [--status all|implemented|pending]
  delivery-os frameio fetch-comments --account-id <id> --file-id <id> [--out <path>] [--fixture <path>]
  delivery-os frameio pre-upload-check [--reconciliation <path.yaml>] [--manifest <path.json>] [--prior-manifest <path.json>] [--phase <phase_id>]
  delivery-os frameio capture [--reconciliation <path>] [--id <frameio_comment_id>] [--status implemented|pending|all] [--all]
  delivery-os frameio triage-confirm --id <frameio_comment_id> --expected-output "..." [--assertion "..."] [--resolved-route ...] [--resolved-state-id ...] [--processing-status implemented|pending] [--reconciliation <path>] [--actor product_owner]
  delivery-os workspace discover [--scan-root <path>] [--activate-all]
  delivery-os workspace register <project-path> [--active|--inactive] [--golden]
  delivery-os workspace link <project-name|path>
  delivery-os workspace link-all
  delivery-os workspace sync <project-name|path> [--dry-run] [--install-enforcement] [--pre-commit]
  delivery-os workspace sync-all [--dry-run] [--install-enforcement] [--pre-commit]
  delivery-os workspace router --all [--json] [--quiet] [--include-inactive]
  delivery-os workspace status
  delivery-os doctor --all
  delivery-os setup [--mode light|standard|full] [--dry-run] [--non-interactive] [--actor product_owner] [--frameio-enabled|--frameio-disabled|--skip-frameio] [--install-enforcement|--skip-enforcement] [--pre-commit|--no-pre-commit] [--no-ci] [--no-managed-gitignore] [--force-interview-seed] [--no-resume]
  delivery-os install-enforcement [--dry-run] [--pre-commit] [--no-ci] [--no-managed-gitignore]
  delivery-os iteration-close
  delivery-os audit viability [--json] [--run-baseline]
  delivery-os next`);
}

const argv = process.argv.slice(2);
const command = argv[0];
const subcommand = argv[1];

if (!command || command === 'help' || command === '--help') print_help();
else if (command === 'init') init_project(argv.slice(1));
else if (command === 'validate') validate_project(argv.slice(1));
else if (command === 'status') status_project();
else if (command === 'doctor' && argv[1] === '--all') doctor_all(argv.slice(2));
else if (command === 'doctor') doctor_project();
else if (command === 'legacy-intake') legacy_intake({ force: argv.slice(1).includes('--force') });
else if (command === 'interview' && subcommand === 'seed') interview_seed(argv.slice(2));
else if (command === 'interview' && subcommand === 'start') interview_start(argv.slice(2));
else if (command === 'question' && subcommand === 'add') question_add(argv.slice(2));
else if (command === 'question' && subcommand === 'answer') question_answer(argv.slice(2));
else if (command === 'approve') approve_phase(argv.slice(1));
else if (command === 'adapter' && subcommand === 'lock') adapter_lock(argv.slice(2));
else if (command === 'adapter' && subcommand === 'validate') adapter_validate_cmd(argv.slice(2));
else if (command === 'adapter' && subcommand === 'list') adapter_list();
else if (command === 'phase' && subcommand === 'not-applicable') phase_not_applicable(argv.slice(2));
else if (command === 'invalidate' && subcommand === 'resolve') resolve_invalidation_cmd(argv.slice(2));
else if (command === 'invalidate') invalidate_scope(argv.slice(1));
else if (command === 'journey' && subcommand === 'artifact' && argv[2] === 'add') journey_artifact_add(argv.slice(3));
else if (command === 'feature' && subcommand === 'artifact' && argv[2] === 'add') feature_artifact_add(argv.slice(3));
else if (command === 'migrate' && ['2.6.0', '2.9.0', 'phases-root'].includes(get_flag(argv.slice(1), '--to'))) migrate_command(argv.slice(1));
else if (command === 'migrate' && subcommand === 'review-layout') migrate_review_layout_cmd(argv.slice(2));
else if (command === 'migrate' && subcommand === 'split-layout') migrate_split_layout_cmd(argv.slice(2));
else if (command === 'workplace-validation') workplace_validation_command(argv.slice(1));
else if (command === 'app-surface') app_surface_command(argv.slice(1));
else if (command === 'sync' && subcommand === 'review-official-docs') sync_review_official_docs_cmd(argv.slice(2));
else if (command === 'sync' && subcommand === 'journey-review-package') sync_journey_review_package_cmd(argv.slice(2));
else if (command === 'generate' && subcommand === 'journey-yaml-from-spec') generate_journey_yaml_from_spec_cmd(argv.slice(2));
else if (command === 'generate' && subcommand === 'da-locales-enrichment') enrich_da_locales_cmd(argv.slice(2));
else if (command === 'generate' && subcommand === 'journey-client-locales') generate_journey_client_locales_cmd(argv.slice(2));
else if (command === 'qa' && subcommand === 'walkthrough-content') qa_walkthrough_content_cmd(argv.slice(2));
else if (command === 'qa' && subcommand === 'walkthrough-recording') qa_walkthrough_recording_cmd(argv.slice(2));
else if (command === 'qa' && subcommand === 'journey-review-packages') qa_journey_review_packages_cmd(argv.slice(2));
else if (command === 'qa' && subcommand === 'visual-evidence') qa_visual_evidence_cmd(argv.slice(2));
else if (command === 'qa' && subcommand === 'layout-capture') qa_layout_capture_cmd(argv.slice(2));
else if (command === 'evidence' && subcommand === 'add') evidence_add(argv.slice(2));
else if (command === 'sync-cursor') sync_cursor(argv.slice(1));
else if (command === 'install-plugin') {
  if (argv[1] === '--all') install_plugin_all(argv.slice(2));
  else install_plugin(argv.slice(1));
}
else if (command === 'brief') brief_project(argv.slice(1));
else if (command === 'frameio' && subcommand === 'doctor') frameio_doctor_cmd();
else if (command === 'frameio' && subcommand === 'interview') frameio_interview_cmd(argv.slice(2)).catch((error) => die(error.message));
else if (command === 'frameio' && subcommand === 'confirm-from-leaf') frameio_confirm_from_leaf_cmd(argv.slice(2)).catch((error) => die(error.message));
else if (command === 'frameio' && argv[1] === 'folders' && argv[2] === 'list') frameio_folders_list_cmd(argv.slice(3)).catch((error) => die(error.message));
else if (command === 'frameio' && subcommand === 'scaffold-eval') frameio_scaffold_eval_cmd(argv.slice(2));
else if (command === 'frameio' && subcommand === 'pin-context') frameio_pin_context_cmd(argv.slice(2));
else if (command === 'frameio' && subcommand === 'grade-all') frameio_grade_all_cmd(argv.slice(2));
else if (command === 'frameio' && subcommand === 'fetch-comments') frameio_fetch_comments_cmd(argv.slice(2));
else if (command === 'frameio' && subcommand === 'pre-upload-check') frameio_pre_upload_check_cmd(argv.slice(2));
else if (command === 'frameio' && subcommand === 'capture') frameio_capture_cmd(argv.slice(2));
else if (command === 'frameio' && subcommand === 'triage-confirm') frameio_triage_confirm_cmd(argv.slice(2));
else if (command === 'workspace') workspace_command(argv[1], argv.slice(2));
else if (command === 'setup') setup_project(argv.slice(1)).catch((error) => die(error.message));
else if (command === 'install-enforcement') install_enforcement_cmd(argv.slice(1));
else if (command === 'iteration-close') iteration_close();
else if (command === 'audit') audit_command(subcommand, argv.slice(2));
else if (command === 'next' || command === 'plan') next_step();
else print_help();

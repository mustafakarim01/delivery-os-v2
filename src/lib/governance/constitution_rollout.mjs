import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { fileURLToPath } from 'node:url';
import { CONSTITUTION_GATE_PHASES, design_constitution_decision_rel, design_constitution_red_team_rel, screen_specs_dir_rel } from './design_constitution.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

export function scaffold_delivery_config_if_missing(root_path, options = {}) {
  const dry_run = options.dry_run === true;
  const config_path = path.join(root_path, 'delivery.config.yaml');
  if (fs.existsSync(config_path)) {
    return { created: false, config_path };
  }

  const template_path = path.join(package_root, 'packages', 'templates', 'delivery.config.yaml');
  const template = YAML.parse(fs.readFileSync(template_path, 'utf8'));
  template.project.name = path.basename(root_path);
  template.delivery_os.source = 'local';
  template.constitution = {
    required_screen_ids: [],
    min_constitution_score: 60,
  };

  if (!dry_run) {
    fs.writeFileSync(config_path, YAML.stringify(template));
  }

  return { created: true, config_path, config: template };
}

const GATE_PHASE_SET = CONSTITUTION_GATE_PHASES;

export function read_project_config(root_path) {
  const config_path = path.join(root_path, 'delivery.config.yaml');
  if (!fs.existsSync(config_path)) {
    return { config: null, config_path };
  }
  return {
    config: YAML.parse(fs.readFileSync(config_path, 'utf8')),
    config_path,
  };
}

export function ensure_constitution_config(root_path, options = {}) {
  const dry_run = options.dry_run === true;
  const { config, config_path } = read_project_config(root_path);
  if (!config) {
    return { changed: false, reason: 'missing delivery.config.yaml' };
  }

  if (config.constitution?.required_screen_ids) {
    return { changed: false, reason: 'constitution config already present' };
  }

  config.constitution = {
    required_screen_ids: [],
    min_constitution_score: 60,
    ...(config.constitution || {}),
  };

  if (!dry_run) {
    fs.writeFileSync(config_path, YAML.stringify(config));
  }

  return { changed: true, config };
}

function scaffold_decision(project_name) {
  return {
    artifact_role: 'design_constitution_decision',
    phase_id: '07_prototype_visual_ux_review',
    decided_at: new Date().toISOString(),
    approved_by_role: 'product_owner',
    visual_direction: {
      desired_qualities: ['calm', 'precise', 'capable'],
      avoid_qualities: ['playful', 'luxurious', 'card-soup'],
      information_density: 'dense_operational',
      emotional_tone: `Operational UI tone for ${project_name} — replace after PO interview.`,
    },
    platform_convention: 'Tailwind + project component library — confirm with product owner.',
    interview_answers: {
      scaffold: 'Replace with confirmed design_constitution question ids after PO interview.',
    },
    success_criteria: [
      'Primary workflow completes without duplicate CTA confusion',
      'Zero destructive mis-clicks on dangerous actions during usability walkthrough',
    ],
    usability_test_tasks: [
      {
        task_id: 'UT-001',
        description: 'Complete primary workflow on critical screen without facilitator hints',
        target_user: 'primary_user',
        success_threshold: 'Completes in under 90 seconds with zero mis-clicks',
        failure_signal: 'User clicks non-primary action or asks which section matters',
      },
    ],
    notes: 'Scaffold artifact — replace scaffold values after product owner confirms design_constitution interview.',
  };
}

function scaffold_screen_spec(screen_id, implementation_path = 'replace-me') {
  return {
    artifact_role: 'screen_spec',
    screen_id,
    journey_ids: ['Journey-001'],
    implementation_path,
    primary_role_id: 'primary_user',
    primary_purpose: `Replace: why users open ${screen_id}.`,
    primary_action: 'Replace: single dominant action for this screen.',
    dangerous_action: 'Replace: most dangerous accidental action on this screen.',
    decisions: [
      {
        decision: `Primary action hierarchy for ${screen_id}`,
        reason: 'Pending product owner confirmation in design_constitution interview.',
        evidence_class: 'hypothesis',
        constitution_section: '§1',
        validation_plan: 'Task-based usability test before production sign-off.',
      },
    ],
    updated_at: new Date().toISOString(),
  };
}

function scaffold_red_team(project_name) {
  return {
    artifact_role: 'design_constitution_red_team',
    phase_id: '08_prototype_approval',
    review_round: 1,
    reviewed_at: new Date().toISOString(),
    most_serious_weakness: `Replace after red-team audit for ${project_name}.`,
    gate_decision: 'changes_required',
    score: {
      action_hierarchy: 10,
      information_density: 10,
      integration_noise: 10,
      state_completeness: 10,
      total: 40,
    },
    findings: [
      {
        finding_id: 'DC-RT-SCAFFOLD',
        issue: 'Constitution red-team scaffold — run delivery-design-constitution skill before phase 07 approval.',
        severity: 'blocking',
        evidence_class: 'requirement',
        constitution_section: '§13',
        remediation: 'Complete PO interview, screen specs, code remediation, then update this report.',
        status: 'open',
      },
    ],
    summary_notes: 'Scaffold only. gate_decision must become pass before phase 07 approval.',
  };
}

function scaffold_validation_plans() {
  return {
    artifact_role: 'design_constitution_validation_plans',
    phase_id: '08_prototype_approval',
    created_at: new Date().toISOString(),
    hypothesis_validations: [
      {
        hypothesis_id: 'H-SCAFFOLD',
        screen_id: 'primary_screen',
        decision: 'Replace with open hypothesis decisions from screen specs.',
        target_user: 'primary_user',
        task: 'Replace with realistic task-based usability scenario.',
        success_threshold: 'Define measurable threshold before production.',
        failure_signal: 'Define observable failure signal.',
        alternative: 'Define fallback design if hypothesis fails.',
      },
    ],
    execution_notes: 'Run task-based walkthroughs before production phase 11.',
  };
}

export function scaffold_constitution_artifacts(root_path, options = {}) {
  const dry_run = options.dry_run === true;
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const project_name = options.config?.project?.name || path.basename(root_path);
  const screen_ids = options.config?.constitution?.required_screen_ids || [];
  const created = [];

  const writes = [
    {
      rel: design_constitution_decision_rel(layout),
      document: scaffold_decision(project_name),
    },
    {
      rel: design_constitution_red_team_rel(layout),
      document: scaffold_red_team(project_name),
    },
    {
      rel: layout.is_split
        ? 'docs/delivery/machine/reviews/design-constitution-validation-plans.yaml'
        : 'docs/delivery/reviews/design-constitution-validation-plans.yaml',
      document: scaffold_validation_plans(),
    },
  ];

  for (const screen_id of screen_ids) {
    writes.push({
      rel: path.join(screen_specs_dir_rel(layout), `${screen_id}.yaml`),
      document: scaffold_screen_spec(screen_id),
    });
  }

  for (const entry of writes) {
    const absolute_path = resolve_repo_path(root_path, entry.rel);
    if (fs.existsSync(absolute_path)) {
      continue;
    }
    if (!dry_run) {
      fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
      fs.writeFileSync(absolute_path, YAML.stringify(entry.document));
    }
    created.push(entry.rel);
  }

  return { created, skipped_existing: writes.length - created.length };
}

export function project_needs_constitution_gate(progress) {
  return GATE_PHASE_SET.has(progress?.project?.current_phase);
}

export function load_progress_document(root_path, layout) {
  const progress_rel = layout?.progress_rel || 'docs/delivery/progress.yaml';
  const progress_path = resolve_repo_path(root_path, progress_rel);
  if (!fs.existsSync(progress_path)) {
    return null;
  }
  return YAML.parse(fs.readFileSync(progress_path, 'utf8'));
}

import fs from 'node:fs';
import path from 'node:path';
import {
  feature_directory_name,
  journey_directory_name,
} from './registry.mjs';

export const LAYOUT_MODES = {
  LEGACY: 'legacy',
  SPLIT: 'split',
};

const DEFAULT_REVIEW_ROOT = 'docs/delivery/review';
const DEFAULT_MACHINE_ROOT = 'docs/delivery/machine';
const DEFAULT_DELIVERY_ROOT = 'docs/delivery';

function normalize_posix(relative_path) {
  return String(relative_path || '').replaceAll('\\', '/').replace(/^\.\/+/, '');
}

/**
 * @param {object | null | undefined} config
 * @returns {{ mode: string, review_root: string, machine_root: string, delivery_root: string }}
 */
export function load_layout_settings(config) {
  const mode = String(config?.layout?.mode || LAYOUT_MODES.LEGACY).toLowerCase();
  return {
    mode: mode === LAYOUT_MODES.SPLIT ? LAYOUT_MODES.SPLIT : LAYOUT_MODES.LEGACY,
    review_root: normalize_posix(config?.layout?.review_root || DEFAULT_REVIEW_ROOT),
    machine_root: normalize_posix(config?.layout?.machine_root || DEFAULT_MACHINE_ROOT),
    delivery_root: DEFAULT_DELIVERY_ROOT,
  };
}

/**
 * @param {string} root_path
 * @param {object | null | undefined} config
 */
export function resolve_delivery_layout(root_path, config = null) {
  const settings = load_layout_settings(config);
  const is_split = settings.mode === LAYOUT_MODES.SPLIT;
  const delivery_root_abs = path.join(root_path, settings.delivery_root);
  const review_root_abs = path.join(root_path, settings.review_root);
  const machine_root_abs = path.join(root_path, settings.machine_root);

  function rel_under_machine(relative_path) {
    return normalize_posix(path.posix.join(settings.machine_root, relative_path));
  }

  function rel_under_review(relative_path) {
    return normalize_posix(path.posix.join(settings.review_root, relative_path));
  }

  function abs_from_repo(relative_path) {
    return path.join(root_path, normalize_posix(relative_path));
  }

  function journey_slug(journey_id, title) {
    return journey_directory_name(journey_id, title);
  }

  function feature_slug(feature_id, title) {
    return feature_directory_name(feature_id, title);
  }

  return {
    ...settings,
    is_split,
    root_path,
    delivery_root_abs,
    review_root_abs,
    machine_root_abs,

    progress_rel: is_split ? rel_under_machine('progress.yaml') : normalize_posix('docs/delivery/progress.yaml'),
    registry_rel: is_split ? rel_under_machine('registry.yaml') : normalize_posix('docs/delivery/registry.yaml'),
    legacy_map_rel: is_split ? rel_under_machine('legacy-source-map.yaml') : normalize_posix('docs/delivery/legacy-source-map.yaml'),

    progress_abs() {
      return abs_from_repo(this.progress_rel);
    },
    registry_abs() {
      return abs_from_repo(this.registry_rel);
    },
    legacy_map_abs() {
      return abs_from_repo(this.legacy_map_rel);
    },

    evidence_root_rel: is_split ? rel_under_machine('evidence') : normalize_posix('docs/delivery/evidence'),
    future_state_spec_rel: is_split
      ? rel_under_machine('future-state/future-state-spec.yaml')
      : normalize_posix('docs/delivery/future-state/future-state-spec.yaml'),
    implementation_trace_rel: is_split
      ? rel_under_machine('implementation/implementation-trace.yaml')
      : normalize_posix('docs/delivery/implementation/implementation-trace.yaml'),
    standards_snapshot_rel: is_split
      ? rel_under_machine('research/standards-snapshot.yaml')
      : normalize_posix('docs/delivery/research/standards-snapshot.yaml'),
    visual_review_rubric_rel: is_split
      ? rel_under_machine('reviews/visual-review-rubric.yaml')
      : normalize_posix('docs/delivery/reviews/visual-review-rubric.yaml'),
    frameio_manifest_dir_rel: is_split
      ? rel_under_machine('evidence/frameio-manifests')
      : normalize_posix('docs/delivery/evidence/frameio-manifests'),
    frameio_reconciliation_dir_rel: is_split
      ? rel_under_machine('evidence/frameio-comment-reconciliation')
      : normalize_posix('docs/delivery/evidence/frameio-comment-reconciliation'),
    audit_events_rel: is_split
      ? rel_under_machine('audit/events.jsonl')
      : normalize_posix('docs/delivery/audit/events.jsonl'),
    decision_registry_rel: is_split
      ? rel_under_machine('decisions/decision-registry.yaml')
      : normalize_posix('docs/delivery/decisions/decision-registry.yaml'),
    decisions_parent_rel: is_split
      ? rel_under_machine('decisions')
      : normalize_posix('docs/delivery/decisions'),
    policy_rel: is_split
      ? rel_under_machine('policy/documentation-first-policy.md')
      : normalize_posix('docs/delivery/documentation-first-policy.md'),

    journeys_review_parent_rel: is_split
      ? rel_under_review('journeys')
      : normalize_posix('docs/delivery/journeys'),
    journeys_machine_parent_rel: is_split
      ? rel_under_machine('journeys')
      : normalize_posix('docs/delivery/journeys'),
    features_review_parent_rel: is_split
      ? rel_under_review('features')
      : normalize_posix('docs/delivery/features'),
    features_machine_parent_rel: is_split
      ? rel_under_machine('features')
      : normalize_posix('docs/delivery/features'),

    journey_review_dir_rel(journey_id, title) {
      const slug = journey_slug(journey_id, title);
      if (is_split) {
        return rel_under_review(path.posix.join('journeys', slug));
      }
      return normalize_posix(path.posix.join('docs/delivery/journeys', slug, 'review'));
    },

    journey_machine_dir_rel(journey_id, title) {
      const slug = journey_slug(journey_id, title);
      if (is_split) {
        return rel_under_machine(path.posix.join('journeys', slug));
      }
      return normalize_posix(path.posix.join('docs/delivery/journeys', slug, 'internal'));
    },

    feature_review_dir_rel(feature_id, title) {
      const slug = feature_slug(feature_id, title);
      if (is_split) {
        return rel_under_review(path.posix.join('features', slug));
      }
      return normalize_posix(path.posix.join('docs/delivery/features', slug, 'review'));
    },

    feature_machine_dir_rel(feature_id, title) {
      const slug = feature_slug(feature_id, title);
      if (is_split) {
        return rel_under_machine(path.posix.join('features', slug));
      }
      return normalize_posix(path.posix.join('docs/delivery/features', slug, 'internal'));
    },

    journey_markdown_rel(journey_id, title) {
      const dir = this.journey_machine_dir_rel(journey_id, title);
      return normalize_posix(path.posix.join(dir, 'journey-spec.md'));
    },

    journey_visual_flow_rel(journey_id, title) {
      const dir = this.journey_machine_dir_rel(journey_id, title);
      return normalize_posix(path.posix.join(dir, 'visual-flow.mmd'));
    },

    feature_markdown_rel(feature_id, title) {
      const dir = this.feature_machine_dir_rel(feature_id, title);
      return normalize_posix(path.posix.join(dir, 'feature-spec.md'));
    },

    feature_official_doc_refs_rel(feature_id, title) {
      const dir = this.feature_machine_dir_rel(feature_id, title);
      return normalize_posix(path.posix.join(dir, 'official-doc-refs.yaml'));
    },

    feature_official_doc_refs_review_rel(feature_id, title) {
      const dir = this.feature_review_dir_rel(feature_id, title);
      return normalize_posix(path.posix.join(dir, 'official-doc-refs.md'));
    },

    feature_design_rationale_rel(feature_id, title) {
      const dir = this.feature_machine_dir_rel(feature_id, title);
      return normalize_posix(path.posix.join(dir, 'design-rationale.yaml'));
    },

    journey_design_rationale_rel(journey_id, title) {
      const dir = this.journey_machine_dir_rel(journey_id, title);
      return normalize_posix(path.posix.join(dir, 'design-rationale.yaml'));
    },

    decision_record_rel(decision_id, slug = null) {
      const directory = slug || decision_id.toLowerCase();
      if (is_split) {
        return rel_under_machine(path.posix.join('decisions', directory, 'decision-record.yaml'));
      }
      return normalize_posix(path.posix.join('docs/delivery/decisions', directory, 'internal', 'decision-record.yaml'));
    },

    visual_identity_spec_rel() {
      if (is_split) {
        return rel_under_machine('research/visual-identity-spec.yaml');
      }
      return normalize_posix('docs/delivery/research/visual-identity-spec.yaml');
    },

    design_tokens_rel() {
      if (is_split) {
        return rel_under_machine('research/design-tokens.json');
      }
      return normalize_posix('docs/delivery/research/design-tokens.json');
    },

    role_registry_rel() {
      if (is_split) {
        return rel_under_machine('research/role-registry.yaml');
      }
      return normalize_posix('docs/delivery/research/role-registry.yaml');
    },

    journey_official_doc_refs_review_rel(journey_id, title) {
      const dir = this.journey_review_dir_rel(journey_id, title);
      return normalize_posix(path.posix.join(dir, 'official-doc-refs.md'));
    },

    journey_review_client_da_rel(journey_id, title) {
      const dir = this.journey_review_dir_rel(journey_id, title);
      return normalize_posix(path.posix.join(dir, 'journey-client.da.md'));
    },

    journey_review_pdf_rel(journey_id, title) {
      const dir = this.journey_review_dir_rel(journey_id, title);
      return normalize_posix(path.posix.join(dir, 'client-brief.pdf'));
    },

    journey_review_walkthrough_rel(journey_id, title) {
      const dir = this.journey_review_dir_rel(journey_id, title);
      return normalize_posix(path.posix.join(dir, 'walkthrough.mp4'));
    },

    journey_review_screenshots_rel(journey_id, title) {
      const dir = this.journey_review_dir_rel(journey_id, title);
      return normalize_posix(path.posix.join(dir, 'screenshots'));
    },

    journey_review_media_status_rel(journey_id, title) {
      const dir = this.journey_review_dir_rel(journey_id, title);
      return normalize_posix(path.posix.join(dir, 'media-status.md'));
    },

    prototype_screenshots_root_rel() {
      return normalize_posix(path.posix.join(this.evidence_root_rel, 'prototype-screenshots'));
    },

    prototype_recordings_root_rel() {
      return normalize_posix(path.posix.join(this.evidence_root_rel, 'prototype-recordings'));
    },

    layout_capture_reports_root_rel() {
      return normalize_posix(path.posix.join(this.evidence_root_rel, 'layout-capture-reports'));
    },

    prototype_state_matrix_rel() {
      if (is_split) {
        return rel_under_machine('prototype-state-matrix.yaml');
      }
      return normalize_posix('docs/delivery/prototype/prototype-state-matrix.yaml');
    },

    standards_snapshot_review_rel() {
      if (is_split) {
        return rel_under_review('research/standards-snapshot.md');
      }
      return normalize_posix('docs/delivery/research/standards-snapshot.md');
    },

    feature_review_summary_rel(feature_id, title) {
      const dir = this.feature_review_dir_rel(feature_id, title);
      return normalize_posix(path.posix.join(dir, 'feature-summary.md'));
    },

    boundary_exception_rel(journey_id, title) {
      const dir = this.journey_machine_dir_rel(journey_id, title);
      return normalize_posix(path.posix.join(dir, 'boundary-journey-exception.yaml'));
    },

    required_delivery_dirs() {
      if (!is_split) {
        return [
          'research',
          'journeys',
          'features',
          'evidence',
          'approvals',
          'audit',
          'education',
          'issues',
          'decisions',
          'handoff',
        ];
      }
      return [];
    },

    validate_structure_errors() {
      const errors = [];
      if (!fs.existsSync(delivery_root_abs)) {
        errors.push(`missing ${settings.delivery_root}/`);
        return errors;
      }
      if (is_split) {
        if (!fs.existsSync(review_root_abs)) errors.push(`missing ${settings.review_root}/`);
        if (!fs.existsSync(machine_root_abs)) errors.push(`missing ${settings.machine_root}/`);
        for (const rel of [this.progress_rel, this.registry_rel, this.legacy_map_rel]) {
          if (!fs.existsSync(abs_from_repo(rel))) errors.push(`missing ${rel}`);
        }
        return errors;
      }
      for (const dir_name of this.required_delivery_dirs()) {
        if (!fs.existsSync(path.join(delivery_root_abs, dir_name))) {
          errors.push(`missing ${settings.delivery_root}/${dir_name}/`);
        }
      }
      for (const rel of [this.progress_rel, this.registry_rel, this.legacy_map_rel]) {
        if (!fs.existsSync(abs_from_repo(rel))) errors.push(`missing ${rel}`);
      }
      return errors;
    },

    rewrite_legacy_path(legacy_path) {
      let value = normalize_posix(legacy_path);
      if (!is_split || !value.startsWith('docs/delivery/')) return value;

      const replacements = [
        [/^docs\/delivery\/journeys\/([^/]+)\/internal\//, `${settings.machine_root}/journeys/$1/`],
        [/^docs\/delivery\/journeys\/([^/]+)\/review\//, `${settings.review_root}/journeys/$1/`],
        [/^docs\/delivery\/features\/([^/]+)\/internal\//, `${settings.machine_root}/features/$1/`],
        [/^docs\/delivery\/features\/([^/]+)\/review\//, `${settings.review_root}/features/$1/`],
        [/^docs\/delivery\/journeys\/([^/]+)\/boundary-journey-exception\.yaml$/, `${settings.machine_root}/journeys/$1/boundary-journey-exception.yaml`],
        [/^docs\/delivery\/progress\.yaml$/, `${settings.machine_root}/progress.yaml`],
        [/^docs\/delivery\/registry\.yaml$/, `${settings.machine_root}/registry.yaml`],
        [/^docs\/delivery\/legacy-source-map\.yaml$/, `${settings.machine_root}/legacy-source-map.yaml`],
        [/^docs\/delivery\/prototype-plan\.yaml$/, `${settings.machine_root}/prototype-plan.yaml`],
        [/^docs\/delivery\/future-state\//, `${settings.machine_root}/future-state/`],
        [/^docs\/delivery\/implementation\//, `${settings.machine_root}/implementation/`],
        [/^docs\/delivery\/evidence\//, `${settings.machine_root}/evidence/`],
        [/^docs\/delivery\/research\//, `${settings.machine_root}/research/`],
        [/^docs\/delivery\/reviews\//, `${settings.machine_root}/reviews/`],
        [/^docs\/delivery\/audit\//, `${settings.machine_root}/audit/`],
        [/^docs\/delivery\/documentation-first-policy\.md$/, `${settings.machine_root}/policy/documentation-first-policy.md`],
        [/^docs\/delivery\/handoff\//, `${settings.review_root}/handoff/`],
        [/^docs\/delivery\/approvals\//, `${settings.machine_root}/approvals/`],
        [/^docs\/delivery\/current-state-discovery\.md$/, `${settings.review_root}/current-state-discovery.md`],
        [/^docs\/delivery\/gap-analysis\.md$/, `${settings.review_root}/gap-analysis.md`],
        [/^docs\/delivery\/prototype-plan\.md$/, `${settings.review_root}/prototype-plan.md`],
        [/^docs\/delivery\/external-prototype-approval\.md$/, `${settings.review_root}/external-prototype-approval.md`],
        [/^docs\/delivery\/implementation-plan\.md$/, `${settings.review_root}/implementation-plan.md`],
      ];

      for (const [pattern, replacement] of replacements) {
        if (pattern.test(value)) {
          value = value.replace(pattern, replacement);
          break;
        }
      }
      return normalize_posix(value);
    },
  };
}

/**
 * @param {string} root_path
 * @param {object | null | undefined} config
 */
export function detect_layout_from_disk(root_path, config = null) {
  const configured = load_layout_settings(config);
  if (configured.mode === LAYOUT_MODES.SPLIT) {
    return resolve_delivery_layout(root_path, config);
  }
  const machine_progress = path.join(root_path, DEFAULT_MACHINE_ROOT, 'progress.yaml');
  if (fs.existsSync(machine_progress)) {
    return resolve_delivery_layout(root_path, { layout: { mode: LAYOUT_MODES.SPLIT } });
  }
  return resolve_delivery_layout(root_path, config);
}

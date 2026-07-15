import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { evidence_for_feature } from './feature_artifacts.mjs';
import { load_design_standards_decision } from './design_standards.mjs';
import { registry_has_feature } from './registry.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';

function has_non_empty_string(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function load_future_state_spec(root_path, options = {}) {
  if (!root_path) return null;
  const layout = options.layout || detect_layout_from_disk(root_path, options.config);
  const spec_rel = layout?.future_state_spec_rel || 'docs/delivery/future-state/future-state-spec.yaml';
  const spec_path = resolve_repo_path(root_path, spec_rel);
  if (!fs.existsSync(spec_path)) return null;
  try {
    return YAML.parse(fs.readFileSync(spec_path, 'utf8'));
  } catch {
    return null;
  }
}

function normalize_happy_path_steps(happy_path) {
  if (!Array.isArray(happy_path)) return [];
  return happy_path.map((entry, index) => {
    if (typeof entry === 'string') {
      return {
        step_id: `step-${String(index + 1).padStart(3, '0')}`,
        description: entry,
        feature_ids: [],
      };
    }
    return {
      step_id: entry?.step_id || `step-${String(index + 1).padStart(3, '0')}`,
      description: entry?.description || '',
      feature_ids: Array.isArray(entry?.feature_ids) ? entry.feature_ids : [],
    };
  });
}

function normalize_alternate_path_steps(alternate_paths) {
  if (!Array.isArray(alternate_paths)) return [];
  const steps = [];
  for (const alternate_path of alternate_paths) {
    const path_steps = Array.isArray(alternate_path?.steps) ? alternate_path.steps : [];
    for (const [index, entry] of path_steps.entries()) {
      if (typeof entry === 'string') {
        steps.push({
          step_id: `${alternate_path?.path_id || 'alt'}-step-${String(index + 1).padStart(3, '0')}`,
          description: entry,
          feature_ids: [],
          path_id: alternate_path?.path_id || null,
        });
      } else {
        steps.push({
          step_id: entry?.step_id || `${alternate_path?.path_id || 'alt'}-step-${String(index + 1).padStart(3, '0')}`,
          description: entry?.description || '',
          feature_ids: Array.isArray(entry?.feature_ids) ? entry.feature_ids : [],
          path_id: alternate_path?.path_id || null,
        });
      }
    }
  }
  return steps;
}

function collect_step_feature_ids(journey_spec) {
  const step_feature_ids = new Map();
  const happy_path_steps = normalize_happy_path_steps(journey_spec?.happy_path);
  const alternate_steps = normalize_alternate_path_steps(journey_spec?.alternate_paths);

  for (const step of [...happy_path_steps, ...alternate_steps]) {
    step_feature_ids.set(step.step_id, new Set(step.feature_ids));
    if (!step.feature_ids.length) {
      // placeholder - errors added by caller with journey context
    }
  }
  return { happy_path_steps, alternate_steps, step_feature_ids };
}

function feature_spec_ids(future_state_spec) {
  return new Set((future_state_spec?.feature_specs || []).map((spec) => spec.feature_id));
}

function feature_has_required_artifacts(progress, feature_id, options = {}) {
  const markdown_matches = evidence_for_feature(progress.evidence, feature_id, 'feature_markdown');
  const refs_matches = evidence_for_feature(progress.evidence, feature_id, 'feature_official_doc_refs');
  const rationale_matches = evidence_for_feature(progress.evidence, feature_id, 'feature_design_rationale');
  const design_decision = options.root_path
    ? load_design_standards_decision(options.root_path, options)
    : { found: false };
  const rationale_ok = !design_decision.found || rationale_matches.length > 0;
  return markdown_matches.length > 0 && refs_matches.length > 0 && rationale_ok;
}

export function validate_journey_feature_coverage(progress, registry, options = {}) {
  const errors = [];
  const future_state_spec = options.future_state_spec || load_future_state_spec(options.root_path, options);
  if (!future_state_spec) {
    return { valid: true, errors: [], warnings: [] };
  }

  const feature_specs = new Map(
    (future_state_spec.feature_specs || []).map((spec) => [spec.feature_id, spec]),
  );
  const journey_specs = future_state_spec.journey_specs || [];

  for (const journey_spec of journey_specs) {
    const journey_id = journey_spec.journey_id;
    if (!registry?.journeys?.[journey_id]) {
      errors.push(`future-state journey ${journey_id} missing from registry.yaml`);
      continue;
    }

    const { happy_path_steps, alternate_steps } = collect_step_feature_ids(journey_spec);
    const all_steps = [...happy_path_steps, ...alternate_steps];
    const step_level_feature_ids = new Set();

    for (const step of all_steps) {
      if (!step.feature_ids.length) {
        errors.push(`journey ${journey_id} step ${step.step_id} missing feature_ids`);
        continue;
      }
      for (const feature_id of step.feature_ids) {
        step_level_feature_ids.add(feature_id);
        if (!registry_has_feature(registry, feature_id)) {
          errors.push(`journey ${journey_id} step ${step.step_id} references unknown feature ${feature_id}`);
          continue;
        }
        if (!feature_specs.has(feature_id)) {
          errors.push(`journey ${journey_id} step ${step.step_id} references feature ${feature_id} missing from feature_specs`);
          continue;
        }
        const feature_spec = feature_specs.get(feature_id);
        const registry_feature = registry?.features?.[feature_id];
        const registry_journey_ids = new Set([
          feature_spec.journey_id,
          ...(Array.isArray(registry_feature?.journey_ids) ? registry_feature.journey_ids : []),
        ].filter(Boolean));
        if (!registry_journey_ids.has(journey_id)) {
          errors.push(
            `journey ${journey_id} step ${step.step_id} feature ${feature_id} belongs to ${feature_spec.journey_id}`,
          );
        }
        if (progress && !feature_has_required_artifacts(progress, feature_id, options)) {
          const design_decision = options.root_path
            ? load_design_standards_decision(options.root_path, options)
            : { found: false };
          const missing = design_decision.found
            ? 'feature_markdown, feature_official_doc_refs, or feature_design_rationale'
            : 'feature_markdown or feature_official_doc_refs';
          errors.push(
            `journey ${journey_id} step ${step.step_id} feature ${feature_id} missing ${missing} artifacts`,
          );
        }
      }
    }

    const journey_level_feature_ids = new Set(Array.isArray(journey_spec.feature_ids) ? journey_spec.feature_ids : []);
    for (const feature_id of journey_level_feature_ids) {
      if (!step_level_feature_ids.has(feature_id)) {
        errors.push(`journey ${journey_id} feature_ids includes orphan feature ${feature_id} not referenced by any step`);
      }
    }
    for (const feature_id of step_level_feature_ids) {
      if (!journey_level_feature_ids.has(feature_id)) {
        errors.push(`journey ${journey_id} missing feature_ids entry for step-referenced feature ${feature_id}`);
      }
    }
  }

  for (const [feature_id] of Object.entries(registry?.features || {})) {
    let referenced = false;
    for (const journey_spec of journey_specs) {
      const { happy_path_steps, alternate_steps } = collect_step_feature_ids(journey_spec);
      for (const step of [...happy_path_steps, ...alternate_steps]) {
        if (step.feature_ids.includes(feature_id)) referenced = true;
      }
    }
    if (!referenced) {
      errors.push(`registry feature ${feature_id} is not referenced by any journey step`);
    }
  }

  return { valid: errors.length === 0, errors };
}

export function load_future_state_spec_from_repo(root_path) {
  return load_future_state_spec(root_path);
}

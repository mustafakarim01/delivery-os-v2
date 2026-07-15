import fs from 'node:fs';
import path from 'node:path';
import { read_yaml, write_yaml } from '../schema/loader.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { journey_directory_name } from './registry.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';

function parse_acceptance_criteria(journey_spec_path) {
  if (!fs.existsSync(journey_spec_path)) return [];
  const content = fs.readFileSync(journey_spec_path, 'utf8');
  const section = content.split('## Acceptance criteria')[1];
  if (!section) return [];
  return section
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.startsWith('- '))
    .map((line) => line.replace(/^- [^:]+:\s*/, '').trim())
    .filter(Boolean);
}

function build_journey_yaml(spec, acceptance_criteria) {
  const steps = (spec.happy_path || []).map((step, index) => {
    const entry = {
      id: step.step_id || `step-${String(index + 1).padStart(3, '0')}`,
      client_label: String(step.description || '').replace(/\s+/g, ' ').trim(),
      alternatives: [],
    };
    if (index === 0) {
      entry.alternatives = (spec.alternate_paths || []).map((alt) => ({
        condition: String(alt.condition || 'Condition'),
        client_label: String((alt.steps || [])[0]?.description || alt.condition || ''),
      }));
    }
    return entry;
  });

  return {
    id: spec.journey_id,
    title: spec.title,
    actors: [{ label: spec.actor }],
    job_to_be_done: String(spec.goal || '').replace(/\s+/g, ' ').trim(),
    steps,
    success_criteria: acceptance_criteria.length
      ? acceptance_criteria
      : (spec.acceptance_criteria || []).map((item) => String(item)),
    out_of_scope: [],
  };
}

function resolve_future_state_abs(root_path, layout) {
  const split_path = resolve_repo_path(root_path, layout.future_state_spec_rel);
  if (fs.existsSync(split_path)) return split_path;
  const legacy_path = path.join(root_path, 'docs/delivery/future-state/future-state-spec.yaml');
  return fs.existsSync(legacy_path) ? legacy_path : split_path;
}

function resolve_registry_abs(root_path, layout) {
  const split_path = layout.registry_abs();
  if (fs.existsSync(split_path)) return split_path;
  const legacy_path = path.join(root_path, 'docs/delivery/registry.yaml');
  return fs.existsSync(legacy_path) ? legacy_path : split_path;
}

/**
 * @param {string} root_path
 * @param {{ config?: object | null, dry_run?: boolean }} options
 */
export function build_journey_yaml_from_spec(root_path, options = {}) {
  const dry_run = Boolean(options.dry_run);
  const layout = detect_layout_from_disk(root_path, options.config ?? null);
  const future_state_abs = resolve_future_state_abs(root_path, layout);
  const registry_abs = resolve_registry_abs(root_path, layout);

  if (!fs.existsSync(future_state_abs)) {
    return { ok: false, written: 0, errors: [`missing ${future_state_abs}`], journeys: [] };
  }
  if (!fs.existsSync(registry_abs)) {
    return { ok: false, written: 0, errors: [`missing ${registry_abs}`], journeys: [] };
  }

  const future_state = read_yaml(future_state_abs);
  const registry = read_yaml(registry_abs);
  const da_locales = {};
  const report = { ok: true, dry_run, written: 0, errors: [], journeys: [] };

  for (const spec of future_state.journey_specs || []) {
    const journey_id = spec.journey_id;
    const registry_entry = registry.journeys?.[journey_id];
    if (!registry_entry) {
      report.journeys.push({ journey_id, skipped: true, reason: 'missing registry entry' });
      continue;
    }

    const slug = journey_directory_name(journey_id, registry_entry.title);
    const machine_journey_dir = resolve_repo_path(
      root_path,
      layout.journey_machine_dir_rel(journey_id, registry_entry.title),
    );
    const journey_spec_path = path.join(machine_journey_dir, 'journey-spec.md');
    const journey_yaml_path = path.join(machine_journey_dir, 'journey.yaml');
    const acceptance_criteria = parse_acceptance_criteria(journey_spec_path);
    const journey_yaml = build_journey_yaml(spec, acceptance_criteria);

    if (!dry_run) {
      fs.mkdirSync(machine_journey_dir, { recursive: true });
      write_yaml(journey_yaml_path, journey_yaml);
    }
    report.written += 1;
    report.journeys.push({ journey_id, path: journey_yaml_path });

    if (options.write_da_locales !== false) {
      da_locales[journey_id] = build_da_locale_from_spec(spec, acceptance_criteria);
    }
  }

  if (options.write_da_locales !== false) {
    const da_locales_path = path.join(root_path, 'scripts/delivery/da-locales.json');
    if (!dry_run) {
      fs.mkdirSync(path.dirname(da_locales_path), { recursive: true });
      fs.writeFileSync(da_locales_path, `${JSON.stringify(da_locales, null, 2)}\n`, 'utf8');
      report.da_locales_written = Object.keys(da_locales).length;
      report.da_locales_path = da_locales_path;
    }
  }

  return report;
}

function build_da_locale_from_spec(spec, acceptance_criteria) {
  return {
    job_to_be_done: String(spec.goal || '').replace(/\s+/g, ' ').trim(),
    steps: (spec.happy_path || []).map((step) => String(step.description || '').replace(/\s+/g, ' ').trim()),
    alternatives: (spec.alternate_paths || []).map((alt) => {
      const label = String((alt.steps || [])[0]?.description || alt.condition || '');
      return `- **${alt.condition}** — ${label}`;
    }),
    success_criteria: acceptance_criteria.length
      ? acceptance_criteria
      : (spec.acceptance_criteria || []).map((item) => String(item)),
    actors: [{ role: 'deltager i denne rejse' }],
  };
}

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { read_yaml, write_yaml } from '../../../src/lib/schema/loader.mjs';

export function write_minimal_critical_journeys(root_path, journey_id = 'Journey-001') {
  const discovery_dir = path.join(root_path, 'docs/delivery/discovery');
  fs.mkdirSync(discovery_dir, { recursive: true });
  write_yaml(path.join(discovery_dir, 'critical-journeys.yaml'), {
    version: 1,
    artifact_role: 'critical_journeys_catalog',
    phase_id: '01_discovery_current_state',
    critical_journeys: [
      {
        id: 'CJ-001',
        title: 'Primary journey',
        actor: 'User',
        trigger: 'User starts flow',
        business_criticality: 'critical',
        system_ids: ['SYS-001'],
        maps_to_journey_id: journey_id,
      },
    ],
  });
}

export function write_minimal_systems_map(root_path) {
  const discovery_dir = path.join(root_path, 'docs/delivery/discovery');
  fs.mkdirSync(discovery_dir, { recursive: true });
  write_yaml(path.join(discovery_dir, 'existing-systems-map.yaml'), {
    version: 1,
    artifact_role: 'existing_systems_map',
    phase_id: '01_discovery_current_state',
    systems: [
      {
        id: 'SYS-001',
        name: 'Primary system',
        type: 'application',
        status: 'active',
      },
    ],
  });
}

export function write_minimal_future_state_spec(root_path, journey_id = 'Journey-001', feature_id = 'Feature-001') {
  const future_state_dir = path.join(root_path, 'docs/delivery/future-state');
  fs.mkdirSync(future_state_dir, { recursive: true });
  const template_path = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    '../../../packages/templates/docs/delivery/future-state/future-state-spec.yaml',
  );
  if (fs.existsSync(template_path)) {
    fs.copyFileSync(template_path, path.join(future_state_dir, 'future-state-spec.yaml'));
    return;
  }
  write_yaml(path.join(future_state_dir, 'future-state-spec.yaml'), {
    artifact_role: 'future_state_spec',
    phase_id: '03_future_state_journeys_features',
    updated_at: new Date().toISOString(),
    journey_specs: [
      {
        journey_id,
        happy_path: [
          { step_id: 'step-001', feature_ids: [feature_id] },
        ],
        feature_ids: [feature_id],
      },
    ],
    feature_specs: [
      { feature_id, journey_id },
    ],
  });
}

export function write_registry_with_feature(root_path, journey_id = 'Journey-001', feature_id = 'Feature-001') {
  write_yaml(path.join(root_path, 'docs/delivery/registry.yaml'), {
    version: 2,
    journeys: {
      [journey_id]: {
        title: 'Primary journey',
        status: 'in_progress',
        feature_ids: [feature_id],
      },
    },
    features: {
      [feature_id]: {
        title: 'Primary feature',
        status: 'in_progress',
        journey_id,
      },
    },
  });
}

export function write_minimal_standards_snapshot(root_path) {
  const research_dir = path.join(root_path, 'docs/delivery/research');
  fs.mkdirSync(research_dir, { recursive: true });
  const template_path = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    '../../../packages/templates/docs/delivery/research/standards-snapshot.yaml',
  );
  if (fs.existsSync(template_path)) {
    fs.copyFileSync(template_path, path.join(research_dir, 'standards-snapshot.yaml'));
    return;
  }
  write_yaml(path.join(research_dir, 'standards-snapshot.yaml'), {
    artifact_role: 'research_standards_snapshot',
    phase_id: '02_research_and_standards',
    standards: [
      {
        standard_id: 'std-next-routing',
        source_url: 'https://nextjs.org/docs/app/building-your-application/data-fetching',
      },
    ],
  });
}

export function seed_phase_03_governance(root_path) {
  write_minimal_standards_snapshot(root_path);
  write_minimal_systems_map(root_path);
  write_minimal_critical_journeys(root_path);
  write_minimal_future_state_spec(root_path);
  write_registry_with_feature(root_path, 'Journey-001', 'Feature-001');
}

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { detect_layout_from_disk } from '../governance/delivery_layout.mjs';
import { read_yaml, validate_document } from '../schema/loader.mjs';
import { compute_delivery_brief } from './compute_brief.mjs';
import { diagnose_frameio_config } from '../setup/frameio_doctor.mjs';
import { exists } from '../utils/fs.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const interview_domains_path = path.join(package_root, 'packages', 'schemas', 'interview-domains.yaml');

export function load_interview_domains() {
  const domains_doc = read_yaml(interview_domains_path);
  if (!Array.isArray(domains_doc?.domains) || !domains_doc.domains.length) {
    throw new Error(`interview domains source is invalid: ${interview_domains_path}`);
  }
  return domains_doc;
}

export function load_project_brief({
  project_root,
  project_name = null,
  workspace_registry = null,
  interview_domains = null,
  validate_schema = true,
}) {
  const resolved_root = path.resolve(project_root);
  const name = project_name || path.basename(resolved_root);
  const config_path = path.join(resolved_root, 'delivery.config.yaml');
  const config = exists(config_path) ? read_yaml(config_path) : null;
  const layout = detect_layout_from_disk(resolved_root, config);
  const progress_path = layout.progress_abs();
  const registry_path = layout.registry_abs();
  const legacy_map_path = layout.legacy_map_abs();
  const progress = exists(progress_path) ? read_yaml(progress_path) : null;
  const registry = exists(registry_path) ? read_yaml(registry_path) : null;
  const legacy_map = exists(legacy_map_path) ? read_yaml(legacy_map_path) : null;
  const legacy_needs_classification = Boolean(
    legacy_map?.status === 'needs_classification'
    || legacy_map?.status === 'needs_intake'
    || (legacy_map?.sources || []).some((source) => source.classification === 'unknown_status'),
  );
  const domains = interview_domains || load_interview_domains();
  const frameio_doctor = diagnose_frameio_config(resolved_root, config, { project_name: name });
  const brief = compute_delivery_brief({
    project_root: resolved_root,
    progress,
    config,
    registry,
    workspace_registry,
    project_name: name,
    frameio_doctor,
    interview_domains: domains,
    legacy_map_exists: exists(legacy_map_path),
    legacy_needs_classification,
  });

  if (validate_schema) {
    const brief_schema = validate_document('brief.schema.json', brief);
    if (!brief_schema.valid) {
      throw new Error(`brief schema validation failed for ${name}: ${brief_schema.errors.join('; ')}`);
    }
  }

  return brief;
}

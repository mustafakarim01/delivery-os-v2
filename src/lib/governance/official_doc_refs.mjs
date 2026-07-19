import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { fileURLToPath } from 'node:url';
import { validate_document } from '../schema/loader.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

function has_non_empty_string(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function resolve_layout(root_path, options = {}) {
  if (options.layout) return options.layout;
  if (!root_path) return null;
  return detect_layout_from_disk(root_path, options.config);
}

function load_standards_snapshot(root_path, options = {}) {
  if (!root_path) return null;
  const layout = resolve_layout(root_path, options);
  const snapshot_rel = layout?.standards_snapshot_rel || 'docs/delivery/research/standards-snapshot.yaml';
  const snapshot_path = resolve_repo_path(root_path, snapshot_rel);
  if (!fs.existsSync(snapshot_path)) return null;
  try {
    return YAML.parse(fs.readFileSync(snapshot_path, 'utf8'));
  } catch {
    return null;
  }
}

function load_manifest_urls() {
  const manifest_path = path.join(package_root, 'packages/official-docs/MANIFEST.yaml');
  if (!fs.existsSync(manifest_path)) return new Set();
  try {
    const manifest = YAML.parse(fs.readFileSync(manifest_path, 'utf8'));
    const urls = new Set();
    for (const tier of Object.values(manifest?.tiers || {})) {
      for (const entry of tier?.sources || []) {
        if (has_non_empty_string(entry?.url)) urls.add(entry.url.trim());
      }
    }
    return urls;
  } catch {
    return new Set();
  }
}

function standards_authority_map(standards_snapshot) {
  const authority = new Map();
  for (const standard of standards_snapshot?.standards || []) {
    const standard_id = standard?.standard_id || standard?.id;
    if (!has_non_empty_string(standard_id)) continue;
    authority.set(standard_id, { ...standard, standard_id });
  }
  return authority;
}

const DOCS_ROOT_URL_PATTERNS = [
  /^https:\/\/laravel\.com\/docs\/\d+\.x\/?$/i,
  /^https:\/\/laravel\.com\/docs\/?$/i,
];

export function is_docs_root_only_url(source_url) {
  if (!has_non_empty_string(source_url)) return false;
  const normalized = source_url.trim();
  return DOCS_ROOT_URL_PATTERNS.some((pattern) => pattern.test(normalized));
}

function ref_url_matches_standard(ref_url, standard_url) {
  if (ref_url === standard_url) return true;
  if (ref_url.startsWith(`${standard_url}#`)) return true;
  if (ref_url.startsWith(`${standard_url}/`)) return true;
  return false;
}

function ref_matches_authority(ref, standards_authority, manifest_urls) {
  if (!ref || typeof ref !== 'object') return false;
  if (!has_non_empty_string(ref.source_url)) return false;
  if (!has_non_empty_string(ref.standard_id)) return false;
  if (!has_non_empty_string(ref.implementation_rule)) return false;

  const standard = standards_authority.get(ref.standard_id);
    if (standard) {
    if (ref_url_matches_standard(ref.source_url, standard.source_url)) return true;
    if (has_non_empty_string(ref.toolkit_cache_path)
      && ref.toolkit_cache_path.startsWith('packages/official-docs/sources/')
      && fs.existsSync(path.join(package_root, ref.toolkit_cache_path))) {
      return true;
    }
  }
  if (manifest_urls.has(ref.source_url)) return true;
  if (has_non_empty_string(ref.toolkit_cache_path)
    && ref.toolkit_cache_path.startsWith('packages/official-docs/sources/')
    && fs.existsSync(path.join(package_root, ref.toolkit_cache_path))) {
    return true;
  }
  return false;
}

function validate_ref_list(refs, label, standards_authority, manifest_urls, errors, options = {}) {
  if (!Array.isArray(refs) || !refs.length) {
    errors.push(`${label} missing official_doc_refs`);
    return;
  }
  const reject_docs_root = Boolean(options.reject_docs_root);
  for (const [index, ref] of refs.entries()) {
    const schema_result = validate_document('official-doc-ref.schema.json', ref);
    if (!schema_result.valid) {
      errors.push(`${label} official_doc_refs[${index}] failed schema: ${schema_result.errors[0]}`);
      continue;
    }
    if (reject_docs_root && is_docs_root_only_url(ref.source_url)) {
      errors.push(
        `${label} official_doc_refs[${index}] uses a docs-root URL; cite a specific documentation section instead`,
      );
    }
    if (!ref_matches_authority(ref, standards_authority, manifest_urls)) {
      errors.push(
        `${label} official_doc_refs[${index}] source_url/standard_id not found in standards-snapshot or toolkit MANIFEST`,
      );
    }
    if (has_non_empty_string(ref.toolkit_cache_path)
      && ref.toolkit_cache_path.startsWith('packages/official-docs/sources/')
      && !fs.existsSync(path.join(package_root, ref.toolkit_cache_path))) {
      errors.push(
        `${label} official_doc_refs[${index}] toolkit_cache_path missing on disk: ${ref.toolkit_cache_path}`,
      );
    }
  }
}

function load_future_state_spec(root_path, options = {}) {
  if (!root_path) return null;
  const layout = resolve_layout(root_path, options);
  const spec_rel = layout?.future_state_spec_rel || 'docs/delivery/future-state/future-state-spec.yaml';
  const spec_path = resolve_repo_path(root_path, spec_rel);
  if (!fs.existsSync(spec_path)) return null;
  try {
    return YAML.parse(fs.readFileSync(spec_path, 'utf8'));
  } catch {
    return null;
  }
}

function load_implementation_trace(root_path, options = {}) {
  if (!root_path) return null;
  const layout = resolve_layout(root_path, options);
  const trace_rel = layout?.implementation_trace_rel || 'docs/delivery/implementation/implementation-trace.yaml';
  const trace_path = resolve_repo_path(root_path, trace_rel);
  if (!fs.existsSync(trace_path)) return null;
  try {
    return YAML.parse(fs.readFileSync(trace_path, 'utf8'));
  } catch {
    return null;
  }
}

export function validate_official_doc_refs(progress, registry, options = {}) {
  const errors = [];
  const root_path = options.root_path || null;
  const config = options.config || {};
  const official_docs_required = config?.standards?.official_docs_required !== false;

  if (!official_docs_required) {
    return { valid: true, errors: [] };
  }

  const standards_snapshot = options.standards_snapshot || load_standards_snapshot(root_path, options);
  const standards_authority = standards_authority_map(standards_snapshot);
  const manifest_urls = load_manifest_urls();
  const future_state_spec = options.future_state_spec || load_future_state_spec(root_path, options);

  if (future_state_spec) {
    for (const journey_spec of future_state_spec.journey_specs || []) {
      validate_ref_list(
        journey_spec.official_doc_refs,
        `journey ${journey_spec.journey_id}`,
        standards_authority,
        manifest_urls,
        errors,
      );
    }
    for (const feature_spec of future_state_spec.feature_specs || []) {
      validate_ref_list(
        feature_spec.official_doc_refs,
        `feature ${feature_spec.feature_id}`,
        standards_authority,
        manifest_urls,
        errors,
        { reject_docs_root: true },
      );
    }
  }

  if (root_path && registry?.features) {
    const layout = resolve_layout(root_path, options);
    for (const [feature_id, feature_meta] of Object.entries(registry.features)) {
      const refs_rel = layout?.feature_official_doc_refs_rel
        ? layout.feature_official_doc_refs_rel(feature_id, feature_meta?.title)
        : `docs/delivery/features/${feature_id}/internal/official-doc-refs.yaml`;
      const refs_path = resolve_repo_path(root_path, refs_rel);
      if (!fs.existsSync(refs_path)) {
        const evidence_refs = (progress?.evidence || []).filter(
          (record) => record.scope?.feature_id === feature_id
            && record.type === 'feature_official_doc_refs',
        );
        if (evidence_refs.length) {
          errors.push(`feature ${feature_id} official-doc-refs evidence registered but file missing at ${refs_rel}`);
        }
        continue;
      }
      let refs_doc;
      try {
        refs_doc = YAML.parse(fs.readFileSync(refs_path, 'utf8'));
      } catch {
        errors.push(`feature ${feature_id} official-doc-refs.yaml is invalid YAML`);
        continue;
      }
      const schema_result = validate_document('delivery-feature-official-doc-refs.schema.json', refs_doc);
      if (!schema_result.valid) {
        errors.push(...schema_result.errors.map((error) => `feature ${feature_id} official-doc-refs: ${error}`));
      }
      validate_ref_list(
        refs_doc?.official_doc_refs,
        `feature artifact ${feature_id}`,
        standards_authority,
        manifest_urls,
        errors,
        { reject_docs_root: true },
      );
    }
  }

  const implementation_trace = options.implementation_trace || load_implementation_trace(root_path, options);
  if (implementation_trace?.trace_rows?.length) {
    for (const [index, row] of implementation_trace.trace_rows.entries()) {
      validate_ref_list(
        row.official_doc_refs,
        `implementation trace row ${index + 1} (${row.feature_id || 'unknown'})`,
        standards_authority,
        manifest_urls,
        errors,
      );
    }
  }

  return { valid: errors.length === 0, errors };
}

export function build_authority_index(root_path) {
  return {
    standards_authority: standards_authority_map(load_standards_snapshot(root_path)),
    manifest_urls: load_manifest_urls(),
  };
}

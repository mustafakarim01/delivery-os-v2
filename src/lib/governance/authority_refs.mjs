import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validate_document } from '../schema/loader.mjs';
import { is_docs_root_only_url } from './official_doc_refs.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

const PROHIBITED_PRIMARY_AUTHORITY_PATTERNS = [
  /^ai:/i,
  /^repository:/i,
  /^observed_code:/i,
  /^prior_delivery_artifact:/i,
];

const CATEGORY_AUTHORITY_ALLOWLIST = {
  business_rule: new Set(['confirmed_stakeholder', 'product_owner_judgment', 'internal_policy', 'industry_standard']),
  architecture: new Set(['vendor_documentation', 'industry_standard', 'product_owner_judgment', 'internal_policy', 'confirmed_stakeholder']),
  dependency: new Set(['vendor_documentation', 'product_owner_judgment', 'internal_policy']),
  data_security_privacy: new Set(['industry_standard', 'vendor_documentation', 'confirmed_stakeholder', 'product_owner_judgment', 'internal_policy']),
  integration: new Set(['vendor_documentation', 'confirmed_stakeholder', 'product_owner_judgment', 'internal_policy']),
  accessibility: new Set(['industry_standard', 'vendor_documentation', 'internal_policy']),
  visual_foundation: new Set(['brand_authority', 'industry_standard', 'product_owner_judgment', 'internal_policy', 'user_research']),
  ui_pattern: new Set(['vendor_documentation', 'brand_authority', 'user_research', 'industry_standard', 'product_owner_judgment']),
  deliberate_deviation: new Set(['product_owner_judgment', 'confirmed_stakeholder', 'internal_policy']),
};

function has_non_empty_string(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

import YAML from 'yaml';

function load_manifest_urls_sync() {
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
    const authority_id = standard?.standard_id || standard?.id;
    if (!has_non_empty_string(authority_id)) continue;
    authority.set(authority_id, { ...standard, authority_id });
  }
  return authority;
}

function ref_url_matches_standard(ref_url, standard_url) {
  if (ref_url === standard_url) return true;
  if (ref_url.startsWith(`${standard_url}#`)) return true;
  if (ref_url.startsWith(`${standard_url}/`)) return true;
  return false;
}

function toolkit_cache_exists(toolkit_cache_path) {
  if (!has_non_empty_string(toolkit_cache_path)) return false;
  if (!toolkit_cache_path.startsWith('packages/official-docs/sources/')) return false;
  const absolute_path = path.join(package_root, toolkit_cache_path);
  return fs.existsSync(absolute_path);
}

function is_prohibited_primary_authority(source_url) {
  if (!has_non_empty_string(source_url)) return false;
  return PROHIBITED_PRIMARY_AUTHORITY_PATTERNS.some((pattern) => pattern.test(source_url.trim()));
}

export function validate_authority_ref(ref, context = {}) {
  const errors = [];
  const label = context.label || 'authority_ref';

  const schema_result = validate_document('authority-ref.schema.json', ref);
  if (!schema_result.valid) {
    errors.push(`${label} failed schema: ${schema_result.errors[0]}`);
    return { valid: false, errors };
  }

  if (is_prohibited_primary_authority(ref.source_url)) {
    errors.push(`${label} uses prohibited primary authority source ${ref.source_url}`);
  }

  const category = context.category;
  if (category && CATEGORY_AUTHORITY_ALLOWLIST[category]) {
    if (!CATEGORY_AUTHORITY_ALLOWLIST[category].has(ref.authority_type)) {
      errors.push(
        `${label} authority_type ${ref.authority_type} is not allowed for decision category ${category}`,
      );
    }
  }

  const standards_authority = context.standards_authority || new Map();
  const manifest_urls = context.manifest_urls || load_manifest_urls_sync();
  const interview_ids = context.interview_ids || new Set();

  if (['vendor_documentation', 'industry_standard', 'internal_policy'].includes(ref.authority_type)) {
    if (is_docs_root_only_url(ref.source_url)) {
      errors.push(`${label} uses a docs-root URL; cite a specific documentation section instead`);
    }
    const standard = standards_authority.get(ref.authority_id);
    let url_matches = false;
    if (standard && ref_url_matches_standard(ref.source_url, standard.source_url)) {
      url_matches = true;
    }
    if (ref.authority_type === 'internal_policy' && standard && ref.source_url === standard.source_url) {
      url_matches = true;
    }
    if (manifest_urls.has(ref.source_url)) {
      url_matches = true;
    }
    if (!url_matches) {
      errors.push(
        `${label} source_url/authority_id not found in standards-snapshot or toolkit MANIFEST`,
      );
    }
    if (has_non_empty_string(ref.toolkit_cache_path)) {
      if (!toolkit_cache_exists(ref.toolkit_cache_path)) {
        errors.push(`${label} toolkit_cache_path missing on disk: ${ref.toolkit_cache_path}`);
      }
    } else if (['vendor_documentation', 'industry_standard'].includes(ref.authority_type)) {
      errors.push(`${label} requires toolkit_cache_path for ${ref.authority_type}`);
    }
  }

  if (ref.authority_type === 'confirmed_stakeholder' || ref.authority_type === 'product_owner_judgment') {
    if (!has_non_empty_string(ref.interview_ref)) {
      errors.push(`${label} requires interview_ref for ${ref.authority_type}`);
    } else if (interview_ids.size && !interview_ids.has(ref.interview_ref)) {
      errors.push(`${label} interview_ref ${ref.interview_ref} not found in progress interview`);
    }
  }

  if (ref.authority_type === 'brand_authority') {
    const standard = standards_authority.get(ref.authority_id);
    if (!standard && !ref.source_url.startsWith('docs/delivery/')) {
      errors.push(`${label} brand_authority must reference project brand authority or standards-snapshot entry`);
    }
  }

  return { valid: errors.length === 0, errors };
}

export function validate_authority_ref_list(refs, label, context = {}) {
  const errors = [];
  if (!Array.isArray(refs) || !refs.length) {
    errors.push(`${label} missing authority_refs`);
    return errors;
  }
  for (const [index, ref] of refs.entries()) {
    const result = validate_authority_ref(ref, {
      ...context,
      label: `${label} authority_refs[${index}]`,
    });
    if (!result.valid) errors.push(...result.errors);
  }
  return errors;
}

export function build_authority_validation_context(root_path, options = {}) {
  const standards_snapshot = options.standards_snapshot || null;
  const progress = options.progress || null;
  const interview_ids = new Set((progress?.interview?.questions || []).map((q) => q.id));
  return {
    standards_authority: standards_authority_map(standards_snapshot),
    manifest_urls: load_manifest_urls_sync(),
    interview_ids,
  };
}

export function official_doc_ref_to_authority_ref(official_doc_ref) {
  const source_type_map = {
    official_docs: 'vendor_documentation',
    industry_standard: 'industry_standard',
    internal_policy: 'internal_policy',
  };
  return {
    authority_type: source_type_map[official_doc_ref.source_type] || official_doc_ref.source_type,
    authority_id: official_doc_ref.standard_id,
    source_url: official_doc_ref.source_url,
    toolkit_cache_path: official_doc_ref.toolkit_cache_path,
    retrieved_on: official_doc_ref.retrieved_on,
    topic: official_doc_ref.topic,
    supported_claim: official_doc_ref.implementation_rule,
  };
}

export { standards_authority_map, toolkit_cache_exists, CATEGORY_AUTHORITY_ALLOWLIST };

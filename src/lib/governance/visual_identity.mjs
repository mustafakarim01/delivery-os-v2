import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { validate_document } from '../schema/loader.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { load_design_standards_decision } from './design_standards.mjs';

export function visual_identity_spec_rel(layout) {
  if (layout?.is_split) {
    return 'docs/delivery/machine/research/visual-identity-spec.yaml';
  }
  return 'docs/delivery/research/visual-identity-spec.yaml';
}

export function design_tokens_rel(layout) {
  if (layout?.is_split) {
    return 'docs/delivery/machine/research/design-tokens.json';
  }
  return 'docs/delivery/research/design-tokens.json';
}

export function role_registry_rel(layout) {
  if (layout?.is_split) {
    return 'docs/delivery/machine/research/role-registry.yaml';
  }
  return 'docs/delivery/research/role-registry.yaml';
}

function read_yaml_file(absolute_path) {
  if (!fs.existsSync(absolute_path)) return null;
  try {
    return YAML.parse(fs.readFileSync(absolute_path, 'utf8'));
  } catch {
    return null;
  }
}

export function load_visual_identity_spec(root_path, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const spec_rel = visual_identity_spec_rel(layout);
  const absolute_path = resolve_repo_path(root_path, spec_rel);
  if (!fs.existsSync(absolute_path)) {
    return { ok: true, found: false, document: null, absolute_path };
  }

  let document;
  try {
    document = YAML.parse(fs.readFileSync(absolute_path, 'utf8'));
  } catch (error) {
    return { ok: false, found: true, error: `failed to parse ${spec_rel}: ${error.message}` };
  }

  const schema_result = validate_document('delivery-visual-identity-spec.schema.json', document);
  if (!schema_result.valid) {
    return {
      ok: false,
      found: true,
      error: `${spec_rel} failed schema: ${schema_result.errors[0]}`,
    };
  }

  return { ok: true, found: true, document, absolute_path };
}

export function load_role_registry(root_path, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const registry_rel = role_registry_rel(layout);
  const absolute_path = resolve_repo_path(root_path, registry_rel);
  if (!fs.existsSync(absolute_path)) {
    return { ok: true, found: false, document: null, absolute_path };
  }

  let document;
  try {
    document = YAML.parse(fs.readFileSync(absolute_path, 'utf8'));
  } catch (error) {
    return { ok: false, found: true, error: `failed to parse ${registry_rel}: ${error.message}` };
  }

  const schema_result = validate_document('delivery-role-registry.schema.json', document);
  if (!schema_result.valid) {
    return {
      ok: false,
      found: true,
      error: `${registry_rel} failed schema: ${schema_result.errors[0]}`,
    };
  }

  return { ok: true, found: true, document, absolute_path };
}

function role_ids_from_registry(role_registry_doc) {
  return new Set((role_registry_doc?.roles || []).map((role) => role.role_id));
}

export function validate_visual_identity_spec(root_path, options = {}) {
  const errors = [];
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const decision = load_design_standards_decision(root_path, { layout, config: options.config });
  if (!decision.found) {
    return { valid: true, errors: [], required: false };
  }

  const spec_result = load_visual_identity_spec(root_path, { layout, config: options.config });
  if (!spec_result.ok) {
    errors.push(spec_result.error);
    return { valid: false, errors, required: true };
  }
  if (!spec_result.found) {
    errors.push(`missing required ${visual_identity_spec_rel(layout)} when design-standards-decision exists`);
    return { valid: false, errors, required: true };
  }

  const tokens_rel = spec_result.document.design_tokens_path || design_tokens_rel(layout);
  const tokens_abs = resolve_repo_path(root_path, tokens_rel);
  if (!fs.existsSync(tokens_abs)) {
    errors.push(`visual identity design tokens file missing: ${tokens_rel}`);
  } else {
    try {
      JSON.parse(fs.readFileSync(tokens_abs, 'utf8'));
    } catch (error) {
      errors.push(`visual identity design tokens invalid JSON at ${tokens_rel}: ${error.message}`);
    }
  }

  const role_registry_result = load_role_registry(root_path, { layout, config: options.config });
  if (!role_registry_result.ok) {
    errors.push(role_registry_result.error);
  } else if (!role_registry_result.found) {
    errors.push(`missing required ${role_registry_rel(layout)} when design-standards-decision exists`);
  }

  return { valid: errors.length === 0, errors, required: true, role_ids: role_ids_from_registry(role_registry_result.document) };
}

export function visual_identity_summary_da(root_path, options = {}) {
  const spec_result = load_visual_identity_spec(root_path, options);
  if (!spec_result.found || !spec_result.document) return null;
  return spec_result.document.summary_da || spec_result.document.summary_en || null;
}

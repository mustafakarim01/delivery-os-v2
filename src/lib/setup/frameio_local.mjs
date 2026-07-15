import fs from 'node:fs';
import path from 'node:path';

export const FRAMEIO_SHARED_ACCOUNT_ID = '3ee35dcc-5372-4c23-ab1c-06b7a6fb4095';
export const FRAMEIO_SHARED_PROJECT_ID = '4cd475c0-dd06-448c-b3d2-1bb73c559e88';
export const PROGRAMMERING_FOLDER_NAME = '5. Programmering';
export const PROGRAMMERING_FOLDER_ALIASES = new Set([
  PROGRAMMERING_FOLDER_NAME,
  'Programmering',
]);

export function is_valid_programmering_folder_name(name) {
  return PROGRAMMERING_FOLDER_ALIASES.has(name);
}

/** a-round shared Frame.io workspace root folder (not a client subfolder). */
export const FRAMEIO_SHARED_PROJECT_ROOT_FOLDER_ID = '5cb285fa-9fa1-4da1-b8da-49d258e11cb8';

export const CLIENT_FACING_PHASE_IDS = [
  '07_prototype_visual_ux_review',
  '08_prototype_approval',
  '12_production_visual_ux_review',
  '13_client_handoff',
];

/** @deprecated Use delivery-os frameio interview instead of hardcoded parent folders. */
export const KNOWN_PARENT_FOLDERS = {
  'app.a-brain': '7a5c6e31-2179-4cf4-b8b4-25a746b4e6fd',
  'app.byenshvidevareservice': '8d1e57c1-f114-439e-9635-717a81020880',
  'app.gasmanden': '63235462-e623-4362-81df-325a34dd4538',
};

export const DEFAULT_ENABLE_REPOS = [
  'app.a-brain',
  'app.byenshvidevareservice',
  'app.gasmanden',
  'app.virello',
  'app.brammersfestmad',
  'app.nordsjaellands-plaenepleje',
  'nova.skat-raad',
];

export const DEFAULT_EXCLUDE_REPOS = ['app.forenica'];

export function default_frameio_adapter_block({ enabled = true } = {}) {
  return {
    enabled,
    account_id: FRAMEIO_SHARED_ACCOUNT_ID,
    project_id: FRAMEIO_SHARED_PROJECT_ID,
    review_link_policy: 'required_for_client_phases',
    required_for_client_phases: true,
  };
}

export function disabled_frameio_adapter_block() {
  return {
    enabled: false,
    account_id: 'replace-me',
    project_id: 'replace-me',
    review_link_policy: 'required_for_client_phases',
    required_for_client_phases: true,
  };
}

export function read_frameio_local_cache(project_root) {
  const cache_path = path.join(project_root, '.frameio-upload.local.json');
  if (!fs.existsSync(cache_path)) return { cache_path, cache: {} };
  return { cache_path, cache: JSON.parse(fs.readFileSync(cache_path, 'utf8')) };
}

export function write_frameio_local_cache(project_root, cache) {
  const cache_path = path.join(project_root, '.frameio-upload.local.json');
  fs.writeFileSync(cache_path, `${JSON.stringify(cache, null, 2)}\n`);
  return cache_path;
}

export function normalize_folder_hierarchy(folder_hierarchy = {}) {
  const application_folder_id = folder_hierarchy.application_folder_id
    ?? folder_hierarchy.project_folder_id
    ?? null;
  const application_folder_name = folder_hierarchy.application_folder_name
    ?? folder_hierarchy.project_folder_name
    ?? null;

  return {
    ...folder_hierarchy,
    application_folder_id,
    application_folder_name,
    project_folder_id: application_folder_id,
    project_folder_name: application_folder_name,
  };
}

export function format_hierarchy_path(folder_hierarchy = {}) {
  const hierarchy = normalize_folder_hierarchy(folder_hierarchy);
  const parts = [
    hierarchy.client_folder_name,
    hierarchy.programmering_folder_name,
    hierarchy.application_folder_name,
  ].filter(Boolean);
  return parts.join(' / ');
}

export function is_frameio_interview_complete(cache = {}) {
  const hierarchy = normalize_folder_hierarchy(cache.folder_hierarchy || {});
  return Boolean(
    cache.interview_confirmed_at
    && hierarchy.client_folder_id
    && hierarchy.client_folder_name
    && hierarchy.programmering_folder_id
    && is_valid_programmering_folder_name(hierarchy.programmering_folder_name)
    && hierarchy.application_folder_id
    && hierarchy.application_folder_name
    && cache.upload_folder_id
    && cache.parent_folder_id
    && cache.upload_folder_id === cache.parent_folder_id
    && cache.upload_folder_id === hierarchy.application_folder_id,
  );
}

export function write_frameio_interview_cache(project_root, {
  account_id = FRAMEIO_SHARED_ACCOUNT_ID,
  project_id = FRAMEIO_SHARED_PROJECT_ID,
  project_label = null,
  hierarchy,
  actor = 'product_owner',
  is_production = false,
}) {
  const { cache_path, cache } = read_frameio_local_cache(project_root);
  const normalized_hierarchy = normalize_folder_hierarchy(hierarchy);
  const updated = {
    ...cache,
    account_id,
    project_id,
    project_label: project_label ?? cache.project_label ?? path.basename(project_root),
    is_production: cache.is_production ?? is_production,
    folder_hierarchy: normalized_hierarchy,
    parent_folder_id: normalized_hierarchy.application_folder_id,
    upload_folder_id: normalized_hierarchy.application_folder_id,
    interview_confirmed_at: new Date().toISOString(),
    interview_confirmed_by: actor,
  };
  write_frameio_local_cache(project_root, updated);
  return { cache_path, cache: updated };
}

export function resolve_parent_folder_id(project_name, cache = {}, explicit_parent_folder_id = null) {
  if (explicit_parent_folder_id) {
    return explicit_parent_folder_id;
  }
  if (cache.upload_folder_id) {
    return cache.upload_folder_id;
  }
  if (cache.parent_folder_id) {
    return cache.parent_folder_id;
  }
  if (cache.folder_id) {
    return cache.folder_id;
  }
  return null;
}

export function seed_frameio_local_cache(project_root, project_name, {
  parent_folder_id = null,
} = {}) {
  const { cache_path, cache } = read_frameio_local_cache(project_root);
  const resolved_parent_folder_id = resolve_parent_folder_id(project_name, cache, parent_folder_id);
  const updated = {
    account_id: cache.account_id ?? FRAMEIO_SHARED_ACCOUNT_ID,
    project_id: cache.project_id ?? FRAMEIO_SHARED_PROJECT_ID,
    parent_folder_id: resolved_parent_folder_id,
    upload_folder_id: cache.upload_folder_id ?? resolved_parent_folder_id,
    project_label: cache.project_label ?? project_name,
    is_production: cache.is_production ?? false,
    ...(cache.folder_hierarchy ? { folder_hierarchy: cache.folder_hierarchy } : {}),
    ...(cache.interview_confirmed_at ? { interview_confirmed_at: cache.interview_confirmed_at } : {}),
    ...(cache.interview_confirmed_by ? { interview_confirmed_by: cache.interview_confirmed_by } : {}),
  };
  write_frameio_local_cache(project_root, updated);
  return {
    cache_path,
    cache: updated,
    needs_interview: !is_frameio_interview_complete(updated),
    needs_parent_folder: !is_frameio_interview_complete(updated),
  };
}

export function validate_frameio_local_cache(project_root, { frameio_enabled = true } = {}) {
  if (!frameio_enabled) return { valid: true, errors: [] };

  const { cache } = read_frameio_local_cache(project_root);
  const errors = [];
  const hierarchy = normalize_folder_hierarchy(cache.folder_hierarchy || {});

  if (!is_frameio_interview_complete(cache)) {
    errors.push(
      'Frame.io is enabled but .frameio-upload.local.json is missing a confirmed folder hierarchy; run delivery-os frameio interview',
    );
    return { valid: false, errors };
  }

  if (!cache.parent_folder_id) {
    errors.push('Frame.io is enabled but .frameio-upload.local.json is missing parent_folder_id');
  }

  if (!cache.upload_folder_id) {
    errors.push('Frame.io is enabled but .frameio-upload.local.json is missing upload_folder_id');
  }

  if (cache.upload_folder_id !== cache.parent_folder_id) {
    errors.push('upload_folder_id must equal parent_folder_id in .frameio-upload.local.json');
  }

  if (cache.upload_folder_id !== hierarchy.application_folder_id) {
    errors.push('upload_folder_id must match folder_hierarchy.application_folder_id');
  }

  if (hierarchy.programmering_folder_name && !is_valid_programmering_folder_name(hierarchy.programmering_folder_name)) {
    errors.push(`folder_hierarchy.programmering_folder_name must be one of: ${[...PROGRAMMERING_FOLDER_ALIASES].join(', ')}`);
  }

  if (cache.parent_folder_id === FRAMEIO_SHARED_PROJECT_ROOT_FOLDER_ID) {
    errors.push(
      'parent_folder_id points at the a-round project root folder; run delivery-os frameio interview to pick a client hierarchy',
    );
  }

  return { valid: errors.length === 0, errors };
}

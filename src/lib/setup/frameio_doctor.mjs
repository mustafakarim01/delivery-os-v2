import fs from 'node:fs';
import path from 'node:path';
import {
  FRAMEIO_SHARED_PROJECT_ID,
  FRAMEIO_SHARED_PROJECT_ROOT_FOLDER_ID,
  PROGRAMMERING_FOLDER_NAME,
  PROGRAMMERING_FOLDER_ALIASES,
  is_valid_programmering_folder_name,
  format_hierarchy_path,
  is_frameio_interview_complete,
  read_frameio_local_cache,
} from './frameio_local.mjs';

export { FRAMEIO_SHARED_PROJECT_ROOT_FOLDER_ID } from './frameio_local.mjs';

function resolve_project_name(project_root, project_name = null) {
  if (project_name) {
    return project_name;
  }

  return path.basename(project_root);
}

function normalize_project_label(label) {
  if (!label) {
    return null;
  }

  return label.replace(/^app\./, '').replace(/\./g, '-');
}

export function diagnose_frameio_config(project_root, config = null, {
  project_name = null,
} = {}) {
  const config_path = path.join(project_root, 'delivery.config.yaml');
  const errors = [];
  const warnings = [];
  const details = {
    config_path,
    cache_path: path.join(project_root, '.frameio-upload.local.json'),
  };

  if (!config) {
    if (!fs.existsSync(config_path)) {
      return {
        valid: true,
        skipped: true,
        reason: 'delivery.config.yaml missing',
        errors,
        warnings,
        details,
      };
    }
  }

  const frameio = config?.adapters?.frameio;
  if (!frameio?.enabled) {
    return {
      valid: true,
      skipped: true,
      reason: 'Frame.io adapter disabled',
      errors,
      warnings,
      details,
    };
  }

  const { cache_path, cache } = read_frameio_local_cache(project_root);
  const hierarchy = cache.folder_hierarchy || {};
  details.cache_path = cache_path;
  details.config_account_id = frameio.account_id || null;
  details.config_project_id = frameio.project_id || null;
  details.cache_account_id = cache.account_id || null;
  details.cache_parent_folder_id = cache.parent_folder_id || cache.folder_id || null;
  details.cache_upload_folder_id = cache.upload_folder_id || null;
  details.cache_project_label = cache.project_label || null;
  details.cache_project_view_id = cache.project_view_id || null;
  details.cache_project_id = cache.project_id || null;
  details.interview_confirmed_at = cache.interview_confirmed_at || null;
  details.interview_confirmed_by = cache.interview_confirmed_by || null;
  details.folder_hierarchy = hierarchy;
  details.hierarchy_path = format_hierarchy_path(hierarchy) || null;

  const resolved_project_name = resolve_project_name(project_root, project_name);

  if (!is_frameio_interview_complete(cache)) {
    errors.push(
      'Frame.io location interview is incomplete; run delivery-os frameio interview to confirm Client name / 5. Programmering / application name hierarchy',
    );
  }

  if (!details.cache_parent_folder_id) {
    errors.push('Frame.io enabled but .frameio-upload.local.json is missing parent_folder_id');
  }

  if (details.cache_parent_folder_id === FRAMEIO_SHARED_PROJECT_ROOT_FOLDER_ID) {
    errors.push(
      'parent_folder_id points at the a-round project root folder; set the client subfolder hierarchy via delivery-os frameio interview',
    );
  }

  if (cache.upload_folder_id && cache.parent_folder_id && cache.upload_folder_id !== cache.parent_folder_id) {
    errors.push('upload_folder_id must equal parent_folder_id in .frameio-upload.local.json');
  }

  if (hierarchy.programmering_folder_name && !is_valid_programmering_folder_name(hierarchy.programmering_folder_name)) {
    errors.push(`programmering folder must be named "${PROGRAMMERING_FOLDER_NAME}" or "Programmering"`);
  }

  if (cache.project_label && cache.project_label !== resolved_project_name) {
    const normalized_label = normalize_project_label(cache.project_label);
    const normalized_repo = normalize_project_label(resolved_project_name);
    if (normalized_label !== normalized_repo && cache.project_label !== resolved_project_name) {
      warnings.push(
        `project_label drift: cache=${cache.project_label}, repo=${resolved_project_name}`,
      );
    }
  }

  if (details.config_project_id
    && details.config_project_id !== FRAMEIO_SHARED_PROJECT_ID
    && details.cache_parent_folder_id === FRAMEIO_SHARED_PROJECT_ROOT_FOLDER_ID) {
    warnings.push(
      `delivery.config.yaml project_id=${details.config_project_id} is not the shared a-round project; confirm folder hierarchy via delivery-os frameio interview`,
    );
  }

  if (details.config_account_id && details.cache_account_id
    && details.config_account_id !== details.cache_account_id) {
    warnings.push(
      `account_id drift: delivery.config.yaml=${details.config_account_id}, .frameio-upload.local.json=${details.cache_account_id}`,
    );
  }

  if (details.config_project_id && details.cache_project_view_id
    && details.config_project_id !== details.cache_project_view_id) {
    errors.push(
      `project_id drift: delivery.config.yaml project_id=${details.config_project_id} does not match .frameio-upload.local.json project_view_id=${details.cache_project_view_id}`,
    );
  }

  if (details.config_project_id && details.cache_project_id
    && details.config_project_id !== details.cache_project_id
    && details.cache_project_id !== details.cache_project_view_id) {
    warnings.push(
      `project_id mismatch between config and cache project_id=${details.cache_project_id}`,
    );
  }

  return {
    valid: errors.length === 0,
    skipped: false,
    errors,
    warnings,
    details,
  };
}

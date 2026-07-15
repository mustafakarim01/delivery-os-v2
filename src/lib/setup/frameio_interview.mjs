import fs from 'node:fs';
import path from 'node:path';
import {
  create_folder,
  ensure_folder_path,
  fetch_folder,
  fetch_project,
  find_child_folder_by_name,
  get_frameio_access_token,
  list_folder_children,
  suggest_client_folder,
} from '../frameio/folders.mjs';
import { read_yaml } from '../schema/loader.mjs';
import { exists } from '../utils/fs.mjs';
import {
  FRAMEIO_SHARED_ACCOUNT_ID,
  FRAMEIO_SHARED_PROJECT_ID,
  PROGRAMMERING_FOLDER_NAME,
  format_hierarchy_path,
  is_frameio_interview_complete,
  read_frameio_local_cache,
  write_frameio_interview_cache,
} from './frameio_local.mjs';
import { prompt_text, prompt_yes_no } from './prompt.mjs';

function read_config_project_name(project_root) {
  const config_path = path.join(project_root, 'delivery.config.yaml');
  if (exists(config_path)) {
    const config = read_yaml(config_path);
    if (config?.project?.name) {
      return config.project.name;
    }
  }
  return null;
}

export function resolve_default_client_name({ repo_name, project_name = null }) {
  if (project_name && !/^app\.|^nova\./.test(project_name)) {
    return project_name;
  }

  return repo_name.replace(/^(app|nova)\./, '');
}

export function resolve_default_application_name({ repo_name }) {
  return repo_name;
}

async function prompt_client_name_selection(folders, {
  repo_name,
  client_name,
}) {
  const suggested = suggest_client_folder(folders, { client_name, repo_name });

  console.log('\nClient names in the shared a-round Frame.io project:\n');
  folders.forEach((folder, index) => {
    const marker = suggested?.id === folder.id ? ' (suggested)' : '';
    console.log(`  ${index + 1}. ${folder.name}${marker}`);
  });
  console.log(`  ${folders.length + 1}. Create new client folder`);

  if (suggested) {
    const use_suggested = await prompt_yes_no(
      `Use suggested client "${suggested.name}"?`,
      { default_value: true },
    );
    if (use_suggested) {
      return { folder: suggested, created: false };
    }
  }

  const choice = await prompt_text(
    `Select client [1-${folders.length + 1}]`,
    { default_value: suggested ? String(folders.findIndex((folder) => folder.id === suggested.id) + 1) : '1' },
  );
  const choice_index = Number.parseInt(choice, 10);

  if (Number.isFinite(choice_index) && choice_index >= 1 && choice_index <= folders.length) {
    return { folder: folders[choice_index - 1], created: false };
  }

  const new_name = await prompt_text('Client name', { default_value: client_name });
  if (!new_name.trim()) {
    throw new Error('Client name is required');
  }

  return { folder: { name: new_name.trim() }, created: true };
}

async function prompt_application_name(default_name) {
  const answer = await prompt_text(
    `Application name under "${PROGRAMMERING_FOLDER_NAME}"?`,
    { default_value: default_name },
  );
  const trimmed = answer.trim();
  if (!trimmed) {
    throw new Error('Application name is required');
  }
  return trimmed;
}

export async function run_frameio_location_interview(project_root, {
  actor = 'product_owner',
  account_id = FRAMEIO_SHARED_ACCOUNT_ID,
  project_id = FRAMEIO_SHARED_PROJECT_ID,
  fetch_impl = globalThis.fetch,
  force = false,
} = {}) {
  get_frameio_access_token();

  const repo_name = path.basename(project_root);
  const project_name = read_config_project_name(project_root);
  const client_name = resolve_default_client_name({ repo_name, project_name });
  const application_name_default = resolve_default_application_name({ repo_name });
  const { cache } = read_frameio_local_cache(project_root);

  if (!force && is_frameio_interview_complete(cache)) {
    return {
      skipped: true,
      reason: 'Frame.io location interview already confirmed',
      cache,
      hierarchy_path: format_hierarchy_path(cache.folder_hierarchy),
    };
  }

  const project = await fetch_project(account_id, project_id, { fetch_impl });
  const root_folder_id = project.root_folder_id;
  if (!root_folder_id) {
    throw new Error(`Frame.io project ${project_id} is missing root_folder_id`);
  }

  const client_folders = await list_folder_children(account_id, root_folder_id, { fetch_impl });
  if (!client_folders.length) {
    console.log('\nNo client folders found at project root; you can create one during this interview.\n');
  }

  const client_selection = await prompt_client_name_selection(client_folders, {
    repo_name,
    client_name,
  });

  let client_folder = client_selection.folder;
  if (client_selection.created) {
    client_folder = await create_folder(account_id, root_folder_id, client_folder.name, { fetch_impl });
    console.log(`Created client folder: ${client_folder.name}`);
  }

  const programmering_folder = await ensure_folder_path(
    account_id,
    client_folder.id,
    [PROGRAMMERING_FOLDER_NAME],
    { fetch_impl },
  );

  const application_name = await prompt_application_name(application_name_default);

  let application_folder = find_child_folder_by_name(
    await list_folder_children(account_id, programmering_folder.id, { fetch_impl }),
    application_name,
  );
  if (!application_folder) {
    application_folder = await create_folder(
      account_id,
      programmering_folder.id,
      application_name,
      { fetch_impl },
    );
    console.log(`Created application folder: ${application_name}`);
  }

  const hierarchy = {
    client_folder_id: client_folder.id,
    client_folder_name: client_folder.name,
    programmering_folder_id: programmering_folder.id,
    programmering_folder_name: PROGRAMMERING_FOLDER_NAME,
    application_folder_id: application_folder.id,
    application_folder_name: application_name,
  };

  const updated_cache = write_frameio_interview_cache(project_root, {
    account_id,
    project_id,
    project_label: project_name ?? repo_name,
    hierarchy,
    actor,
  });

  const hierarchy_path = format_hierarchy_path(hierarchy);
  console.log('\nFrame.io upload location confirmed:');
  console.log(`  ${hierarchy_path}`);
  console.log(`  upload_folder_id: ${updated_cache.upload_folder_id}`);

  return {
    skipped: false,
    cache: updated_cache,
    hierarchy_path,
  };
}

export async function list_frameio_folders({
  account_id = FRAMEIO_SHARED_ACCOUNT_ID,
  parent_folder_id = null,
  project_id = FRAMEIO_SHARED_PROJECT_ID,
  fetch_impl = globalThis.fetch,
} = {}) {
  get_frameio_access_token();

  let resolved_parent_folder_id = parent_folder_id;
  if (!resolved_parent_folder_id) {
    const project = await fetch_project(account_id, project_id, { fetch_impl });
    resolved_parent_folder_id = project.root_folder_id;
  }

  const folders = await list_folder_children(account_id, resolved_parent_folder_id, { fetch_impl });
  return {
    account_id,
    project_id,
    parent_folder_id: resolved_parent_folder_id,
    folders,
  };
}

function resolve_folder_parent_id(folder) {
  return folder?.parent_id
    || folder?.parent_folder_id
    || folder?.relationships?.parent?.data?.id
    || null;
}

/**
 * Walk Frame.io folder parents from a known application leaf folder and write interview cache.
 */
export async function confirm_frameio_hierarchy_from_leaf(project_root, {
  application_folder_id = null,
  project_folder_id = null,
  actor = 'product_owner',
  account_id = FRAMEIO_SHARED_ACCOUNT_ID,
  project_id = FRAMEIO_SHARED_PROJECT_ID,
  fetch_impl = globalThis.fetch,
  force = false,
} = {}) {
  const leaf_folder_id = application_folder_id ?? project_folder_id;
  if (!leaf_folder_id) {
    throw new Error('application_folder_id is required');
  }

  get_frameio_access_token();

  const { cache } = read_frameio_local_cache(project_root);
  if (!force && is_frameio_interview_complete(cache)) {
    return {
      skipped: true,
      reason: 'Frame.io location interview already confirmed',
      cache,
      hierarchy_path: format_hierarchy_path(cache.folder_hierarchy),
    };
  }

  const chain = [];
  let current_id = leaf_folder_id;
  const visited = new Set();

  while (current_id && !visited.has(current_id)) {
    visited.add(current_id);
    const folder = await fetch_folder(account_id, current_id, { fetch_impl });
    chain.unshift({
      id: folder.id,
      name: folder.name,
    });
    const parent_id = resolve_folder_parent_id(folder);
    if (!parent_id || parent_id === current_id) {
      break;
    }
    current_id = parent_id;
  }

  if (chain.length < 3) {
    throw new Error(
      `Could not resolve Client name / ${PROGRAMMERING_FOLDER_NAME} / application hierarchy from folder ${leaf_folder_id}; got ${chain.map((item) => item.name).join(' / ')}`,
    );
  }

  const application_folder = chain[chain.length - 1];
  const programmering_folder = chain[chain.length - 2];
  const client_folder = chain[chain.length - 3];

  if (programmering_folder.name !== PROGRAMMERING_FOLDER_NAME
    && programmering_folder.name !== 'Programmering') {
    throw new Error(
      `Expected "${PROGRAMMERING_FOLDER_NAME}" as parent of application folder; got "${programmering_folder.name}"`,
    );
  }

  const hierarchy = {
    client_folder_id: client_folder.id,
    client_folder_name: client_folder.name,
    programmering_folder_id: programmering_folder.id,
    programmering_folder_name: PROGRAMMERING_FOLDER_NAME,
    application_folder_id: application_folder.id,
    application_folder_name: application_folder.name,
  };

  const repo_name = path.basename(project_root);
  const project_name = read_config_project_name(project_root);
  const updated_cache = write_frameio_interview_cache(project_root, {
    account_id,
    project_id,
    project_label: project_name ?? repo_name,
    hierarchy,
    actor,
  });

  const hierarchy_path = format_hierarchy_path(hierarchy);
  console.log('\nFrame.io hierarchy confirmed from leaf folder:');
  console.log(`  ${hierarchy_path}`);
  console.log(`  upload_folder_id: ${updated_cache.upload_folder_id}`);

  return {
    skipped: false,
    cache: updated_cache,
    hierarchy_path,
  };
}

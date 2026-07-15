import { FRAMEIO_SHARED_PROJECT_ROOT_FOLDER_ID } from '../setup/frameio_local.mjs';

const FRAMEIO_API_BASE = 'https://api.frame.io/v4';

export function get_frameio_access_token() {
  const token = process.env.FRAMEIO_ACCESS_TOKEN?.trim();
  if (!token) {
    throw new Error(
      'FRAMEIO_ACCESS_TOKEN is required. Set it in your environment or .env before running Frame.io folder commands.',
    );
  }
  return token;
}

export function assert_not_shared_root_folder_id(folder_id, { label = 'upload target' } = {}) {
  if (folder_id === FRAMEIO_SHARED_PROJECT_ROOT_FOLDER_ID) {
    throw new Error(
      `${label} cannot be the a-round shared project root folder (${FRAMEIO_SHARED_PROJECT_ROOT_FOLDER_ID}); pick a client subfolder hierarchy instead.`,
    );
  }
}

export async function frameio_request(method, url_path, {
  body = null,
  token = null,
  fetch_impl = globalThis.fetch,
} = {}) {
  const access_token = token ?? get_frameio_access_token();
  const url = url_path.startsWith('http') ? url_path : `${FRAMEIO_API_BASE}${url_path}`;
  const response = await fetch_impl(url, {
    method,
    headers: {
      Authorization: `Bearer ${access_token}`,
      Accept: 'application/json',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  if (!response.ok) {
    let detail = '';
    try {
      const payload = await response.json();
      detail = payload?.errors?.[0]?.detail || payload?.errors?.[0]?.title || '';
    } catch {
      detail = '';
    }
    throw new Error(`Frame.io API error: HTTP ${response.status}${detail ? ` — ${detail}` : ''}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export async function fetch_project(account_id, project_id, options = {}) {
  const payload = await frameio_request(
    'GET',
    `/accounts/${account_id}/projects/${project_id}`,
    options,
  );
  return payload?.data ?? payload;
}

export async function fetch_folder(account_id, folder_id, options = {}) {
  const payload = await frameio_request(
    'GET',
    `/accounts/${account_id}/folders/${folder_id}`,
    options,
  );
  return payload?.data ?? payload;
}

export async function list_folder_children(account_id, folder_id, options = {}) {
  const {
    page_size = 100,
    fetch_impl = globalThis.fetch,
    token = null,
  } = options;

  const children = [];
  let next_path = `/accounts/${account_id}/folders/${folder_id}/children?page_size=${page_size}`;

  while (next_path) {
    const payload = await frameio_request('GET', next_path, { fetch_impl, token });
    const page_items = Array.isArray(payload?.data) ? payload.data : [];
    children.push(...page_items);
    next_path = payload?.links?.next || null;
  }

  return children.filter((item) => item?.type === 'folder');
}

export function find_child_folder_by_name(children, name) {
  const target = name.trim().toLowerCase();
  return children.find((child) => child?.name?.trim().toLowerCase() === target) ?? null;
}

export async function create_folder(account_id, parent_folder_id, name, options = {}) {
  assert_not_shared_root_folder_id(parent_folder_id, { label: 'parent folder' });
  const payload = await frameio_request(
    'POST',
    `/accounts/${account_id}/folders/${parent_folder_id}/folders`,
    {
      ...options,
      body: { data: { name } },
    },
  );
  return payload?.data ?? payload;
}

export async function ensure_folder_path(account_id, parent_id, names, options = {}) {
  let current_parent_id = parent_id;
  let current_folder = null;

  for (const name of names) {
    const children = await list_folder_children(account_id, current_parent_id, options);
    current_folder = find_child_folder_by_name(children, name);
    if (!current_folder) {
      current_folder = await create_folder(account_id, current_parent_id, name, options);
    }
    current_parent_id = current_folder.id;
  }

  return current_folder;
}

export function normalize_folder_match_label(label) {
  if (!label) {
    return '';
  }

  return label
    .replace(/^app\./, '')
    .toLowerCase()
    .replace(/[._-]+/g, ' ')
    .trim();
}

export function suggest_client_folder(folders, { client_name = null, repo_name = null, project_name = null } = {}) {
  const candidates = [client_name, project_name, repo_name]
    .filter(Boolean)
    .map((value) => normalize_folder_match_label(value));

  if (!candidates.length || !folders.length) {
    return null;
  }

  let best = null;
  let best_score = 0;

  for (const folder of folders) {
    const folder_label = normalize_folder_match_label(folder.name);
    for (const candidate of candidates) {
      if (!candidate) {
        continue;
      }
      if (folder_label === candidate) {
        return folder;
      }
      if (folder_label.includes(candidate) || candidate.includes(folder_label)) {
        const score = Math.min(folder_label.length, candidate.length);
        if (score > best_score) {
          best = folder;
          best_score = score;
        }
      }
    }
  }

  return best;
}

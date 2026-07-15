import fs from 'node:fs';

function normalize_comment_row(comment, { parent_comment_id = null } = {}) {
  const id = comment?.id || comment?.frameio_comment_id || null;
  const attributes = comment?.attributes || comment;
  return {
    id,
    frameio_comment_id: id,
    text: attributes?.text ?? comment?.text ?? comment?.comment_text ?? null,
    timestamp: attributes?.timestamp ?? comment?.timestamp ?? null,
    anchor: attributes?.anchor ?? comment?.anchor ?? null,
    completed_at: attributes?.completed_at ?? comment?.completed_at ?? null,
    parent_comment_id,
    replies: Array.isArray(comment?.replies) ? comment.replies : [],
  };
}

export function flatten_frameio_comments(comments) {
  const flattened = [];

  for (const comment of comments || []) {
    const parent_row = normalize_comment_row(comment);
    flattened.push(parent_row);

    const replies = Array.isArray(comment?.replies) ? comment.replies : [];
    for (const reply of replies) {
      flattened.push(normalize_comment_row(reply, { parent_comment_id: parent_row.id }));
    }
  }

  return flattened;
}

export function build_frameio_snapshot(payload, { account_id, file_id }) {
  const top_level = Array.isArray(payload?.data) ? payload.data : [];
  const comments = flatten_frameio_comments(top_level);

  return {
    fetched_at: new Date().toISOString(),
    account_id,
    file_id,
    comment_count: comments.length,
    total_count: typeof payload?.total_count === 'number' ? payload.total_count : comments.length,
    comments,
    pages_fetched: payload?.pages_fetched ?? 1,
  };
}

export function build_frameio_comments_url({
  account_id,
  file_id,
  after = null,
  page_size = 50,
  include = 'replies',
}) {
  const params = new URLSearchParams();
  if (page_size) params.set('page_size', String(page_size));
  if (include) params.set('include', include);
  if (after) params.set('after', after);

  const query = params.toString();
  return `https://api.frame.io/v4/accounts/${account_id}/files/${file_id}/comments${query ? `?${query}` : ''}`;
}

export async function fetch_frameio_comments_page({
  account_id,
  file_id,
  token,
  after = null,
  page_size = 50,
  include = 'replies',
  fetch_impl = globalThis.fetch,
}) {
  if (!account_id || !file_id) {
    throw new Error('account_id and file_id are required');
  }
  if (!token) {
    throw new Error('FRAMEIO_ACCESS_TOKEN is required');
  }

  const url = build_frameio_comments_url({ account_id, file_id, after, page_size, include });
  const response = await fetch_impl(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Frame.io API error: HTTP ${response.status}`);
  }

  return response.json();
}

export async function fetch_all_frameio_comments({
  account_id,
  file_id,
  token,
  page_size = 50,
  include = 'replies',
  fetch_impl = globalThis.fetch,
  max_pages = 100,
}) {
  const all_data = [];
  let after = null;
  let pages_fetched = 0;
  let total_count = null;

  while (pages_fetched < max_pages) {
    const payload = await fetch_frameio_comments_page({
      account_id,
      file_id,
      token,
      after,
      page_size,
      include,
      fetch_impl,
    });

    const page_rows = Array.isArray(payload?.data) ? payload.data : [];
    all_data.push(...page_rows);
    pages_fetched += 1;

    if (typeof payload?.total_count === 'number') {
      total_count = payload.total_count;
    }

    const next_link = payload?.links?.next;
    if (!next_link) break;

    try {
      const next_url = next_link.startsWith('http')
        ? new URL(next_link)
        : new URL(next_link, 'https://api.frame.io');
      after = next_url.searchParams.get('after');
    } catch {
      after = null;
    }

    if (!after) break;
  }

  return build_frameio_snapshot({
    data: all_data,
    total_count,
    pages_fetched,
  }, { account_id, file_id });
}

/** @deprecated Use fetch_all_frameio_comments */
export async function fetch_frameio_comments({ account_id, file_id, token, fetch_impl = globalThis.fetch }) {
  return fetch_all_frameio_comments({ account_id, file_id, token, fetch_impl });
}

export function load_fixture_payload(fixture_path) {
  return JSON.parse(fs.readFileSync(fixture_path, 'utf8'));
}

export async function fetch_all_frameio_comments_from_fixtures({
  account_id,
  file_id,
  fixture_paths,
}) {
  const all_data = [];
  let total_count = null;

  for (const fixture_path of fixture_paths) {
    const payload = load_fixture_payload(fixture_path);
    if (Array.isArray(payload?.data)) {
      all_data.push(...payload.data);
    }
    if (typeof payload?.total_count === 'number') {
      total_count = payload.total_count;
    }
  }

  return build_frameio_snapshot({
    data: all_data,
    total_count,
    pages_fetched: fixture_paths.length,
  }, { account_id, file_id });
}

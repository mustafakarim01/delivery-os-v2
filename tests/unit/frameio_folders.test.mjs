import test from 'node:test';
import assert from 'node:assert/strict';

import {
  ensure_folder_path,
  find_child_folder_by_name,
  list_folder_children,
  normalize_folder_match_label,
  suggest_client_folder,
} from '../../src/lib/frameio/folders.mjs';

function mock_fetch(responses) {
  let call_index = 0;
  return async (url, options = {}) => {
    const handler = responses[call_index];
    call_index += 1;
    if (typeof handler === 'function') {
      return handler(url, options);
    }
    return {
      ok: true,
      status: handler?.status ?? 200,
      json: async () => handler?.json ?? {},
    };
  };
}

test('find_child_folder_by_name matches case-insensitively', () => {
  const match = find_child_folder_by_name(
    [{ id: '1', name: '5. Programmering', type: 'folder' }],
    '5. programmering',
  );
  assert.equal(match?.id, '1');
});

test('ensure_folder_path reuses existing folders and creates missing ones', async () => {
  const fetch_impl = mock_fetch([
    {
      json: {
        data: [{ id: 'prog-id', name: '5. Programmering', type: 'folder' }],
        links: {},
      },
    },
    {
      json: {
        data: [],
        links: {},
      },
    },
    {
      status: 201,
      json: {
        data: { id: 'project-id', name: 'my-project', type: 'folder' },
      },
    },
  ]);

  process.env.FRAMEIO_ACCESS_TOKEN = 'test-token';
  const leaf = await ensure_folder_path(
    'account-id',
    'client-id',
    ['5. Programmering', 'my-project'],
    { fetch_impl, token: 'test-token' },
  );
  delete process.env.FRAMEIO_ACCESS_TOKEN;

  assert.equal(leaf.id, 'project-id');
  assert.equal(leaf.name, 'my-project');
});

test('suggest_client_folder prefers client name over repo slug', () => {
  const folders = [
    { id: 'a', name: 'Gasmanden', type: 'folder' },
    { id: 'b', name: 'Other Client', type: 'folder' },
  ];
  const suggested = suggest_client_folder(folders, {
    client_name: 'Gasmanden',
    repo_name: 'app.gasmanden',
  });
  assert.equal(suggested?.id, 'a');
});

test('normalize_folder_match_label strips app prefix and punctuation', () => {
  assert.equal(normalize_folder_match_label('app.gasmanden'), 'gasmanden');
  assert.equal(normalize_folder_match_label('a-brain'), 'a brain');
});

test('list_folder_children filters non-folder children', async () => {
  const fetch_impl = mock_fetch([
    {
      json: {
        data: [
          { id: 'folder-1', name: 'Client A', type: 'folder' },
          { id: 'file-1', name: 'notes.pdf', type: 'file' },
        ],
        links: {},
      },
    },
  ]);

  process.env.FRAMEIO_ACCESS_TOKEN = 'test-token';
  const folders = await list_folder_children('account-id', 'root-id', {
    fetch_impl,
    token: 'test-token',
  });
  delete process.env.FRAMEIO_ACCESS_TOKEN;

  assert.equal(folders.length, 1);
  assert.equal(folders[0].id, 'folder-1');
});

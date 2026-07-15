#!/usr/bin/env node
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  build_frameio_snapshot,
  fetch_all_frameio_comments,
  fetch_all_frameio_comments_from_fixtures,
  fetch_frameio_comments,
  load_fixture_payload,
} from '../../src/lib/frameio/fetch_comments.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const fixture_path = path.join(package_root, 'tests/fixtures/frameio-comments-response.json');
const page_one_fixture = path.join(package_root, 'tests/fixtures/frameio-comments-page-1.json');
const page_two_fixture = path.join(package_root, 'tests/fixtures/frameio-comments-page-2.json');
const replies_fixture = path.join(package_root, 'tests/fixtures/frameio-comments-with-replies.json');
const fetch_script = path.join(
  package_root,
  'packages/delivery-os-plugin/skills/delivery-approval/scripts/fetch_frameio_comments.mjs',
);

test('fetch_frameio_comments fixture mode writes snapshot without token', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-frameio-fixture-'));
  const out_path = path.join(temp_dir, 'frameio-live-comments.json');
  const result = spawnSync('node', [
    fetch_script,
    '--account-id', 'acct-fixture',
    '--file-id', 'file-fixture',
    '--fixture', fixture_path,
    '--out', out_path,
  ], { encoding: 'utf8', cwd: package_root });

  assert.equal(result.status, 0, result.stderr || result.stdout);
  const snapshot = JSON.parse(fs.readFileSync(out_path, 'utf8'));
  assert.equal(snapshot.comment_count, 2);
  assert.equal(snapshot.account_id, 'acct-fixture');
  assert.equal(snapshot.file_id, 'file-fixture');
  assert.ok(Array.isArray(snapshot.comments));
});

test('fetch_frameio_comments library builds snapshot from fixture payload', async () => {
  const payload = load_fixture_payload(fixture_path);
  const snapshot = build_frameio_snapshot(payload, {
    account_id: 'acct-1',
    file_id: 'file-1',
  });
  assert.equal(snapshot.comment_count, 2);
  assert.equal(snapshot.comments.length, 2);
});

test('fetch_all_frameio_comments paginates across links.next', async () => {
  const pages = {
    'https://api.frame.io/v4/accounts/acct-1/files/file-1/comments?page_size=50&include=replies': page_one_fixture,
    'https://api.frame.io/v4/accounts/acct-1/files/file-1/comments?page_size=50&include=replies&after=cursor-page-2': page_two_fixture,
  };

  const fetch_impl = async (url) => {
    const fixture_file = pages[url];
    if (!fixture_file) throw new Error(`unexpected fetch url: ${url}`);
    return {
      ok: true,
      async json() {
        return load_fixture_payload(fixture_file);
      },
    };
  };

  const snapshot = await fetch_all_frameio_comments({
    account_id: 'acct-1',
    file_id: 'file-1',
    token: 'test-token',
    fetch_impl,
  });

  assert.equal(snapshot.comment_count, 3);
  assert.equal(snapshot.pages_fetched, 2);
  assert.equal(snapshot.total_count, 3);
  assert.ok(snapshot.comments.some((row) => row.id === 'comment-page2-c'));
});

test('flatten_frameio_comments includes nested replies in snapshot', async () => {
  const snapshot = await fetch_all_frameio_comments_from_fixtures({
    account_id: 'acct-1',
    file_id: 'file-1',
    fixture_paths: [replies_fixture],
  });

  assert.equal(snapshot.comment_count, 2);
  assert.ok(snapshot.comments.some((row) => row.id === 'comment-parent-1'));
  assert.ok(snapshot.comments.some((row) => row.id === 'comment-reply-1' && row.parent_comment_id === 'comment-parent-1'));
});

test('fetch_all_frameio_comments_from_fixtures merges multi-page fixtures', async () => {
  const snapshot = await fetch_all_frameio_comments_from_fixtures({
    account_id: 'acct-1',
    file_id: 'file-1',
    fixture_paths: [page_one_fixture, page_two_fixture],
  });

  assert.equal(snapshot.comment_count, 3);
  assert.equal(snapshot.pages_fetched, 2);
});

test('fetch_frameio_comments library rejects missing token', async () => {
  await assert.rejects(
    () => fetch_frameio_comments({ account_id: 'a', file_id: 'b', token: null }),
    /FRAMEIO_ACCESS_TOKEN is required/,
  );
});

#!/usr/bin/env node
/**
 * Upload a Frame.io review package using the confirmed folder hierarchy cache.
 *
 * Usage:
 *   node scripts/upload-frameio-package.mjs [--manifest <path>]
 *
 * Requires:
 *   - FRAMEIO_ACCESS_TOKEN
 *   - .frameio-upload.local.json with upload_folder_id from delivery-os frameio interview
 */
import fs from 'node:fs';
import path from 'node:path';
import { get_frameio_access_token } from '../src/lib/frameio/folders.mjs';
import { read_frameio_local_cache, validate_frameio_local_cache } from '../src/lib/setup/frameio_local.mjs';

function get_flag(args, name) {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : null;
}

const project_root = process.cwd();
const args = process.argv.slice(2);
const manifest_path = get_flag(args, '--manifest');

const validation = validate_frameio_local_cache(project_root, { frameio_enabled: true });
if (!validation.valid) {
  console.error('Frame.io upload cache is incomplete:');
  for (const error of validation.errors) {
    console.error(`- ${error}`);
  }
  console.error('\nRun: delivery-os frameio interview');
  process.exit(1);
}

const { cache } = read_frameio_local_cache(project_root);
const upload_folder_id = cache.upload_folder_id;
const hierarchy_path = [
  cache.folder_hierarchy?.client_folder_name,
  cache.folder_hierarchy?.programmering_folder_name,
  cache.folder_hierarchy?.application_folder_name
    ?? cache.folder_hierarchy?.project_folder_name,
].filter(Boolean).join(' / ');

console.log(`Frame.io upload target: ${hierarchy_path}`);
console.log(`upload_folder_id: ${upload_folder_id}`);

get_frameio_access_token();

if (!manifest_path) {
  console.error('Provide --manifest <path> pointing at the Frame.io package manifest JSON.');
  console.error('Implement file uploads against upload_folder_id using the Frame.io v4 files API.');
  process.exit(1);
}

if (!fs.existsSync(manifest_path)) {
  console.error(`Manifest not found: ${manifest_path}`);
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifest_path, 'utf8'));
console.log(`Loaded manifest: ${path.basename(manifest_path)}`);
console.log(JSON.stringify({
  upload_folder_id,
  account_id: cache.account_id,
  manifest_basename: path.basename(manifest_path),
  journey_count: Array.isArray(manifest?.journeys) ? manifest.journeys.length : null,
}, null, 2));

console.error('\nThis template validates cache + manifest only. Wire local file uploads to Frame.io v4 before production use.');

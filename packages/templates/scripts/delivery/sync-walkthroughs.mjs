#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, readdir, stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repo_root = join(__dirname, '../..');
const recordings_root = join(repo_root, 'docs/delivery/evidence/prototype-recordings');
const evidence_root = join(repo_root, 'docs/delivery/evidence');
const min_video_bytes = 50_000;

function parse_journey_ids(argv) {
  const journeys_flag = argv.find((arg) => arg.startsWith('--journeys='))?.split('=').slice(1).join('=');
  if (!journeys_flag) return ['Journey-001'];
  return journeys_flag
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);
}

function ffmpeg_available() {
  try {
    execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

async function list_recordings() {
  if (!existsSync(recordings_root)) return [];
  const entries = await readdir(recordings_root, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.webm'))
    .map((entry) => entry.name.replace(/\.webm$/, ''))
    .sort();
}

async function sync_walkthrough(journey_id) {
  const source_path = join(recordings_root, `${journey_id}.webm`);
  const output_dir = join(evidence_root, journey_id);
  const output_path = join(output_dir, 'walkthrough.mp4');

  if (!existsSync(source_path)) {
    throw new Error(`Missing ${source_path}. Run npm run delivery:record-walkthrough -- --journey=${journey_id} first.`);
  }

  const source_stat = await stat(source_path);
  if (source_stat.size < min_video_bytes) {
    throw new Error(`Recording ${source_path} is too small (${source_stat.size} bytes).`);
  }

  await mkdir(output_dir, { recursive: true });
  execFileSync(
    'ffmpeg',
    ['-y', '-i', source_path, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', output_path],
    { stdio: 'inherit' },
  );

  const output_stat = await stat(output_path);
  console.log(`Synced ${journey_id} walkthrough (${output_stat.size} bytes).`);
}

if (!ffmpeg_available()) {
  throw new Error('ffmpeg is required to produce walkthrough.mp4 files.');
}

const journey_ids = parse_journey_ids(process.argv.slice(2));
const available_recordings = await list_recordings();

for (const journey_id of journey_ids) {
  if (!available_recordings.includes(journey_id)) {
    throw new Error(`Recording ${journey_id}.webm is not available under ${recordings_root}.`);
  }
  await sync_walkthrough(journey_id);
}

console.log('Stakeholder walkthrough sync complete.');

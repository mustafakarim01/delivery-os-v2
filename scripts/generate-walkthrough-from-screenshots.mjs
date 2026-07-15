#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { read_yaml } from '../src/lib/schema/loader.mjs';
import { detect_layout_from_disk } from '../src/lib/governance/delivery_layout.mjs';
import { journey_directory_name } from '../src/lib/governance/registry.mjs';
import { resolve_repo_path } from '../src/lib/utils/paths.mjs';

const repo_root = path.resolve(process.argv[2] || process.cwd());
const allow_slideshow = process.argv.includes('--allow-slideshow');

if (!allow_slideshow) {
  console.error('Refusing to generate slideshow walkthroughs without --allow-slideshow.');
  console.error('Delivery OS requires Playwright screencasts with capture_method playwright_screencast for stakeholder walkthrough_video artifacts.');
  console.error('Slideshow MP4s cannot satisfy Frame.io media gates or delivery-os validate.');
  process.exit(1);
}

const layout = detect_layout_from_disk(repo_root);
const registry = read_yaml(layout.registry_abs()) || { journeys: {} };
const evidence_root = resolve_repo_path(repo_root, layout.evidence_root_rel);

function ffmpeg_available() {
  return spawnSync('ffmpeg', ['-version'], { encoding: 'utf8' }).status === 0;
}

function list_pngs(dir_abs) {
  if (!fs.existsSync(dir_abs)) return [];
  return fs.readdirSync(dir_abs)
    .filter((name) => name.endsWith('.png'))
    .sort()
    .map((name) => path.join(dir_abs, name));
}

function collect_screenshot_pngs(journey_id, journey_title) {
  const slug = journey_directory_name(journey_id, journey_title);
  const dirs = [
    path.join(evidence_root, journey_id),
    path.join(evidence_root, slug),
  ];
  const pngs = [];
  for (const dir of dirs) {
    pngs.push(...list_pngs(dir));
    for (const viewport of ['desktop', 'mobile']) {
      pngs.push(...list_pngs(path.join(dir, viewport)));
    }
  }
  return [...new Set(pngs)];
}

function write_concat_file(png_paths, concat_abs) {
  const lines = png_paths.flatMap((png_path) => [
    `file '${png_path.replace(/'/g, "'\\''")}'`,
    'duration 3',
  ]);
  if (png_paths.length) {
    lines.push(`file '${png_paths[png_paths.length - 1].replace(/'/g, "'\\''")}'`);
  }
  fs.writeFileSync(concat_abs, `${lines.join('\n')}\n`, 'utf8');
}

function render_walkthrough_mp4(png_paths, target_abs) {
  if (!png_paths.length || !ffmpeg_available()) return false;
  fs.mkdirSync(path.dirname(target_abs), { recursive: true });
  const concat_abs = `${target_abs}.concat.txt`;
  write_concat_file(png_paths, concat_abs);
  const result = spawnSync('ffmpeg', [
    '-y',
    '-f', 'concat',
    '-safe', '0',
    '-i', concat_abs,
    '-vf', 'scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2',
    '-c:v', 'libx264',
    '-preset', 'fast',
    '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart',
    target_abs,
  ], { encoding: 'utf8' });
  fs.rmSync(concat_abs, { force: true });
  return result.status === 0 && fs.existsSync(target_abs) && fs.statSync(target_abs).size > 1024;
}

if (!ffmpeg_available()) {
  console.error('ffmpeg is required to generate walkthrough videos');
  process.exit(1);
}

console.warn('WARNING: generating slideshow walkthroughs. These cannot pass delivery-os validate or Frame.io upload gates.');

let generated = 0;
for (const [journey_id, journey] of Object.entries(registry.journeys || {})) {
  const png_paths = collect_screenshot_pngs(journey_id, journey?.title);
  if (!png_paths.length) {
    console.log(`skip ${journey_id}: no screenshots`);
    continue;
  }
  const evidence_targets = [
    path.join(evidence_root, journey_id, 'walkthrough-discovery.mp4'),
    path.join(evidence_root, journey_directory_name(journey_id, journey?.title), 'walkthrough-discovery.mp4'),
  ];
  const review_target = resolve_repo_path(
    repo_root,
    layout.journey_review_walkthrough_rel(journey_id, journey?.title),
  );
  const targets = [...new Set([...evidence_targets, review_target])];
  for (const target_abs of targets) {
    if (render_walkthrough_mp4(png_paths, target_abs)) {
      generated += 1;
      console.log(`generated ${target_abs}`);
    }
  }
}

console.log(`done: ${generated} walkthrough files`);

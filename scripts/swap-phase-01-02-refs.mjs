#!/usr/bin/env node
/**
 * One-shot: swap legacy phase ID strings after folder renames.
 * 01_research_and_standards -> 02_research_and_standards
 * 02_discovery_current_state -> 01_discovery_current_state
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'coverage']);
const SKIP_EXT = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.ico', '.woff', '.woff2', '.ttf', '.eot', '.zip', '.mp4', '.webm', '.pdf']);

function should_skip_dir(name) {
  return SKIP_DIRS.has(name);
}

function swap_content(content) {
  return content
    .replaceAll('01_research_and_standards', '__PHASE_SWAP_RESEARCH__')
    .replaceAll('02_discovery_current_state', '01_discovery_current_state')
    .replaceAll('__PHASE_SWAP_RESEARCH__', '02_research_and_standards');
}

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (should_skip_dir(entry.name)) continue;
      walk(path.join(dir, entry.name), files);
      continue;
    }
    const ext = path.extname(entry.name).toLowerCase();
    if (SKIP_EXT.has(ext)) continue;
    if (entry.name === 'swap-phase-01-02-refs.mjs') continue;
    files.push(path.join(dir, entry.name));
  }
  return files;
}

let changed = 0;
for (const file_path of walk(package_root)) {
  const raw = fs.readFileSync(file_path, 'utf8');
  if (!raw.includes('01_research_and_standards') && !raw.includes('02_discovery_current_state')) continue;
  const next = swap_content(raw);
  if (next !== raw) {
    fs.writeFileSync(file_path, next);
    changed += 1;
  }
}
console.log(`Updated ${changed} files`);

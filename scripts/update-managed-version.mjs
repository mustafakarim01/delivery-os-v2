#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root_path = process.cwd();
const target_version = process.argv[2] || '3.0.0';
const roots = [
  '.cursor',
  '.github/workflows',
  'packages/cursor-skills',
  'packages/delivery-os-plugin',
  'packages/templates',
  'phases',
];

function list_files(relative_path) {
  const absolute_path = path.join(root_path, relative_path);
  if (!fs.existsSync(absolute_path)) return [];
  const stat = fs.lstatSync(absolute_path);
  if (stat.isSymbolicLink()) return [];
  if (stat.isFile()) return [absolute_path];
  return fs.readdirSync(absolute_path)
    .sort()
    .flatMap((name) => list_files(path.join(relative_path, name)));
}

let changed = 0;
for (const file_path of roots.flatMap((relative_path) => list_files(relative_path))) {
  const content = fs.readFileSync(file_path, 'utf8');
  const updated = content.replace(
    /@delivery-os\/managed version=\d+\.\d+\.\d+/g,
    `@delivery-os/managed version=${target_version}`,
  );
  if (updated === content) continue;
  fs.writeFileSync(file_path, updated);
  changed += 1;
}

console.log(JSON.stringify({ target_version, changed }, null, 2));

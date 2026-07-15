import fs from 'node:fs';
import path from 'node:path';

export function exists(file_path) {
  return fs.existsSync(file_path);
}

export function mkdirp(dir_path) {
  fs.mkdirSync(dir_path, { recursive: true });
}

export function write_if_missing(file_path, content) {
  if (!exists(file_path)) {
    mkdirp(path.dirname(file_path));
    fs.writeFileSync(file_path, content);
    return true;
  }
  return false;
}

export function list_files(dir_path) {
  if (!exists(dir_path)) return [];
  const output = [];
  for (const name of fs.readdirSync(dir_path)) {
    const full_path = path.join(dir_path, name);
    const stat = fs.statSync(full_path);
    if (stat.isDirectory()) output.push(...list_files(full_path));
    else output.push(full_path);
  }
  return output;
}

export function die(message, code = 1) {
  console.error(`delivery-os: ${message}`);
  process.exit(code);
}

export function now_iso() {
  return new Date().toISOString();
}

import fs from 'node:fs';
import path from 'node:path';

export function normalize_repo_path(repo_root, input_path) {
  const absolute = path.isAbsolute(input_path)
    ? path.resolve(input_path)
    : path.resolve(repo_root, input_path);
  const relative = path.relative(repo_root, absolute).replaceAll('\\', '/');
  if (relative.startsWith('..') || path.isAbsolute(relative)) {
    throw new Error(`path escapes repository root: ${input_path}`);
  }
  return relative;
}

export function resolve_repo_path(repo_root, relative_path) {
  const normalized = normalize_repo_path(repo_root, relative_path);
  return path.join(repo_root, normalized);
}

export function repo_path_exists(repo_root, relative_path) {
  return fs.existsSync(resolve_repo_path(repo_root, relative_path));
}

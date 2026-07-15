import fs from 'node:fs';
import path from 'node:path';

/**
 * @param {string} github_root
 * @returns {string[]}
 */
export function discover_delivery_repos(github_root) {
  const repo_names = [];

  for (const entry of fs.readdirSync(github_root, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;

    const project_root = path.join(github_root, entry.name);
    const has_progress = fs.existsSync(path.join(project_root, 'docs', 'delivery', 'progress.yaml'));
    const has_delivery_cli = fs.existsSync(path.join(project_root, 'scripts', 'delivery-os.mjs'));

    if (has_progress || has_delivery_cli) {
      repo_names.push(entry.name);
    }
  }

  return repo_names.sort();
}

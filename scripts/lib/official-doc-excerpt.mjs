import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { read_fetched_excerpt } from './verified-source-fetch.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

export { read_fetched_excerpt };

export function fetched_excerpt_for_rule(rule, root_path = package_root) {
  const paths = [];
  if (rule.toolkit_cache_path) paths.push(rule.toolkit_cache_path);
  if (rule.toolkit_cache_paths?.length) paths.push(...rule.toolkit_cache_paths);

  for (const cache_path of paths) {
    const excerpt = read_fetched_excerpt(cache_path, root_path);
    if (excerpt) return excerpt;
  }
  return '';
}

export function format_why_from_cache(rule, authority_label, root_path = package_root) {
  const excerpt = fetched_excerpt_for_rule(rule, root_path);
  if (excerpt) {
    return `**Why (${authority_label}):** The fetched source states: ${excerpt}`;
  }
  if (rule.research_notes) {
    return `**Why (${authority_label}):** ${rule.description}. ${rule.research_notes}`;
  }
  return `**Why (${authority_label}):** ${rule.description}.`;
}

export function format_why_official_docs(rule, root_path = package_root) {
  return format_why_from_cache(rule, 'official documentation', root_path);
}

export function format_why_industry_standard(rule, root_path = package_root) {
  return format_why_from_cache(rule, 'industry standard', root_path);
}

export function readme_rule_line(rule, root_path = package_root) {
  const excerpt = fetched_excerpt_for_rule(rule, root_path);
  const cache = rule.toolkit_cache_path || rule.toolkit_cache_paths?.[0] || '';
  const label = rule.authority === 'industry_standard' ? 'industry standard' : 'official docs';
  const excerpt_part = excerpt ? ` — excerpt: "${excerpt}"` : '';
  return `- **\`${rule.rule_id}\`** (${label}) — [${rule.source_url}](${rule.source_url}) — cache [\`${cache}\`](../../${cache})${excerpt_part}`;
}

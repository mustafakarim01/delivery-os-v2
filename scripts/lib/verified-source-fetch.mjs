/**
 * Unified verified external source fetch/build for phase manifest caches.
 */
import fs from 'node:fs';
import path from 'node:path';
import {
  DEFAULT_FETCH_POLICY,
  ISO_VERIFIED_SPECS,
  build_verified_cache_file as build_iso_verified_cache_file,
  fetch_with_retries,
  strip_html,
} from './iso-source-fetch.mjs';

export { DEFAULT_FETCH_POLICY, ISO_VERIFIED_SPECS, fetch_with_retries, strip_html } from './iso-source-fetch.mjs';
export {
  is_iso_page_withdrawn,
  evs_toc_contains_clause,
} from './iso-source-fetch.mjs';

const NON_ISO_SPECS = [
  {
    source_id: 'wcag-22-spec',
    extractor: 'w3c_respec',
    cache_path: 'packages/official-docs/sources/wcag/wcag-22-spec.md',
    source_url: 'https://www.w3.org/TR/WCAG22/',
    relevance: 'Official W3C accessibility standard for UI review rubric',
    delivery_os_interpretation: [
      'Phase 02 `wcag_accessibility_floor` records WCAG 2.2 AA as the accessibility standard in `standards-snapshot.yaml`.',
      'Phases 07 and 12 use the same cache for scoped prototype and production WCAG AA checklists.',
    ].join('\n'),
  },
  {
    source_id: 'wai-aria-apg',
    extractor: 'w3c_landing',
    cache_path: 'packages/official-docs/sources/wai/wai-aria-apg.md',
    source_url: 'https://www.w3.org/WAI/ARIA/apg/',
    relevance: 'Official interaction patterns for forms, dialogs, navigation',
    delivery_os_interpretation: [
      'Phase 02 `wai_aria_interaction_patterns` records APG as the interaction standards reference in the snapshot.',
      'Phase 07 `wai_aria_patterns` uses APG during prototype visual UX review.',
    ].join('\n'),
  },
  {
    source_id: 'w3c-dtcg-format-2025.10',
    extractor: 'w3c_respec',
    cache_path: 'packages/official-docs/sources/design_tokens/w3c-dtcg-format-2025.10.md',
    source_url: 'https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/',
    relevance: 'Machine-readable visual identity token format for project brand specs',
    delivery_os_interpretation: [
      'Phase 02 `design_tokens_format` cites the W3C DTCG Format when projects specify machine-readable brand tokens.',
    ].join('\n'),
  },
  {
    source_id: 'cursor-plugins-ref',
    extractor: 'cursor_docs',
    cache_path: 'packages/official-docs/sources/cursor/cursor-plugins-ref.md',
    source_url: 'https://cursor.com/docs/reference/plugins',
    relevance: '.cursor-plugin/plugin.json distribution model',
    delivery_os_interpretation: [
      'Phase 00 `cursor_plugin_install` uses Cursor plugin packaging via `delivery-os install-plugin`.',
    ].join('\n'),
  },
  {
    source_id: 'cursor-rules',
    extractor: 'cursor_docs',
    cache_path: 'packages/official-docs/sources/cursor/cursor-rules.md',
    source_url: 'https://cursor.com/docs/rules',
    relevance: 'Managed .mdc rules guide agent behavior',
    delivery_os_interpretation: [
      'Phase 00 `cursor_rules_governance` installs managed `.mdc` rules that guide agent behavior.',
    ].join('\n'),
  },
  {
    source_id: 'cursor-subagents',
    extractor: 'cursor_docs',
    cache_path: 'packages/official-docs/sources/cursor/cursor-subagents.md',
    source_url: 'https://cursor.com/docs/subagents',
    relevance: 'Subagent delegation, context isolation, orchestrator pattern',
    delivery_os_interpretation: [
      'All phases 01–13 include `cursor_subagents_delegation`: specialists run as Cursor subagents with isolated context.',
    ].join('\n'),
  },
  {
    source_id: 'herd-installation',
    extractor: 'vendor_md',
    cache_path: 'packages/official-docs/sources/laravel/herd-installation.md',
    source_url: 'https://herd.laravel.com/docs/macos/getting-started/installation',
    fetch_url: 'https://herd.laravel.com/docs/macos/getting-started/installation.md',
    relevance: 'Local .test domains, parked directories',
    delivery_os_interpretation: [
      'Phase 02 `stack_standards_mirror` and phase 10 `stack_official_docs` cite adapter vendor docs in `standards-snapshot.yaml`.',
    ].join('\n'),
  },
  {
    source_id: 'tailwind-theme',
    extractor: 'tailwind_html',
    cache_path: 'packages/official-docs/sources/tailwind/tailwind-theme.md',
    source_url: 'https://tailwindcss.com/docs/theme',
    relevance: 'Design tokens via Tailwind theme variables',
    delivery_os_interpretation: [
      'Phase 02 `stack_standards_mirror` example mirror for Tailwind theme configuration.',
    ].join('\n'),
  },
  {
    source_id: 'tailwind-responsive-design',
    extractor: 'tailwind_html',
    cache_path: 'packages/official-docs/sources/tailwind/tailwind-responsive-design.md',
    source_url: 'https://tailwindcss.com/docs/responsive-design',
    relevance: 'Breakpoint and responsive layout standards for desktop/mobile review',
    delivery_os_interpretation: [
      'Phase 06 `tailwind_responsive` requires responsive layout per Tailwind docs when the stack uses Tailwind.',
    ].join('\n'),
  },
  {
    source_id: 'shopify-theme-check',
    extractor: 'vendor_md',
    cache_path: 'packages/official-docs/sources/shopify/shopify-theme-check.md',
    source_url: 'https://shopify.dev/docs/storefronts/themes/tools/theme-check/index',
    fetch_url: 'https://shopify.dev/docs/storefronts/themes/tools/theme-check/index.md',
    relevance: 'Official theme linter for Shopify quality gates',
    delivery_os_interpretation: [
      'Phase 02 stack mirror example and phase 10 `shopify_theme_check` when the adapter is Shopify.',
    ].join('\n'),
  },
  {
    source_id: 'frameio-comments-list',
    extractor: 'vendor_mdx',
    cache_path: 'packages/official-docs/sources/frameio/frameio-comments-list.mdx',
    source_url: 'https://next.developer.frame.io/platform/api-reference/comments/index.mdx',
    relevance: 'Live comment verification for reconciliation gates',
    delivery_os_interpretation: [
      'Phase 08 `frameio_reconciliation` uses Frame.io V4 comments API when Frame.io is enabled.',
    ].join('\n'),
  },
];

export const VERIFIED_SOURCE_SPECS = [
  ...ISO_VERIFIED_SPECS.map((spec) => ({ ...spec, extractor: 'iso' })),
  ...NON_ISO_SPECS,
];

export const VERIFIED_SOURCE_IDS = new Set(VERIFIED_SOURCE_SPECS.map((spec) => spec.source_id));
export const VERIFIED_CACHE_PATHS = new Set(VERIFIED_SOURCE_SPECS.map((spec) => spec.cache_path));

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function resolve_fetch_url(spec) {
  if (spec.fetch_url) return spec.fetch_url;
  if (spec.source_url.includes('shopify.dev/') && !spec.source_url.endsWith('.md')) {
    return `${spec.source_url}.md`;
  }
  if (spec.source_url.includes('herd.laravel.com/docs/') && !spec.source_url.endsWith('.md')) {
    return `${spec.source_url}.md`;
  }
  return spec.source_url;
}

export function extract_w3c_respec(html, source_url) {
  const title_match = html.match(/<h1[^>]*>([^<]+)<\/h1>/i) || html.match(/<title>([^<]+)<\/title>/i);
  const title = title_match ? strip_html(title_match[1]) : source_url;

  const abstract_match = html.match(/<section id="abstract"[^>]*>([\s\S]*?)<\/section>/i);
  const abstract_text = abstract_match ? strip_html(abstract_match[1]) : '';

  const lines = [`# ${title}`, ''];
  if (abstract_text) {
    lines.push(abstract_text.replace(/^Abstract\s*/i, ''), '');
  } else {
    const meta = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i);
    if (meta) lines.push(meta[1].trim(), '');
  }
  if (lines.length <= 2) lines.push(`Source: ${source_url}`, '');
  return lines.join('\n').trim();
}

export function extract_w3c_landing(html, source_url) {
  const og_match = html.match(/property="og:description"\s+content="([^"]+)"/i)
    || html.match(/content="([^"]+)"\s+property="og:description"/i);
  const title_match = html.match(/<title>([^<]+)<\/title>/i);
  const title = title_match ? strip_html(title_match[1].split('|')[0]) : source_url;

  const nav_noise = /^(APG Home|Patterns|Practices|Index|About|All WCAG|Web Accessibility Initiative \(WAI\) homepage)/i;
  const paragraphs = [];
  const paragraph_pattern = /<p[^>]*>([\s\S]*?)<\/p>/gi;
  let match;
  while ((match = paragraph_pattern.exec(html)) !== null && paragraphs.length < 6) {
    const text = strip_html(match[1]);
    if (
      text.length > 60
      && !text.includes('Skip to')
      && !text.startsWith('©')
      && !nav_noise.test(text)
      && !/APG Home Patterns Practices/i.test(text)
      && (text.includes('design patterns') || text.includes('ARIA') || text.includes('accessibility') || text.includes('widgets'))
    ) {
      paragraphs.push(text);
    }
  }

  const lines = [`# ${title.trim()}`, ''];
  if (og_match) lines.push(og_match[1].trim(), '');
  for (const paragraph of paragraphs.slice(0, 3)) lines.push(paragraph, '');
  if (lines.length <= 2) lines.push(`Source: ${source_url}`, '');
  return lines.join('\n').trim();
}

export function clean_vendor_markdown(body) {
  const lines = body.split('\n');
  const output = [];
  let in_frontmatter = false;
  let in_jsx_block = false;
  let saw_opening_frontmatter = false;

  for (const line of lines) {
    if (line.trim() === '---' && !saw_opening_frontmatter && output.length === 0) {
      in_frontmatter = true;
      saw_opening_frontmatter = true;
      continue;
    }
    if (in_frontmatter) {
      if (line.trim() === '---') in_frontmatter = false;
      continue;
    }
    if (line.startsWith('> ## Documentation Index')) continue;
    if (line.startsWith('> Fetch the complete documentation')) continue;
    if (line.startsWith('> Use this file to discover')) continue;
    if (line.startsWith('> For clean Markdown')) continue;
    if (line.startsWith('> For a complete')) continue;
    if (line.startsWith('export const ')) {
      in_jsx_block = true;
      continue;
    }
    if (in_jsx_block) {
      if (line.trim() === '' || line.startsWith('#')) in_jsx_block = false;
      else continue;
    }
    if (
      line.includes('className=')
      || line.includes('<script')
      || line.includes('<form')
      || line.includes('<div')
      || line.includes('<Card')
      || line.includes('<input')
      || line.includes('<ul')
      || line.includes('data-element=')
    ) {
      continue;
    }
    output.push(line);
  }

  return output.join('\n').trim();
}

export function extract_vendor_md(body, source_url) {
  const cleaned = clean_vendor_markdown(body);
  const lines = cleaned.split('\n');
  const excerpt = [];
  let prose_lines = 0;

  for (const line of lines) {
    if (line.startsWith('#')) {
      excerpt.push(line);
      continue;
    }
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('```') || trimmed.startsWith('|')) continue;
    if (trimmed.length < 20) continue;
    if (/borderColor:|Subscribe|Purchase a license|Download Laravel/i.test(trimmed)) continue;
    excerpt.push(trimmed);
    prose_lines += 1;
    if (prose_lines >= 6) break;
  }

  if (!excerpt.length) return `# Source\n\nSource: ${source_url}`;
  return excerpt.join('\n\n').trim();
}

export function extract_cursor_docs(body, source_url) {
  const cleaned = clean_vendor_markdown(body);
  const lines = cleaned.split('\n');
  const excerpt = [];
  let prose_lines = 0;

  for (const line of lines) {
    if (line.startsWith('#')) {
      excerpt.push(line);
      continue;
    }
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('```') || trimmed.startsWith('|')) continue;
    if (trimmed.startsWith('###') && prose_lines >= 2) break;
    excerpt.push(trimmed);
    prose_lines += 1;
    if (prose_lines >= 6) break;
  }

  if (!excerpt.length) return `# Source\n\nSource: ${source_url}`;
  return excerpt.join('\n\n').trim();
}

export function extract_tailwind_html(html, source_url) {
  const title_match = html.match(/<title>([^<]+)<\/title>/i);
  const title = title_match ? strip_html(title_match[1].split('-')[0]) : source_url;
  const og_match = html.match(/property="og:description"\s+content="([^"]+)"/i);

  const paragraphs = [];
  const paragraph_pattern = /<p[^>]*>([\s\S]*?)<\/p>/gi;
  let match;
  while ((match = paragraph_pattern.exec(html)) !== null && paragraphs.length < 4) {
    const text = strip_html(match[1]);
    if (text.length > 80 && !text.includes('viewport meta tag') && !text.startsWith('©')) {
      paragraphs.push(text);
    }
  }

  const lines = [`# ${title.trim()}`, ''];
  if (og_match) lines.push(og_match[1].trim(), '');
  for (const paragraph of paragraphs) lines.push(paragraph, '');
  if (lines.length <= 2) lines.push(`Source: ${source_url}`, '');
  return lines.join('\n').trim();
}

export function extract_frameio_mdx(body, source_url) {
  const cleaned = clean_vendor_markdown(body);
  const title_match = cleaned.match(/^#\s+(.+)/m);
  const summary_match = cleaned.match(/^summary:\s*(.+)$/m);
  const description_match = cleaned.match(/List comments on a given asset\.[^<\n]*/);

  const lines = [];
  if (title_match) lines.push(`# ${title_match[1].trim()}`, '');
  if (summary_match) lines.push(summary_match[1].trim(), '');
  if (description_match) {
    lines.push(description_match[0].replace(/<br\/?>/gi, ' ').trim(), '');
  }

  if (lines.length <= 1) {
    const prose = cleaned
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('>') && !line.startsWith('GET ') && !line.startsWith('Reference:'));
    if (prose.length) lines.push(prose.slice(0, 3).join('\n\n'), '');
  }

  if (lines.length <= 1) return `# Source\n\nSource: ${source_url}`;
  return lines.join('\n').trim();
}

export function extract_vendor_mdx(body, source_url) {
  return extract_frameio_mdx(body, source_url);
}

export function extract_fetched_content(spec, body) {
  switch (spec.extractor) {
    case 'w3c_respec':
      return extract_w3c_respec(body, spec.source_url);
    case 'w3c_landing':
      return extract_w3c_landing(body, spec.source_url);
    case 'cursor_docs':
      return extract_cursor_docs(body, spec.source_url);
    case 'vendor_md':
      return extract_vendor_md(body, spec.source_url);
    case 'tailwind_html':
      return extract_tailwind_html(body, spec.source_url);
    case 'vendor_mdx':
      return extract_vendor_mdx(body, spec.source_url);
    default:
      throw new Error(`Unknown extractor: ${spec.extractor}`);
  }
}

export function build_generic_frontmatter(spec, fetched_at) {
  return [
    '---',
    `source_id: ${spec.source_id}`,
    `source_url: ${JSON.stringify(spec.source_url)}`,
    `fetched_at: ${fetched_at}`,
    'fetch_method: http',
    'fidelity: bounded_excerpt',
    `relevance: ${JSON.stringify(spec.relevance)}`,
    '---',
    '',
  ].join('\n');
}

export async function build_generic_verified_cache_file(spec, options = {}) {
  const policy = { ...DEFAULT_FETCH_POLICY, ...options.policy };
  const fetched_at = new Date().toISOString();
  const fetch_url = resolve_fetch_url(spec);
  const body = await fetch_with_retries(fetch_url, policy);
  const fetched_content = extract_fetched_content(spec, body);

  return [
    build_generic_frontmatter(spec, fetched_at),
    '## Fetched public source',
    '',
    fetched_content,
    '',
    '## Delivery OS interpretation',
    '',
    spec.delivery_os_interpretation || '',
    '',
  ].join('\n');
}

export async function build_verified_source_cache_file(spec, options = {}) {
  if (spec.extractor === 'iso') {
    return build_iso_verified_cache_file(spec, options);
  }
  return build_generic_verified_cache_file(spec, options);
}

export function read_fetched_excerpt(cache_path, root_path) {
  const abs = path.join(root_path, cache_path);
  if (!fs.existsSync(abs)) return '';

  const raw = fs.readFileSync(abs, 'utf8');
  const section_match = raw.match(
    /## Fetched public source(?: — [^\n]+)?\n\n([\s\S]*?)(?:\n## |\n---|(?![\s\S]))/,
  );
  if (!section_match) return '';

  const section = section_match[1].trim();
  const prose = section
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => {
      if (!line || line.startsWith('#') || line.startsWith('-') || line.startsWith('>')) return false;
      if (/^Source:\s*https?:\/\//i.test(line)) return false;
      if (/^GET\s+https?:\/\//i.test(line)) return false;
      if (/^Reference:\s*https?:\/\//i.test(line)) return false;
      if (line.length < 15) return false;
      return true;
    });

  let combined = prose.join(' ').replace(/\s+/g, ' ').trim();
  if (!combined || /<!DOCTYPE html>/i.test(combined)) return '';

  combined = combined.replace(/(\d+)\.\s+(\d+)/g, '$1.$2');

  const sentences = [];
  let buffer = '';
  for (let index = 0; index < combined.length; index += 1) {
    const char = combined[index];
    buffer += char;
    if (!/[.!?]/.test(char)) continue;

    const prev = combined[index - 1];
    const next = combined[index + 1];
    const is_version_dot = /\d/.test(prev) && /\d/.test(next);
    if (is_version_dot) continue;

    const is_sentence_end = next === undefined || /\s/.test(next);
    if (!is_sentence_end) continue;

    sentences.push(buffer.trim());
    buffer = '';
    if (sentences.length >= 2) break;
  }
  if (!sentences.length && buffer.trim()) sentences.push(buffer.trim());
  return sentences.join(' ').trim().slice(0, 350);
}

export async function build_all_verified_caches(options = {}) {
  const results = [];
  for (const spec of VERIFIED_SOURCE_SPECS) {
    await sleep(options.policy?.delay_ms ?? DEFAULT_FETCH_POLICY.delay_ms);
    const content = await build_verified_source_cache_file(spec, options);
    results.push({ spec, content });
  }
  return results;
}

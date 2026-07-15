/**
 * Fetch and parse public ISO/IEEE/SEVOCAB official sources for verified industry-standard caches.
 */

export const DEFAULT_FETCH_POLICY = {
  user_agent: 'delivery-os-official-docs/1.0',
  delay_ms: 300,
  timeout_ms: 30000,
  max_retries: 2,
};

export const SEVOCAB_ATTRIBUTION = [
  'Copyright © 2026, IEEE. Used by permission.',
  'Copyright © 2026 ISO/IEC. In accordance with ISO/IEC JTC 1/SC 7 N2882 and N2930, this definition is made publicly available. Permission is granted to copy the definition providing that its source is cited.',
].join(' ');

export const ISO_VERIFIED_SPECS = [
  {
    source_id: 'iso-29148-requirements',
    cache_path: 'packages/official-docs/sources/iso/iso-29148-requirements.md',
    source_url: 'https://www.iso.org/standard/72089.html',
    ieee_mirror_url: 'https://standards.ieee.org/ieee/29148/6937/',
    evs_preview_verify_url: 'https://www.evs.ee/et/StandardDownload/DownloadPreview?language=EnglishLanguage&productId=109814',
    verified_clause_refs: ['5.2.3', '6.3', '9.4'],
    sevocab_terms: ['requirements traceability', 'concept of operations'],
    relevance: 'ISO/IEC/IEEE 29148 stakeholder needs, source traceability, structured requirements',
  },
  {
    source_id: 'iso-15288-current-system',
    cache_path: 'packages/official-docs/sources/iso/iso-15288-current-system.md',
    source_url: 'https://www.iso.org/standard/81702.html',
    ieee_mirror_url: 'https://standards.ieee.org/ieee/15288/10424/',
    evs_preview_verify_url: 'https://www.evs.ee/et/StandardDownload/DownloadPreview?language=EnglishLanguage&productId=150787',
    verified_clause_refs: ['6.4.1', '6.4.2'],
    sevocab_terms: ['operational concept', 'concept of operations'],
    relevance: 'ISO/IEC/IEEE 15288 business/mission analysis and operational concept for existing systems',
  },
  {
    source_id: 'iso-9241-210-context-of-use',
    cache_path: 'packages/official-docs/sources/iso/iso-9241-210-context-of-use.md',
    source_url: 'https://www.iso.org/standard/77520.html',
    ieee_mirror_url: null,
    evs_preview_verify_url: null,
    verified_clause_refs: [],
    sevocab_terms: ['context of use'],
    supplementary_iso_url: 'https://www.iso.org/standard/63500.html',
    relevance: 'ISO 9241-210 human-centred design and context of use before specification',
  },
  {
    source_id: 'iso-9241-11-context-of-use',
    cache_path: 'packages/official-docs/sources/iso/iso-9241-11-context-of-use.md',
    source_url: 'https://www.iso.org/standard/63500.html',
    ieee_mirror_url: null,
    evs_preview_verify_url: null,
    verified_clause_refs: [],
    sevocab_terms: ['context of use'],
    relevance: 'ISO 9241-11 usability definitions and context-of-use components',
  },
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetch_text(url, policy = DEFAULT_FETCH_POLICY) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), policy.timeout_ms);

  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': policy.user_agent,
        Accept: 'text/html, text/plain, */*',
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} for ${url}`);
    }

    return await response.text();
  } finally {
    clearTimeout(timeout);
  }
}

export async function fetch_with_retries(url, policy = DEFAULT_FETCH_POLICY) {
  let last_error;

  for (let attempt = 0; attempt <= policy.max_retries; attempt += 1) {
    try {
      return await fetch_text(url, policy);
    } catch (error) {
      last_error = error;
      if (attempt < policy.max_retries) {
        await sleep(policy.delay_ms * (attempt + 2));
      }
    }
  }

  throw last_error;
}

export function strip_html(text) {
  return text
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/\s+/g, ' ')
    .trim();
}

export function is_iso_page_withdrawn(html) {
  const published = /International Standard published|Published \(Edition|Stage: 60\.60|Stage: 90\.93/i.test(html);
  const withdrawn_current = />\s*Withdrawn\s*<[\s\S]{0,400}Stage:\s*95\.99/i.test(html)
    || /Withdrawn \(Edition/i.test(html);
  if (published && !withdrawn_current) return false;
  if (withdrawn_current && !published) return true;
  return /standard-number[\s\S]*Withdrawn/i.test(html) && !published;
}

export function extract_iso_abstract(html, source_url) {
  const title_match = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  const title = title_match ? strip_html(title_match[1]) : source_url;

  const bullets = [];
  const list_items = html.match(/<li[^>]*>([\s\S]*?)<\/li>/gi) || [];
  for (const item of list_items) {
    const text = strip_html(item);
    if (text.startsWith('— ') || text.startsWith('- ')) {
      const cleaned = text.replace(/^[—-]\s*/, '').trim();
      if (!cleaned.toLowerCase().includes('copyright') && !cleaned.includes('machine learning')) {
        bullets.push(cleaned);
      }
    }
  }

  const meta_match = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i)
    || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i);
  const meta_description = meta_match ? meta_match[1].trim() : '';

  const paragraphs = [];
  const paragraph_pattern = /<p[^>]*>([\s\S]*?)<\/p>/gi;
  let match;
  while ((match = paragraph_pattern.exec(html)) !== null && paragraphs.length < 8) {
    const text = strip_html(match[1]);
    if (text.length > 60 && !text.startsWith('©') && !text.includes('openModal') && !text.includes('ObpReader')) {
      paragraphs.push(text);
    }
  }

  const lines = [`# ${title}`, ''];
  if (meta_description && meta_description.length > 40) {
    lines.push(meta_description, '');
  }
  for (const paragraph of paragraphs) {
    lines.push(paragraph, '');
  }
  if (!paragraphs.length && !meta_description) {
    for (const bullet of bullets.slice(0, 12)) {
      lines.push(`- ${bullet}`);
    }
    if (bullets.length) lines.push('');
  } else {
    for (const bullet of bullets.slice(0, 12)) {
      lines.push(`- ${bullet}`);
    }
    if (bullets.length) lines.push('');
  }

  if (lines.length <= 2) {
    lines.push(`Source: ${source_url}`, '');
  }

  return lines.join('\n').trim();
}

export function extract_ieee_abstract(html, source_url) {
  const title_match = html.match(/<h1[^>]*>([^<]+)<\/h1>/i) || html.match(/<title[^>]*>([^<]+)<\/title>/i);
  const title = title_match ? strip_html(title_match[1]) : source_url;

  const paragraphs = [];
  const paragraph_pattern = /<p[^>]*>([\s\S]*?)<\/p>/gi;
  let match;
  while ((match = paragraph_pattern.exec(html)) !== null && paragraphs.length < 3) {
    const text = strip_html(match[1]);
    if (
      text.length > 80
      && text.length < 2000
      && !text.includes('Subscribe to our Newsletter')
      && !text.includes('Learn More About')
      && text.startsWith('This document')
    ) {
      paragraphs.push(text);
    }
  }

  const lines = [`# ${title}`, ''];
  for (const paragraph of paragraphs) {
    lines.push(paragraph, '');
  }
  if (lines.length <= 2) lines.push(`Source: ${source_url}`, '');
  return lines.join('\n').trim();
}

export function parse_sevocab_definitions(html, search_term) {
  const normalized_term = search_term.toLowerCase();
  const blocks = [];
  const term_pattern = /<span class="term-heading"[^>]*>[\s\S]*?<span class="term">([^<]+)<\/span>/gi;
  let term_match;

  while ((term_match = term_pattern.exec(html)) !== null) {
    const term = strip_html(term_match[1]);
    if (!term.toLowerCase().includes(normalized_term.split(' ')[0])) continue;

    const slice_start = term_match.index;
    const next_term = html.slice(slice_start + 1).search(/<span class="term-heading"/);
    const slice_end = next_term === -1 ? slice_start + 4000 : slice_start + 1 + next_term;
    const chunk = html.slice(slice_start, slice_end);

    const definitions = [];
    const def_pattern = /<span class="definition-number">\((\d+)\)<\/span>[\s\S]*?<span class="definition">([\s\S]*?)<\/span>[\s\S]*?<span class="source">\(([\s\S]*?)\)<\/span>/gi;
    let def_match;
    while ((def_match = def_pattern.exec(chunk)) !== null) {
      definitions.push({
        number: def_match[1],
        definition: strip_html(def_match[2]),
        source: strip_html(def_match[3]),
      });
    }

    if (definitions.length) {
      blocks.push({ term, definitions });
    }
  }

  if (!blocks.length) {
    const fallback_def = html.match(new RegExp(`${normalized_term.split(' ').join('[\\s\\S]{0,40}')}[^<]*<\\/span>[\\s\\S]*?<span class="definition">([\\s\\S]*?)<\\/span>`, 'i'));
    if (fallback_def) {
      blocks.push({
        term: search_term,
        definitions: [{ number: '1', definition: strip_html(fallback_def[1]), source: 'SEVOCAB search' }],
      });
    }
  }

  return blocks;
}

export async function fetch_sevocab_term(term, policy = DEFAULT_FETCH_POLICY) {
  const url = `https://pascal.computer.org/sev_display/search.action?term=${encodeURIComponent(term)}`;
  const html = await fetch_with_retries(url, policy);
  return parse_sevocab_definitions(html, term);
}

export function format_sevocab_section(blocks) {
  if (!blocks.length) return '_No matching SEVOCAB term found at fetch time._';

  const lines = [];
  for (const block of blocks) {
    lines.push(`### ${block.term}`, '');
    for (const def of block.definitions) {
      lines.push(`${def.number}. ${def.definition}`);
      if (def.source) lines.push(`   Source: ${def.source}`);
      lines.push('');
    }
  }
  lines.push(`> ${SEVOCAB_ATTRIBUTION}`, '');
  return lines.join('\n').trim();
}

export function build_interpretation_29148() {
  return [
    'Phase 01 `legacy_intake` operationalizes ISO/IEC/IEEE 29148 stakeholder-needs source evaluation:',
    '',
    '- Classify legacy docs in `legacy-source-map.yaml` before reuse (traceability to sources).',
    '- Initial stakeholder concerns are not requirements until analyzed (verified clause **5.2.3**).',
    '- StRS information items include business/information environment (verified clause **9.4**).',
    '',
    'Phase 03 uses the same standard for structured requirements in `future-state-spec.yaml`.',
  ].join('\n');
}

export function build_interpretation_15288() {
  return [
    'Phase 01 `operational_concept` maps to ISO/IEC/IEEE 15288 technical processes (EVS-verified TOC):',
    '',
    '- **6.4.1** Business or mission analysis — business context before solution design.',
    '- **6.4.2** Stakeholder needs and requirements — operational concept for new, existing, or modified systems.',
    '',
    'Delivery OS artifacts: `critical-journeys.yaml`, `existing-systems-map.yaml`, interview domains.',
  ].join('\n');
}

export function build_interpretation_9241_210() {
  return [
    'Phase 01 `context_of_use` aligns with ISO 9241-210 human-centred design overview (fetched abstract).',
    'For context-of-use **components** (users, goals, tasks, resources, environment), see supplementary ISO 9241-11 cache.',
    '',
    'Delivery OS artifacts: interview gate, role registry, critical journeys from user/task perspective.',
  ].join('\n');
}

export function build_interpretation_9241_11() {
  return [
    'Supplementary authority for `context_of_use`: ISO 9241-11 defines usability in a **specified context of use**.',
    '',
    'Context-of-use components (from fetched abstract): users, goals, tasks, resources, physical/technical/social environments.',
    '',
    'Delivery OS artifacts: interview domains `users_roles`, `workflows`, discovery YAML.',
  ].join('\n');
}

export function interpretation_for_spec(spec) {
  switch (spec.source_id) {
    case 'iso-29148-requirements':
      return build_interpretation_29148();
    case 'iso-15288-current-system':
      return build_interpretation_15288();
    case 'iso-9241-210-context-of-use':
      return build_interpretation_9241_210();
    case 'iso-9241-11-context-of-use':
      return build_interpretation_9241_11();
    default:
      return '';
  }
}

export function build_verified_cache_frontmatter(spec, fetched_at) {
  const lines = [
    '---',
    `source_id: ${spec.source_id}`,
    `source_url: ${JSON.stringify(spec.source_url)}`,
  ];
  if (spec.ieee_mirror_url) {
    lines.push(`ieee_mirror_url: ${JSON.stringify(spec.ieee_mirror_url)}`);
  }
  if (spec.supplementary_iso_url) {
    lines.push(`supplementary_iso_url: ${JSON.stringify(spec.supplementary_iso_url)}`);
  }
  if (spec.evs_preview_verify_url) {
    lines.push(`evs_preview_verify_url: ${JSON.stringify(spec.evs_preview_verify_url)}`);
  }
  if (spec.verified_clause_refs?.length) {
    lines.push(`verified_clause_refs: [${spec.verified_clause_refs.map((ref) => `"${ref}"`).join(', ')}]`);
  }
  lines.push(
    `fetched_at: ${fetched_at}`,
    'fetch_method: http',
    `relevance: ${JSON.stringify(spec.relevance)}`,
    '---',
    '',
  );
  return lines.join('\n');
}

export async function build_verified_cache_file(spec, options = {}) {
  const policy = { ...DEFAULT_FETCH_POLICY, ...options.policy };
  const fetched_at = new Date().toISOString();

  const iso_html = await fetch_with_retries(spec.source_url, policy);
  if (is_iso_page_withdrawn(iso_html)) {
    throw new Error(`ISO page appears withdrawn: ${spec.source_url}`);
  }
  const iso_abstract = extract_iso_abstract(iso_html, spec.source_url);

  let ieee_abstract = '';
  if (spec.ieee_mirror_url) {
    const ieee_html = await fetch_with_retries(spec.ieee_mirror_url, policy);
    ieee_abstract = extract_ieee_abstract(ieee_html, spec.ieee_mirror_url);
  }

  let supplementary_abstract = '';
  if (spec.supplementary_iso_url) {
    const sup_html = await fetch_with_retries(spec.supplementary_iso_url, policy);
    supplementary_abstract = extract_iso_abstract(sup_html, spec.supplementary_iso_url);
  }

  const sevocab_blocks = [];
  for (const term of spec.sevocab_terms || []) {
    await sleep(policy.delay_ms);
    const blocks = await fetch_sevocab_term(term, policy);
    for (const block of blocks) {
      if (!sevocab_blocks.some((existing) => existing.term === block.term)) {
        sevocab_blocks.push(block);
      }
    }
  }

  const body = [
    build_verified_cache_frontmatter(spec, fetched_at),
    '## Fetched public source — ISO abstract',
    '',
    iso_abstract,
    '',
  ];

  if (ieee_abstract) {
    body.push('## Fetched public source — IEEE abstract', '', ieee_abstract, '');
  }

  if (supplementary_abstract) {
    body.push(`## Fetched public source — supplementary ISO abstract (${spec.supplementary_iso_url})`, '', supplementary_abstract, '');
  }

  body.push('## SEVOCAB definitions (official, copy permitted)', '', format_sevocab_section(sevocab_blocks), '');
  body.push('## Delivery OS interpretation', '', interpretation_for_spec(spec), '');

  return body.join('\n');
}

export function parse_evs_preview_toc(html) {
  const toc_lines = [];
  const pattern = /\b(\d+(?:\.\d+)+)\s+([A-Za-z][^\n.]{3,80}?)\s*\.\.\./g;
  let match;
  while ((match = pattern.exec(html)) !== null) {
    toc_lines.push(`${match[1]} ${match[2].trim()}`);
  }
  return toc_lines;
}

export function evs_toc_contains_clause(html, clause_ref) {
  const escaped = clause_ref.replace(/\./g, '\\.');
  const pattern = new RegExp(`(?:^|[^0-9])${escaped}(?:$|[^0-9])`);
  return pattern.test(html);
}

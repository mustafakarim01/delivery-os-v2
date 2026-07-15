import { parse_skill_description } from './sdk_eval_runner.mjs';

const SKILL_TRIGGER_KEYWORDS = {
  'delivery-router': [
    'delivery-router', 'delivery router', 'delivery-os', 'brief', 'work plan', 'phase 06',
    'phase 07', 'blocking', 'specialist skill', 'frame.io review package', 'herd url', 'journey-001',
  ],
  'delivery-approval': [
    'delivery-approval', 'approval', 'approve', 'reconcil', 'frame.io', 'signoff', 'review_closed',
    'feedback_reconciliation', 'frameio_review', 'changes_required', 'not_applicable', 'comment thread',
  ],
  'delivery-ui-ux-review': [
    'delivery-ui-ux-review', 'visual ux', 'ux review', 'wcag', 'accessibility', 'screenshot',
    'desktop and mobile', 'visual-review-rubric', 'browser evidence', 'herd', 'prototype_visual',
    'validate_wcag_aa', '320px', 'production visual',
  ],
  'delivery-journey-artifacts': [
    'delivery-journey-artifacts', 'journey artifact', 'journey_pdf', 'journey_markdown',
    'walkthrough_video', 'visual flow', 'client-brief.pdf', 'client brief', 'journey-client',
    'pipe-table', 'validate_pdf', 'screencast', 'journey-001',
  ],
  'delivery-implementation': [
    'delivery-implementation', 'implementation trace', 'implementation-trace', 'theme check',
    'theme_check', 'implementation plan', 'phase 08', 'phase 09', 'iteration-close', 'shopify',
    'acceptance criteria', 'official docs',
  ],
};

function normalize(text) {
  return String(text || '').toLowerCase();
}

function keyword_hits(query, keywords) {
  const normalized_query = normalize(query);
  let hits = 0;
  for (const keyword of keywords) {
    if (normalized_query.includes(keyword.toLowerCase())) hits += 1;
  }
  return hits;
}

function tokenize(text) {
  return normalize(text)
    .replace(/[^a-z0-9\s/-]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 3);
}

function description_tokens(description) {
  const stop = new Set(['when', 'with', 'that', 'this', 'from', 'into', 'uses', 'used', 'user', 'skill', 'delivery']);
  return [...new Set(tokenize(description).filter((token) => !stop.has(token)))];
}

export function score_trigger_query({ query, should_trigger, skill_description, skill_name }) {
  const keywords = SKILL_TRIGGER_KEYWORDS[skill_name] || [];
  const hits = keyword_hits(query, keywords);
  const query_tokens = new Set(tokenize(query));
  const desc_tokens = description_tokens(skill_description);
  const short_name = skill_name.replace(/^delivery-/, '');

  let overlap = 0;
  for (const token of desc_tokens) {
    if (query_tokens.has(token)) overlap += 1;
  }

  const trigger_score = hits > 0
    ? hits / Math.max(keywords.length, 1)
    : overlap / Math.max(desc_tokens.length || 1, 1);

  const predicted_trigger = hits > 0
    || normalize(query).includes(skill_name)
    || normalize(query).includes(short_name)
    || normalize(query).includes(`/${skill_name}`)
    || trigger_score >= 0.08;

  const passed = should_trigger ? predicted_trigger : !predicted_trigger;
  return {
    query,
    should_trigger,
    predicted_trigger,
    trigger_score,
    keyword_hits: hits,
    passed,
    evidence: passed ? 'trigger prediction matches label' : 'trigger prediction mismatched label',
  };
}

export function load_skill_description_from_bundle(bundle) {
  return parse_skill_description(bundle.skill_md || '');
}

export function score_trigger_suite({ queries, skill_description, skill_name }) {
  const results = queries.map((entry) => score_trigger_query({
    query: entry.query,
    should_trigger: entry.should_trigger,
    skill_description,
    skill_name,
  }));
  const passed = results.filter((item) => item.passed).length;
  return { results, passed, total: results.length };
}

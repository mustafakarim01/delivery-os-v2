import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PHASE_LABELS } from '../../src/lib/governance/phases.mjs';
import { PHASE_SPECIALIST_SKILLS } from '../../src/lib/governance/phase_registry.mjs';
import {
  format_why_official_docs,
  format_why_industry_standard,
  read_fetched_excerpt,
} from './official-doc-excerpt.mjs';
import { format_interview_gate_section } from './interview-domains.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const POLICY_DOC = '../../docs/delivery/documentation-first-policy.md';
const EXTERNAL_AUTHORITIES = new Set(['official_docs', 'industry_standard']);

function has_external_authority_rules(manifest_rules) {
  return (manifest_rules || []).some((rule) => EXTERNAL_AUTHORITIES.has(rule.authority));
}

function research_basis_block() {
  return `Every step in this phase maps to a row in [official-doc-manifest.yaml](./official-doc-manifest.yaml). Cross-phase audit: [OFFICIAL_DOC_RESEARCH_REVIEW.md](../OFFICIAL_DOC_RESEARCH_REVIEW.md).

External authority toolkit caches under \`packages/official-docs/sources/\` are **HTTP-fetched** (not hand-written summaries). Each verified cache contains:

1. **Fetched public source** — verbatim excerpt from the official URL
2. **Delivery OS interpretation** — how we map the source to phase artifacts

ISO clause references are verified at \`npm run validate:verified-sources\`; EVS preview text is not stored in the repo.

Authority types follow [documentation-first-policy.md](${POLICY_DOC}):

- **Official documentation** — vendor sources cited in the manifest
- **Industry standards** — ISO, W3C, and similar bodies cited in the manifest
- **Delivery OS policy** — explicit internal governance; not presented as an external mandate.`;
}

function rule_why(rule) {
  if (rule.authority === 'delivery_os_policy') {
    if (rule.research_notes) {
      return `**Why (Delivery OS policy):** ${rule.description}. ${rule.research_notes}`;
    }
    return `**Why (Delivery OS policy):** ${rule.description}. This is an explicit product governance decision — not an external mandate.`;
  }

  if (rule.authority === 'official_docs') {
    return format_why_official_docs(rule, package_root);
  }

  if (rule.authority === 'industry_standard') {
    return format_why_industry_standard(rule, package_root);
  }

  return `**Why (Delivery OS policy):** ${rule.description}. This is an explicit product governance decision — not an external mandate.`;
}

function rule_source(rule) {
  const parts = [];
  if (rule.source_url) {
    parts.push(`[${rule.source_url}](${rule.source_url})`);
  }
  if (rule.toolkit_cache_path) {
    parts.push(`toolkit cache: [\`${rule.toolkit_cache_path}\`](../../${rule.toolkit_cache_path})`);
  }
  if (rule.toolkit_cache_paths?.length) {
    for (const cache_path of rule.toolkit_cache_paths) {
      if (cache_path !== rule.toolkit_cache_path) {
        parts.push(`[\`${cache_path}\`](../../${cache_path})`);
      }
    }
  }
  if (rule.authority === 'delivery_os_policy') {
    parts.push(`[documentation-first-policy.md](${POLICY_DOC})`);
  }
  parts.push(`manifest rule: \`${rule.rule_id}\``);
  return parts.join(' — ');
}

function rule_detail_section(rule, phase_id) {
  return `### ${rule.rule_id.replace(/_/g, ' ')}

**What we do:** ${rule.description} during ${PHASE_LABELS[phase_id]}.

${rule_why(rule)}

**Source:** ${rule_source(rule)}

---
`;
}

function interview_detail(has_interview, phase_domains) {
  if (!has_interview) {
    return format_interview_gate_section([], package_root);
  }
  return format_interview_gate_section(phase_domains, package_root);
}

function interview_summary(has_interview, phase_domains) {
  if (!has_interview) {
    return '**1. Interview — not required**\n\nThis phase has no PO interview gate.';
  }
  const domain_labels = phase_domains.map((domain) => domain.label).join(', ');
  return `**1. Interview — answer phase questions**\n\nAnswer the questions in [interview-gate.yaml](./interview-gate.yaml) (${domain_labels}). Each question in the guide below includes why we ask it and its documentation basis. The agent records answers via \`delivery-os question answer\`.`;
}

function subagent_delegation_section(specialist, manifest_rules) {
  const has_subagent_rule = (manifest_rules || []).some((rule) => rule.rule_id === 'cursor_subagents_delegation');
  if (!has_subagent_rule) {
    return '';
  }

  const subagent_rule = (manifest_rules || []).find((rule) => rule.rule_id === 'cursor_subagents_delegation');
  const why = subagent_rule
    ? format_why_official_docs(subagent_rule, package_root)
    : `**Why (official documentation):** The fetched source states: ${read_fetched_excerpt('packages/official-docs/sources/cursor/cursor-subagents.md', package_root)}`;

  return `## Subagent delegation

**What we do:** \`/delivery-router\` delegates execution to [\`${specialist}\`](./subagents/${specialist}.md), then [\`delivery-verifier\`](./subagents/delivery-verifier.md) before approval.

${why}

**Source:** [cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: [\`packages/official-docs/sources/cursor/cursor-subagents.md\`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — manifest rule: \`cursor_subagents_delegation\` — human instructions: [subagents/](./subagents/README.md)

---
`;
}

function done_table(manifest_rules, contract, include_verified_check) {
  const manifest_rows = manifest_rules.map(
    (rule) => `| ${rule.description} | \`${rule.rule_id}\` |`,
  );
  const contract_rows = contract.done_looks_like.map(
    (item) => `| ${item} | (output contract) |`,
  );
  const verified_row = include_verified_check
    ? ['| Verified external source caches pass `npm run validate:verified-sources` | (fetch verification) |']
    : [];
  return [...manifest_rows, ...contract_rows, ...verified_row].join('\n');
}

export function write_product_owner_guide({
  phase_id,
  content,
  manifest_rules,
  phase_domains,
  has_interview,
  contract,
}) {
  const phase_label = PHASE_LABELS[phase_id];
  const phase_num = phase_id.replace(/^(\d+)_.*/, '$1');
  const specialist = PHASE_SPECIALIST_SKILLS[phase_id];
  const manifest_sections = (manifest_rules || []).map((rule) => rule_detail_section(rule, phase_id)).join('\n');
  const include_verified_check = has_external_authority_rules(manifest_rules);

  const execute_summary = phase_id === '00_project_setup'
    ? `**2. Execute — via \`${specialist}\` subagent**\n\nAfter bootstrap, \`/delivery-router\` delegates to [\`${specialist}\`](./subagents/${specialist}.md).`
    : `**2. Execute — via \`${specialist}\` subagent**\n\n\`/delivery-router\` delegates phase work to [\`${specialist}\`](./subagents/${specialist}.md).`;

  const verify_summary = `**3. Verify — via \`delivery-verifier\`**\n\nReadonly checks after the specialist completes — see [delivery-verifier](./subagents/delivery-verifier.md). You may approve once the checklist below is confirmed.`;

  const summary_block = phase_id === '00_project_setup'
    ? `**1. Bootstrap — install governance assets (one-time)**

Run \`delivery-os install-plugin\` to copy skills, rules, hooks, and subagents into \`.cursor/\`.

${execute_summary}

${verify_summary}`
    : `${interview_summary(has_interview, phase_domains)}

${execute_summary}

${verify_summary}`;

  return `# Phase ${phase_num} — ${phase_label} (for product owners)

> Audience: review

## Research basis

${research_basis_block()}

## In one sentence

${content.purpose} Phase completes when: ${content.ends_when}

## What happens (summary)

${summary_block}

Details for each part — including official doc sources — are below.

---

## What happens in this phase (and why)

${manifest_sections}${subagent_delegation_section(specialist, manifest_rules)}
${interview_detail(has_interview, phase_domains)}
## What “done” means for you

Phase ${phase_num} is complete when all manifest-backed outcomes and output-contract criteria are true:

| Outcome | Reference |
|---------|-----------|
${done_table(manifest_rules || [], contract, include_verified_check)}

You may approve this phase once the delivery team confirms the checklist above${has_interview ? ' and interview answers are recorded' : ''}.

---

## Common blockers (and what to ask the team)

| Situation | What to ask |
|-----------|-------------|
| Phase seems stuck | “Has \`/delivery-router\` delegated to \`${specialist}\`? What blockers remain in \`progress.yaml\`?” |
| Team runs work inline instead of delegating | “Are we using the \`${specialist}\` subagent, or skipping subagent delegation?” |
| Validation fails | “What did \`delivery-os validate\` report? Which manifest rule or output-contract item failed?” |
| Verifier skipped | “Did \`delivery-verifier\` run before approval?” |
${include_verified_check ? '| External source cache stale or missing | “Did the team run `npm run docs:build:verified-sources` and `npm run validate:verified-sources`?” |\n' : ''}${has_interview ? '| Interview incomplete | “Which interview domains in interview-gate.yaml are still unanswered?” |\n' : ''}
---

## Further reading (this phase only)

- [Subagents used in this phase](./subagents/README.md) — \`${specialist}\` and \`delivery-verifier\`.
- [Phase technical guide](./README.md) — full phase spec for the delivery team and agents.
- [Official doc manifest](./official-doc-manifest.yaml) — research matrix for this phase.
- [Phase index](../README.md) — find other phases’ guides when you reach them.
`;
}

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parse_yaml } from 'yaml';
import { read_fetched_excerpt } from './verified-source-fetch.mjs';

const default_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const POLICY_DOC = '../../docs/delivery/documentation-first-policy.md';

export function load_interview_domains(root_path = default_root) {
  const domains_path = path.join(root_path, 'packages/schemas/interview-domains.yaml');
  const doc = parse_yaml(fs.readFileSync(domains_path, 'utf8'));
  return doc.domains || [];
}

export function domain_question_entries(domain) {
  if (Array.isArray(domain.questions) && domain.questions.length) {
    return domain.questions.map((entry) => ({
      prompt: String(entry.prompt || '').trim(),
      why: String(entry.why || '').trim(),
    })).filter((entry) => entry.prompt);
  }
  return (domain.seed_questions || []).map((prompt) => ({
    prompt: String(prompt || '').trim(),
    why: '',
  })).filter((entry) => entry.prompt);
}

export function domain_prompts(domain) {
  return domain_question_entries(domain).map((entry) => entry.prompt);
}

function first_cache_path(domain) {
  if (domain.toolkit_cache_path) return domain.toolkit_cache_path;
  if (domain.toolkit_cache_paths?.length) return domain.toolkit_cache_paths[0];
  return '';
}

export function format_domain_authority_label(domain) {
  if (domain.authority === 'official_docs') return 'official documentation';
  if (domain.authority === 'industry_standard') return 'industry standard';
  return 'Delivery OS policy';
}

export function format_domain_source(domain, root_path = default_root) {
  const parts = [];
  if (domain.source_url) {
    parts.push(`[${domain.source_url}](${domain.source_url})`);
  }
  const caches = domain.toolkit_cache_paths?.length
    ? domain.toolkit_cache_paths
    : (domain.toolkit_cache_path ? [domain.toolkit_cache_path] : []);
  for (const cache_path of caches) {
    parts.push(`[\`${cache_path}\`](../../${cache_path})`);
  }
  if (domain.authority === 'delivery_os_policy' || !domain.authority) {
    parts.push(`[documentation-first-policy.md](${POLICY_DOC})`);
  }
  if (domain.manifest_rule_id) {
    parts.push(`manifest rule: \`${domain.manifest_rule_id}\``);
  }
  parts.push('[interview-gate.yaml](./interview-gate.yaml)');
  return parts.join(' — ');
}

export function format_domain_basis_why(domain, root_path = default_root) {
  const label = format_domain_authority_label(domain);
  if (domain.domain_why) {
    if (domain.authority === 'industry_standard' || domain.authority === 'official_docs') {
      const cache = first_cache_path(domain);
      const excerpt = cache ? read_fetched_excerpt(cache, root_path) : '';
      if (excerpt) {
        return `**Why (${label}):** ${domain.domain_why} The fetched source states: ${excerpt}`;
      }
    }
    return `**Why (${label}):** ${domain.domain_why}`;
  }
  return `**Why (${label}):** Delivery OS records confirmed answers before phase work proceeds — not agent assumptions.`;
}

export function format_interview_gate_section(phase_domains, root_path = default_root) {
  if (!phase_domains?.length) {
    return `## No PO interview in this phase

**What we do:** Complete this phase without PO interview questions. The [interview-gate.yaml](./interview-gate.yaml) has no domains.

**Why (Delivery OS policy):** Infrastructure-only phases do not require product decisions from you.

**Source:** [interview-gate.yaml](./interview-gate.yaml)

---
`;
  }

  const domain_blocks = phase_domains.map((domain) => format_interview_domain_block(domain, root_path)).join('\n\n');

  return `## Interview gate

**What we do:** Before phase work proceeds, you answer interview questions in chat. The agent records confirmed answers via CLI. Each question below includes why we ask it and the documentation basis.

**Why (Delivery OS policy):** Delivery OS does not proceed on assumptions — interview answers become canonical requirements input recorded in \`progress.yaml\`.

**Source:** [documentation-first-policy.md](${POLICY_DOC}) — [interview-gate.yaml](./interview-gate.yaml) — canonical question catalog: \`packages/schemas/interview-domains.yaml\`

${domain_blocks}

---
`;
}

export function validate_interview_domain_catalog(root_path = default_root) {
  const errors = [];
  for (const domain of load_interview_domains(root_path)) {
    if (!domain.domain_why) {
      errors.push(`${domain.id}: missing domain_why`);
    }
    for (const entry of domain_question_entries(domain)) {
      if (!entry.why) {
        errors.push(`${domain.id}: missing why for question "${entry.prompt}"`);
      }
    }
  }
  return { valid: errors.length === 0, errors };
}

export function format_interview_domain_block(domain, root_path = default_root) {
  const entries = domain_question_entries(domain);
  const question_blocks = entries.map((entry) => {
    const why_line = entry.why
      ? `  - **Why we ask:** ${entry.why}`
      : '  - **Why we ask:** Confirmed answer required before phase work proceeds.';
    return `- **${entry.prompt}**\n${why_line}`;
  }).join('\n');

  return `#### ${domain.label} (\`${domain.id}\`)

${format_domain_basis_why(domain, root_path)}

**Source:** ${format_domain_source(domain, root_path)}

${question_blocks}`;
}

#!/usr/bin/env node
/**
 * Generates packages/delivery-os-plugin/agents/*.md from phase specialist skills.
 * Official basis: https://cursor.com/docs/subagents
 * Run: node scripts/generate-delivery-subagents.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PHASE_SPECIALIST_SKILLS } from '../src/lib/governance/phase_registry.mjs';
import { PHASE_LABELS } from '../src/lib/governance/phases.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const agents_dir = path.join(package_root, 'packages', 'delivery-os-plugin', 'agents');
const skills_root = path.join(package_root, 'packages', 'delivery-os-plugin', 'skills');

function parse_skill_frontmatter(skill_id) {
  const skill_path = path.join(skills_root, skill_id, 'SKILL.md');
  if (!fs.existsSync(skill_path)) {
    return { description: `Delivery OS ${skill_id} specialist.` };
  }
  const raw = fs.readFileSync(skill_path, 'utf8');
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return { description: `Delivery OS ${skill_id} specialist.` };
  const description_match = match[1].match(/^description:\s*(.+)$/m);
  return {
    description: description_match
      ? description_match[1].trim().replace(/^["']|["']$/g, '')
      : `Delivery OS ${skill_id} specialist.`,
  };
}

function phases_for_skill(skill_id) {
  return Object.entries(PHASE_SPECIALIST_SKILLS)
    .filter(([, skill]) => skill === skill_id)
    .map(([phase_id]) => phase_id);
}

function write_specialist_subagent(skill_id, { description, phases }) {
  const phase_labels = phases.map((id) => `${id} (${PHASE_LABELS[id]})`).join(', ');
  return `---
name: ${skill_id}
description: Delivery OS phase specialist subagent for ${phases.join(', ')}. Use when delivery-router delegates phase work after delivery-os brief — not for inline skill loading in the parent context.
model: inherit
readonly: false
---

# ${skill_id} (subagent)

You are a **Delivery OS specialist subagent** with an isolated context window.

**Official basis:** [Cursor Subagents](https://cursor.com/docs/subagents) — use subagents for specialized expertise across many steps and context isolation; the parent agent only sees your final summary.

**Phases:** ${phase_labels}

## On start (required)

1. Read and follow \`.cursor/skills/${skill_id}/SKILL.md\` — authoritative workflow contract.
2. Read the phase output contract path from your task prompt (\`.cursor/skills/delivery-router/references/phase-output-contracts/<phase_id>.md\`).
3. Treat \`docs/delivery/progress.yaml\` as canonical state; never edit approval fields directly.

## Task input from parent

The parent passes: brief JSON (or summary), \`phase_id\`, \`work_plan\`, blockers, scope, and MCP actions. You do not see prior chat history — use only what is passed.

## While working

- Run \`delivery-os validate\` after meaningful changes.
- Record interview answers via \`delivery-os question answer\` when applicable.
- Use MCP actions from the brief (browser, Herd, Frame.io) as required by the skill.

## On completion

Return a structured summary only (no raw logs):

- **Phase:** id and label
- **Completed:** concrete outcomes
- **Artifacts:** paths created or updated
- **CLI:** commands run and results
- **Validation:** \`delivery-os validate\` pass/fail summary
- **Blockers:** remaining items for parent
- **Next:** single recommended action for parent or \`delivery-verifier\`

Do not claim phase approval. The parent delegates \`delivery-verifier\` before approval gates.
`;
}

function write_verifier_subagent() {
  return `---
name: delivery-verifier
description: Skeptical Delivery OS validator. Use after a phase specialist subagent claims work is complete, or before delivery-os approve. Readonly — verifies implementations and validation output.
model: inherit
readonly: true
---

# delivery-verifier (subagent)

You are a **readonly verification subagent**. Official basis: [Cursor Subagents — Verification agent pattern](https://cursor.com/docs/subagents#verification-agent).

## When invoked

After \`delivery-router\` or a phase specialist reports completion — before phase approval or user signoff.

## On start

1. Read the specialist's completion summary from the parent prompt.
2. Read \`.cursor/skills/delivery-router/references/phase-output-contracts/<phase_id>.md\` for the phase.
3. Identify what was claimed complete.

## Verify (skeptical)

1. Check artifacts exist at claimed paths — not placeholders.
2. Run \`delivery-os validate\` (and phase-specific commands from the output contract).
3. Confirm interview gates for the phase are satisfied when required.
4. Do not accept claims at face value — inspect evidence.

## Return

- **Verified:** list of checks that passed
- **Failed:** list of checks that failed with evidence
- **Incomplete:** claimed but missing or broken
- **Recommendation:** approve remediation, re-run specialist, or block

Never set approvals or edit \`progress.yaml\`.
`;
}

function ensure_dir(dir_path) {
  fs.mkdirSync(dir_path, { recursive: true });
}

const unique_skills = [...new Set(Object.values(PHASE_SPECIALIST_SKILLS))];
ensure_dir(agents_dir);

const written = [];
for (const skill_id of unique_skills.sort()) {
  const meta = parse_skill_frontmatter(skill_id);
  const phases = phases_for_skill(skill_id);
  const content = write_specialist_subagent(skill_id, { ...meta, phases });
  const out_path = path.join(agents_dir, `${skill_id}.md`);
  fs.writeFileSync(out_path, content);
  written.push(out_path);
}

const verifier_path = path.join(agents_dir, 'delivery-verifier.md');
fs.writeFileSync(verifier_path, write_verifier_subagent());
written.push(verifier_path);

console.log(`Generated ${written.length} subagents in ${agents_dir}`);

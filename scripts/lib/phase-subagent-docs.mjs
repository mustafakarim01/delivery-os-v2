import fs from 'node:fs';
import path from 'node:path';
import { PHASE_LABELS } from '../../src/lib/governance/phases.mjs';
import { PHASE_SPECIALIST_SKILLS } from '../../src/lib/governance/phase_registry.mjs';

const PHASE_OUTPUT_CONTRACTS_DIR = 'packages/delivery-os-plugin/skills/delivery-router/references/phase-output-contracts';

export function list_subagents_used_in_phase(phase_id) {
  return [PHASE_SPECIALIST_SKILLS[phase_id], 'delivery-verifier'];
}

export function read_plugin_subagent_meta(package_root, subagent_id) {
  const agent_path = path.join(package_root, 'packages', 'delivery-os-plugin', 'agents', `${subagent_id}.md`);
  if (!fs.existsSync(agent_path)) {
    return { description: '', model: 'inherit', readonly: false };
  }
  const raw = fs.readFileSync(agent_path, 'utf8');
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return { description: '', model: 'inherit', readonly: false };
  const frontmatter = match[1];
  const description_match = frontmatter.match(/^description:\s*(.+)$/m);
  const model_match = frontmatter.match(/^model:\s*(.+)$/m);
  const readonly_match = frontmatter.match(/^readonly:\s*(true|false)/m);
  return {
    description: description_match ? description_match[1].trim() : '',
    model: model_match ? model_match[1].trim() : 'inherit',
    readonly: readonly_match ? readonly_match[1] === 'true' : false,
  };
}

export function read_skill_description(package_root, skill_id) {
  const skill_path = path.join(package_root, 'packages', 'delivery-os-plugin', 'skills', skill_id, 'SKILL.md');
  if (!fs.existsSync(skill_path)) return '';
  const raw = fs.readFileSync(skill_path, 'utf8');
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return '';
  const description_match = match[1].match(/^description:\s*(.+)$/m);
  return description_match ? description_match[1].trim().replace(/^["']|["']$/g, '') : '';
}

export function parse_phase_output_contract(package_root, phase_id) {
  const contract_path = path.join(package_root, PHASE_OUTPUT_CONTRACTS_DIR, `${phase_id}.md`);
  const empty = { done_looks_like: [], evidence_types: [], validation_commands: [] };
  if (!fs.existsSync(contract_path)) return empty;

  const raw = fs.readFileSync(contract_path, 'utf8');
  const done_match = raw.match(/## Done looks like\r?\n([\s\S]*?)(?=\r?\n## |\r?\n$|$)/);
  const evidence_match = raw.match(/## Required evidence types\r?\n([\s\S]*?)(?=\r?\n## |\r?\n$|$)/);
  const validation_match = raw.match(/## Validation loop\r?\n\r?\n```bash\r?\n([\s\S]*?)```/);

  const parse_bullets = (section) => (section ? section.split('\n') : [])
    .map((line) => line.replace(/^-\s+/, '').trim())
    .filter(Boolean);

  const validation_commands = validation_match
    ? validation_match[1].split('\n').map((line) => line.trim()).filter(Boolean)
    : [];

  return {
    done_looks_like: parse_bullets(done_match?.[1]),
    evidence_types: parse_bullets(evidence_match?.[1]),
    validation_commands,
  };
}

function bullet_list(items) {
  return items.map((item) => `- ${item}`).join('\n');
}

function command_list(commands) {
  return commands.map((command) => `- \`${command.replace(/^node scripts\/delivery-os\.mjs /, 'delivery-os ')}\``).join('\n');
}

function when_specialist_invoked(phase_id) {
  if (phase_id === '00_project_setup') {
    return 'After `delivery-os install-plugin` has copied subagents to `.cursor/agents/`, the team runs `/delivery-router`. When `progress.yaml` shows phase `00_project_setup`, the router delegates to this subagent via the Task tool ([Cursor Subagents](https://cursor.com/docs/subagents)).';
  }
  return `When \`/delivery-router\` runs \`delivery-os brief\` and \`progress.yaml\` shows phase \`${phase_id}\`. The router delegates via the Task tool ([Cursor Subagents](https://cursor.com/docs/subagents)).`;
}

function interview_working_note(phase_id, has_interview) {
  if (phase_id === '00_project_setup') {
    return '- Phase 00 has **no PO interview** — do not block on interview gates for this phase.';
  }
  if (has_interview) {
    return '- Record interview answers via `delivery-os question answer` when the phase interview gate applies.';
  }
  return '- Confirm the phase interview gate is satisfied before claiming completion.';
}

function interview_verifier_note(phase_id, has_interview) {
  if (phase_id === '00_project_setup') {
    return '3. **Confirm phase 00 interview gate** — empty for this phase; no PO answers required.';
  }
  if (has_interview) {
    return '3. **Confirm interview gate** — required domains for this phase are answered and recorded via CLI.';
  }
  return '3. **Confirm interview gate** — verify gate requirements for this phase.';
}

export function write_specialist_human_doc({
  package_root,
  phase_id,
  subagent_id,
  meta,
  contract,
  ai_commands,
  has_interview,
}) {
  const phase_label = PHASE_LABELS[phase_id];
  const skill_description = read_skill_description(package_root, subagent_id);
  const skill_summary = skill_description || `Delivery OS ${subagent_id} specialist for ${phase_label}.`;
  const outcomes = contract.done_looks_like.length
    ? bullet_list(contract.done_looks_like)
    : '- See phase output contract for completion criteria.';
  const commands = ai_commands.length
    ? command_list(ai_commands)
    : '- `delivery-os validate`';

  return `# ${subagent_id}

> Audience: review

Plain-language version of the instructions Cursor loads from \`.cursor/agents/${subagent_id}.md\`. The machine file is what the agent reads; this document explains the same rules for humans.

## Role in ${phase_label}

**Executes ${phase_label}** — \`/delivery-router\` delegates phase work here instead of running it in the main chat.

## When Cursor invokes it

${when_specialist_invoked(phase_id)}

## Configuration (machine file)

| Setting | Value |
|---------|-------|
| Model | \`${meta.model}\` — same model as the parent agent |
| Readonly | ${meta.readonly ? 'yes' : 'no'} — ${meta.readonly ? 'may not edit files or run state-changing shell commands' : 'may edit files and run state-changing commands'} |
| Delegation hint | ${meta.description} |

## Instructions (human language)

### Identity

You are a **Delivery OS specialist subagent** with an isolated context window. Long phase work and CLI output stay in your context; the parent agent only sees your final summary.

Skill summary: ${skill_summary}

### On start — do these first

1. **Read the workflow skill** — follow \`.cursor/skills/${subagent_id}/SKILL.md\`.
2. **Read the phase output contract** — \`.cursor/skills/delivery-router/references/phase-output-contracts/${phase_id}.md\`.
3. **Treat \`docs/delivery/progress.yaml\` as canonical** — never edit approval or status fields directly; use \`delivery-os approve\` and \`delivery-os invalidate\`.

### What the parent agent passes in

You do **not** see prior chat history. The parent must pass:

- Brief summary or JSON from \`delivery-os brief\`
- \`phase_id\` (\`${phase_id}\`)
- Work plan and blockers
- Scope (stack, journeys, features as applicable)
- MCP actions to run if needed

### While working — rules to follow

- Run \`delivery-os validate\` after meaningful changes.
${interview_working_note(phase_id, has_interview)}
- Use MCP actions from the brief when required (browser, Herd, Frame.io).
- Follow skill non-negotiables: no silent phase skips, no direct \`progress.yaml\` approval edits.

### Phase outcomes to deliver

From the phase output contract, “done” means:

${outcomes}

Typical commands:

${commands}

### Before finishing — return to the parent

Return a **structured summary only** (no raw logs):

- **Phase** — id and label
- **Completed** — concrete outcomes
- **Artifacts** — paths created or updated
- **CLI** — commands run and results
- **Validation** — \`delivery-os validate\` pass/fail summary
- **Blockers** — anything still open
- **Next** — recommend \`delivery-verifier\` or one remediation step

### Must not do

- Do **not** claim phase approval — the parent delegates \`delivery-verifier\`, then approval goes through \`delivery-os approve\`.
- Do **not** edit approval fields in \`progress.yaml\` directly.

## Workflow contract (full skill)

\`.cursor/skills/${subagent_id}/SKILL.md\`

## Source

[cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: \`packages/official-docs/sources/cursor/cursor-subagents.md\` — manifest rule: \`cursor_subagents_delegation\`

## Machine file (maintainers)

\`packages/delivery-os-plugin/agents/${subagent_id}.md\` → copied to \`.cursor/agents/${subagent_id}.md\` by \`delivery-os install-plugin\`
`;
}

export function write_verifier_human_doc({
  phase_id,
  meta,
  contract,
  has_interview,
  specialist_id,
}) {
  const phase_label = PHASE_LABELS[phase_id];
  const checks = contract.done_looks_like.length
    ? bullet_list(contract.done_looks_like)
    : '- All outcomes listed in the phase output contract.';
  const validation_commands = contract.validation_commands.length
    ? command_list(contract.validation_commands)
    : '- `delivery-os validate`';

  return `# delivery-verifier

> Audience: review

Plain-language version of the instructions Cursor loads from \`.cursor/agents/delivery-verifier.md\`. The machine file is what the agent reads; this document explains the same rules for humans.

## Role in ${phase_label}

**Verifies ${phase_label}** — readonly checks after \`${specialist_id}\` reports completion, before phase approval or PO signoff.

## When Cursor invokes it

After \`${specialist_id}\` returns its completion summary — and before anyone runs \`delivery-os approve --phase ${phase_id}\`. Follows Cursor’s official [verification agent pattern](https://cursor.com/docs/subagents#verification-agent).

## Configuration (machine file)

| Setting | Value |
|---------|-------|
| Model | \`${meta.model}\` — same model as the parent agent |
| Readonly | **yes** — may not edit files or run state-changing shell commands |
| Delegation hint | ${meta.description} |

## Instructions (human language)

### Identity

You are a **readonly verification subagent**. Your job is to be skeptical: confirm that work claimed complete actually exists and passes validation.

### On start — do these first

1. **Read the specialist’s summary** — from the parent prompt (what \`${specialist_id}\` claimed).
2. **Read the phase output contract** — \`.cursor/skills/delivery-router/references/phase-output-contracts/${phase_id}.md\`.
3. **List what was claimed complete** — artifacts, evidence, validation, and interview state.

### Verify — be skeptical

1. **Check artifacts exist** at claimed paths — not placeholders or empty stubs.
2. **Run validation commands** from the output contract:
${validation_commands.split('\n').map((line) => `   ${line}`).join('\n')}
${interview_verifier_note(phase_id, has_interview)}
4. **Do not accept claims at face value** — inspect evidence.

### Phase checks (what “verified” means)

${checks}

${contract.evidence_types.length ? `\nRequired evidence types:\n\n${bullet_list(contract.evidence_types)}\n` : ''}

### Before finishing — return to the parent

- **Verified** — checks that passed
- **Failed** — checks that failed, with evidence
- **Incomplete** — claimed but missing or broken
- **Recommendation** — approve remediation, re-run \`${specialist_id}\`, or block approval

### Must not do

- Never set approvals or edit \`progress.yaml\`.
- Never run destructive or write operations (readonly subagent).

## Workflow contract

Verification rules live in the machine subagent file (no separate skill).

## Source

[cursor.com/docs/subagents](https://cursor.com/docs/subagents) — [verification agent pattern](https://cursor.com/docs/subagents#verification-agent) — manifest rule: \`cursor_subagents_delegation\`

## Machine file (maintainers)

\`packages/delivery-os-plugin/agents/delivery-verifier.md\` → copied to \`.cursor/agents/delivery-verifier.md\` by \`delivery-os install-plugin\`
`;
}

export function write_subagents_index(phase_id, subagent_ids) {
  const phase_label = PHASE_LABELS[phase_id];
  const phase_num = phase_id.replace(/^(\d+)_.*/, '$1');
  const rows = subagent_ids.map((subagent_id) => {
    const role = subagent_id === 'delivery-verifier'
      ? 'Verifies completion'
      : 'Executes phase work';
    return `| [${subagent_id}](./${subagent_id}.md) | ${role} | [Human instructions](./${subagent_id}.md#instructions-human-language) |`;
  }).join('\n');

  const bootstrap_note = phase_id === '00_project_setup'
    ? '\nBootstrap (`delivery-os install-plugin`) copies many more specialists into `.cursor/agents/` for later phases — those are not documented here.\n'
    : '';

  return `# Phase ${phase_num} — Subagents used

> Audience: review

These are the subagents **invoked during ${phase_label}** via \`/delivery-router\` delegation. Each linked file is a **human-language mirror** of the instructions in \`.cursor/agents/<name>.md\` — so you can read what the agent is told to do without reading machine prompts.
${bootstrap_note}
| Subagent | Role in this phase | Instructions |
|----------|-------------------|--------------|
${rows}

## Related

- [Product owner guide](../product-owner-guide.md) — phase flow for stakeholders
- [Phase technical guide](../README.md) — full phase spec
- [Official doc manifest](../official-doc-manifest.yaml) — \`cursor_subagents_delegation\`
`;
}

export function write_phase_subagents({
  phase_id,
  base_dir,
  package_root,
  ai_commands,
  has_interview,
}) {
  const phase_dir = path.join(base_dir, phase_id);
  const subagents_dir = path.join(phase_dir, 'subagents');
  fs.mkdirSync(subagents_dir, { recursive: true });

  const subagent_ids = list_subagents_used_in_phase(phase_id);
  const specialist_id = PHASE_SPECIALIST_SKILLS[phase_id];
  const contract = parse_phase_output_contract(package_root, phase_id);

  fs.writeFileSync(
    path.join(subagents_dir, 'README.md'),
    write_subagents_index(phase_id, subagent_ids),
  );

  for (const subagent_id of subagent_ids) {
    const meta = read_plugin_subagent_meta(package_root, subagent_id);
    const content = subagent_id === 'delivery-verifier'
      ? write_verifier_human_doc({
        phase_id,
        meta,
        contract,
        has_interview,
        specialist_id,
      })
      : write_specialist_human_doc({
        package_root,
        phase_id,
        subagent_id,
        meta,
        contract,
        ai_commands,
        has_interview,
      });
    fs.writeFileSync(path.join(subagents_dir, `${subagent_id}.md`), content);
  }

  for (const entry of fs.readdirSync(subagents_dir)) {
    if (entry === 'README.md') continue;
    const stem = entry.replace(/\.md$/, '');
    if (!subagent_ids.includes(stem)) {
      fs.unlinkSync(path.join(subagents_dir, entry));
    }
  }
}

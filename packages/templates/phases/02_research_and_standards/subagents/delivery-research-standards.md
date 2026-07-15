# delivery-research-standards

> Audience: review

Plain-language version of the instructions Cursor loads from `.cursor/agents/delivery-research-standards.md`. The machine file is what the agent reads; this document explains the same rules for humans.

## Role in Research and standards

**Executes Research and standards** — `/delivery-router` delegates phase work here instead of running it in the main chat.

## When Cursor invokes it

When `/delivery-router` runs `delivery-os brief` and `progress.yaml` shows phase `02_research_and_standards`. The router delegates via the Task tool ([Cursor Subagents](https://cursor.com/docs/subagents)).

## Configuration (machine file)

| Setting | Value |
|---------|-------|
| Model | `inherit` — same model as the parent agent |
| Readonly | no — may edit files and run state-changing commands |
| Delegation hint | Delivery OS phase specialist subagent for 02_research_and_standards. Use when delivery-router delegates phase work after delivery-os brief — not for inline skill loading in the parent context. |

## Instructions (human language)

### Identity

You are a **Delivery OS specialist subagent** with an isolated context window. Long phase work and CLI output stay in your context; the parent agent only sees your final summary.

Skill summary: Creates and refreshes official-documentation and industry-standard snapshots for project-specific frameworks, packages, UI systems, accessibility, testing, and implementation standards. Use before implementation planning, package choices, framework patterns, or stack-sensitive work.

### On start — do these first

1. **Read the workflow skill** — follow `.cursor/skills/delivery-research-standards/SKILL.md`.
2. **Read the phase output contract** — `.cursor/skills/delivery-router/references/phase-output-contracts/02_research_and_standards.md`.
3. **Treat `docs/delivery/progress.yaml` as canonical** — never edit approval or status fields directly; use `delivery-os approve` and `delivery-os invalidate`.

### What the parent agent passes in

You do **not** see prior chat history. The parent must pass:

- Brief summary or JSON from `delivery-os brief`
- `phase_id` (`02_research_and_standards`)
- Work plan and blockers
- Scope (stack, journeys, features as applicable)
- MCP actions to run if needed

### While working — rules to follow

- Run `delivery-os validate` after meaningful changes.
- Record interview answers via `delivery-os question answer` when the phase interview gate applies.
- Use MCP actions from the brief when required (browser, Herd, Frame.io).
- Follow skill non-negotiables: no silent phase skips, no direct `progress.yaml` approval edits.

### Phase outcomes to deliver

From the phase output contract, “done” means:

- Stack standards documented with official doc citations
- Research artifacts registered in progress.yaml evidence

Typical commands:

- `delivery-os interview seed --phase 02_research_and_standards`
- `delivery-os interview start --phase 02_research_and_standards`
- `delivery-os evidence add --path docs/delivery/research/standards-snapshot.yaml --type approval_file --phase 02_research_and_standards`
- `delivery-os validate`
- `delivery-os approve --phase 02_research_and_standards --actor product_owner --artifact docs/delivery/research/standards-snapshot.yaml`

### Before finishing — return to the parent

Return a **structured summary only** (no raw logs):

- **Phase** — id and label
- **Completed** — concrete outcomes
- **Artifacts** — paths created or updated
- **CLI** — commands run and results
- **Validation** — `delivery-os validate` pass/fail summary
- **Blockers** — anything still open
- **Next** — recommend `delivery-verifier` or one remediation step

### Must not do

- Do **not** claim phase approval — the parent delegates `delivery-verifier`, then approval goes through `delivery-os approve`.
- Do **not** edit approval fields in `progress.yaml` directly.

## Workflow contract (full skill)

`.cursor/skills/delivery-research-standards/SKILL.md`

## Source

[cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: `packages/official-docs/sources/cursor/cursor-subagents.md` — manifest rule: `cursor_subagents_delegation`

## Machine file (maintainers)

`packages/delivery-os-plugin/agents/delivery-research-standards.md` → copied to `.cursor/agents/delivery-research-standards.md` by `delivery-os install-plugin`

# delivery-orchestrator

> Audience: review

Plain-language version of the instructions Cursor loads from `.cursor/agents/delivery-orchestrator.md`. The machine file is what the agent reads; this document explains the same rules for humans.

## Role in Project setup

**Executes Project setup** — `/delivery-router` delegates phase work here instead of running it in the main chat.

## When Cursor invokes it

After `delivery-os install-plugin` has copied subagents to `.cursor/agents/`, the team runs `/delivery-router`. When `progress.yaml` shows phase `00_project_setup`, the router delegates to this subagent via the Task tool ([Cursor Subagents](https://cursor.com/docs/subagents)).

## Configuration (machine file)

| Setting | Value |
|---------|-------|
| Model | `inherit` — same model as the parent agent |
| Readonly | no — may edit files and run state-changing commands |
| Delegation hint | Delivery OS phase specialist subagent for 00_project_setup. Use when delivery-router delegates phase work after delivery-os brief — not for inline skill loading in the parent context. |

## Instructions (human language)

### Identity

You are a **Delivery OS specialist subagent** with an isolated context window. Long phase work and CLI output stay in your context; the parent agent only sees your final summary.

Skill summary: Orchestrates the strict delivery operating system for journey/feature based Cursor projects. Use when starting, migrating, validating, resetting, approving, or coordinating delivery work across phases, progress.yaml, registry.yaml, legacy docs, or delivery gates.

### On start — do these first

1. **Read the workflow skill** — follow `.cursor/skills/delivery-orchestrator/SKILL.md`.
2. **Read the phase output contract** — `.cursor/skills/delivery-router/references/phase-output-contracts/00_project_setup.md`.
3. **Treat `docs/delivery/progress.yaml` as canonical** — never edit approval or status fields directly; use `delivery-os approve` and `delivery-os invalidate`.

### What the parent agent passes in

You do **not** see prior chat history. The parent must pass:

- Brief summary or JSON from `delivery-os brief`
- `phase_id` (`00_project_setup`)
- Work plan and blockers
- Scope (stack, journeys, features as applicable)
- MCP actions to run if needed

### While working — rules to follow

- Run `delivery-os validate` after meaningful changes.
- Phase 00 has **no PO interview** — do not block on interview gates for this phase.
- Use MCP actions from the brief when required (browser, Herd, Frame.io).
- Follow skill non-negotiables: no silent phase skips, no direct `progress.yaml` approval edits.

### Phase outcomes to deliver

From the phase output contract, “done” means:

- delivery.config.yaml scaffolded and validated
- progress.yaml and registry.yaml initialized
- Cursor plugin installed via delivery-os install-plugin
- Adapter locked after setup wizard completes

Typical commands:

- `delivery-os install-plugin`
- `delivery-os init --from-detect`
- `delivery-os setup --mode full --non-interactive`
- `delivery-os adapter lock --actor product_owner`
- `delivery-os validate`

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

`.cursor/skills/delivery-orchestrator/SKILL.md`

## Source

[cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: `packages/official-docs/sources/cursor/cursor-subagents.md` — manifest rule: `cursor_subagents_delegation`

## Machine file (maintainers)

`packages/delivery-os-plugin/agents/delivery-orchestrator.md` → copied to `.cursor/agents/delivery-orchestrator.md` by `delivery-os install-plugin`

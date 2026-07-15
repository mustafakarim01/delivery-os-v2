# delivery-discovery

> Audience: review

Plain-language version of the instructions Cursor loads from `.cursor/agents/delivery-discovery.md`. The machine file is what the agent reads; this document explains the same rules for humans.

## Role in Discovery current state

**Executes Discovery current state** — `/delivery-router` delegates phase work here instead of running it in the main chat.

## When Cursor invokes it

When `/delivery-router` runs `delivery-os brief` and `progress.yaml` shows phase `01_discovery_current_state`. The router delegates via the Task tool ([Cursor Subagents](https://cursor.com/docs/subagents)).

## Configuration (machine file)

| Setting | Value |
|---------|-------|
| Model | `inherit` — same model as the parent agent |
| Readonly | no — may edit files and run state-changing commands |
| Delegation hint | Delivery OS phase specialist subagent for 01_discovery_current_state. Use when delivery-router delegates phase work after delivery-os brief — not for inline skill loading in the parent context. |

## Instructions (human language)

### Identity

You are a **Delivery OS specialist subagent** with an isolated context window. Long phase work and CLI output stay in your context; the parent agent only sees your final summary.

Skill summary: Documents current-state workflows, users, systems, rules, edge cases, pain points, constraints, and legacy-source classifications after the exhaustive interview is complete. Use for current-state journey evidence, not initial requirement guessing.

### On start — do these first

1. **Read the workflow skill** — follow `.cursor/skills/delivery-discovery/SKILL.md`.
2. **Read the phase output contract** — `.cursor/skills/delivery-router/references/phase-output-contracts/01_discovery_current_state.md`.
3. **Treat `docs/delivery/progress.yaml` as canonical** — never edit approval or status fields directly; use `delivery-os approve` and `delivery-os invalidate`.

### What the parent agent passes in

You do **not** see prior chat history. The parent must pass:

- Brief summary or JSON from `delivery-os brief`
- `phase_id` (`01_discovery_current_state`)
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

- Existing systems map and critical journeys catalog approved
- Customer flow gap report closed (no unregistered operational flows)
- Current-state journey docs approved per registry journey
- Interview blocking questions resolved

Typical commands:

- `delivery-os legacy-intake`
- `delivery-os interview seed --phase 01_discovery_current_state`
- `delivery-os interview start --phase 01_discovery_current_state`
- `delivery-os evidence add --phase 01_discovery_current_state`
- `delivery-os validate`
- `delivery-os approve --phase 01_discovery_current_state`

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

`.cursor/skills/delivery-discovery/SKILL.md`

## Source

[cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: `packages/official-docs/sources/cursor/cursor-subagents.md` — manifest rule: `cursor_subagents_delegation`

## Machine file (maintainers)

`packages/delivery-os-plugin/agents/delivery-discovery.md` → copied to `.cursor/agents/delivery-discovery.md` by `delivery-os install-plugin`

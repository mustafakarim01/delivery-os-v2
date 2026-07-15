---
name: delivery-router
description: Primary explicit entrypoint for Delivery OS. Use when the user runs /delivery-router or /delivery-code to inspect canonical progress, run delivery-os brief, delegate to the phase specialist subagent, and produce a scoped work plan with MCP actions and quality bar. Use workspace mode when the user runs /delivery-router on all, all repos, or all projects.
disable-model-invocation: true
---
# @delivery-os/managed version=2.9.0

# Delivery Router

Use `/delivery-router` as the only command the developer needs to remember.

## Workspace mode (all projects)

When the user says **on all**, **all repos**, **all projects**, or **workspace**:

1. Run `node scripts/run_brief_all.mjs --json` (or `delivery-os brief --all --json`).
2. Present the **priority queue** first (golden project, then highest blocker count).
3. For each project in the queue, show phase, next step, blocker count, and specialist subagent (`phase.specialist_skill`).
4. Do **not** delegate per-project specialist subagents in one turn — return the workspace summary and ask which project to drill into, unless the user named a specific project.
5. When the user picks a project, re-run single-repo flow with `delivery-os brief --json` from that repo root (or filter `workspace_router.projects`).

CLI aliases: `delivery-os workspace router --all`, `npm run workspace:router` (toolkit only).

## Single-project flow

When invoked for the current repo only, execute in order:

1. Run `node scripts/run_brief.mjs --json` (or `delivery-os brief --json`).
2. If `brief.design_rationale.status` is not `ok`, run every `brief.design_rationale.remediation_steps` command **before** phase specialist work. Do not ask the user — execute the CLI pipeline, then re-run brief.
3. Read `references/phase-output-contracts/{current_phase}.md` when it exists.
4. **Delegate** phase execution to the specialist **subagent** named in `phase.specialist_skill` (`.cursor/agents/{specialist_skill}.md`) via the **Task tool** — do not load the specialist skill inline in the parent context. Pass in the subagent prompt:
   - `phase_id`, phase label, and status from the brief
   - `work_plan` and blockers from the brief
   - Path to phase output contract
   - Scope (journeys, features, herd domain, doc language)
   - Instruction to read `.cursor/skills/{specialist_skill}/SKILL.md` first
5. After the specialist subagent returns, **delegate** `delivery-verifier` (readonly) with the specialist summary and `phase_id` before claiming phase work is complete.
6. Execute MCP actions from the brief in the parent only when not delegated to the specialist subagent.
7. Return a scoped work plan — never paste generic `delivery-os next` output alone.

Official basis: [Cursor Subagents](https://cursor.com/docs/subagents) — toolkit cache: `packages/official-docs/sources/cursor/cursor-subagents.md` — context isolation for multi-step phase work; skills remain the workflow contract each subagent reads.

## Required output shape (workspace / all projects)

```markdown
## Delivery OS workspace router
[project count, blocker totals]

## Priority queue
[numbered list: project — phase — next step — blockers — specialist skill]

## All projects
[table: project | phase | status | next step | blockers | specialist]

## Drill-down
[offer to run single-repo /delivery-router for a chosen project]
```

## Required output shape (single project)

```markdown
## Delivery OS brief
[phase-specific scoped action]

## Phase
[phase id, label, status]

## Specialist subagent
[subagent id from `phase.specialist_skill` — e.g. delivery-discovery]

## Delegation status
[specialist subagent: pending | complete | verifier: pass | fail]

## Scope
[journeys, features, herd domain, doc language]

## Quality bar
[accessibility target, stack conventions]

## Design rationale
[gate status, drift summary, remediation steps when not ok]

## Work plan
[numbered checklist from brief.work_plan]

## MCP actions
[browser, herd, frameio as applicable]

## Blockers
[actionable blockers with remediation CLI commands]

## Blocked from
[downstream phases/actions]
```

## Interview-first rule

If brief blockers include interview questions:

- Ask the next blocking question(s) immediately.
- Record answers with `delivery-os question answer`.
- Do not proceed to design or implementation until confirmed.

## Design constitution gate (phases 06 and 07)

Before prototype visual approval:

1. `design_constitution` interview domain must be complete (18 PO-confirmed questions).
2. `design-constitution-decision.yaml`, six screen specs, and `design-constitution-red-team.yaml` must exist.
3. Red-team `gate_decision` must be `pass` or blocking findings accepted with validation plans.
4. Invoke `delivery-design-constitution` when constitution artifacts are missing.

Remediation order: action hierarchy → progressive disclosure → mobile reorder → typography tokens → polish.

## Frame.io workflow (required when enabled)

When brief.frameio.enabled is true and phase is client-facing:

1. Push review package to Frame.io.
2. Ask the user to review and add comments.
3. Wait until the user confirms review is done.
4. Fetch comments via Frame.io V4 API or official MCP.
5. Draft reconciliation evidence with per-thread linkage (`review_closed: false` until step 3 is satisfied).
6. Ask for signoff before `delivery-os approve`.

**Never** set `review_closed: true`, `po_explicit_approval: true`, or `client_signoff_obtained: true` because comment_count is zero. Explicit user confirmation is mandatory.

Do not use placeholder IDs like `pending_manual_reconciliation`.

## References

- Phase contracts: `references/phase-output-contracts/`
- Golden example: `assets/golden-phase-06-example.md`
- Official docs: `references/official-doc-index.md`

## Validation loop

After producing the work plan and before claiming completion:

```bash
# when brief.design_rationale.gate_active is true and status is not ok
delivery-os generate journey-client-locales --overwrite-existing
delivery-os sync review-official-docs

delivery-os validate --validation-mode ci
delivery-os frameio doctor
```

## Non-negotiables

- Do not ask the developer to remember setup commands — run or cite them from the brief.
- Do not suggest coding until setup, interview, and phase gates are satisfied.
- Do not directly edit approval/status fields in `progress.yaml`.
- Zero comments from Frame.io only means no comments were observed for that version. It is not client signoff.
- Zero observed comments are not client sign-off; require explicit stakeholder confirmation before closure.
- Do not substitute a folder ID for a true review ID or asset ID.

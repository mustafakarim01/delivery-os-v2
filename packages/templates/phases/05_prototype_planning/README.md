# Phase prototype planning (05_prototype_planning)

> Audience: review

**Product owners:** read [product-owner-guide.md](./product-owner-guide.md). Subagents used in this phase: [subagents/](./subagents/README.md).

## Purpose

Plan prototype scope, screens, and design constitution before any prototype code is written.

## When this phase starts

Phase 04 is approved and phase 05 interview is confirmed.

## When this phase ends

Prototype plan artifact registered and phase approved.

## What happens (step by step)

1. Answer phase 05 interview (design constitution, prototype scope).
2. Run delivery-design-constitution skill for screen specs and red-team audit.
3. Produce prototype plan linking journeys to prototype surfaces.
4. Register prototype_plan evidence.

## Artifacts produced

- `docs/delivery/prototype/prototype-plan.yaml`
- `phases/05_prototype_planning/subagents/`

## Required evidence (approval gate)

- `prototype_plan` (approval_file)


## Interview gate

Before this phase begins, you must answer the questions in [interview-gate.yaml](./interview-gate.yaml). The agent asks you in chat and records answers via CLI.


## Roles

| Role | Responsibility |
|------|----------------|
| Product owner / stakeholder | Confirm design constitution decisions and prototype scope. |
| AI agent (Cursor) | Run design constitution interview, draft plan, register evidence. |

## Official documentation basis

See [official-doc-manifest.yaml](./official-doc-manifest.yaml) for the full research matrix. Per-rule fetched excerpts:

- **`cursor_subagents_delegation`** (official docs) — [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — cache [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — excerpt: "Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent."

## Delivery OS policy (no external official doc)

- **`design_constitution`** — Product design constitution before prototype approval
- **`prototype_plan_artifact`** — Registered prototype_plan evidence

Rules marked `authority: delivery_os_policy` in the manifest are intentional Delivery OS governance. They are not presented as externally mandated.

## Specialist subagent

`/delivery-router` delegates phase work to the **`delivery-prototype`** subagent (`.cursor/agents/delivery-prototype.md`) with isolated context per [Cursor Subagents](https://cursor.com/docs/subagents). The subagent reads `.cursor/skills/delivery-prototype/SKILL.md` as the workflow contract. After completion, delegate `delivery-verifier` before approval.

## For the AI agent

See [ai-commands.md](./ai-commands.md) — CLI commands the agent runs; you do not need to run these yourself.

# Phase implementation planning (09_implementation_planning)

> Audience: review

**Product owners:** read [product-owner-guide.md](./product-owner-guide.md). Subagents used in this phase: [subagents/](./subagents/README.md).

## Purpose

Plan implementation with trace rows linking journey, feature, acceptance criteria, and official doc refs.

## When this phase starts

Phase 08 is approved and phase 09 interview is confirmed.

## When this phase ends

implementation-plan.yaml and implementation-trace.yaml drafted.

## What happens (step by step)

1. Answer phase 09 interview (implementation scope, trace expectations).
2. Create implementation plan per approved prototype.
3. Draft implementation-trace.yaml with trace rows.
4. Register implementation_plan evidence.

## Artifacts produced

- `docs/delivery/implementation/implementation-plan.yaml`
- `docs/delivery/implementation/implementation-trace.yaml`
- `phases/09_implementation_planning/subagents/`

## Required evidence (approval gate)

- `implementation_plan` (approval_file)


## Interview gate

Before this phase begins, you must answer the questions in [interview-gate.yaml](./interview-gate.yaml). The agent asks you in chat and records answers via CLI.


## Roles

| Role | Responsibility |
|------|----------------|
| Product owner / stakeholder | Confirm implementation scope matches approved prototype. |
| AI agent (Cursor) | Draft plan and trace, validate official doc refs on trace rows. |

## Official documentation basis

See [official-doc-manifest.yaml](./official-doc-manifest.yaml) for the full research matrix. Per-rule fetched excerpts:

- **`cursor_subagents_delegation`** (official docs) — [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — cache [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — excerpt: "Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent."

## Delivery OS policy (no external official doc)

- **`implementation_trace`** — Trace rows link journey, feature, acceptance criteria, official doc refs
- **`adapter_lock`** — Adapter locked before implementation phases

Rules marked `authority: delivery_os_policy` in the manifest are intentional Delivery OS governance. They are not presented as externally mandated.

## Specialist subagent

`/delivery-router` delegates phase work to the **`delivery-implementation`** subagent (`.cursor/agents/delivery-implementation.md`) with isolated context per [Cursor Subagents](https://cursor.com/docs/subagents). The subagent reads `.cursor/skills/delivery-implementation/SKILL.md` as the workflow contract. After completion, delegate `delivery-verifier` before approval.

## For the AI agent

See [ai-commands.md](./ai-commands.md) — CLI commands the agent runs; you do not need to run these yourself.

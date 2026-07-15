# Phase prototype approval (08_prototype_approval)

> Audience: review

**Product owners:** read [product-owner-guide.md](./product-owner-guide.md). Subagents used in this phase: [subagents/](./subagents/README.md).

## Purpose

Formal stakeholder prototype approval with evidence; Frame.io reconciliation when enabled.

## When this phase starts

Phase 07 is approved and phase 08 interview is confirmed.

## When this phase ends

Prototype client review evidence and approvals recorded.

## What happens (step by step)

1. Answer phase 08 interview (prototype approval path, signoff requirements).
2. Upload to Frame.io when configured; reconcile feedback.
3. Record prototype_client_review evidence.
4. Obtain formal phase approval via delivery-os approve.

## Artifacts produced

- `docs/delivery/approvals/prototype-approval.yaml`
- `phases/08_prototype_approval/subagents/`

## Required evidence (approval gate)

- `prototype_client_review` (approval_file, external_feedback)


## Interview gate

Before this phase begins, you must answer the questions in [interview-gate.yaml](./interview-gate.yaml). The agent asks you in chat and records answers via CLI.


## Roles

| Role | Responsibility |
|------|----------------|
| Product owner / stakeholder | Explicit prototype signoff; po_explicit_video_approval when walkthrough required. |
| AI agent (Cursor) | Frame.io sync, reconciliation, evidence registration, approval recording. |

## Official documentation basis

See [official-doc-manifest.yaml](./official-doc-manifest.yaml) for the full research matrix. Per-rule fetched excerpts:

- **`frameio_reconciliation`** (official docs) — [https://next.developer.frame.io/platform/api-reference/comments/index.mdx](https://next.developer.frame.io/platform/api-reference/comments/index.mdx) — cache [`packages/official-docs/sources/frameio/frameio-comments-list.mdx`](../../packages/official-docs/sources/frameio/frameio-comments-list.mdx) — excerpt: "List comments on a given asset."
- **`cursor_subagents_delegation`** (official docs) — [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — cache [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — excerpt: "Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent."

## Delivery OS policy (no external official doc)

- **`cli_only_approval`** — Approvals recorded via delivery-os approve only

Rules marked `authority: delivery_os_policy` in the manifest are intentional Delivery OS governance. They are not presented as externally mandated.

## Specialist subagent

`/delivery-router` delegates phase work to the **`delivery-approval`** subagent (`.cursor/agents/delivery-approval.md`) with isolated context per [Cursor Subagents](https://cursor.com/docs/subagents). The subagent reads `.cursor/skills/delivery-approval/SKILL.md` as the workflow contract. After completion, delegate `delivery-verifier` before approval.

## For the AI agent

See [ai-commands.md](./ai-commands.md) — CLI commands the agent runs; you do not need to run these yourself.

# Phase refactor and code quality review (11_refactor_and_code_quality_review)

> Audience: review

**Product owners:** read [product-owner-guide.md](./product-owner-guide.md). Subagents used in this phase: [subagents/](./subagents/README.md).

## Purpose

Review touched surfaces for code quality, stale code, and refactor debt before production UX review.

## When this phase starts

Phase 10 is approved and phase 11 interview is confirmed.

## When this phase ends

Refactor review complete, test and github evidence re-confirmed.

## What happens (step by step)

1. Answer phase 11 interview (refactor scope, quality bar).
2. Run delivery-refactor-quality skill on touched surfaces.
3. Remediate blocking quality issues.
4. Register refactor_quality evidence.

## Artifacts produced

- `docs/delivery/evidence/refactor-quality-review.yaml`
- `phases/11_refactor_and_code_quality_review/subagents/`

## Required evidence (approval gate)

- `refactor_quality_test_result` (test_result)
- `refactor_quality_github_check` (github_check)


## Interview gate

Before this phase begins, you must answer the questions in [interview-gate.yaml](./interview-gate.yaml). The agent asks you in chat and records answers via CLI.


## Roles

| Role | Responsibility |
|------|----------------|
| Product owner / stakeholder | Approve quality bar exceptions if any. |
| AI agent (Cursor) | Run refactor review, fix debt, register evidence. |

## Official documentation basis

See [official-doc-manifest.yaml](./official-doc-manifest.yaml) for the full research matrix. Per-rule fetched excerpts:

- **`cursor_subagents_delegation`** (official docs) — [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — cache [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — excerpt: "Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent."

## Delivery OS policy (no external official doc)

- **`refactor_quality_review`** — Code quality review before production UX

Rules marked `authority: delivery_os_policy` in the manifest are intentional Delivery OS governance. They are not presented as externally mandated.

## Specialist subagent

`/delivery-router` delegates phase work to the **`delivery-refactor-quality`** subagent (`.cursor/agents/delivery-refactor-quality.md`) with isolated context per [Cursor Subagents](https://cursor.com/docs/subagents). The subagent reads `.cursor/skills/delivery-refactor-quality/SKILL.md` as the workflow contract. After completion, delegate `delivery-verifier` before approval.

## For the AI agent

See [ai-commands.md](./ai-commands.md) — CLI commands the agent runs; you do not need to run these yourself.

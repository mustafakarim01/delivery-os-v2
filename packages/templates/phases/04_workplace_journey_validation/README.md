# Phase workplace journey validation (04_workplace_journey_validation)

> Audience: review

**Product owners:** read [product-owner-guide.md](./product-owner-guide.md). Subagents used in this phase: [subagents/](./subagents/README.md).

## Purpose

Validate future-state journeys against real workplace operations in an on-site or live session with the client.

## When this phase starts

Phase 03 is approved and phase 04 interview is confirmed.

## When this phase ends

Workplace meeting completed, journeys confirmed or revised, phase approved.

## What happens (step by step)

1. Answer phase 04 interview (workplace validation expectations).
2. Schedule workplace validation meeting via delivery-os workplace-validation.
3. Walk through each critical journey with client staff.
4. Record confirmations, disputes, and required revisions.
5. Update future-state docs if workplace findings require changes.

## Artifacts produced

- `docs/delivery/workplace-validation/workplace-validation.yaml`
- `phases/04_workplace_journey_validation/subagents/`

## Required evidence (approval gate)

- `workplace_validation_meeting` (approval_file)


## Interview gate

Before this phase begins, you must answer the questions in [interview-gate.yaml](./interview-gate.yaml). The agent asks you in chat and records answers via CLI.


## Roles

| Role | Responsibility |
|------|----------------|
| Product owner / stakeholder | Attend or delegate workplace meeting; confirm journeys match reality. |
| AI agent (Cursor) | Prepare meeting prompt, record outcomes, update specs, register evidence. |

## Official documentation basis

See [official-doc-manifest.yaml](./official-doc-manifest.yaml) for the full research matrix. Per-rule fetched excerpts:

- **`usability_validation`** (industry standard) — [https://www.iso.org/standard/77520.html](https://www.iso.org/standard/77520.html) — cache [`packages/official-docs/sources/iso/iso-9241-210-context-of-use.md`](../../packages/official-docs/sources/iso/iso-9241-210-context-of-use.md) — excerpt: "Ergonomics of human-system interaction — Part 11: Usability: Definitions and concepts ISO 9241-11:2018 provides a framework for understanding the concept of usability and applying it to situations where people use interactive systems, and other types of systems (including built environments), and products (including industrial and consumer products"
- **`cursor_subagents_delegation`** (official docs) — [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — cache [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — excerpt: "Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent."

## Delivery OS policy (no external official doc)

- **`workplace_meeting`** — On-site or live validation of journeys with client staff

Rules marked `authority: delivery_os_policy` in the manifest are intentional Delivery OS governance. They are not presented as externally mandated.

## Specialist subagent

`/delivery-router` delegates phase work to the **`delivery-workplace-validation`** subagent (`.cursor/agents/delivery-workplace-validation.md`) with isolated context per [Cursor Subagents](https://cursor.com/docs/subagents). The subagent reads `.cursor/skills/delivery-workplace-validation/SKILL.md` as the workflow contract. After completion, delegate `delivery-verifier` before approval.

## For the AI agent

See [ai-commands.md](./ai-commands.md) — CLI commands the agent runs; you do not need to run these yourself.

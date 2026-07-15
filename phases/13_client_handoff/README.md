# Phase client handoff (13_client_handoff)

> Audience: review

**Product owners:** read [product-owner-guide.md](./product-owner-guide.md). Subagents used in this phase: [subagents/](./subagents/README.md).

## Purpose

Prepare client handoff package: journey PDFs, walkthrough videos, signoffs, unresolved issues.

## When this phase starts

Phase 12 is approved and phase 13 interview is confirmed.

## When this phase ends

Handoff package complete, walkthrough QA passed, stakeholder signoff recorded.

## What happens (step by step)

1. Answer phase 13 interview (recovery, support, launch expectations).
2. Run delivery-os qa walkthrough-content and walkthrough-recording.
3. Ensure unique journey PDF and walkthrough per journey.
4. Produce client-handoff.yaml with walkthrough_video_paths under review/journeys/.
5. Obtain final signoff via delivery-os approve.

## Artifacts produced

- `docs/delivery/handoff/client-handoff.yaml`
- `docs/delivery/review/journeys/*/walkthrough.mp4`
- `phases/13_client_handoff/subagents/`

## Required evidence (approval gate)

- `client_handoff_package` (approval_file)
- `client_handoff_signoff` (approval_file, external_feedback)

- Journey artifact: `journey_pdf`
- Journey artifact: `walkthrough_video`

## Interview gate

Before this phase begins, you must answer the questions in [interview-gate.yaml](./interview-gate.yaml). The agent asks you in chat and records answers via CLI.


## Roles

| Role | Responsibility |
|------|----------------|
| Product owner / stakeholder | Final handoff signoff; po_explicit_video_approval per journey. |
| AI agent (Cursor) | QA preflight, handoff package, evidence, approval recording. |

## Official documentation basis

See [official-doc-manifest.yaml](./official-doc-manifest.yaml) for the full research matrix. Per-rule fetched excerpts:

- **`cursor_subagents_delegation`** (official docs) — [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — cache [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — excerpt: "Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent."

## Delivery OS policy (no external official doc)

- **`walkthrough_qa`** — Walkthrough content and recording QA before handoff
- **`unique_journey_media`** — Unique PDF and walkthrough per journey
- **`handoff_signoff`** — stakeholder-walkthrough-signoff with po_explicit_video_approval

Rules marked `authority: delivery_os_policy` in the manifest are intentional Delivery OS governance. They are not presented as externally mandated.

## Specialist subagent

`/delivery-router` delegates phase work to the **`delivery-handoff`** subagent (`.cursor/agents/delivery-handoff.md`) with isolated context per [Cursor Subagents](https://cursor.com/docs/subagents). The subagent reads `.cursor/skills/delivery-handoff/SKILL.md` as the workflow contract. After completion, delegate `delivery-verifier` before approval.

## For the AI agent

See [ai-commands.md](./ai-commands.md) — CLI commands the agent runs; you do not need to run these yourself.

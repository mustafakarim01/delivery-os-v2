# Phase prototype build (06_prototype_build)

> Audience: review

**Product owners:** read [product-owner-guide.md](./product-owner-guide.md). Subagents used in this phase: [subagents/](./subagents/README.md).

## Purpose

Build working prototype UI with visual flows and capture build evidence.

## When this phase starts

Phase 05 is approved and phase 06 interview is confirmed.

## When this phase ends

Prototype surfaces built, journey_visual_flow artifacts registered, build evidence captured.

## What happens (step by step)

1. Answer phase 06 interview (build assumptions, screen-spec confirmations).
2. Implement prototype per approved plan and design constitution.
3. Create journey visual flows.
4. Capture prototype build screenshots/recordings.

## Artifacts produced

- `docs/delivery/journeys/*/internal/visual-flow.yaml`
- `docs/delivery/evidence/`
- `phases/06_prototype_build/subagents/`

## Required evidence (approval gate)

- `prototype_build_capture` (browser_snapshot, screenshot, recording)

- Journey artifact: `journey_visual_flow`

## Interview gate

Before this phase begins, you must answer the questions in [interview-gate.yaml](./interview-gate.yaml). The agent asks you in chat and records answers via CLI.


## Roles

| Role | Responsibility |
|------|----------------|
| Product owner / stakeholder | Review prototype informally; formal UX review in phase 07. |
| AI agent (Cursor) | Build prototype, register visual flows, capture evidence. |

## Official documentation basis

See [official-doc-manifest.yaml](./official-doc-manifest.yaml) for the full research matrix. Per-rule fetched excerpts:

- **`tailwind_responsive`** (official docs) — [https://tailwindcss.com/docs/responsive-design](https://tailwindcss.com/docs/responsive-design) — cache [`packages/official-docs/sources/tailwind/tailwind-responsive-design.md`](../../packages/official-docs/sources/tailwind/tailwind-responsive-design.md) — excerpt: "Using responsive utility variants to build adaptive user interfaces. v 4.3 ⌘K Ctrl K Docs Blog Showcase Partners Plus Core concepts Responsive design Documentation Components Templates UI Kit Playground Course New Community Getting started Installation Editor setup Compatibility Upgrade guide Core concepts Styling with utility classes Hover, focus,"
- **`cursor_subagents_delegation`** (official docs) — [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — cache [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — excerpt: "Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent."

## Delivery OS policy (no external official doc)

- **`journey_visual_flow`** — Visual flow artifact per journey

Rules marked `authority: delivery_os_policy` in the manifest are intentional Delivery OS governance. They are not presented as externally mandated.

## Specialist subagent

`/delivery-router` delegates phase work to the **`delivery-prototype`** subagent (`.cursor/agents/delivery-prototype.md`) with isolated context per [Cursor Subagents](https://cursor.com/docs/subagents). The subagent reads `.cursor/skills/delivery-prototype/SKILL.md` as the workflow contract. After completion, delegate `delivery-verifier` before approval.

## For the AI agent

See [ai-commands.md](./ai-commands.md) — CLI commands the agent runs; you do not need to run these yourself.

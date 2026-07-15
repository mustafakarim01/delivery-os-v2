# Phase production visual ux review (12_production_visual_ux_review)

> Audience: review

**Product owners:** read [product-owner-guide.md](./product-owner-guide.md). Subagents used in this phase: [subagents/](./subagents/README.md).

## Purpose

Production UI/UX review with stricter thresholds than prototype; desktop/mobile and WCAG evidence.

## When this phase starts

Phase 11 is approved and phase 12 interview is confirmed.

## When this phase ends

Production visual and accessibility evidence registered.

## What happens (step by step)

1. Answer phase 12 interview (production UX criteria, production signoff path).
2. Capture production desktop/mobile screenshots.
3. Run WCAG checklist on production surfaces.
4. Complete production visual rubric.
5. Register production_visual_review evidence.

## Artifacts produced

- `docs/delivery/evidence/production-visual-review.yaml`
- `phases/12_production_visual_ux_review/subagents/`

## Required evidence (approval gate)

- `production_visual_review_desktop` (screenshot, browser_snapshot)
- `production_visual_review_mobile` (screenshot, browser_snapshot)
- `production_accessibility_review` (accessibility_report)


## Interview gate

Before this phase begins, you must answer the questions in [interview-gate.yaml](./interview-gate.yaml). The agent asks you in chat and records answers via CLI.


## Roles

| Role | Responsibility |
|------|----------------|
| Product owner / stakeholder | Production visual signoff; Frame.io when enabled. |
| AI agent (Cursor) | Run delivery-ui-ux-review on production, browser evidence, WCAG. |

## Official documentation basis

See [official-doc-manifest.yaml](./official-doc-manifest.yaml) for the full research matrix. Per-rule fetched excerpts:

- **`production_wcag`** (industry standard) — [https://www.w3.org/TR/WCAG22/](https://www.w3.org/TR/WCAG22/) — cache [`packages/official-docs/sources/wcag/wcag-22-spec.md`](../../packages/official-docs/sources/wcag/wcag-22-spec.md) — excerpt: "Web Content Accessibility Guidelines (WCAG) 2.2 covers a wide range of recommendations for making web content more accessible. Following these guidelines will make content more accessible to a wider range of people with disabilities, including accommodations for blindness and low vision, deafness and hearing loss, limited movement, speech disabilit"
- **`cursor_subagents_delegation`** (official docs) — [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — cache [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — excerpt: "Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent."

## Delivery OS policy (no external official doc)

- **`stricter_production_rubric`** — Stricter visual rubric thresholds than prototype

Rules marked `authority: delivery_os_policy` in the manifest are intentional Delivery OS governance. They are not presented as externally mandated.

## Specialist subagent

`/delivery-router` delegates phase work to the **`delivery-ui-ux-review`** subagent (`.cursor/agents/delivery-ui-ux-review.md`) with isolated context per [Cursor Subagents](https://cursor.com/docs/subagents). The subagent reads `.cursor/skills/delivery-ui-ux-review/SKILL.md` as the workflow contract. After completion, delegate `delivery-verifier` before approval.

## For the AI agent

See [ai-commands.md](./ai-commands.md) — CLI commands the agent runs; you do not need to run these yourself.

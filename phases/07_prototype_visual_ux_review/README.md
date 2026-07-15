# Phase prototype visual ux review (07_prototype_visual_ux_review)

> Audience: review

**Product owners:** read [product-owner-guide.md](./product-owner-guide.md). Subagents used in this phase: [subagents/](./subagents/README.md).

## Purpose

Blocking prototype UI/UX review: desktop/mobile screenshots, WCAG AA checklist, visual rubric.

## When this phase starts

Phase 06 is approved and phase 07 interview is confirmed.

## When this phase ends

Desktop/mobile visual review and accessibility report evidence registered.

## What happens (step by step)

1. Answer phase 07 interview (UX review criteria, Frame.io upload location, accessibility expectations).
2. Capture desktop and mobile screenshots via browser MCP.
3. Run WCAG 6-item AA checklist validator.
4. Complete visual review rubric per journey.
5. Register prototype_visual_review and accessibility_report evidence.

## Artifacts produced

- `docs/delivery/evidence/prototype-visual-review.yaml`
- `docs/delivery/reviews/visual-review-rubric.yaml`
- `phases/07_prototype_visual_ux_review/subagents/`

## Required evidence (approval gate)

- `prototype_visual_review_desktop` (screenshot, browser_snapshot)
- `prototype_visual_review_mobile` (screenshot, browser_snapshot)
- `prototype_accessibility_review` (accessibility_report)


## Interview gate

Before this phase begins, you must answer the questions in [interview-gate.yaml](./interview-gate.yaml). The agent asks you in chat and records answers via CLI.


Frame.io upload location is confirmed in this phase's interview gate before stakeholder media uploads.

## Roles

| Role | Responsibility |
|------|----------------|
| Product owner / stakeholder | Review prototype visuals; may participate in Frame.io review in phase 08. |
| AI agent (Cursor) | Run delivery-ui-ux-review skill, browser evidence, WCAG validator. |

## Official documentation basis

See [official-doc-manifest.yaml](./official-doc-manifest.yaml) for the full research matrix. Per-rule fetched excerpts:

- **`wcag_aa_checklist`** (industry standard) — [https://www.w3.org/TR/WCAG22/](https://www.w3.org/TR/WCAG22/) — cache [`packages/official-docs/sources/wcag/wcag-22-spec.md`](../../packages/official-docs/sources/wcag/wcag-22-spec.md) — excerpt: "Web Content Accessibility Guidelines (WCAG) 2.2 covers a wide range of recommendations for making web content more accessible. Following these guidelines will make content more accessible to a wider range of people with disabilities, including accommodations for blindness and low vision, deafness and hearing loss, limited movement, speech disabilit"
- **`wai_aria_patterns`** (industry standard) — [https://www.w3.org/WAI/ARIA/apg/](https://www.w3.org/WAI/ARIA/apg/) — cache [`packages/official-docs/sources/wai/wai-aria-apg.md`](../../packages/official-docs/sources/wai/wai-aria-apg.md) — excerpt: "Accessibility resources free online from the international standards organization: W3C Web Accessibility Initiative (WAI). How to build accessibility semantics into web patterns and widgets Learn how to make accessible web components and widgets with ARIA roles, states and properties and by implementing keyboard support."
- **`cursor_subagents_delegation`** (official docs) — [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — cache [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — excerpt: "Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent."

## Delivery OS policy (no external official doc)

- **`frameio_location_interview`** — Frame.io folder location confirmed in phase 07 interview before stakeholder uploads
- **`desktop_mobile_evidence`** — Desktop and mobile screenshot evidence required

Rules marked `authority: delivery_os_policy` in the manifest are intentional Delivery OS governance. They are not presented as externally mandated.

## Specialist subagent

`/delivery-router` delegates phase work to the **`delivery-ui-ux-review`** subagent (`.cursor/agents/delivery-ui-ux-review.md`) with isolated context per [Cursor Subagents](https://cursor.com/docs/subagents). The subagent reads `.cursor/skills/delivery-ui-ux-review/SKILL.md` as the workflow contract. After completion, delegate `delivery-verifier` before approval.

## For the AI agent

See [ai-commands.md](./ai-commands.md) — CLI commands the agent runs; you do not need to run these yourself.

# Phase 07 — Prototype visual UX review (for product owners)

> Audience: review

## Research basis

Every step in this phase maps to a row in [official-doc-manifest.yaml](./official-doc-manifest.yaml). Cross-phase audit: [OFFICIAL_DOC_RESEARCH_REVIEW.md](../OFFICIAL_DOC_RESEARCH_REVIEW.md).

External authority toolkit caches under `packages/official-docs/sources/` are **HTTP-fetched** (not hand-written summaries). Each verified cache contains:

1. **Fetched public source** — verbatim excerpt from the official URL
2. **Delivery OS interpretation** — how we map the source to phase artifacts

ISO clause references are verified at `npm run validate:verified-sources`; EVS preview text is not stored in the repo.

Authority types follow [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md):

- **Official documentation** — vendor sources cited in the manifest
- **Industry standards** — ISO, W3C, and similar bodies cited in the manifest
- **Delivery OS policy** — explicit internal governance; not presented as an external mandate.

## In one sentence

Blocking prototype UI/UX review: desktop/mobile screenshots, WCAG AA checklist, visual rubric. Phase completes when: Desktop/mobile visual review and accessibility report evidence registered.

## What happens (summary)

**1. Interview — answer phase questions**

Answer the questions in [interview-gate.yaml](./interview-gate.yaml) (Frame.io upload location, Prototype UX review criteria). Each question in the guide below includes why we ask it and its documentation basis. The agent records answers via `delivery-os question answer`.

**2. Execute — via `delivery-ui-ux-review` subagent**

`/delivery-router` delegates phase work to [`delivery-ui-ux-review`](./subagents/delivery-ui-ux-review.md).

**3. Verify — via `delivery-verifier`**

Readonly checks after the specialist completes — see [delivery-verifier](./subagents/delivery-verifier.md). You may approve once the checklist below is confirmed.

Details for each part — including official doc sources — are below.

---

## What happens in this phase (and why)

### frameio location interview

**What we do:** Frame.io folder location confirmed in phase 07 interview before stakeholder uploads during Prototype visual UX review.

**Why (Delivery OS policy):** Frame.io folder location confirmed in phase 07 interview before stakeholder uploads. This is an explicit product governance decision — not an external mandate.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — manifest rule: `frameio_location_interview`

---

### wcag aa checklist

**What we do:** Scoped 6-item WCAG 2.2 AA checklist during Prototype visual UX review.

**Why (industry standard):** The fetched source states: Web Content Accessibility Guidelines (WCAG) 2.2 covers a wide range of recommendations for making web content more accessible. Following these guidelines will make content more accessible to a wider range of people with disabilities, including accommodations for blindness and low vision, deafness and hearing loss, limited movement, speech disabilit

**Source:** [https://www.w3.org/TR/WCAG22/](https://www.w3.org/TR/WCAG22/) — toolkit cache: [`packages/official-docs/sources/wcag/wcag-22-spec.md`](../../packages/official-docs/sources/wcag/wcag-22-spec.md) — manifest rule: `wcag_aa_checklist`

---

### wai aria patterns

**What we do:** ARIA APG for interaction patterns during Prototype visual UX review.

**Why (industry standard):** The fetched source states: Accessibility resources free online from the international standards organization: W3C Web Accessibility Initiative (WAI). How to build accessibility semantics into web patterns and widgets Learn how to make accessible web components and widgets with ARIA roles, states and properties and by implementing keyboard support.

**Source:** [https://www.w3.org/WAI/ARIA/apg/](https://www.w3.org/WAI/ARIA/apg/) — toolkit cache: [`packages/official-docs/sources/wai/wai-aria-apg.md`](../../packages/official-docs/sources/wai/wai-aria-apg.md) — manifest rule: `wai_aria_patterns`

---

### desktop mobile evidence

**What we do:** Desktop and mobile screenshot evidence required during Prototype visual UX review.

**Why (Delivery OS policy):** Desktop and mobile screenshot evidence required. This is an explicit product governance decision — not an external mandate.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — manifest rule: `desktop_mobile_evidence`

---

### cursor subagents delegation

**What we do:** Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents during Prototype visual UX review.

**Why (official documentation):** The fetched source states: Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent.

**Source:** [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — manifest rule: `cursor_subagents_delegation`

---
## Subagent delegation

**What we do:** `/delivery-router` delegates execution to [`delivery-ui-ux-review`](./subagents/delivery-ui-ux-review.md), then [`delivery-verifier`](./subagents/delivery-verifier.md) before approval.

**Why (official documentation):** The fetched source states: Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent.

**Source:** [cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — manifest rule: `cursor_subagents_delegation` — human instructions: [subagents/](./subagents/README.md)

---

## Interview gate

**What we do:** Before phase work proceeds, you answer interview questions in chat. The agent records confirmed answers via CLI. Each question below includes why we ask it and the documentation basis.

**Why (Delivery OS policy):** Delivery OS does not proceed on assumptions — interview answers become canonical requirements input recorded in `progress.yaml`.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — [interview-gate.yaml](./interview-gate.yaml) — canonical question catalog: `packages/schemas/interview-domains.yaml`

#### Frame.io upload location (`frameio_location`)

**Why (Delivery OS policy):** Frame.io folder hierarchy must be confirmed before stakeholder media uploads so review evidence lands in the correct client project path.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — manifest rule: `frameio_location_interview` — [interview-gate.yaml](./interview-gate.yaml)

- **What is the client name folder in the shared a-round Frame.io project?**
  - **Why we ask:** Upload scripts require the client folder name to target the correct Frame.io project branch.
- **What is the application name under 5. Programmering?**
  - **Why we ask:** Each application gets its own subfolder; wrong names break upload preflight and review reconciliation.
- **Has delivery-os frameio interview been run and confirmed for this repo?**
  - **Why we ask:** Confirms PO explicitly approved the upload location recorded in progress.yaml before any walkthrough upload.

#### Prototype UX review criteria (`prototype_ux_review`)

**Why (industry standard):** WCAG 2.2 and Delivery OS visual rubric thresholds must be confirmed before blocking prototype UX review runs. The fetched source states: Web Content Accessibility Guidelines (WCAG) 2.2 covers a wide range of recommendations for making web content more accessible. Following these guidelines will make content more accessible to a wider range of people with disabilities, including accommodations for blindness and low vision, deafness and hearing loss, limited movement, speech disabilit

**Source:** [https://www.w3.org/TR/WCAG22/](https://www.w3.org/TR/WCAG22/) — [`packages/official-docs/sources/wcag/wcag-22-spec.md`](../../packages/official-docs/sources/wcag/wcag-22-spec.md) — manifest rule: `wcag_accessibility_floor` — [interview-gate.yaml](./interview-gate.yaml)

- **Is WCAG 2.2 AA the acceptance floor for prototype review?**
  - **Why we ask:** Confirms accessibility floor matches standards-snapshot.yaml before WCAG checklist execution.
- **Which viewports must be reviewed — desktop only, or desktop and mobile?**
  - **Why we ask:** Viewport scope drives required screenshot evidence in visual-evidence QA.
- **What visual rubric score threshold blocks prototype approval?**
  - **Why we ask:** Makes rubric pass/fail criteria explicit for PO and Frame.io review cycles.

---

## What “done” means for you

Phase 07 is complete when all manifest-backed outcomes and output-contract criteria are true:

| Outcome | Reference |
|---------|-----------|
| Frame.io folder location confirmed in phase 07 interview before stakeholder uploads | `frameio_location_interview` |
| Scoped 6-item WCAG 2.2 AA checklist | `wcag_aa_checklist` |
| ARIA APG for interaction patterns | `wai_aria_patterns` |
| Desktop and mobile screenshot evidence required | `desktop_mobile_evidence` |
| Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | `cursor_subagents_delegation` |
| Desktop and mobile prototype screenshots registered for every registry journey that requires media (boundary journeys use boundary_review in the rubric) | (output contract) |
| Accessibility report registered (accessibility_report) | (output contract) |
| Visual review rubric completed at docs/delivery/reviews/visual-review-rubric.yaml | (output contract) |
| Frame.io package uploaded when Frame.io is enabled | (output contract) |
| Verified external source caches pass `npm run validate:verified-sources` | (fetch verification) |

You may approve this phase once the delivery team confirms the checklist above and interview answers are recorded.

---

## Common blockers (and what to ask the team)

| Situation | What to ask |
|-----------|-------------|
| Phase seems stuck | “Has `/delivery-router` delegated to `delivery-ui-ux-review`? What blockers remain in `progress.yaml`?” |
| Team runs work inline instead of delegating | “Are we using the `delivery-ui-ux-review` subagent, or skipping subagent delegation?” |
| Validation fails | “What did `delivery-os validate` report? Which manifest rule or output-contract item failed?” |
| Verifier skipped | “Did `delivery-verifier` run before approval?” |
| External source cache stale or missing | “Did the team run `npm run docs:build:verified-sources` and `npm run validate:verified-sources`?” |
| Interview incomplete | “Which interview domains in interview-gate.yaml are still unanswered?” |

---

## Further reading (this phase only)

- [Subagents used in this phase](./subagents/README.md) — `delivery-ui-ux-review` and `delivery-verifier`.
- [Phase technical guide](./README.md) — full phase spec for the delivery team and agents.
- [Official doc manifest](./official-doc-manifest.yaml) — research matrix for this phase.
- [Phase index](../README.md) — find other phases’ guides when you reach them.

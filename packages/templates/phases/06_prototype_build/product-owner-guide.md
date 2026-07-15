# Phase 06 — Prototype build (for product owners)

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

Build working prototype UI with visual flows and capture build evidence. Phase completes when: Prototype surfaces built, journey_visual_flow artifacts registered, build evidence captured.

## What happens (summary)

**1. Interview — answer phase questions**

Answer the questions in [interview-gate.yaml](./interview-gate.yaml) (Prototype build assumptions). Each question in the guide below includes why we ask it and its documentation basis. The agent records answers via `delivery-os question answer`.

**2. Execute — via `delivery-prototype` subagent**

`/delivery-router` delegates phase work to [`delivery-prototype`](./subagents/delivery-prototype.md).

**3. Verify — via `delivery-verifier`**

Readonly checks after the specialist completes — see [delivery-verifier](./subagents/delivery-verifier.md). You may approve once the checklist below is confirmed.

Details for each part — including official doc sources — are below.

---

## What happens in this phase (and why)

### journey visual flow

**What we do:** Visual flow artifact per journey during Prototype build.

**Why (Delivery OS policy):** Visual flow artifact per journey. This is an explicit product governance decision — not an external mandate.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — manifest rule: `journey_visual_flow`

---

### tailwind responsive

**What we do:** Responsive layout per Tailwind docs when stack uses Tailwind during Prototype build.

**Why (official documentation):** The fetched source states: Using responsive utility variants to build adaptive user interfaces. v 4.3 ⌘K Ctrl K Docs Blog Showcase Partners Plus Core concepts Responsive design Documentation Components Templates UI Kit Playground Course New Community Getting started Installation Editor setup Compatibility Upgrade guide Core concepts Styling with utility classes Hover, focus,

**Source:** [https://tailwindcss.com/docs/responsive-design](https://tailwindcss.com/docs/responsive-design) — toolkit cache: [`packages/official-docs/sources/tailwind/tailwind-responsive-design.md`](../../packages/official-docs/sources/tailwind/tailwind-responsive-design.md) — manifest rule: `tailwind_responsive`

---

### cursor subagents delegation

**What we do:** Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents during Prototype build.

**Why (official documentation):** The fetched source states: Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent.

**Source:** [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — manifest rule: `cursor_subagents_delegation`

---
## Subagent delegation

**What we do:** `/delivery-router` delegates execution to [`delivery-prototype`](./subagents/delivery-prototype.md), then [`delivery-verifier`](./subagents/delivery-verifier.md) before approval.

**Why (official documentation):** The fetched source states: Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent.

**Source:** [cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — manifest rule: `cursor_subagents_delegation` — human instructions: [subagents/](./subagents/README.md)

---

## Interview gate

**What we do:** Before phase work proceeds, you answer interview questions in chat. The agent records confirmed answers via CLI. Each question below includes why we ask it and the documentation basis.

**Why (Delivery OS policy):** Delivery OS does not proceed on assumptions — interview answers become canonical requirements input recorded in `progress.yaml`.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — [interview-gate.yaml](./interview-gate.yaml) — canonical question catalog: `packages/schemas/interview-domains.yaml`

#### Prototype build assumptions (`prototype_build_assumptions`)

**Why (Delivery OS policy):** Build-time shortcuts must be explicit so prototype review does not treat stubs as production-ready behavior.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — [interview-gate.yaml](./interview-gate.yaml)

- **Are design constitution screen specs confirmed for every prototype surface?**
  - **Why we ask:** Screen specs are the build contract — unconfirmed specs block visual UX review.
- **Which prototype shortcuts are acceptable (mock data, hardcoded flows)?**
  - **Why we ask:** Records intentional fakes so verifiers do not fail approved stubs.
- **What must not be faked in the prototype (permissions, destructive actions)?**
  - **Why we ask:** Safety-critical behavior must reflect real rules even in prototype phase.

---

## What “done” means for you

Phase 06 is complete when all manifest-backed outcomes and output-contract criteria are true:

| Outcome | Reference |
|---------|-----------|
| Visual flow artifact per journey | `journey_visual_flow` |
| Responsive layout per Tailwind docs when stack uses Tailwind | `tailwind_responsive` |
| Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | `cursor_subagents_delegation` |
| Prototype routes implemented on Herd .test domain | (output contract) |
| Journey markdown and walkthrough artifacts registered where required | (output contract) |
| Verified external source caches pass `npm run validate:verified-sources` | (fetch verification) |

You may approve this phase once the delivery team confirms the checklist above and interview answers are recorded.

---

## Common blockers (and what to ask the team)

| Situation | What to ask |
|-----------|-------------|
| Phase seems stuck | “Has `/delivery-router` delegated to `delivery-prototype`? What blockers remain in `progress.yaml`?” |
| Team runs work inline instead of delegating | “Are we using the `delivery-prototype` subagent, or skipping subagent delegation?” |
| Validation fails | “What did `delivery-os validate` report? Which manifest rule or output-contract item failed?” |
| Verifier skipped | “Did `delivery-verifier` run before approval?” |
| External source cache stale or missing | “Did the team run `npm run docs:build:verified-sources` and `npm run validate:verified-sources`?” |
| Interview incomplete | “Which interview domains in interview-gate.yaml are still unanswered?” |

---

## Further reading (this phase only)

- [Subagents used in this phase](./subagents/README.md) — `delivery-prototype` and `delivery-verifier`.
- [Phase technical guide](./README.md) — full phase spec for the delivery team and agents.
- [Official doc manifest](./official-doc-manifest.yaml) — research matrix for this phase.
- [Phase index](../README.md) — find other phases’ guides when you reach them.

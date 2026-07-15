# Phase 05 — Prototype planning (for product owners)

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

Plan prototype scope, screens, and design constitution before any prototype code is written. Phase completes when: Prototype plan artifact registered and phase approved.

## What happens (summary)

**1. Interview — answer phase questions**

Answer the questions in [interview-gate.yaml](./interview-gate.yaml) (Product design constitution, Prototype scope). Each question in the guide below includes why we ask it and its documentation basis. The agent records answers via `delivery-os question answer`.

**2. Execute — via `delivery-prototype` subagent**

`/delivery-router` delegates phase work to [`delivery-prototype`](./subagents/delivery-prototype.md).

**3. Verify — via `delivery-verifier`**

Readonly checks after the specialist completes — see [delivery-verifier](./subagents/delivery-verifier.md). You may approve once the checklist below is confirmed.

Details for each part — including official doc sources — are below.

---

## What happens in this phase (and why)

### design constitution

**What we do:** Product design constitution before prototype approval during Prototype planning.

**Why (Delivery OS policy):** Product design constitution before prototype approval. This is an explicit product governance decision — not an external mandate.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — manifest rule: `design_constitution`

---

### prototype plan artifact

**What we do:** Registered prototype_plan evidence during Prototype planning.

**Why (Delivery OS policy):** Registered prototype_plan evidence. This is an explicit product governance decision — not an external mandate.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — manifest rule: `prototype_plan_artifact`

---

### cursor subagents delegation

**What we do:** Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents during Prototype planning.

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

#### Product design constitution (`design_constitution`)

**Why (Delivery OS policy):** Delivery OS design constitution locks screen-level hierarchy, danger actions, and visual qualities before prototype build.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — [interview-gate.yaml](./interview-gate.yaml)

- **For the primary record-detail screen: what is the single primary action in the early workflow state versus the ready-for-next-step state?**
  - **Why we ask:** Prevents ambiguous primary CTAs that fail prototype UX review and stakeholder walkthrough.
- **What is the most dangerous user action in the app (e.g. destructive overwrite, wrong record match, bulk status change)?**
  - **Why we ask:** Danger actions require explicit guardrails in screen specs and prototype tests.
- **What must a field or mobile role user see above the fold on the primary task-detail screen?**
  - **Why we ask:** ISO 9241-210 task focus applies to mobile/field roles — captured before screen-spec generation.
- **Name three visual qualities the design must embody (e.g. calm, precise, capable).**
  - **Why we ask:** Positive design constitution traits guide prototype visual review rubric scoring.
- **Name three visual qualities the design must avoid (e.g. playful, dashboard-y, card-heavy).**
  - **Why we ask:** Anti-patterns block generic UI defaults that fail brand and workflow fit review.
- **Which platform convention is the primary UI reference for this product (existing design system, shadcn, Fluent, other)?**
  - **Why we ask:** Locks visual authority source recorded in phase 02 standards-snapshot for prototype planning.
- **Who confirms design constitution decisions — product owner only, or product owner plus designer?**
  - **Why we ask:** Establishes signoff accountability before screen specs become build contracts.

#### Prototype scope (`prototype_scope`)

**Why (Delivery OS policy):** Prototype scope must be bounded before build so stakeholder review covers agreed journeys — not the entire product surface.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — [interview-gate.yaml](./interview-gate.yaml)

- **Which journeys must the prototype cover for stakeholder review?**
  - **Why we ask:** Maps registry journeys to prototype plan evidence required for phase 05 approval.
- **Which screens can be stubbed vs must be fully interactive?**
  - **Why we ask:** Prevents over-build and under-demo failures in phase 08 stakeholder review.
- **What data may use fixtures vs must connect to real systems?**
  - **Why we ask:** Documents integration assumptions before prototype build starts.

---

## What “done” means for you

Phase 05 is complete when all manifest-backed outcomes and output-contract criteria are true:

| Outcome | Reference |
|---------|-----------|
| Product design constitution before prototype approval | `design_constitution` |
| Registered prototype_plan evidence | `prototype_plan_artifact` |
| Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | `cursor_subagents_delegation` |
| Prototype scope and route plan documented | (output contract) |
| Journey artifact plan covers non-waived registry journeys | (output contract) |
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

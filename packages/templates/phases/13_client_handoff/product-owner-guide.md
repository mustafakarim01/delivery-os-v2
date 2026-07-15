# Phase 13 — Client handoff (for product owners)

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

Prepare client handoff package: journey PDFs, walkthrough videos, signoffs, unresolved issues. Phase completes when: Handoff package complete, walkthrough QA passed, stakeholder signoff recorded.

## What happens (summary)

**1. Interview — answer phase questions**

Answer the questions in [interview-gate.yaml](./interview-gate.yaml) (Recovery, support, and handoff). Each question in the guide below includes why we ask it and its documentation basis. The agent records answers via `delivery-os question answer`.

**2. Execute — via `delivery-handoff` subagent**

`/delivery-router` delegates phase work to [`delivery-handoff`](./subagents/delivery-handoff.md).

**3. Verify — via `delivery-verifier`**

Readonly checks after the specialist completes — see [delivery-verifier](./subagents/delivery-verifier.md). You may approve once the checklist below is confirmed.

Details for each part — including official doc sources — are below.

---

## What happens in this phase (and why)

### walkthrough qa

**What we do:** Walkthrough content and recording QA before handoff during Client handoff.

**Why (Delivery OS policy):** Walkthrough content and recording QA before handoff. This is an explicit product governance decision — not an external mandate.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — manifest rule: `walkthrough_qa`

---

### unique journey media

**What we do:** Unique PDF and walkthrough per journey during Client handoff.

**Why (Delivery OS policy):** Unique PDF and walkthrough per journey. This is an explicit product governance decision — not an external mandate.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — manifest rule: `unique_journey_media`

---

### handoff signoff

**What we do:** stakeholder-walkthrough-signoff with po_explicit_video_approval during Client handoff.

**Why (Delivery OS policy):** stakeholder-walkthrough-signoff with po_explicit_video_approval. This is an explicit product governance decision — not an external mandate.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — manifest rule: `handoff_signoff`

---

### cursor subagents delegation

**What we do:** Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents during Client handoff.

**Why (official documentation):** The fetched source states: Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent.

**Source:** [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — manifest rule: `cursor_subagents_delegation`

---
## Subagent delegation

**What we do:** `/delivery-router` delegates execution to [`delivery-handoff`](./subagents/delivery-handoff.md), then [`delivery-verifier`](./subagents/delivery-verifier.md) before approval.

**Why (official documentation):** The fetched source states: Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent.

**Source:** [cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — manifest rule: `cursor_subagents_delegation` — human instructions: [subagents/](./subagents/README.md)

---

## Interview gate

**What we do:** Before phase work proceeds, you answer interview questions in chat. The agent records confirmed answers via CLI. Each question below includes why we ask it and the documentation basis.

**Why (Delivery OS policy):** Delivery OS does not proceed on assumptions — interview answers become canonical requirements input recorded in `progress.yaml`.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — [interview-gate.yaml](./interview-gate.yaml) — canonical question catalog: `packages/schemas/interview-domains.yaml`

#### Recovery, support, and handoff (`recovery`)

**Why (Delivery OS policy):** Client handoff package must document recovery, support, monitoring, and signoff paths before launch.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — [interview-gate.yaml](./interview-gate.yaml)

- **How should users recover from errors in production?**
  - **Why we ask:** Recovery flows belong in client-handoff.yaml and walkthrough content for stakeholder signoff.
- **What support or escalation path exists after launch?**
  - **Why we ask:** Documents operational support expectations — not implied post-go-live behavior.
- **What monitoring or alerting is required?**
  - **Why we ask:** Captures launch readiness observability requirements for handoff evidence.
- **What must be included in the client handoff package?**
  - **Why we ask:** Confirms handoff artifact scope per client-handoff.yaml before phase 13 approval.
- **Who provides final handoff signoff and walkthrough video approval?**
  - **Why we ask:** po_explicit_video_approval requires named accountable approver before walkthrough upload.

---

## What “done” means for you

Phase 13 is complete when all manifest-backed outcomes and output-contract criteria are true:

| Outcome | Reference |
|---------|-----------|
| Walkthrough content and recording QA before handoff | `walkthrough_qa` |
| Unique PDF and walkthrough per journey | `unique_journey_media` |
| stakeholder-walkthrough-signoff with po_explicit_video_approval | `handoff_signoff` |
| Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | `cursor_subagents_delegation` |
| client-handoff.yaml package complete with all non-waived journeys | (output contract) |
| Final approvals and unresolved issues documented | (output contract) |
| Verified external source caches pass `npm run validate:verified-sources` | (fetch verification) |

You may approve this phase once the delivery team confirms the checklist above and interview answers are recorded.

---

## Common blockers (and what to ask the team)

| Situation | What to ask |
|-----------|-------------|
| Phase seems stuck | “Has `/delivery-router` delegated to `delivery-handoff`? What blockers remain in `progress.yaml`?” |
| Team runs work inline instead of delegating | “Are we using the `delivery-handoff` subagent, or skipping subagent delegation?” |
| Validation fails | “What did `delivery-os validate` report? Which manifest rule or output-contract item failed?” |
| Verifier skipped | “Did `delivery-verifier` run before approval?” |
| External source cache stale or missing | “Did the team run `npm run docs:build:verified-sources` and `npm run validate:verified-sources`?” |
| Interview incomplete | “Which interview domains in interview-gate.yaml are still unanswered?” |

---

## Further reading (this phase only)

- [Subagents used in this phase](./subagents/README.md) — `delivery-handoff` and `delivery-verifier`.
- [Phase technical guide](./README.md) — full phase spec for the delivery team and agents.
- [Official doc manifest](./official-doc-manifest.yaml) — research matrix for this phase.
- [Phase index](../README.md) — find other phases’ guides when you reach them.

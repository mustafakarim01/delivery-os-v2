# Phase 04 — Workplace journey validation (for product owners)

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

Validate future-state journeys against real workplace operations in an on-site or live session with the client. Phase completes when: Workplace meeting completed, journeys confirmed or revised, phase approved.

## What happens (summary)

**1. Interview — answer phase questions**

Answer the questions in [interview-gate.yaml](./interview-gate.yaml) (Workplace journey validation). Each question in the guide below includes why we ask it and its documentation basis. The agent records answers via `delivery-os question answer`.

**2. Execute — via `delivery-workplace-validation` subagent**

`/delivery-router` delegates phase work to [`delivery-workplace-validation`](./subagents/delivery-workplace-validation.md).

**3. Verify — via `delivery-verifier`**

Readonly checks after the specialist completes — see [delivery-verifier](./subagents/delivery-verifier.md). You may approve once the checklist below is confirmed.

Details for each part — including official doc sources — are below.

---

## What happens in this phase (and why)

### workplace meeting

**What we do:** On-site or live validation of journeys with client staff during Workplace journey validation.

**Why (Delivery OS policy):** On-site or live validation of journeys with client staff. This is an explicit product governance decision — not an external mandate.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — manifest rule: `workplace_meeting`

---

### usability validation

**What we do:** Validate designs against real context of use during Workplace journey validation.

**Why (industry standard):** The fetched source states: Ergonomics of human-system interaction — Part 11: Usability: Definitions and concepts ISO 9241-11:2018 provides a framework for understanding the concept of usability and applying it to situations where people use interactive systems, and other types of systems (including built environments), and products (including industrial and consumer products

**Source:** [https://www.iso.org/standard/77520.html](https://www.iso.org/standard/77520.html) — toolkit cache: [`packages/official-docs/sources/iso/iso-9241-210-context-of-use.md`](../../packages/official-docs/sources/iso/iso-9241-210-context-of-use.md) — [`packages/official-docs/sources/iso/iso-9241-11-context-of-use.md`](../../packages/official-docs/sources/iso/iso-9241-11-context-of-use.md) — manifest rule: `usability_validation`

---

### cursor subagents delegation

**What we do:** Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents during Workplace journey validation.

**Why (official documentation):** The fetched source states: Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent.

**Source:** [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — manifest rule: `cursor_subagents_delegation`

---
## Subagent delegation

**What we do:** `/delivery-router` delegates execution to [`delivery-workplace-validation`](./subagents/delivery-workplace-validation.md), then [`delivery-verifier`](./subagents/delivery-verifier.md) before approval.

**Why (official documentation):** The fetched source states: Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent.

**Source:** [cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — manifest rule: `cursor_subagents_delegation` — human instructions: [subagents/](./subagents/README.md)

---

## Interview gate

**What we do:** Before phase work proceeds, you answer interview questions in chat. The agent records confirmed answers via CLI. Each question below includes why we ask it and the documentation basis.

**Why (Delivery OS policy):** Delivery OS does not proceed on assumptions — interview answers become canonical requirements input recorded in `progress.yaml`.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — [interview-gate.yaml](./interview-gate.yaml) — canonical question catalog: `packages/schemas/interview-domains.yaml`

#### Workplace journey validation (`workplace_validation`)

**Why (Delivery OS policy):** On-site workplace validation confirms drafted journeys match real client operations before prototype investment.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — manifest rule: `workplace_meeting` — [interview-gate.yaml](./interview-gate.yaml)

- **Who will attend the workplace validation meeting from the client side?**
  - **Why we ask:** Identifies accountable client staff for live journey walkthrough signoff.
- **Does each drafted journey match what happens at the client workplace in real operations?**
  - **Why we ask:** Validates future-state journeys against physical workflow — mandatory before prototype approval.
- **Which journeys need revision after workplace walkthrough?**
  - **Why we ask:** Records explicit rework scope instead of silent journey drift.
- **Are there boundary or out-of-scope journeys that need explicit waiver metadata?**
  - **Why we ask:** Boundary journeys require waiver metadata — cannot pass approval with fake evidence.

---

## What “done” means for you

Phase 04 is complete when all manifest-backed outcomes and output-contract criteria are true:

| Outcome | Reference |
|---------|-----------|
| On-site or live validation of journeys with client staff | `workplace_meeting` |
| Validate designs against real context of use | `usability_validation` |
| Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | `cursor_subagents_delegation` |
| On-site workplace meeting completed at client location | (output contract) |
| Every registry journey validated for business flow and physical flow | (output contract) |
| Critical journeys catalog fully mapped with no orphans | (output contract) |
| Verified external source caches pass `npm run validate:verified-sources` | (fetch verification) |

You may approve this phase once the delivery team confirms the checklist above and interview answers are recorded.

---

## Common blockers (and what to ask the team)

| Situation | What to ask |
|-----------|-------------|
| Phase seems stuck | “Has `/delivery-router` delegated to `delivery-workplace-validation`? What blockers remain in `progress.yaml`?” |
| Team runs work inline instead of delegating | “Are we using the `delivery-workplace-validation` subagent, or skipping subagent delegation?” |
| Validation fails | “What did `delivery-os validate` report? Which manifest rule or output-contract item failed?” |
| Verifier skipped | “Did `delivery-verifier` run before approval?” |
| External source cache stale or missing | “Did the team run `npm run docs:build:verified-sources` and `npm run validate:verified-sources`?” |
| Interview incomplete | “Which interview domains in interview-gate.yaml are still unanswered?” |

---

## Further reading (this phase only)

- [Subagents used in this phase](./subagents/README.md) — `delivery-workplace-validation` and `delivery-verifier`.
- [Phase technical guide](./README.md) — full phase spec for the delivery team and agents.
- [Official doc manifest](./official-doc-manifest.yaml) — research matrix for this phase.
- [Phase index](../README.md) — find other phases’ guides when you reach them.

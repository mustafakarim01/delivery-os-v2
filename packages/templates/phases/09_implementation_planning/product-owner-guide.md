# Phase 09 — Implementation planning (for product owners)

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

Plan implementation with trace rows linking journey, feature, acceptance criteria, and official doc refs. Phase completes when: implementation-plan.yaml and implementation-trace.yaml drafted.

## What happens (summary)

**1. Interview — answer phase questions**

Answer the questions in [interview-gate.yaml](./interview-gate.yaml) (Implementation scope). Each question in the guide below includes why we ask it and its documentation basis. The agent records answers via `delivery-os question answer`.

**2. Execute — via `delivery-implementation` subagent**

`/delivery-router` delegates phase work to [`delivery-implementation`](./subagents/delivery-implementation.md).

**3. Verify — via `delivery-verifier`**

Readonly checks after the specialist completes — see [delivery-verifier](./subagents/delivery-verifier.md). You may approve once the checklist below is confirmed.

Details for each part — including official doc sources — are below.

---

## What happens in this phase (and why)

### implementation trace

**What we do:** Trace rows link journey, feature, acceptance criteria, official doc refs during Implementation planning.

**Why (Delivery OS policy):** Trace rows link journey, feature, acceptance criteria, official doc refs. This is an explicit product governance decision — not an external mandate.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — manifest rule: `implementation_trace`

---

### adapter lock

**What we do:** Adapter locked before implementation phases during Implementation planning.

**Why (Delivery OS policy):** Adapter locked before implementation phases. This is an explicit product governance decision — not an external mandate.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — manifest rule: `adapter_lock`

---

### cursor subagents delegation

**What we do:** Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents during Implementation planning.

**Why (official documentation):** The fetched source states: Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent.

**Source:** [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — manifest rule: `cursor_subagents_delegation`

---
## Subagent delegation

**What we do:** `/delivery-router` delegates execution to [`delivery-implementation`](./subagents/delivery-implementation.md), then [`delivery-verifier`](./subagents/delivery-verifier.md) before approval.

**Why (official documentation):** The fetched source states: Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent.

**Source:** [cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — manifest rule: `cursor_subagents_delegation` — human instructions: [subagents/](./subagents/README.md)

---

## Interview gate

**What we do:** Before phase work proceeds, you answer interview questions in chat. The agent records confirmed answers via CLI. Each question below includes why we ask it and the documentation basis.

**Why (Delivery OS policy):** Delivery OS does not proceed on assumptions — interview answers become canonical requirements input recorded in `progress.yaml`.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — [interview-gate.yaml](./interview-gate.yaml) — canonical question catalog: `packages/schemas/interview-domains.yaml`

#### Implementation scope (`implementation_scope`)

**Why (industry standard):** ISO/IEC/IEEE 29148 traceability requires implementation scope to map approved requirements before coding. The fetched source states: Systems and software engineering — Life cycle processes — Requirements engineering — specifies the required processes implemented in the engineering activities that result in requirements for systems and software products (including services) throughout the life cycle; — provides guidelines for applying the requirements and requirements-related pro

**Source:** [https://www.iso.org/standard/72089.html](https://www.iso.org/standard/72089.html) — [`packages/official-docs/sources/iso/iso-29148-requirements.md`](../../packages/official-docs/sources/iso/iso-29148-requirements.md) — manifest rule: `requirements_traceability` — [interview-gate.yaml](./interview-gate.yaml)

- **Does the implementation plan cover every approved prototype journey and feature?**
  - **Why we ask:** Verifies no approved surface is orphaned before trace rows and sprint planning.
- **Which features are deferred post-launch?**
  - **Why we ask:** Documents explicit deferrals as not-in-scope — not silent omissions.
- **What trace rows must exist before coding starts?**
  - **Why we ask:** documentation-first-policy requires journey_id, feature_id, and official_doc_refs before implementation.

---

## What “done” means for you

Phase 09 is complete when all manifest-backed outcomes and output-contract criteria are true:

| Outcome | Reference |
|---------|-----------|
| Trace rows link journey, feature, acceptance criteria, official doc refs | `implementation_trace` |
| Adapter locked before implementation phases | `adapter_lock` |
| Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | `cursor_subagents_delegation` |
| Implementation plan artifacts approved | (output contract) |
| Upstream prototype approval verified | (output contract) |
| Verified external source caches pass `npm run validate:verified-sources` | (fetch verification) |

You may approve this phase once the delivery team confirms the checklist above and interview answers are recorded.

---

## Common blockers (and what to ask the team)

| Situation | What to ask |
|-----------|-------------|
| Phase seems stuck | “Has `/delivery-router` delegated to `delivery-implementation`? What blockers remain in `progress.yaml`?” |
| Team runs work inline instead of delegating | “Are we using the `delivery-implementation` subagent, or skipping subagent delegation?” |
| Validation fails | “What did `delivery-os validate` report? Which manifest rule or output-contract item failed?” |
| Verifier skipped | “Did `delivery-verifier` run before approval?” |
| External source cache stale or missing | “Did the team run `npm run docs:build:verified-sources` and `npm run validate:verified-sources`?” |
| Interview incomplete | “Which interview domains in interview-gate.yaml are still unanswered?” |

---

## Further reading (this phase only)

- [Subagents used in this phase](./subagents/README.md) — `delivery-implementation` and `delivery-verifier`.
- [Phase technical guide](./README.md) — full phase spec for the delivery team and agents.
- [Official doc manifest](./official-doc-manifest.yaml) — research matrix for this phase.
- [Phase index](../README.md) — find other phases’ guides when you reach them.

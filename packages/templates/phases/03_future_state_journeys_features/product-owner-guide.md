# Phase 03 — Future state journeys and features (for product owners)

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

Design future-state journeys and features with documentation-first mapping: every step links to a documented feature with official doc refs. Phase completes when: future-state-spec.yaml, journey/feature docs, and required artifacts are registered.

## What happens (summary)

**1. Interview — answer phase questions**

Answer the questions in [interview-gate.yaml](./interview-gate.yaml) (Data and persistence, Permissions and access control, Validation and business rules, Edge cases and failure handling). Each question in the guide below includes why we ask it and its documentation basis. The agent records answers via `delivery-os question answer`.

**2. Execute — via `delivery-future-state` subagent**

`/delivery-router` delegates phase work to [`delivery-future-state`](./subagents/delivery-future-state.md).

**3. Verify — via `delivery-verifier`**

Readonly checks after the specialist completes — see [delivery-verifier](./subagents/delivery-verifier.md). You may approve once the checklist below is confirmed.

Details for each part — including official doc sources — are below.

---

## What happens in this phase (and why)

### journey feature mapping

**What we do:** Every journey step maps to documented feature with official doc refs during Future state journeys and features.

**Why (Delivery OS policy):** Every journey step maps to documented feature with official doc refs. This is an explicit product governance decision — not an external mandate.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — manifest rule: `journey_feature_mapping`

---

### feature official doc refs

**What we do:** Each feature requires feature_official_doc_refs artifact during Future state journeys and features.

**Why (Delivery OS policy):** Each feature requires feature_official_doc_refs artifact. This is an explicit product governance decision — not an external mandate.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — manifest rule: `feature_official_doc_refs`

---

### requirements traceability

**What we do:** Structured requirements in future-state-spec.yaml during Future state journeys and features.

**Why (industry standard):** The fetched source states: Systems and software engineering — Life cycle processes — Requirements engineering — specifies the required processes implemented in the engineering activities that result in requirements for systems and software products (including services) throughout the life cycle; — provides guidelines for applying the requirements and requirements-related pro

**Source:** [https://www.iso.org/standard/72089.html](https://www.iso.org/standard/72089.html) — toolkit cache: [`packages/official-docs/sources/iso/iso-29148-requirements.md`](../../packages/official-docs/sources/iso/iso-29148-requirements.md) — manifest rule: `requirements_traceability`

---

### cursor subagents delegation

**What we do:** Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents during Future state journeys and features.

**Why (official documentation):** The fetched source states: Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent.

**Source:** [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — manifest rule: `cursor_subagents_delegation`

---
## Subagent delegation

**What we do:** `/delivery-router` delegates execution to [`delivery-future-state`](./subagents/delivery-future-state.md), then [`delivery-verifier`](./subagents/delivery-verifier.md) before approval.

**Why (official documentation):** The fetched source states: Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent.

**Source:** [cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — manifest rule: `cursor_subagents_delegation` — human instructions: [subagents/](./subagents/README.md)

---

## Interview gate

**What we do:** Before phase work proceeds, you answer interview questions in chat. The agent records confirmed answers via CLI. Each question below includes why we ask it and the documentation basis.

**Why (Delivery OS policy):** Delivery OS does not proceed on assumptions — interview answers become canonical requirements input recorded in `progress.yaml`.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — [interview-gate.yaml](./interview-gate.yaml) — canonical question catalog: `packages/schemas/interview-domains.yaml`

#### Data and persistence (`data`)

**Why (industry standard):** ISO/IEC/IEEE 29148 structured requirements must describe data created, retained, and traced through the life cycle. The fetched source states: Systems and software engineering — Life cycle processes — Requirements engineering — specifies the required processes implemented in the engineering activities that result in requirements for systems and software products (including services) throughout the life cycle; — provides guidelines for applying the requirements and requirements-related pro

**Source:** [https://www.iso.org/standard/72089.html](https://www.iso.org/standard/72089.html) — [`packages/official-docs/sources/iso/iso-29148-requirements.md`](../../packages/official-docs/sources/iso/iso-29148-requirements.md) — manifest rule: `requirements_traceability` — [interview-gate.yaml](./interview-gate.yaml)

- **What data is created, read, updated, or deleted?**
  - **Why we ask:** Defines CRUD scope for feature specs and acceptance criteria in future-state-spec.yaml.
- **What must be retained, archived, or deleted?**
  - **Why we ask:** Records retention rules as requirements — not implicit implementation assumptions.
- **What are the source-of-truth systems?**
  - **Why we ask:** Links data domains to systems confirmed in phase 01 for traceability.

#### Permissions and access control (`permissions`)

**Why (industry standard):** ISO/IEC/IEEE 29148 requires security and access constraints as structured requirements traceable to stakeholder needs. The fetched source states: Systems and software engineering — Life cycle processes — Requirements engineering — specifies the required processes implemented in the engineering activities that result in requirements for systems and software products (including services) throughout the life cycle; — provides guidelines for applying the requirements and requirements-related pro

**Source:** [https://www.iso.org/standard/72089.html](https://www.iso.org/standard/72089.html) — [`packages/official-docs/sources/iso/iso-29148-requirements.md`](../../packages/official-docs/sources/iso/iso-29148-requirements.md) — manifest rule: `requirements_traceability` — [interview-gate.yaml](./interview-gate.yaml)

- **What must be restricted by role, tenant, or ownership?**
  - **Why we ask:** Converts phase 01 role boundaries into enforceable future-state permission rules.
- **What actions require elevated approval?**
  - **Why we ask:** Documents approval gates as requirements before prototype permissions are built.
- **What audit trail is required?**
  - **Why we ask:** Captures compliance and accountability requirements for implementation trace rows.

#### Validation and business rules (`validation`)

**Why (industry standard):** ISO/IEC/IEEE 29148 defines attributes of good requirements including verifiable constraints and business rules. The fetched source states: Systems and software engineering — Life cycle processes — Requirements engineering — specifies the required processes implemented in the engineering activities that result in requirements for systems and software products (including services) throughout the life cycle; — provides guidelines for applying the requirements and requirements-related pro

**Source:** [https://www.iso.org/standard/72089.html](https://www.iso.org/standard/72089.html) — [`packages/official-docs/sources/iso/iso-29148-requirements.md`](../../packages/official-docs/sources/iso/iso-29148-requirements.md) — manifest rule: `requirements_traceability` — [interview-gate.yaml](./interview-gate.yaml)

- **What inputs are required and optional?**
  - **Why we ask:** Required fields become acceptance criteria and test expectations in feature specs.
- **What validation rules must always hold?**
  - **Why we ask:** Documents invariant business rules that journeys and features must enforce.
- **What business rules override defaults?**
  - **Why we ask:** Captures exceptions that alternate paths in journey specs must cover.

#### Edge cases and failure handling (`edge_cases`)

**Why (industry standard):** ISO/IEC/IEEE 29148 requires complete requirements including failure, boundary, and exceptional conditions. The fetched source states: Systems and software engineering — Life cycle processes — Requirements engineering — specifies the required processes implemented in the engineering activities that result in requirements for systems and software products (including services) throughout the life cycle; — provides guidelines for applying the requirements and requirements-related pro

**Source:** [https://www.iso.org/standard/72089.html](https://www.iso.org/standard/72089.html) — [`packages/official-docs/sources/iso/iso-29148-requirements.md`](../../packages/official-docs/sources/iso/iso-29148-requirements.md) — manifest rule: `requirements_traceability` — [interview-gate.yaml](./interview-gate.yaml)

- **What happens when required data is missing?**
  - **Why we ask:** Missing-data paths must appear in alternate_paths before implementation.
- **What happens when external systems fail?**
  - **Why we ask:** Integration failure handling becomes documented recovery requirements.
- **What manual workarounds exist today?**
  - **Why we ask:** Preserves operational reality from discovery — future state must address or explicitly retain workarounds.

---

## What “done” means for you

Phase 03 is complete when all manifest-backed outcomes and output-contract criteria are true:

| Outcome | Reference |
|---------|-----------|
| Every journey step maps to documented feature with official doc refs | `journey_feature_mapping` |
| Each feature requires feature_official_doc_refs artifact | `feature_official_doc_refs` |
| Structured requirements in future-state-spec.yaml | `requirements_traceability` |
| Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | `cursor_subagents_delegation` |
| Future-state journey docs and visual flows drafted | (output contract) |
| Registry journeys/features aligned with internal narrative | (output contract) |
| future-state-spec.yaml has non-empty journey_specs and feature_specs for every registry entry | (output contract) |
| Registry journey count matches critical-journeys catalog | (output contract) |
| Stakeholder confirmation deferred to workplace validation phase | (output contract) |
| Verified external source caches pass `npm run validate:verified-sources` | (fetch verification) |

You may approve this phase once the delivery team confirms the checklist above and interview answers are recorded.

---

## Common blockers (and what to ask the team)

| Situation | What to ask |
|-----------|-------------|
| Phase seems stuck | “Has `/delivery-router` delegated to `delivery-future-state`? What blockers remain in `progress.yaml`?” |
| Team runs work inline instead of delegating | “Are we using the `delivery-future-state` subagent, or skipping subagent delegation?” |
| Validation fails | “What did `delivery-os validate` report? Which manifest rule or output-contract item failed?” |
| Verifier skipped | “Did `delivery-verifier` run before approval?” |
| External source cache stale or missing | “Did the team run `npm run docs:build:verified-sources` and `npm run validate:verified-sources`?” |
| Interview incomplete | “Which interview domains in interview-gate.yaml are still unanswered?” |

---

## Further reading (this phase only)

- [Subagents used in this phase](./subagents/README.md) — `delivery-future-state` and `delivery-verifier`.
- [Phase technical guide](./README.md) — full phase spec for the delivery team and agents.
- [Official doc manifest](./official-doc-manifest.yaml) — research matrix for this phase.
- [Phase index](../README.md) — find other phases’ guides when you reach them.

# Phase 01 — Discovery current state (for product owners)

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

Document how the business works today: users, workflows, systems, and critical journeys — without treating legacy docs as truth. Phase completes when: Discovery artifacts exist, phase 01 interview is confirmed, and phase is approved.

## What happens (summary)

**1. Interview — answer phase questions**

Answer the questions in [interview-gate.yaml](./interview-gate.yaml) (Users and roles, Workflows and triggers, Existing systems and source of truth, Integrations and external systems). Each question in the guide below includes why we ask it and its documentation basis. The agent records answers via `delivery-os question answer`.

**2. Execute — via `delivery-discovery` subagent**

`/delivery-router` delegates phase work to [`delivery-discovery`](./subagents/delivery-discovery.md).

**3. Verify — via `delivery-verifier`**

Readonly checks after the specialist completes — see [delivery-verifier](./subagents/delivery-verifier.md). You may approve once the checklist below is confirmed.

Details for each part — including official doc sources — are below.

---

## What happens in this phase (and why)

### legacy intake

**What we do:** Evaluate and trace legacy documentation sources before reuse per ISO/IEC/IEEE 29148 §6.3 during Discovery current state.

**Why (industry standard):** The fetched source states: Systems and software engineering — Life cycle processes — Requirements engineering — specifies the required processes implemented in the engineering activities that result in requirements for systems and software products (including services) throughout the life cycle; — provides guidelines for applying the requirements and requirements-related pro

**Source:** [https://www.iso.org/standard/72089.html](https://www.iso.org/standard/72089.html) — toolkit cache: [`packages/official-docs/sources/iso/iso-29148-requirements.md`](../../packages/official-docs/sources/iso/iso-29148-requirements.md) — manifest rule: `legacy_intake`

---

### operational concept

**What we do:** Document business context and operational concept for existing systems per ISO/IEC/IEEE 15288 during Discovery current state.

**Why (industry standard):** The fetched source states: Systems and software engineering — System life cycle processes This document establishes a common framework of process descriptions for describing the life cycle of systems created by humans, defining a set of processes and associated terminology from an engineering viewpoint. These processes can be applied to systems of interest, their system elem

**Source:** [https://www.iso.org/standard/81702.html](https://www.iso.org/standard/81702.html) — toolkit cache: [`packages/official-docs/sources/iso/iso-15288-current-system.md`](../../packages/official-docs/sources/iso/iso-15288-current-system.md) — manifest rule: `operational_concept`

---

### context of use

**What we do:** Document users, tasks, and environment per ISO 9241-210 context of use before specification during Discovery current state.

**Why (industry standard):** The fetched source states: Ergonomics of human-system interaction — Part 210: Human-centred design for interactive systems This document provides requirements and recommendations for human-centred design principles and activities throughout the life cycle of computer-based interactive systems. It is intended to be used by those managing design processes, and is concerned wit

**Source:** [https://www.iso.org/standard/77520.html](https://www.iso.org/standard/77520.html) — toolkit cache: [`packages/official-docs/sources/iso/iso-9241-210-context-of-use.md`](../../packages/official-docs/sources/iso/iso-9241-210-context-of-use.md) — [`packages/official-docs/sources/iso/iso-9241-11-context-of-use.md`](../../packages/official-docs/sources/iso/iso-9241-11-context-of-use.md) — manifest rule: `context_of_use`

---

### cursor subagents delegation

**What we do:** Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents during Discovery current state.

**Why (official documentation):** The fetched source states: Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent.

**Source:** [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — manifest rule: `cursor_subagents_delegation`

---
## Subagent delegation

**What we do:** `/delivery-router` delegates execution to [`delivery-discovery`](./subagents/delivery-discovery.md), then [`delivery-verifier`](./subagents/delivery-verifier.md) before approval.

**Why (official documentation):** The fetched source states: Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent.

**Source:** [cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — manifest rule: `cursor_subagents_delegation` — human instructions: [subagents/](./subagents/README.md)

---

## Interview gate

**What we do:** Before phase work proceeds, you answer interview questions in chat. The agent records confirmed answers via CLI. Each question below includes why we ask it and the documentation basis.

**Why (Delivery OS policy):** Delivery OS does not proceed on assumptions — interview answers become canonical requirements input recorded in `progress.yaml`.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — [interview-gate.yaml](./interview-gate.yaml) — canonical question catalog: `packages/schemas/interview-domains.yaml`

#### Users and roles (`users_roles`)

**Why (industry standard):** ISO 9241-11 defines context of use as users, tasks, equipment, and environments — users and roles must be documented before specification. The fetched source states: Ergonomics of human-system interaction — Part 210: Human-centred design for interactive systems This document provides requirements and recommendations for human-centred design principles and activities throughout the life cycle of computer-based interactive systems. It is intended to be used by those managing design processes, and is concerned wit

**Source:** [https://www.iso.org/standard/77520.html](https://www.iso.org/standard/77520.html) — [`packages/official-docs/sources/iso/iso-9241-210-context-of-use.md`](../../packages/official-docs/sources/iso/iso-9241-210-context-of-use.md) — [`packages/official-docs/sources/iso/iso-9241-11-context-of-use.md`](../../packages/official-docs/sources/iso/iso-9241-11-context-of-use.md) — manifest rule: `context_of_use` — [interview-gate.yaml](./interview-gate.yaml)

- **Who are the primary users and what roles exist?**
  - **Why we ask:** Identifies the user component of context of use for existing-systems-map and role registry.
- **Which roles can perform which actions?**
  - **Why we ask:** Maps role boundaries needed for critical-journey steps and later permissions design in phase 03.
- **Are there admin, client, or stakeholder-only views?**
  - **Why we ask:** Surfaces permission and navigation boundaries that discovery journeys must reflect.
- **What goals and constraints define each role in ISO 9241-210 context of use?**
  - **Why we ask:** Captures goals and constraints per ISO 9241-210 human-centred design before future-state specification.

#### Workflows and triggers (`workflows`)

**Why (industry standard):** ISO/IEC/IEEE 15288 operational concept documents how operations actually run — workflows feed critical-journeys.yaml. The fetched source states: Systems and software engineering — System life cycle processes This document establishes a common framework of process descriptions for describing the life cycle of systems created by humans, defining a set of processes and associated terminology from an engineering viewpoint. These processes can be applied to systems of interest, their system elem

**Source:** [https://www.iso.org/standard/81702.html](https://www.iso.org/standard/81702.html) — [`packages/official-docs/sources/iso/iso-15288-current-system.md`](../../packages/official-docs/sources/iso/iso-15288-current-system.md) — manifest rule: `operational_concept` — [interview-gate.yaml](./interview-gate.yaml)

- **What starts each workflow?**
  - **Why we ask:** Triggers define journey entry points for current-state catalog and workplace validation later.
- **What are the ordered steps in the happy path?**
  - **Why we ask:** Happy-path steps become critical-journey sequences per ISO 15288 business/mission analysis inputs.
- **Where do handoffs occur between people or systems?**
  - **Why we ask:** Handoffs expose integration points and ownership gaps in existing-systems-map.

#### Existing systems and source of truth (`existing_systems`)

**Why (industry standard):** ISO/IEC/IEEE 29148 requires identifying and evaluating sources of needs; ISO 15288 business analysis needs the current information environment. The fetched source states: Systems and software engineering — Life cycle processes — Requirements engineering — specifies the required processes implemented in the engineering activities that result in requirements for systems and software products (including services) throughout the life cycle; — provides guidelines for applying the requirements and requirements-related pro

**Source:** [https://www.iso.org/standard/72089.html](https://www.iso.org/standard/72089.html) — [`packages/official-docs/sources/iso/iso-29148-requirements.md`](../../packages/official-docs/sources/iso/iso-29148-requirements.md) — [`packages/official-docs/sources/iso/iso-15288-current-system.md`](../../packages/official-docs/sources/iso/iso-15288-current-system.md) — manifest rule: `legacy_intake` — [interview-gate.yaml](./interview-gate.yaml)

- **Which systems are the source of truth for each major data domain today?**
  - **Why we ask:** Documents business/information environment (29148 StRS) for existing-systems-map.yaml.
- **Which systems are integrated vs manual spreadsheets or paper?**
  - **Why we ask:** Separates automated vs manual workflows that discovery evidence must capture.
- **Where do people re-enter the same data across systems?**
  - **Why we ask:** Surfaces duplication pain points and integration requirements for future-state design.
- **Which legacy systems must be replaced, retained, or bridged on day one?**
  - **Why we ask:** Classifies legacy scope before reuse — aligns with legacy_intake source evaluation.

#### Integrations and external systems (`integrations`)

**Why (industry standard):** ISO/IEC/IEEE 15288 covers systems of systems and external interfaces in the operational concept. The fetched source states: Systems and software engineering — System life cycle processes This document establishes a common framework of process descriptions for describing the life cycle of systems created by humans, defining a set of processes and associated terminology from an engineering viewpoint. These processes can be applied to systems of interest, their system elem

**Source:** [https://www.iso.org/standard/81702.html](https://www.iso.org/standard/81702.html) — [`packages/official-docs/sources/iso/iso-15288-current-system.md`](../../packages/official-docs/sources/iso/iso-15288-current-system.md) — manifest rule: `operational_concept` — [interview-gate.yaml](./interview-gate.yaml)

- **Which external systems must be integrated?**
  - **Why we ask:** Lists external dependencies for existing-systems-map and phase 03 integration features.
- **What is synchronous vs asynchronous?**
  - **Why we ask:** Interface timing affects journey alternate paths and implementation constraints.
- **What credentials or approvals are required?**
  - **Why we ask:** Captures access and governance blockers before integration design assumes open APIs.

---

## What “done” means for you

Phase 01 is complete when all manifest-backed outcomes and output-contract criteria are true:

| Outcome | Reference |
|---------|-----------|
| Evaluate and trace legacy documentation sources before reuse per ISO/IEC/IEEE 29148 §6.3 | `legacy_intake` |
| Document business context and operational concept for existing systems per ISO/IEC/IEEE 15288 | `operational_concept` |
| Document users, tasks, and environment per ISO 9241-210 context of use before specification | `context_of_use` |
| Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | `cursor_subagents_delegation` |
| Existing systems map and critical journeys catalog approved | (output contract) |
| Customer flow gap report closed (no unregistered operational flows) | (output contract) |
| Current-state journey docs approved per registry journey | (output contract) |
| Interview blocking questions resolved | (output contract) |
| Verified external source caches pass `npm run validate:verified-sources` | (fetch verification) |

You may approve this phase once the delivery team confirms the checklist above and interview answers are recorded.

---

## Common blockers (and what to ask the team)

| Situation | What to ask |
|-----------|-------------|
| Phase seems stuck | “Has `/delivery-router` delegated to `delivery-discovery`? What blockers remain in `progress.yaml`?” |
| Team runs work inline instead of delegating | “Are we using the `delivery-discovery` subagent, or skipping subagent delegation?” |
| Validation fails | “What did `delivery-os validate` report? Which manifest rule or output-contract item failed?” |
| Verifier skipped | “Did `delivery-verifier` run before approval?” |
| External source cache stale or missing | “Did the team run `npm run docs:build:verified-sources` and `npm run validate:verified-sources`?” |
| Interview incomplete | “Which interview domains in interview-gate.yaml are still unanswered?” |

---

## Further reading (this phase only)

- [Subagents used in this phase](./subagents/README.md) — `delivery-discovery` and `delivery-verifier`.
- [Phase technical guide](./README.md) — full phase spec for the delivery team and agents.
- [Official doc manifest](./official-doc-manifest.yaml) — research matrix for this phase.
- [Phase index](../README.md) — find other phases’ guides when you reach them.

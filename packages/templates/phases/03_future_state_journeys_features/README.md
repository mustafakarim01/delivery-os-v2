# Phase future state journeys features (03_future_state_journeys_features)

> Audience: review

**Product owners:** read [product-owner-guide.md](./product-owner-guide.md). Subagents used in this phase: [subagents/](./subagents/README.md).

## Purpose

Design future-state journeys and features with documentation-first mapping: every step links to a documented feature with official doc refs.

## When this phase starts

Phase 02 is approved and phase 03 interview is confirmed.

## When this phase ends

future-state-spec.yaml, journey/feature docs, and required artifacts are registered.

## What happens (step by step)

1. Answer phase 03 interview (data, permissions, validation, edge cases).
2. Draft future-state-spec.yaml with journey_specs and feature_specs.
3. Create journey markdown and design rationale per journey.
4. Create feature markdown, official-doc-refs, and design rationale per feature.
5. Run delivery-os validate --validation-mode ci.

## Artifacts produced

- `docs/delivery/future-state/future-state-spec.yaml`
- `docs/delivery/journeys/*/internal/`
- `docs/delivery/features/*/internal/`
- `phases/03_future_state_journeys_features/subagents/`

## Required evidence (approval gate)

- `future_state_spec` (approval_file)

- Journey artifact: `journey_markdown`
- Journey artifact: `journey_design_rationale`
- Feature artifact: `feature_markdown`
- Feature artifact: `feature_official_doc_refs`
- Feature artifact: `feature_design_rationale`

## Interview gate

Before this phase begins, you must answer the questions in [interview-gate.yaml](./interview-gate.yaml). The agent asks you in chat and records answers via CLI.


## Roles

| Role | Responsibility |
|------|----------------|
| Product owner / stakeholder | Review future-state drafts; formal stakeholder confirmation deferred to phase 04. |
| AI agent (Cursor) | Draft specs, register journey/feature artifacts, validate coverage. |

## Official documentation basis

See [official-doc-manifest.yaml](./official-doc-manifest.yaml) for the full research matrix. Per-rule fetched excerpts:

- **`requirements_traceability`** (industry standard) — [https://www.iso.org/standard/72089.html](https://www.iso.org/standard/72089.html) — cache [`packages/official-docs/sources/iso/iso-29148-requirements.md`](../../packages/official-docs/sources/iso/iso-29148-requirements.md) — excerpt: "Systems and software engineering — Life cycle processes — Requirements engineering — specifies the required processes implemented in the engineering activities that result in requirements for systems and software products (including services) throughout the life cycle; — provides guidelines for applying the requirements and requirements-related pro"
- **`cursor_subagents_delegation`** (official docs) — [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — cache [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — excerpt: "Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent."

## Delivery OS policy (no external official doc)

- **`journey_feature_mapping`** — Every journey step maps to documented feature with official doc refs
- **`feature_official_doc_refs`** — Each feature requires feature_official_doc_refs artifact

Rules marked `authority: delivery_os_policy` in the manifest are intentional Delivery OS governance. They are not presented as externally mandated.

## Specialist subagent

`/delivery-router` delegates phase work to the **`delivery-future-state`** subagent (`.cursor/agents/delivery-future-state.md`) with isolated context per [Cursor Subagents](https://cursor.com/docs/subagents). The subagent reads `.cursor/skills/delivery-future-state/SKILL.md` as the workflow contract. After completion, delegate `delivery-verifier` before approval.

## For the AI agent

See [ai-commands.md](./ai-commands.md) — CLI commands the agent runs; you do not need to run these yourself.

# Phase discovery current state (01_discovery_current_state)

> Audience: review

**Product owners:** read [product-owner-guide.md](./product-owner-guide.md). Subagents used in this phase: [subagents/](./subagents/README.md).

## Purpose

Document how the business works today: users, workflows, systems, and critical journeys — without treating legacy docs as truth.

## When this phase starts

Phase 00 is approved.

## When this phase ends

Discovery artifacts exist, phase 01 interview is confirmed, and phase is approved.

## What happens (step by step)

1. Run delivery-os legacy-intake and classify legacy sources.
2. Answer phase 01 interview (users, workflows, existing systems, integrations).
3. Produce existing-systems-map.yaml and critical-journeys.yaml.
4. Capture current-state evidence (screenshots, recordings).

## Artifacts produced

- `docs/delivery/discovery/existing-systems-map.yaml`
- `docs/delivery/discovery/critical-journeys.yaml`
- `phases/01_discovery_current_state/subagents/`

## Required evidence (approval gate)

- `current_state_capture` (browser_snapshot, screenshot, recording)
- `existing_systems_map` (approval_file)
- `critical_journeys_catalog` (approval_file)


## Interview gate

Before this phase begins, you must answer the questions in [interview-gate.yaml](./interview-gate.yaml). The agent asks you in chat and records answers via CLI.


## Roles

| Role | Responsibility |
|------|----------------|
| Product owner / stakeholder | Confirm interview answers reflect real business operations. |
| AI agent (Cursor) | Run legacy intake, discovery skill, evidence registration. |

## Official documentation basis

See [official-doc-manifest.yaml](./official-doc-manifest.yaml) for the full research matrix. Per-rule fetched excerpts:

- **`legacy_intake`** (industry standard) — [https://www.iso.org/standard/72089.html](https://www.iso.org/standard/72089.html) — cache [`packages/official-docs/sources/iso/iso-29148-requirements.md`](../../packages/official-docs/sources/iso/iso-29148-requirements.md) — excerpt: "Systems and software engineering — Life cycle processes — Requirements engineering — specifies the required processes implemented in the engineering activities that result in requirements for systems and software products (including services) throughout the life cycle; — provides guidelines for applying the requirements and requirements-related pro"
- **`operational_concept`** (industry standard) — [https://www.iso.org/standard/81702.html](https://www.iso.org/standard/81702.html) — cache [`packages/official-docs/sources/iso/iso-15288-current-system.md`](../../packages/official-docs/sources/iso/iso-15288-current-system.md) — excerpt: "Systems and software engineering — System life cycle processes This document establishes a common framework of process descriptions for describing the life cycle of systems created by humans, defining a set of processes and associated terminology from an engineering viewpoint. These processes can be applied to systems of interest, their system elem"
- **`context_of_use`** (industry standard) — [https://www.iso.org/standard/77520.html](https://www.iso.org/standard/77520.html) — cache [`packages/official-docs/sources/iso/iso-9241-210-context-of-use.md`](../../packages/official-docs/sources/iso/iso-9241-210-context-of-use.md) — excerpt: "Ergonomics of human-system interaction — Part 210: Human-centred design for interactive systems This document provides requirements and recommendations for human-centred design principles and activities throughout the life cycle of computer-based interactive systems. It is intended to be used by those managing design processes, and is concerned wit"
- **`cursor_subagents_delegation`** (official docs) — [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — cache [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — excerpt: "Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent."

## Delivery OS policy (no external official doc)

- None in this phase manifest.

Rules marked `authority: delivery_os_policy` in the manifest are intentional Delivery OS governance. They are not presented as externally mandated.

## Specialist subagent

`/delivery-router` delegates phase work to the **`delivery-discovery`** subagent (`.cursor/agents/delivery-discovery.md`) with isolated context per [Cursor Subagents](https://cursor.com/docs/subagents). The subagent reads `.cursor/skills/delivery-discovery/SKILL.md` as the workflow contract. After completion, delegate `delivery-verifier` before approval.

## For the AI agent

See [ai-commands.md](./ai-commands.md) — CLI commands the agent runs; you do not need to run these yourself.

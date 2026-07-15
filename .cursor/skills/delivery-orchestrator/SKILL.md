---
name: delivery-orchestrator
description: Orchestrates the strict delivery operating system for journey/feature based Cursor projects. Use when starting, migrating, validating, resetting, approving, or coordinating delivery work across phases, progress.yaml, registry.yaml, legacy docs, or delivery gates.
---
# @delivery-os/managed version=2.9.0

# Delivery Orchestrator

Use this skill as the delivery OS orchestration contract behind `delivery-router`.

## Preferred developer entrypoint

Developers should normally invoke `/delivery-router` in Cursor Plan Mode. `delivery-router` inspects progress, interview state, legacy state, adapter status, blockers, then **delegates phase work to specialist subagents** (`.cursor/agents/`) with isolated context per [Cursor Subagents](https://cursor.com/docs/subagents) — toolkit cache: `packages/official-docs/sources/cursor/cursor-subagents.md`. Each subagent reads its matching skill under `.cursor/skills/` as the workflow contract.

## Non-negotiables

- Treat `docs/delivery/progress.yaml` as canonical state.
- Run `delivery-os status` before phase work when available.
- Never directly mark approvals/statuses in `progress.yaml`; use `delivery-os approve` and `delivery-os invalidate`.
- Never skip a fixed lifecycle phase without an explicit `not_applicable` exception approved via CLI.
- Legacy docs and existing code are evidence, not truth, until classified.
- After meaningful changes, run `delivery-os iteration-close` and `delivery-os validate`.

## Fixed lifecycle

1. `00_project_setup`
2. `02_research_and_standards`
3. `01_discovery_current_state`
4. `03_future_state_journeys_features`
5. `04_workplace_journey_validation`
6. `05_prototype_planning`
7. `06_prototype_build`
8. `07_prototype_visual_ux_review`
9. `08_prototype_approval`
10. `09_implementation_planning`
11. `10_implementation`
12. `11_refactor_and_code_quality_review`
13. `12_production_visual_ux_review`
14. `13_client_handoff`

## Progress model

Track progress at journey + feature level, with phase-level rollups. Screens, components, screenshots, recordings, tests, docs, and approvals are evidence attached to journeys/features.

## Invalidation model

When an upstream artifact changes, invalidate downstream approvals for the affected journey/feature with `delivery-os invalidate`. Shared foundation changes require explicit affected-scope selection. Do not let Cursor guess silently.

## Legacy-doc intake

Before using old project docs, run `delivery-os legacy-intake`. Classify each old source as approved requirement, observed behavior, outdated artifact, conflicting source, or unknown status. Conflicting and unknown legacy sources cannot become canonical journey/feature requirements without a user decision.

## First action in any project

Open `phases/README.md` for the canonical 14-phase map. If `docs/delivery/progress.yaml` does not exist, initialize the delivery structure. If legacy docs exist, classify them before discovery/future-state migration. Before each phase, run the phase interview gate: `delivery-os interview seed --phase <phase_id>` then `delivery-os interview start --phase <phase_id>`.

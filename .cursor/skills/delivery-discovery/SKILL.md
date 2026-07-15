---
name: delivery-discovery
description: Documents current-state workflows, users, systems, rules, edge cases, pain points, constraints, and legacy-source classifications after the exhaustive interview is complete. Use for current-state journey evidence, not initial requirement guessing.
---
# @delivery-os/managed version=2.9.0
# @delivery-os/managed version=2.8.0
# @delivery-os/managed version=2.6.0

# Delivery Discovery

Use this skill for `01_discovery_current_state` after `delivery-interview` is complete.

## Non-negotiables

- Do not start discovery docs while interview questions remain blocking.
- Treat `docs/delivery/progress.yaml` as canonical state.
- Run `delivery-os status` before phase work when available.
- Never directly mark approvals/statuses in `progress.yaml`; use `delivery-os approve`.
- Legacy docs and existing code are evidence, not truth, until classified.
- After meaningful changes, run `delivery-os iteration-close` and `delivery-os validate`.

## Discovery standard

Capture confirmed facts, inferred recommendations, unresolved assumptions, conflicting sources, and blocked decisions separately.

Confirmed facts must come from user-confirmed interview answers or classified legacy evidence.

Cover users, roles, triggers, workflow steps, data, systems, handoffs, permissions, validation, edge cases, failure/recovery paths, manual workarounds, and business rules.

## Existing systems layer (required before phase 02 approval)

Per ISO/IEC/IEEE 15288 operational concept and ISO 29148 business/information environment:

1. Document current systems in `docs/delivery/discovery/existing-systems-map.yaml`.
2. Run `delivery-os app-surface scan` and reconcile `progress.yaml` `app_surfaces.records` via `delivery-app-surface-inventory`.
3. Catalog all business-critical journeys in `docs/delivery/discovery/critical-journeys.yaml` — count must match real application flows, not a single mega-journey.
4. Run `delivery-customer-flow-auditor` and close blocking issues before phase 03.
5. Register discovery evidence with artifact roles `existing_systems_map` and `critical_journeys_catalog`.
6. Each critical journey must reference known systems, list physical touchpoints when `has_onsite_steps` is true, and set `maps_to_journey_id` before phase 03.

## Legacy handling

Per ISO/IEC/IEEE 29148 §6.3, all sources of needs must be identified and evaluated; initial concerns are not requirements until analyzed. Delivery OS operationalizes this via `delivery-os legacy-intake` and `legacy-source-map.yaml`.

Old docs can seed questions and evidence only after classification in `legacy-source-map.yaml`. If old docs conflict with user answers or code, create a conflict issue instead of choosing silently.

## Output

Create journey-scoped discovery docs under `docs/delivery/journeys/Journey-NNN/current-state.md` and register journey artifacts:

- journey markdown spec
- visual flow
- client PDF
- walkthrough video

---
name: delivery-future-state
description: Designs future-state journeys, features, acceptance criteria, business logic, validation rules, and edge cases from approved discovery and confirmed interview answers. Use when defining what the product should do before prototype or implementation work.
---
# @delivery-os/managed version=3.0.0

# Delivery Future State

Use this skill for `03_future_state_journeys_features`.

Primary artifacts:

- `docs/delivery/future-state/future-state-spec.yaml`
- schema: `packages/schemas/delivery-future-state-spec.schema.json`
- phase evidence role: `future_state_spec`

## Non-negotiables

- Do not start future-state work while interview questions remain blocking.
- Treat `docs/delivery/progress.yaml` as canonical state.
- Run `delivery-os status` before phase work when available.
- Never directly mark approvals/statuses in `progress.yaml`; use `delivery-os approve`.
- Legacy docs and existing code are evidence, not truth, until classified.
- After meaningful changes, run `delivery-os iteration-close` and `delivery-os validate`.

## Future-state standard

Every journey and feature must have stable IDs in `docs/delivery/registry.yaml` and matching docs.

Required per journey/feature:

- actor and goal
- trigger and preconditions
- happy path
- alternate paths
- validation rules
- permission rules
- edge cases
- failure/recovery states
- acceptance criteria
- UI states implied by the business logic
- evidence links to confirmed interview answers and legacy classifications

Do not advance to prototype planning with thin journey docs or ad-hoc feature lists.

Register the future-state spec with the explicit artifact role:

```bash
delivery-os evidence add \
  --path docs/delivery/future-state/future-state-spec.yaml \
  --type approval_file \
  --phase 03_future_state_journeys_features \
  --artifact-role future_state_spec
```

At this phase, each journey must also have registered `journey_markdown` evidence. Each journey and feature needs `design-rationale.yaml` with all three pillars (`official_documentation`, `user_role`, `visual_identity`) when `design-standards-decision.yaml` exists. After rationale edits, `/delivery-router` runs the brief remediation pipeline — do not skip sync.

Visual flow, PDF, and walkthrough media are required later in the lifecycle and cannot be substituted backward.

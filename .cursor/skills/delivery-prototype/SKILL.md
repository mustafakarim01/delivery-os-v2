---
name: delivery-prototype
description: Plans and builds prototypes from approved future-state journeys/features with visual evidence and blocking review readiness. Use for prototype planning and prototype build phases.
---
# @delivery-os/managed version=2.9.0

# Delivery Prototype

Use this skill for `05_prototype_planning` and `06_prototype_build`.

Primary planning artifacts:

- `docs/delivery/prototype/prototype-plan.yaml` (`artifact_role: prototype_plan`)
- `docs/delivery/prototype/prototype-state-matrix.yaml` (`artifact_role: prototype_state_matrix`)
- schemas:
  - `packages/schemas/delivery-prototype-plan.schema.json`
  - `packages/schemas/delivery-prototype-state-matrix.schema.json`

## Non-negotiables

- Do not prototype before interview completion and approved future-state docs exist.
- Treat `docs/delivery/progress.yaml` as canonical state.
- Use `delivery-os approve` for phase transitions.
- Capture browser evidence with `delivery-os evidence add`.

## Prototype standard

Prototype only the approved journey/feature scope. Record assumptions, unresolved questions, and visual evidence paths. Do not treat prototype shortcuts as production requirements.

Register planning evidence with explicit artifact roles:

```bash
delivery-os evidence add \
  --path docs/delivery/prototype/prototype-plan.yaml \
  --type approval_file \
  --phase 05_prototype_planning \
  --artifact-role prototype_plan
```

During build, register capture evidence with `--artifact-role prototype_build_capture` and register journey visual flows through `delivery-os journey artifact add --type journey_visual_flow`.

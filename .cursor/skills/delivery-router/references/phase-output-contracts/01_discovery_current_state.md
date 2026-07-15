# @delivery-os/managed version=2.9.0
# Phase discovery current state — Discovery current state output contract

Canonical human guide: `phases/01_discovery_current_state/README.md`

## Done looks like

- Existing systems map and critical journeys catalog approved
- Customer flow gap report closed (no unregistered operational flows)
- Current-state journey docs approved per registry journey
- Interview blocking questions resolved

## Required evidence types
- current_state_capture: browser_snapshot, screenshot, recording
- existing_systems_map: approval_file
- critical_journeys_catalog: approval_file

## Validation loop

```bash
node scripts/delivery-os.mjs validate --validation-mode ci
node scripts/delivery-os.mjs approve --phase 01_discovery_current_state
```

Only proceed when validation passes or blockers are explicitly remediated.

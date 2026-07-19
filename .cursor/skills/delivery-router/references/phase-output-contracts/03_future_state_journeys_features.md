# @delivery-os/managed version=3.0.0
# Phase future state journeys features — Future state journeys and features output contract

Canonical human guide: `phases/03_future_state_journeys_features/README.md`

## Done looks like

- Future-state journey docs and visual flows drafted
- Registry journeys/features aligned with internal narrative
- future-state-spec.yaml has non-empty journey_specs and feature_specs for every registry entry
- Registry journey count matches critical-journeys catalog
- Stakeholder confirmation deferred to workplace validation phase

## Required evidence types
- future_state_spec: approval_file

## Required journey artifacts
- journey_markdown
- journey_design_rationale

## Validation loop

```bash
node scripts/delivery-os.mjs app-surface validate
node scripts/delivery-os.mjs validate --validation-mode ci
```

Only proceed when validation passes or blockers are explicitly remediated.

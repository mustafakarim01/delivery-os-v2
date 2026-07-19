---
name: delivery-workplace-validation
description: Conducts mandatory on-site workplace journey validation after future-state drafts exist. Schedule the client workplace meeting, walk business and physical flows, and confirm every future-state journey covers critical business journeys before prototype planning.
---
# @delivery-os/managed version=3.0.0

# Delivery Workplace Validation

Use this skill for `04_workplace_journey_validation` after phase `03_future_state_journeys_features` is approved.

## Non-negotiables

- Do not start workplace validation until future-state journey drafts and registry artifacts exist.
- Critical-journeys catalog at `docs/delivery/discovery/critical-journeys.yaml` must be present.
- Treat `docs/delivery/progress.yaml` as canonical state.
- Never directly mark approvals/statuses in `progress.yaml`; use `delivery-os approve`.
- Do not approve phase 04 without a completed on-site meeting record.
- After meaningful changes, run `delivery-os iteration-close` and `delivery-os validate`.

## Meeting playbook

1. Prompt the user to schedule an on-site meeting at the client workplace:
   `delivery-os workplace-validation meeting schedule --date YYYY-MM-DD --location "Client workplace address"`
2. Bring `critical-journeys.yaml` and future-state journey drafts to the meeting.
3. Walk business flow and physical workplace flow for each critical journey.
4. For each registry journey, confirm business and physical coverage:
   `delivery-os workplace-validation journey confirm --journey Journey-001 --business-flow confirmed --physical-flow confirmed --critical-journey-ref CJ-001`
5. Record human-readable notes in `docs/delivery/discovery/workplace-validation-meeting.md`.
6. Update `docs/delivery/discovery/workplace-validation.yaml` and register evidence with artifact role `workplace_validation_meeting`.
7. Mark meeting complete: `delivery-os workplace-validation meeting complete`
8. If gaps exist, file issues under `docs/delivery/issues/` and invalidate phase 03 before re-validating.

## Output artifacts

- `docs/delivery/discovery/workplace-validation.yaml`
- `docs/delivery/discovery/workplace-validation-meeting.md`
- Phase 04 evidence: `workplace_validation_meeting` (approval_file)

## Validation loop

```bash
delivery-os workplace-validation status
delivery-os validate
delivery-os approve --phase 04_workplace_journey_validation
```

Only proceed to prototype planning when phase 04 is approved.

# @delivery-os/managed version=3.0.0
# Phase workplace journey validation — Workplace journey validation output contract

Canonical human guide: `phases/04_workplace_journey_validation/README.md`

## Done looks like

- On-site workplace meeting completed at client location
- Every registry journey validated for business flow and physical flow
- Critical journeys catalog fully mapped with no orphans

## Required evidence types
- workplace_validation_meeting: approval_file

## Validation loop

```bash
node scripts/delivery-os.mjs workplace-validation status
node scripts/delivery-os.mjs validate
node scripts/delivery-os.mjs approve --phase 04_workplace_journey_validation
```

Only proceed when validation passes or blockers are explicitly remediated.

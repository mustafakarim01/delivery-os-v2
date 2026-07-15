# @delivery-os/managed version=2.9.0
# Phase client handoff — Client handoff output contract

Canonical human guide: `phases/13_client_handoff/README.md`

## Done looks like

- client-handoff.yaml package complete with all non-waived journeys
- Final approvals and unresolved issues documented

## Required evidence types
- client_handoff_package: approval_file
- client_handoff_signoff: approval_file, external_feedback

## Required journey artifacts
- journey_pdf
- walkthrough_video

## Validation loop

```bash
node scripts/delivery-os.mjs validate
```

Only proceed when validation passes or blockers are explicitly remediated.

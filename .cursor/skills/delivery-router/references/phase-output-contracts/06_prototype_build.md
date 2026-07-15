# @delivery-os/managed version=2.9.0
# Phase prototype build — Prototype build output contract

Canonical human guide: `phases/06_prototype_build/README.md`

## Done looks like

- Prototype routes implemented on Herd .test domain
- Journey markdown and walkthrough artifacts registered where required

## Required evidence types
- prototype_build_capture: browser_snapshot, screenshot, recording

## Required journey artifacts
- journey_visual_flow

## Validation loop

```bash
node scripts/delivery-os.mjs validate
```

Only proceed when validation passes or blockers are explicitly remediated.

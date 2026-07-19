---
name: delivery-education
description: Creates advisory developer education briefs for high-impact architecture or workflow changes and records understanding checkpoints. Use when implementation changes benefit from explicit team comprehension.
---
# @delivery-os/managed version=3.0.0

# Delivery Education

Use this skill for high-impact understanding checkpoints.

Primary education artifact:

- `docs/delivery/education/education-brief.yaml`
- schema: `packages/schemas/delivery-education-brief.schema.json`
- artifact role: `education_brief`

## Non-negotiables

- Education briefs must map to journey/feature scope.
- Education artifacts are advisory support, not a hard approval gate.
- Capture understanding checkpoints for complex architectural changes, but do not block phase approval solely on missing education artifacts.

When education evidence is captured, register it explicitly:

```bash
delivery-os evidence add \
  --path docs/delivery/education/education-brief.yaml \
  --type approval_file \
  --phase 10_implementation \
  --artifact-role education_brief
```

Use the phase that actually owns the education checkpoint; do not backdate it.

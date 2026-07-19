---
name: delivery-refactor-quality
description: Reviews touched-surface code quality, stale code, and refactor debt before downstream approval. Use during refactor and code quality review phases.
---
# @delivery-os/managed version=3.0.0

# Delivery Refactor Quality

Use this skill for `11_refactor_and_code_quality_review`.

Primary review artifact:

- `docs/delivery/reviews/refactor-technical-debt-review.yaml`
- schema: `packages/schemas/delivery-refactor-technical-debt-review.schema.json`
- artifact role: `refactor_quality_review`

## Non-negotiables

- Review only touched surfaces plus directly affected dependencies.
- Record technical debt explicitly when accepted.
- Block approval when required tests or refactor cleanup are missing.

Register review evidence with:

```bash
delivery-os evidence add \
  --path docs/delivery/reviews/refactor-technical-debt-review.yaml \
  --type approval_file \
  --phase 11_refactor_and_code_quality_review \
  --artifact-role refactor_quality_review
```

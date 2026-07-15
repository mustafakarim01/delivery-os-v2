---
name: delivery-feature-artifacts
description: Enforces per-feature markdown spec, official doc refs, and review summary artifacts before feature approval or implementation. Use when creating, reviewing, or approving feature documentation.
---
# @delivery-os/managed version=2.9.0

# Delivery Feature Artifacts

Every feature must have required artifacts registered before approval or implementation:

1. `feature_markdown` - full feature spec (`internal/feature-spec.md`)
2. `feature_official_doc_refs` - authoritative citations (`internal/official-doc-refs.yaml`)
3. `feature_design_rationale` - three-pillar design rationale (`internal/design-rationale.yaml`)
4. `feature_review_summary` - plain-language summary for human review (`review/feature-summary.md`)

## Required paths

```text
docs/delivery/features/Feature-001-checkout-submit/review/feature-summary.md
docs/delivery/features/Feature-001-checkout-submit/internal/feature-spec.md
docs/delivery/features/Feature-001-checkout-submit/internal/official-doc-refs.yaml
```

## Register artifacts

```bash
delivery-os feature artifact add --feature Feature-001 --type feature_markdown --path docs/delivery/features/Feature-001-checkout-submit/internal/feature-spec.md
delivery-os feature artifact add --feature Feature-001 --type feature_official_doc_refs --path docs/delivery/features/Feature-001-checkout-submit/internal/official-doc-refs.yaml
delivery-os feature artifact add --feature Feature-001 --type feature_review_summary --path docs/delivery/features/Feature-001-checkout-submit/review/feature-summary.md
```

## Non-negotiables

- Do not approve or implement a feature without all three artifacts.
- Every `official_doc_refs` entry must cite `standard_id` from `research/standards-snapshot.yaml` or a toolkit `packages/official-docs/sources/` path.
- Cite **specific documentation sections** (guide pages or anchored headings), not framework docs root URLs such as `https://laravel.com/docs/13.x`.
- Include a human-readable `topic` per ref so `review/official-doc-refs.md` is useful to product owners.
- Every feature must be referenced by at least one journey step `feature_ids` in `future-state/future-state-spec.yaml`.
- Follow `docs/delivery/documentation-first-policy.md`; use audience badges on every document.
- Human-review files live under `review/`; AI/machine files under `internal/`.
- After editing machine `official-doc-refs.yaml`, run `delivery-os sync review-official-docs` to refresh owner-facing review copies.

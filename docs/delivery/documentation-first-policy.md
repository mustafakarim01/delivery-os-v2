# Documentation-First Policy

> Audience: review

This project follows **documentation-first** delivery. No journey, feature, or implementation work may proceed without authoritative documentation.

## Non-negotiables

1. **No journey or feature doc without official doc refs.** Every journey spec and feature spec must cite `official_doc_refs` tied to phase 02 `research/standards-snapshot.yaml` or the toolkit cache under `packages/official-docs/sources/`.
2. **No code without mapped journey + feature + acceptance criteria + official doc refs.** Implementation trace rows must link `journey_id`, `feature_id`, acceptance criteria, and `official_doc_refs`.
3. **No journey step without a corresponding feature doc.** Every step in `happy_path` and `alternate_paths` must reference at least one `feature_id` that has registered `feature_markdown` and `feature_official_doc_refs` artifacts.
4. **No material design or code decision without an accepted decision record.** Material decisions must be recorded in `docs/delivery/decisions/` with typed `authority_refs` (vendor docs, standards, confirmed stakeholder evidence, user research, brand authority, or explicit product-owner judgment). AI output, repository code, and prior Delivery OS artifacts may be proposals or observed evidence only — never primary authority.

## Audience badges

Every delivery document must declare its audience at the top:

- `> Audience: review` — files you should read and approve (under `review/` folders and `REVIEW-INDEX.md`)
- `> Audience: internal (AI/machine)` — machine specs, manifests, and regeneration metadata (under `internal/` folders)

## Where to look

| What you review | Where |
|-----------------|-------|
| Everything needing human review | [`REVIEW-INDEX.md`](REVIEW-INDEX.md) |
| Journey stakeholder packages | `journeys/*/review/` |
| Feature summaries | `features/*/review/` |
| Machine specs and official doc refs | `journeys/*/internal/`, `features/*/internal/` |
| Standards authority | `research/standards-snapshot.yaml` |

## Enforcement

`delivery-os validate` fails when any of the non-negotiables above are violated. Cursor rules `delivery-documentation-first` and `delivery-governance-gate` enforce the same constraints during agent work.

# Phase 03 decision brief

> Audience: review

**Decision requested:** send this revised contract to independent verification, request a specific change, or request more evidence. Do not approve yet.

## Operational contract

The new major is Laravel-only, contract-first, router-first, and designed for one builder working with a product owner. Eight distinct future journeys map all eight current critical flows. Twenty-four capabilities define 240 dimension-specific acceptance criteria and 24 structured benchmark profiles, including explicit role authorization, validation, privacy, security, performance, resilience, failure/recovery, and operations behavior.

## Consequence and tradeoff

- **Consequence:** Delivery decisions, generated behavior, enforcement, release, deployment, operations, and improvement become traceable to one versioned contract.
- **Tradeoff:** Unsupported projects, missing authority, incomplete evidence, provider outages, and unsafe production actions stop affected scope instead of receiving defaults.
- **Cost:** More up-front context, evidence, CI, accessibility/security/privacy work, adapter research, and operational preparation.
- **Example:** An unavailable review adapter is reported as unavailable; repository evidence is accepted only when policy explicitly declares it equivalent.

## Quantitative coverage

- Current critical journeys: 8/8 mapped.
- Future journeys: 8, each with unique preconditions, actor actions, three alternate/error/degraded paths, and recovery outcomes.
- Features: 24.
- Acceptance criteria: 240 across ten explicit dimensions per feature.
- Journey steps: 88/88 mapped to features.
- Official references: 104 directly selected refs; privacy claims cite `std-evidence-privacy`.

## Authority boundary

role_product_owner authorizes business outcomes and acceptable business risk. Applicable standards and detected first-party Laravel/project/capability sources authorize technical conformance. Adapter-specific behavior is not claimed until detection records current first-party provider documentation.

## Contract lineage

`3.0.0-draft.3`, revision 3, supersedes `3.0.0-draft.2`. Stable CJ/Journey/Feature IDs remain; generic paths, generic criteria, padded citations, and mixed-language owner files are superseded.

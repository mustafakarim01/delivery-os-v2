# @delivery-os/managed version=2.9.0
# Audit dimensions

Work through every dimension regardless of claimed phase.

## A. Governance integrity

| Check | What "passing" often hides |
|-------|---------------------------|
| Phase approvals vs evidence | `approved` without matching `approval_id`, artifact hash, or audit event |
| Direct YAML tampering | Status/approval fields changed without `delivery-os approve` audit trail |
| Unresolved invalidations | Downstream work while `invalidations` in progress.yaml still open |
| `not_applicable` phases | Missing PO exception artifact or weak reason |
| Adapter lock | `delivery.config.yaml` drift after lock; placeholder values |
| Legacy intake | `legacy-source-map.yaml` still `needs_classification` but docs/code treated as requirements |

## B. Interview & requirements truth

- List all `unanswered`, `unknown`, `disputed` interview questions.
- Spot-check 3–5 `confirmed` answers against discovery docs and code — contradictions = false pass.
- If phase ≥ 07: verify `design_constitution` domain, `design-constitution-decision.yaml`, screen specs, red-team gate.

## C. Journey / feature documentation-first

Per `docs/delivery/documentation-first-policy.md`:

- Every journey step in `future-state-spec.yaml` maps to a registered feature with all required artifacts.
- Every feature has substantive specs, valid `official_doc_refs` (not root URLs).
- Orphan registry entries, orphan features, orphan app surfaces.
- Customer flow gap: unregistered routes/pages vs registry and critical-journeys catalog.

## D. Workplace & discovery reality

- Phase 04 approved without completed meeting in `workplace-validation.yaml`?
- Critical journeys catalog covers real business flows.
- App surface scan vs `app_surfaces.records` — wrong journey_id, missing disposition.

## E. Client-facing media & review theater

| Artifact | Viability checks beyond validate |
|----------|----------------------------------|
| `client-brief.pdf` | Danish copy, rendered tables, current version/date, semantic QA |
| `walkthrough.mp4` | Playwright screencast — not slideshow / ffmpeg concat / placeholder |
| Screenshots | Exist for claimed viewports; match current UI |
| Frame.io | `review_closed` without PO confirmation; zero comments as signoff; pending threads reconciled |
| Visual rubric | Score threshold met but major findings lack `standard_id` |

## F. Implementation trace vs code (post phase 09)

For each trace row (all if ≤20, else stratified sample + P0 journeys):

1. `changed_files` exist and relate to the feature.
2. Acceptance criteria implemented in those files.
3. `test_refs` exist, run if feasible, assert criteria.
4. `official_doc_refs` reflected in code.
5. No placeholder UI or stub integrations on approved features.

## G. Runtime / UX viability (when app is runnable)

- Walk one happy path per critical journey.
- Alternate/error paths from feature specs.
- Console errors, broken forms, permission leaks, unddesigned empty states.
- Mobile viewport when required.

## H. Handoff readiness (phase ≥ 12)

- `client-handoff.yaml` complete and honest about unresolved issues.
- Unique PDF/video per non-waived journey.
- `stakeholder-walkthrough-signoff.yaml` with explicit video approval where required.

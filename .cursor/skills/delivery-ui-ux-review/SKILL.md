---
name: delivery-ui-ux-review
description: Runs blocking prototype and production UI/UX review with browser evidence, screenshots, recordings, responsive checks, WCAG/ARIA review, visual design rubric, and issue loops. Use after prototype build and after implementation before handoff.
---
# @delivery-os/managed version=3.0.0

# Delivery UI/UX Review

Use this skill for `07_prototype_visual_ux_review` and `12_production_visual_ux_review`.

Primary rubric artifact:

- `docs/delivery/reviews/visual-review-rubric.yaml`
- schema: `packages/schemas/delivery-visual-review-rubric.schema.json`
- artifact roles:
  - `prototype_visual_review` for phase `07_prototype_visual_ux_review`
  - `production_visual_review` for phase `12_production_visual_ux_review`

## Non-negotiables

- Treat `docs/delivery/progress.yaml` as canonical state.
- Run `delivery-os status` before phase work when available.
- Never directly mark approvals/statuses in `progress.yaml`; use `delivery-os approve`.
- Register browser evidence with `delivery-os evidence add`.

## Gate rule

Bad-looking but technically functional work does not pass.

A UI/UX gate passes only when:

- no objective blockers remain
- no critical design-quality blockers remain
- each journey in `registry.yaml` has a rubric entry (media journeys reviewed with pass/changes_required/blocked; boundary journeys with boundary_review)
- all required journey states are reviewed for media journeys
- mobile/tablet/desktop evidence exists when applicable for media journeys
- console/network are clean or explained
- accessibility scan and manual review are documented
- score is at least 90/100 (prototype) or per `design-standards-decision.yaml` production threshold
- blocking issues are fixed, rechecked, or accepted as explicit debt
- **major and critical rubric findings cite `standard_id` from `standards-snapshot.yaml`**

## Official design authority

Before visual review, read:

- `docs/delivery/research/design-standards-decision.yaml` (split: `docs/delivery/machine/research/design-standards-decision.yaml`)
- `docs/delivery/research/standards-snapshot.yaml` visual/interaction/accessibility entries
- Toolkit mirror paths injected by `delivery-os brief` (WCAG, WAI-ARIA APG, Tailwind, shadcn, Inertia forms)

Do not score visual consistency or interaction clarity without citing the relevant `standard_id` in findings of severity `major` or `critical`.

## Evidence

Create evidence under `docs/delivery/evidence/` and register each file with explicit roles:

- screenshots/browser snapshots: `--artifact-role prototype_visual_review` or `production_visual_review`
- accessibility reports: `--artifact-role prototype_accessibility_review` or `production_accessibility_review`

Screenshots and browser snapshots are review evidence only. They must not be stitched into stakeholder `walkthrough_video` artifacts. When a client-facing walkthrough is required, use a continuous Playwright screencast with visible action annotations and cursor movement, then register that video through `delivery-journey-artifacts`.

Stakeholder PDFs are part of the visual/client-facing review surface. Before Frame.io upload, verify each `docs/delivery/review/journeys/Journey-XXX/` folder contains:

- non-stub `journey-client.da.md` and `journey-client.en.md`
- regenerated `client-brief.pdf`
- `screenshots/desktop/` and `screenshots/mobile/` when prototype captures exist
- `walkthrough.mp4` or explicit `media-status.md` for waived/deferred video

Then review regenerated `client-brief.pdf` files for:

- Danish stakeholder copy from `journey-client.da.md`, not raw English future-state specs
- Danish Mermaid diagram labels except approved product/system identifiers
- current package version/date matching the Frame.io upload
- rendered tables and inline formatting, with no raw pipe-table Markdown
- no misleading evidence claims such as "0 screenshots" being described as full visual evidence
- readable pagination without obvious overflow or awkward breaks

Also keep a structured rubric file:

```bash
delivery-os evidence add \
  --path docs/delivery/reviews/visual-review-rubric.yaml \
  --type approval_file \
  --phase 07_prototype_visual_ux_review \
  --artifact-role prototype_visual_review
```

If Frame.io is enabled in client-facing phases, visual review is not complete until Frame.io review evidence and reconciliation evidence are both registered for the current version, all comment threads are linked in reconciliation metadata, and the final reconciliation closes with `review_closed: true` plus client/product-owner signoff booleans.

## Validation loop

```bash
delivery-os validate
delivery-os qa journey-review-packages
node .cursor/skills/delivery-ui-ux-review/scripts/validate_wcag_aa.mjs --project-root .
```

`delivery-os qa journey-review-packages` must pass before Frame.io upload. It fail-closes on stale or English/camelCase stakeholder PDF content, not just PDF byte size.

Register accessibility findings in `docs/delivery/evidence/accessibility-review.yaml` and register the file as `accessibility_report` evidence before requesting phase approval.

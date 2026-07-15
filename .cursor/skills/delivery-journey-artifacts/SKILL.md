---
name: delivery-journey-artifacts
description: Enforces per-journey markdown spec, visual flow, client PDF, and walkthrough video artifacts before journey or client-facing approvals. Use when creating, reviewing, or approving journey documentation.
---
# @delivery-os/managed version=2.9.0

# Delivery Journey Artifacts

Every journey must have all four artifacts registered before approval:

1. `journey_markdown` - markdown journey spec
2. `journey_visual_flow` - visual flow diagram such as `.mmd` or exported flow image
3. `journey_pdf` - client-facing PDF brief or approval PDF
4. `walkthrough_video` - walkthrough recording or video file

## Required paths

Split-layout repos keep machine specs under `docs/delivery/machine/journeys/` and owner-facing review packages under `docs/delivery/review/journeys/`:

```text
docs/delivery/machine/journeys/Journey-001-checkout-order-confirmation/journey-spec.md
docs/delivery/machine/journeys/Journey-001-checkout-order-confirmation/visual-flow.mmd
docs/delivery/review/journeys/Journey-001-checkout-order-confirmation/journey-client.da.md
docs/delivery/review/journeys/Journey-001-checkout-order-confirmation/journey-client.en.md
docs/delivery/review/journeys/Journey-001-checkout-order-confirmation/client-brief.pdf
docs/delivery/review/journeys/Journey-001-checkout-order-confirmation/walkthrough.mp4
docs/delivery/review/journeys/Journey-001-checkout-order-confirmation/screenshots/desktop/*.png
docs/delivery/review/journeys/Journey-001-checkout-order-confirmation/screenshots/mobile/*.png
docs/delivery/machine/evidence/Journey-001-checkout-order-confirmation/walkthrough.webm
```

Legacy single-tree repos may still use `docs/delivery/journeys/{slug}/` for all artifacts.

## Review package sync

After generating `journey-client.da.md`, sync the owner-facing media package:

```bash
delivery-os sync journey-review-package
```

This copies prototype screenshots into `review/journeys/{slug}/screenshots/`, converts machine `.webm` recordings to stakeholder `walkthrough.mp4`, renders `client-brief.pdf` from non-stub Danish markdown, and writes `media-status.md` when video is waived or unavailable.

## Register artifacts

```bash
delivery-os journey artifact add --journey Journey-001 --type journey_markdown --path docs/delivery/machine/journeys/Journey-001-checkout-order-confirmation/journey-spec.md
delivery-os journey artifact add --journey Journey-001 --type journey_visual_flow --path docs/delivery/machine/journeys/Journey-001-checkout-order-confirmation/visual-flow.mmd
delivery-os journey artifact add --journey Journey-001 --type journey_pdf --path docs/delivery/review/journeys/Journey-001-checkout-order-confirmation/client-brief.pdf --binary-source-manifest-path docs/delivery/machine/journeys/Journey-001-checkout-order-confirmation/client-pdf-source.yaml
delivery-os journey artifact add --journey Journey-001 --type walkthrough_video --path docs/delivery/machine/evidence/Journey-001-checkout-order-confirmation/walkthrough.webm --binary-source-manifest-path docs/delivery/machine/journeys/Journey-001-checkout-order-confirmation/walkthrough-source.yaml
```

## Walkthrough capture standard

Stakeholder `walkthrough_video` artifacts must be continuous Playwright screencast recordings, not slideshows or screenshot-derived videos.

- Record with `page.screencast.start({ path, size })` and stop with `page.screencast.stop()`.
- Enable visible action context with `page.screencast.showActions({ cursor: 'pointer' })` so the pointer animates between actions.
- Use human-paced helpers such as `page.mouse.move(x, y, { steps })`, `locator.pressSequentially(text, { delay })`, deliberate waits after responses, and `page.screencast.showChapter()` for scene transitions.
- Add a Danish `showChapter()` card at each `shot_list` step before the corresponding UI action begins. Store titles in `chapter_title_da` and descriptions in `chapter_description_da` on each shot entry in `walkthrough-source.yaml`.
- Do not create stakeholder walkthroughs by stitching screenshots with `ffmpeg concat`, Cursor browser snapshots, `page.screenshot()` loops, or synthetic sources such as `testsrc2`.
- Screenshot folders remain valid UI/UX review evidence, but they are not a substitute for `walkthrough_video`.
- `walkthrough-source.yaml` must declare `capture_method: playwright_screencast`, the actual `recording_script`, and a shot list tied to the journey narrative.
- `--regeneration-instructions` must reproduce the same screencast pipeline that generated the registered `walkthrough.mp4`.

## Stakeholder PDF standard

Stakeholder `journey_pdf` artifacts must be generated from a client-facing Danish source, not by dumping the internal future-state spec into a PDF.

- Use `journey-client.da.md` as the primary stakeholder source for Danish client packages.
- Keep `future-state.md` as the implementation/reference source; do not expose it verbatim in client PDFs unless the client-facing source intentionally includes a translated excerpt.
- `client-pdf-source.yaml` must list `journey-client.da.md`, `future-state.md`, `visual-flow.mmd`, and the relevant implementation/source references.
- The PDF package version and date must match the Frame.io package version being uploaded.
- Mermaid flow labels and stakeholder-facing body copy must be Danish, except approved product/system names and stable status/code identifiers such as `Ordrestyring`, `Kalkia`, `awaiting_parts`, or `ordrestyring_case_id`.
- Markdown tables, bold text, ordered lists, bullets, and inline code must render semantically in the PDF. Raw pipe-table output such as `| Actor | Goal | | --- | --- |` is a blocker.
- Do not claim "full visual evidence" when a journey has zero screenshots. Use an explicit narrative-only note or add the missing visual evidence first.
- Before upload, extract text from each regenerated PDF and reject stale versions, mixed-language PDF chrome, raw Markdown tables, awkward placeholder text, and obvious overflow/pagination artifacts.

## Non-negotiables

- Do not approve a journey without all four artifacts.
- Do not treat generic evidence as a substitute for journey-scoped artifact registration.
- Reject placeholder media: `client-brief.pdf` must be a real PDF with substantive narrative content, and `walkthrough.mp4` must be a real video file with non-trivial recording data.
- Do not upload internal screenshot folders to Frame.io as the stakeholder package. Frame.io uploads must include one stakeholder PDF and one walkthrough video for every non-waived registry journey.
- Before Frame.io upload, verify each `docs/delivery/review/journeys/Journey-XXX/` folder is complete: non-stub `journey-client.da.md`, `client-brief.pdf`, `screenshots/desktop|mobile/`, and either `walkthrough.mp4` or `media-status.md` when video is waived.
- Generated media (`client-brief.pdf`, `walkthrough.mp4`, `prototype-recordings/*.webm`) can be local-only and gitignored; when so, record `--storage-policy local_only` and `--regeneration-instructions` so CI can validate without binaries.
- Duplicate journey media hashes across journeys are a hard failure unless an explicit product-owner waiver names affected journeys, reason, reviewer, and expiry/revalidation condition with an audit trail.
- Boundary-only or out-of-scope journeys require a dedicated `boundary-journey-exception` artifact with explicit rationale and `fake_media_allowed: false`; do not fabricate, regenerate, register, or upload stakeholder PDFs/videos for those journeys while the exception is active.
- If Frame.io is enabled, also require Frame.io review evidence, reconciled feedback evidence, and explicit `review_closed: true` for client-facing phases.

When adding non-journey evidence in the same phase, use `delivery-os evidence add --artifact-role <phase_role>` so phase gates and validations can map records to the correct lifecycle artifact role.

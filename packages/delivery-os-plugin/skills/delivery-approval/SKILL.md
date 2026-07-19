---
name: delivery-approval
description: Manages explicit internal/client approval gates, not_applicable exceptions, approval evidence, review decisions, and comment reconciliation. Use for prototype approval, client approval, production approval, or exception handling.
---
# @delivery-os/managed version=3.0.0

# Delivery Approval

Use this skill for `08_prototype_approval` and approval-sensitive exceptions.

## Non-negotiables

- Treat `docs/delivery/progress.yaml` as canonical state.
- Use `delivery-os approve` for all approval records.
- Store repo-native approval files under `docs/delivery/approvals/`.
- External systems are adapters only; canonical approval state lives in `progress.yaml`.

## Approval rule

Approval is invalid without scope, evidence, actor, timestamp, artifact hashes, and explicit decision.

Allowed review outcomes:

- `approved`
- `changes_required`
- `rejected`

If not approved, create scoped blocking issues. Do not turn blockers into suggestions.

For client-facing approvals, if Frame.io is enabled require all of the following before product owner approval:

- `frameio_review` evidence for the current review version
- `feedback_reconciliation` evidence with `reconciled: true`
- full thread linkage (`comment_thread_ids` covered by `reconciled_comment_thread_ids` or `unresolved_comment_ids`)
- no `unresolved_comment_ids`
- explicit `review_closed: true` when the stakeholder/client confirms no further review rounds are needed
- explicit `client_signoff_obtained: true` and `product_owner_signoff_obtained: true` on final closure

## Frame.io review loop

1. Build the stakeholder package locally: one Danish `client-brief.pdf` plus one screencast-derived `walkthrough.mp4` for every non-waived journey in `registry.yaml` that requires media artifacts.
2. For boundary-only journeys whose exception waives media and sets `fake_media_allowed: false`, record `boundary_review` in the visual rubric and do not fabricate or upload PDFs/videos for those journeys.
3. Before upload, verify each PDF was generated from `journey-client.da.md`, uses the current package version, renders Markdown tables semantically, and has Danish stakeholder-facing copy/diagram labels except approved system identifiers.
4. Upload the current prototype/production package to Frame.io. The manifest must include `pdf_upload.file_id` and `recording_upload.file_id` for each non-waived packaged journey and must not include boundary-waived media.
5. Register `frameio_review` evidence with the review URL, true Frame.io review/asset/version IDs, `comment_count`, all `comment_thread_id` values from live verification, `frameio_live_verified_at`, and `verification_source`.
   - Do not substitute a folder ID for a true review ID or asset ID.
   - Set `review_url` to the **package folder view URL**, not a single PDF asset URL.
   - Upload filenames must use the journey folder slug (for example `Journey-004-formal-offer-via-kalkia-prototype-review.da.pdf`).
   - Do not substitute an arbitrary PDF asset URL for a review/share URL when the governance record expects a review/share link.
6. When comments arrive, fetch live comments and scaffold eval cases: `delivery-os frameio scaffold-eval --reconciliation <path>`.
7. Resolve pin context for every comment before triage: `delivery-os frameio pin-context --reconciliation <path>`. Use the pin-context bundle (timestamp, anchor, suggested walkthrough state) during the pin-aware triage interview. Record `expected_output`, `assertions[]`, and `triage_confirmed: true` only after PO confirms what they meant at the pin.
8. Reconcile each thread in `docs/delivery/evidence/frameio-comment-reconciliation/<manifest-basename>.yaml` (YAML required), and map every `comment_thread_id`.
9. Before marking a comment `implemented`, run `delivery-os frameio grade-all --reconciliation <path> --status implemented`. Mechanical grading must pass; subjective gaps require `po_review_confirmed: true` on the grading artifact.
10. Register interim reconciliation with `--reconciled` only while more review rounds may be needed.
11. If changes are required, fix the work, re-record affected journey walkthroughs, verify each affected `recording_sha256` changed versus the prior Frame.io manifest, upload a new Frame.io version, and register new `frameio_review` evidence. Timestamp-only evidence refresh is insufficient.
12. Repeat steps 6-11 until the stakeholder/client explicitly confirms no more reviews are needed.
13. **Wait for the product owner to say review is done** in chat before setting `review_closed: true`, `po_explicit_approval: true`, or running `delivery-os approve`. Zero Frame.io comments is not sufficient.
14. Register final reconciliation with `--reconciled`, `--review-closed`, `--client-signoff-obtained`, and `--product-owner-signoff-obtained`.
15. Only then run `delivery-os approve` for the client-facing phase.

## Per-comment triage interview (mandatory)

For every Frame.io comment, present the product owner with:

- Frame.io marker: frame, anchor (x, y), journey, suggested route/state from pin-context
- Comment text and recommended action: `implement` | `defer` | `reject` | `doc-only` | `out-of-scope`
- Precise application point: file paths, component, route, or doc section
- Acceptance assertions and whether walkthrough re-record is required

Do **not** call `delivery-os frameio triage-confirm` until the PO confirms.
Do **not** set `processing_status: implemented` until implementation and `grade-all` pass.
Do **not** upload a new Frame.io version until all `implemented` comments pass grading and affected `recording_sha256` values change.

Phase 06 internal PO review may set `product_owner_signoff_obtained: true` after explicit PO approval, but must not set `client_signoff_obtained: true` or `review_closed: true` until phase 07 client sign-off. When `comment_count` is 0, signoff flags require `po_explicit_approval: true` on the reconciliation record with audit evidence of explicit PO confirmation.

Zero comments from Frame.io only means no comments were observed for that version. It is not client signoff, does not imply `review_closed: true`, and cannot set `client_signoff_obtained: true` without separate explicit stakeholder/client confirmation.
Zero observed comments do not constitute client sign-off.

Stakeholder videos must come from Playwright screencast recordings with visible actions (`page.screencast.showActions({ cursor: 'pointer' })`) and human-paced interactions. Do not upload screenshot slideshows, synthetic placeholder videos, or Cursor/browser snapshot exports as Frame.io walkthrough recordings.

`delivery-os validate` rejects placeholder PDFs/videos and Frame.io manifests with `version: "pending"` or missing PDF/video asset IDs.

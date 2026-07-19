# @delivery-os/managed version=3.0.0
# Phase prototype visual ux review — Prototype visual UX review output contract

Canonical human guide: `phases/07_prototype_visual_ux_review/README.md`

## Done looks like

- Desktop and mobile prototype screenshots registered for every registry journey that requires media (boundary journeys use boundary_review in the rubric)
- Accessibility report registered (accessibility_report)
- Visual review rubric completed at docs/delivery/reviews/visual-review-rubric.yaml
- Frame.io package uploaded when Frame.io is enabled

## Required evidence types
- prototype_visual_review_desktop: screenshot, browser_snapshot
- prototype_visual_review_mobile: screenshot, browser_snapshot
- prototype_accessibility_review: accessibility_report

## Required MCP actions

1. Open Herd URL from brief (browser_navigate)
2. Capture desktop and mobile screenshots per journey

## Frame.io workflow

1. Build stakeholder package locally (PDF + walkthrough per non-waived journey)
2. Upload current package to Frame.io and register `frameio_review` evidence with live-verified IDs
3. Ask user to review and add comments in Frame.io
4. Fetch live comments via Frame.io V4 API or official MCP
5. Scaffold eval cases: `delivery-os frameio scaffold-eval --reconciliation <path>.yaml`
6. Resolve pin context for every comment: `delivery-os frameio pin-context --reconciliation <path>.yaml`
7. Run pin-aware triage interview per comment; confirm with `delivery-os frameio triage-confirm` only after PO confirms expected_output and assertions
8. Reconcile each thread in `docs/delivery/evidence/frameio-comment-reconciliation/<manifest-basename>.yaml` (YAML required)
9. Before marking any comment `implemented`, run `delivery-os frameio grade-all --reconciliation <path> --status implemented`
10. If changes are required: fix work, re-record walkthroughs, verify `recording_sha256` changed, then upload new Frame.io version
11. Repeat steps 4-10 until stakeholder confirms no more reviews are needed
12. Wait for explicit PO confirmation in chat before `review_closed: true` or `delivery-os approve`
13. Register final reconciliation with `--reconciled --review-closed --client-signoff-obtained --product-owner-signoff-obtained`

Never re-upload Frame.io without implementing feedback and passing mechanical grading.

## Validation loop

```bash
node scripts/delivery-os.mjs validate
node scripts/delivery-os.mjs frameio doctor
node .cursor/skills/delivery-ui-ux-review/scripts/validate_wcag_aa.mjs --project-root .
```

Only proceed when validation passes or blockers are explicitly remediated.

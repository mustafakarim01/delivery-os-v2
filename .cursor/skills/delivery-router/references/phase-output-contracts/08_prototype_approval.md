# @delivery-os/managed version=2.9.0
# Phase prototype approval — Prototype approval output contract

Canonical human guide: `phases/08_prototype_approval/README.md`

## Done looks like

- frameio_review evidence with live-verified IDs
- feedback_reconciliation with reconciled: true and review_closed: true
- Client and product-owner signoff booleans set on final reconciliation

## Required evidence types
- prototype_client_review: approval_file, external_feedback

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
```

Only proceed when validation passes or blockers are explicitly remediated.

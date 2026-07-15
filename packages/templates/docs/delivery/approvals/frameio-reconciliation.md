# Frame.io Feedback Reconciliation

## Review
- review_url:
- frameio_review_id:
- frameio_asset_id:
- frameio_version_id:

## Comment threads
| thread_id | author | decision | linked_issue |
|---|---|---|---|
| | | | |

Every `comment_thread_id` from the linked `frameio_review` must appear in either:

- `reconciled_comment_thread_ids` (resolved in this version), or
- `unresolved_comment_ids` (explicitly carried to next review round).

## Reconciliation status
- reconciled: false
- review_closed: false
- reconciled_comment_thread_ids: []
- unresolved_comment_ids: []
- client_signoff_obtained: false
- product_owner_signoff_obtained: false

`frameio_review_id`, `frameio_asset_id`, and `frameio_version_id` must match the current `frameio_review` evidence for this phase. The linked `frameio_review` must be created from live Frame.io verification and include `comment_count`, every `comment_thread_id`, `frameio_live_verified_at`, and `verification_source`.

## Review loop
- `reconciled: true` means all known comment threads are handled in this version.
- `review_closed: true` means the stakeholder/client explicitly confirmed no further review rounds are needed for this phase.
- Final closure also requires `client_signoff_obtained: true` and `product_owner_signoff_obtained: true`.
- If more review is expected, upload a new Frame.io version, register new `frameio_review` evidence, and start a new reconciliation round with `review_closed: false`.

Register interim reconciliation:

```bash
delivery-os evidence add \
  --path docs/delivery/evidence/frameio-comment-reconciliation/prototype-da.md \
  --type feedback_reconciliation \
  --phase 08_prototype_approval \
  --frameio-review-id "<review-id>" \
  --frameio-asset-id "<asset-id>" \
  --frameio-version-id "<version-id>" \
  --reconciled
```

Register final closure when no more reviews are needed:

```bash
delivery-os evidence add \
  --path docs/delivery/evidence/frameio-comment-reconciliation/prototype-da.md \
  --type feedback_reconciliation \
  --phase 08_prototype_approval \
  --frameio-review-id "<review-id>" \
  --frameio-asset-id "<asset-id>" \
  --frameio-version-id "<version-id>" \
  --reconciled \
  --review-closed \
  --client-signoff-obtained \
  --product-owner-signoff-obtained
```

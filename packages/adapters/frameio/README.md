# Frame.io Adapter

Enable in `delivery.config.yaml`:

```yaml
adapters:
  frameio:
    enabled: true
    account_id: "your-account"
    project_id: "your-project"
    review_link_policy: "required_for_client_phases"
    required_for_client_phases: true
```

Register review evidence:

```bash
delivery-os evidence add \
  --path docs/delivery/evidence/frameio-manifests/prototype-da.json \
  --type frameio_review \
  --phase 08_prototype_approval \
  --review-url "https://app.frame.io/reviews/..." \
  --frameio-review-id "review-id" \
  --frameio-asset-id "asset-id" \
  --frameio-version-id "version-id" \
  --comment-count 1 \
  --comment-thread-id "thread-1" \
  --frameio-live-verified-at "2026-07-10T00:00:00.000Z" \
  --verification-source "frameio_api_readonly"
```

Register reconciliation evidence linked to the current review/version:

```bash
delivery-os evidence add \
  --path docs/delivery/evidence/frameio-comment-reconciliation/prototype-da.md \
  --type feedback_reconciliation \
  --phase 08_prototype_approval \
  --frameio-review-id "review-id" \
  --frameio-asset-id "asset-id" \
  --frameio-version-id "version-id" \
  --reconciled-comment-thread-id "thread-1" \
  --client-signoff-obtained \
  --product-owner-signoff-obtained \
  --reconciled \
  --review-closed
```

Contract notes:

- Confirm upload location with `delivery-os frameio interview` before first upload. Uploads target `upload_folder_id` in `.frameio-upload.local.json` (leaf folder under `Client name / 5. Programmering / Application name`).
- `frameio_review` must point to canonical manifest JSON under `docs/delivery/evidence/frameio-manifests/*.json`.
- `frameio_review` must include live verification metadata: `comment_count`, every `comment_thread_id`, `frameio_live_verified_at`, and `verification_source`.
- A zero-comment review must still register `--comment-count 0` from live verification.
- `feedback_reconciliation` must include review/version linkage fields and can be markdown/json/yaml/text.
- The latest reconciliation linked to the latest phase review/version must be `reconciled: true`, `review_closed: true`, include linkage for every `comment_thread_id`, include both signoff booleans as true, and have no `unresolved_comment_ids`.
- Reconciliation evidence with old review/version metadata does not satisfy current client-facing phase gates.

`reconciled: true` only means known comments are handled for the current version. `review_closed: true` means the stakeholder/client confirmed no further review rounds are needed.

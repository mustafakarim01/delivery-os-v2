# @delivery-os/managed version=2.9.0
# @delivery-os/managed version=2.6.0
# Frame.io review workflow

## Checklist

Progress:
- [ ] Build stakeholder package locally (PDF + walkthrough per journey)
- [ ] Push package: `node scripts/push_frameio_package.mjs`
- [ ] Register `frameio_review` evidence with live-verified IDs
- [ ] Share review link with user
- [ ] User reviews and adds comments in Frame.io
- [ ] Fetch comments: `delivery-os frameio fetch-comments --account-id <id> --file-id <id>` (paginated; supports `--fixture` for offline)
- [ ] Pre-upload gate: `delivery-os frameio pre-upload-check --reconciliation <path>.yaml` before push
- [ ] Scaffold eval: `delivery-os frameio scaffold-eval --reconciliation <path>.yaml`
- [ ] Pin context: `delivery-os frameio pin-context --reconciliation <path>.yaml`
- [ ] Per-comment triage interview → `delivery-os frameio triage-confirm`
- [ ] Implement fixes in code/docs with trace rows
- [ ] Grade: `delivery-os frameio grade-all --reconciliation <path> --status implemented`
- [ ] Re-record walkthroughs; verify `recording_sha256` changed before re-upload
- [ ] User confirms review is done in chat
- [ ] Register evidence and run `delivery-os validate`

## Rules

- Reconciliation artifact must be YAML (`.yaml`); Markdown bypasses grading gates.
- Never use placeholder thread IDs.
- Never re-upload without implementing feedback and passing grade-all.
- `review_closed: true` requires explicit user confirmation.
- `review_closed: true` is blocked when the reconciliation YAML lists any `implemented` comment; upload the next Frame.io version for PO re-review first.
- Re-fetch comments after each new Frame.io version.

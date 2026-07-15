> Audience: internal (AI/machine)

# Documentation-first audit report — Delivery OS Frame.io loop

**Audit date:** 2026-07-13  
**Scope:** `@delivery-os/toolkit` + golden project `app.byenshvidevareservice`  
**Auditors:** 5 parallel readonly subagents + implementation pass

## Executive summary

The official docs say Frame.io V4 comments are listed via `GET /v4/accounts/{account_id}/files/{file_id}/comments` with pagination and `include=replies` (`packages/official-docs/sources/frameio/frameio-comments-list.mdx`). Delivery OS fetch implements a single-page subset — partial match.

The official docs say Agent Skills should bundle scripts, references, and evals with verifiable assertions (`packages/official-docs/sources/agentskills/agentskills-spec.md`, `agentskills-evaluating.md`). Delivery OS skills had 15-step vs 12-step drift and evals with `beats_baseline: false` — remediated in this pass.

**DOC_GAP:** Per-comment pin triage, mechanical grading, and implement-before-reupload are custom governance documented in `packages/official-docs/gap-analysis.md` § Custom governance — by design.

## P0 finding: upload-without-implementation bypass

| Area | Current behavior (pre-fix) | Official doc says | Match? | Remediation |
|------|---------------------------|-------------------|--------|-------------|
| Markdown reconciliation | `.md` paths loaded with `document: null`; grading gates skipped | N/A — DOC_GAP | No | **Fixed:** `reconciliation_artifact_path_errors` rejects non-YAML paths |
| Phase contract | 6-step push-first workflow | Agent Skills best practices require validation loops (`agentskills-best-practices.md`) | No | **Fixed:** `generate-phase-contracts.mjs` expanded to 13-step Frame.io loop |
| Skill copies | Plugin had 12-step `.md` reconciliation | Cursor skills progressive disclosure (`cursor-skills.md`) | No | **Fixed:** Plugin SKILL synced to 15-step YAML + pin-context + grade-all |
| Pending comments | `reconciled: true` allowed with `processing_status: pending` | N/A — DOC_GAP | No | **Fixed:** `reconciliation_pending_comment_errors` |
| Eval coverage | No `changes_required` case; push script existence only | Evaluating doc: remove assertions that always pass (`agentskills-evaluating.md`) | No | **Fixed:** Added SDK eval case 2 + structural assertions |

## Golden project state (post-audit)

- **Phase:** `09_implementation_planning` (phase `08_prototype_approval` blocked)
- **Frame.io head:** v0.19 manifest; 0 live comments on current upload
- **Reconciliation:** `docs/delivery/evidence/frameio-comment-reconciliation/prototype-da-2026-07-12.yaml` — 13 threads (12 implemented, 1 no_action)
- **grade-all:** 12/12 implemented comments passed (2026-07-13)
- **pin-context:** 13 artifacts refreshed via `delivery-os frameio pin-context`
- **Remaining:** PO must confirm v0.19 on Frame.io in chat before `review_closed: true`; register v0.19 `frameio_review` evidence in `progress.yaml` via `delivery-os evidence add`

## Per-comment triage summary (canonical)

| Comment ID | Marker | Recommended action | Application point |
|------------|--------|-------------------|-------------------|
| f77161cf | frame 654, anchor (0.48, 0.12), Journey-001 | implement | `resources/js/pages/leads/Create.vue`, `LeadIntakeForm.vue` — banner above h1 |
| dc70b260 | frame 1346, Journey-001 | implement | `LeadIntakeForm.vue` — billing checkbox default |
| 9e1b840f | customer-prefilled state | implement | `LeadIntakeForm.vue` — remove placeholder copy |
| 02c0d328 | lead-detail-tilbud | implement | Lead detail / integration indicator |
| 8a5aaf71 | tilbud-section-visible | implement | Offer note persistence UI |
| 72a5eefd | schedule-modal-slots | implement | Date format d/m/y |
| 0a79124f | schedule-modal-slots | implement | Week label position |
| 5a67511e | schedule-modal-slots | implement | Scroll affordance + slot size |
| 46c3fc4e | lead-detail-awaiting-parts | implement | Copy punctuation |
| a5784afd | lead-detail-awaiting-parts | implement | Problem section heading |
| ae390509 | lead-detail-return-scheduled | implement | Panel visibility |
| 75623e76 | lead-detail-return-scheduled | implement | Hide awaiting-parts when return scheduled |
| 5dec464f | legacy icon | no_action | Confirmed fixed in v0.15 |

## Tests added

- `reconciliation_artifact_path_errors` rejects `.md`
- `reconciliation_pending_comment_errors` blocks reconciled with pending threads
- `comment_grading_gate_errors` missing `expected_output`
- `grade_all_comments_report` failure without grading artifacts

## Files changed (toolkit)

- `src/lib/adapters/frameio_reconciliation.mjs`
- `src/lib/adapters/frameio.mjs`
- `scripts/generate-phase-contracts.mjs`
- `packages/delivery-os-plugin/skills/delivery-approval/SKILL.md`
- `.cursor/skills/delivery-approval/*` (skill, reference, evals)
- `tests/unit/frameio_*.test.mjs`, `tests/fixtures/frameio-reconciliation-minimal.yaml`

## Validation

```bash
npm test                    # 323/323 pass
npm run skills:sync         # contracts + cursor-skills synced
```

Golden project:

```bash
delivery-os frameio pin-context --reconciliation docs/delivery/evidence/frameio-comment-reconciliation/prototype-da-2026-07-12.yaml
delivery-os frameio grade-all --reconciliation docs/delivery/evidence/frameio-comment-reconciliation/prototype-da-2026-07-12.yaml --status implemented
```

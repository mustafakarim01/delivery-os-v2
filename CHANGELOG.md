# Changelog

## 2.8.0

- **Breaking:** Client-facing phase approval requires registered `po_chat_audit` YAML evidence with PO chat confirmation hash.
- **Breaking:** Phases 12 and 13 require `viability_audit_report` evidence with no open P0/P1 findings before approval.
- **Breaking:** `handoff.require_full_journey_media: true` (default) blocks phase 13 when any journey lacks `journey_pdf` + `walkthrough_video`.
- Production visual QA (`qa_visual_evidence`) now checks `production_visual_review` artifact role at phases 12/13; `phase_can_advance` runs visual QA for both phase 07 and 12.
- Rubric validation enforces `phase_id` match, non-empty findings when scores are below max, and production pass requires `standard_id`-cited findings.
- `delivery-os audit viability --enforce` exits non-zero on open P0/P1 false-pass findings.
- Bypass scripts `backfill-frameio-evidence.mjs` and `remediate-all-workspaces.mjs` require `DELIVERY_OS_PO_OVERRIDE_TOKEN=explicit_po_authorization`.
- Pre-commit template runs `delivery-os validate --validation-mode ci`.

## 2.7.2

- Added `layout_capture_probe` with Playwright DOM checks for horizontal overflow, clipped interactives, offscreen CTAs, duplicate table rows, and form field width imbalance.
- Added `delivery-os qa layout-capture` and CI validation gate when `layout_capture_in_validate` is enabled in design-standards-decision.
- Visual rubric coverage now enforces prototype-state-matrix desktop/mobile counts, responsive score consistency, layout-report pass/findings alignment, and gate_decision consistency.

## 2.7.1

- Walkthrough `webm` to `mp4` conversion now uses high-quality H.264 settings (CRF 20, 2 Mbps target, 4 Mbps maxrate).
- Added ffprobe quality gates for stakeholder `walkthrough.mp4`: minimum 1280×720 resolution and 400 kbps bitrate for UI screencasts.
- `qa walkthrough-recording` and CI validation reject low-resolution stakeholder walkthrough packages.

## 2.7.0

- Added `registry_coverage` validator: registry journey count must match critical-journeys catalog; `maps_to_journey_id` enforced; non-empty `future-state-spec.yaml` required from phase 03.
- Added `open_issue_gate` validator: open `blocking_*` issues block validate and phase approval.
- Added `delivery-os app-surface scan|validate` with Laravel adapter for code-derived surface inventory and drift detection.
- Added `delivery-os invalidate --from-phase` for rolling back downstream phases.
- Workplace validation supports `critical_journey_refs` many-to-many mapping.
- New skills: `delivery-app-surface-inventory`, `delivery-customer-flow-auditor`.

## 2.5.1

- Sync and enforcement installs now preflight every target before any writes, preventing partial installs on unmanaged-file conflicts.
- Phase invalidation clears stale approval and exception metadata; validate rejects contradictory phase state.
- Resolved invalidations require valid post-invalidation remediation evidence and replacement approval timestamps.
- `not_applicable` enforces upstream phase prerequisites in CLI and validation paths.
- Templates, lint coverage, and release docs updated for publish readiness.

## 2.5.0

- `delivery-os validate` now runs full adapter contract and placeholder checks, not only schema validation.
- `adapter lock` records `project.adapter_config_hash`; validate fails when locked config drifts.
- Invalidation lifecycle is complete: supported scope types only, post-invalidation remediation evidence, resolved-record integrity checks, and phase unblocking on valid resolve.
- `not_applicable` phases drop stale approval metadata, require product-owner exception approvals, and advance `current_phase` when skipping the active phase.
- Client-facing approvals verify signoff evidence files and hashes on disk before writing approval state.
- `sync-cursor --install-enforcement` preflights enforcement conflicts before writing sync assets.
- CI uses committed `package-lock.json` with `npm ci`, adds `validate:fixture`, and package metadata/prepublish checks are release-ready.

## 2.4.0

- Governance commands now fail before writing invalid state (`approve`, `evidence add`, `phase not-applicable`).
- Client-facing approvals require obtained stakeholder signoff and phase-scoped signoff evidence at approval time.
- Invalidation create/resolve validates artifact existence, scope refs, remediation scope, approved replacements, and already-resolved state.
- `adapter lock` scans the full config for placeholders with expanded detection patterns.
- Enforcement installer uses packaged workflow templates, managed-file headers, conflict refusal, git-repo checks, and fail-closed hooks.
- Updated templates, fixtures, docs, and toolkit CI for standalone repo layout and release consistency.

## 2.3.0

- Fixed CLI flag routing for commands without subcommands (`validate --stamp`, `sync-cursor --dry-run`, `approve --phase`, `invalidate --artifact`, `legacy-intake --force`).
- Added explicit `evidence add` handlers for `browser_snapshot`, `test_result`, and journey artifact evidence types.
- Normalized runtime YAML output to omit null optional fields for schema-clean state.
- Hardened `adapter lock` with full adapter contract validation and placeholder rejection.
- Required `--stakeholder-obtained` and hash-backed signoff evidence for client-facing approvals.
- Enforced referential integrity when resolving invalidations.
- Required exception artifact, approval, audit event, and downstream impact checks for `not_applicable` phases.
- Protected `scripts/delivery-os.mjs` during sync with managed-file headers, dry-run visibility, backup, and conflict refusal.
- Added `install-enforcement` and `sync-cursor --install-enforcement` for CI workflow and optional pre-commit validation.
- Expanded integration tests and setup docs for final polish behavior.

## 2.2.0

- Added first-class journey artifact types: markdown, visual flow, PDF, and walkthrough video.
- Added `delivery-os journey artifact add` for journey-scoped artifact registration.
- Added dedicated Frame.io adapter with review and feedback reconciliation evidence.
- Enforced per-journey artifact completeness and Frame.io gates when enabled.
- Added journey artifact templates and `delivery-journey-artifacts` Cursor skill.

## 2.1.0

- Hardened Cursor sync with dry-run, managed-file headers, backup, conflict detection, manifest, and optional prune.
- Replaced broken copied CLI with npm-safe `scripts/delivery-os.mjs` wrapper.
- Made `validate` read-only by default; added `validate --stamp`.
- Fixed unknown phase approval bypass and interview schema null mismatch.
- Added product-owner approval metadata, stakeholder prompt tracking, and client-facing gate checks.
- Added mandatory per-phase evidence matrix and hash revalidation for approvals/evidence.
- Required remediation evidence and replacement approval to resolve invalidations.
- Preserved tombstoned legacy sources when files disappear.
- Added append-only audit log under `docs/delivery/audit/events.jsonl`.
- Added `delivery-code` alias skill and expanded negative/integration tests.

## 2.0.0

- Rebuilt Delivery OS as a versioned npm toolkit with real CLI enforcement.
- Added exhaustive interview system with hard blocking gates.
- Added `approve`, `invalidate`, `evidence add`, `interview`, and `sync-cursor` commands.
- Added JSON Schema validation for progress, registry, and config documents.
- Added always-on Cursor governance rule and renamed router/orchestrator skills.
- Added adapter contracts for GitHub, browser evidence, approval files, and external feedback.
- Added tests and CI.
- Fixed legacy intake to preserve manual classifications on re-run.

## 1.1.0

- Legacy scaffold release audited and superseded by 2.0.0 redesign.

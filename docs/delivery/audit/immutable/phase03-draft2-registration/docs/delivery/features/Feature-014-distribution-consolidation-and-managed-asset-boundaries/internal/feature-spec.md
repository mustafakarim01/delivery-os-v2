# Feature-014: Distribution consolidation and managed asset boundaries

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.2`
- Revision: 2
- Supersedes: `3.0.0-draft.1`
- Previous artifact hash: `sha256:0fbe8e83983872238c699189771f0c26eb018f05dca6ab3fd6ed84dd1655845b`
- Compatibility: stable feature ID retained; generic draft criteria and padded citations are superseded.

## Outcome and authority

- Journey: `Journey-005`
- Current customer flow: `CJ-005`
- Outcome: Publish one authoritative package layout with declared generated distributions and conflict-safe synchronization into Cursor/project locations.
- Requirement authority: `role_product_owner` for business outcome/risk.
- Technical authority: only the directly applicable refs below and detected first-party capability/project docs.

## Business-owner impact

- Consequence: Installed copies can be traced to one source and obsolete duplicate trees can be removed safely.
- Tradeoff: Legacy layouts require explicit migration rather than remaining indefinitely writable.
- Cost: Package migration tooling, distribution manifests, and conflict handling.
- Example: A managed skill with local edits is reported as a conflict; synchronization does not overwrite it silently.

## Acceptance criteria by dimension

- Feature-014-AC-01 — [authorization] Given a distribution sync, when managed targets are written, then role_toolkit_maintainer publishes sources, role_builder installs declared copies, and neither role_capability_adapter nor role_client_reviewer may alter package authority.
- Feature-014-AC-02 — [input_validation] Given a package manifest, when validated, then each shipped asset has one source, output path, managed header, version, hash, storage policy, and removal/migration rule.
- Feature-014-AC-03 — [browser_state] N/A — distribution is filesystem/package behavior; Cursor’s own UI remains external platform behavior.
- Feature-014-AC-04 — [accessibility] N/A — no Delivery OS web UI; shipped owner docs remain subject to Feature-010.
- Feature-014-AC-05 — [privacy] Given package contents, when prepublish scans run, then credentials, local absolute paths, personal data, and sensitive evidence are rejected.
- Feature-014-AC-06 — [security] Given package extraction or synchronization, when a path escapes target roots, uses a hostile symlink, overwrites unmanaged content, or changes executable permissions unexpectedly, then installation stops.
- Feature-014-AC-07 — [performance] Given the declared toolkit package under 100 MB, when local distribution validation runs, then P95 completes within 30 seconds to keep install diagnostics interactive.
- Feature-014-AC-08 — [resilience] Given sync interruption, when resumed, then installed managed assets resolve to either the previous complete version or the new complete version, never a mixed set.
- Feature-014-AC-09 — [failure_recovery] Given a managed conflict, when sync fails, then a deterministic conflict report and non-destructive resolution path are produced without deleting local work.
- Feature-014-AC-10 — [operations] Given a release package, when contents are audited, then source/output hashes, omitted files, deprecated paths, migration rules, and package version are reproducible.

## Directly applicable authority

- [std-iso-12207-2026-public-scope: Flexible software lifecycle process application](https://www.iso.org/standard/90219.html) — Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.
- [std-source-verification-evidence: Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml) — Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

## Evidence inputs

`CJ-005`, Q-025–Q-036. Evidence must link role, state, criterion, environment, result, source hash, privacy class, and UTC time.

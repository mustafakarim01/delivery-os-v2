# Feature-014: Distribution consolidation and managed asset boundaries

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.3`
- Revision: 3
- Supersedes: `3.0.0-draft.2`
- Previous artifact hash: `sha256:243a51c35a0790e84afcec2cca689d97e5228b40c25442fde02f11712591f374`
- Compatibility: stable feature ID retained; generic draft criteria and padded citations are superseded.

## Outcome and authority

- Journey: `Journey-005`
- Current customer flow: `CJ-005`
- Outcome: Publish one authoritative package layout with declared generated distributions and conflict-safe synchronization into Cursor/project locations.
- Requirement authority: `role_product_owner` for business outcome/risk.
- Technical authority: only the directly applicable refs below and detected first-party capability/project docs.

## Structured actor roles and permissions

- `role_toolkit_maintainer`
- `role_builder`
- `role_capability_adapter`
- `role_client_reviewer`

- Authorized actor roles: role_toolkit_maintainer, role_builder, role_capability_adapter, role_client_reviewer.
- Given a distribution sync, when managed targets are written, then role_toolkit_maintainer publishes sources, role_builder installs declared copies, and neither role_capability_adapter nor role_client_reviewer may alter package authority.
- Any role not explicitly authorized above is denied mutation; role_independent_verifier remains read-only and no role may self-approve.

## Reproducible performance benchmark

```yaml
benchmark_id: BF-014
fixture: distribution-100mb
environment: BE-LOCAL-001
data_profile: 100 MiB package candidate, 1,000 managed assets, Cursor plugin manifest and npm files rules
state: cold_and_warm
warm_up_runs: 3
measured_runs: 30
percentile_method: Nearest-rank p95 over measured runs; warm-up runs excluded; report raw durations and median.
timeout_ms: 60000
pass_threshold: nearest-rank p95; validation and dry-run inventory <= 30,000 ms and no run > 60,000 ms
rationale: The fixture exercises the capability boundary at an interactive, CI, or provider-specific scale without substituting a broad universal provider claim.
```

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
- Feature-014-AC-07 — [performance] Given benchmark BF-014 (distribution-100mb) on BE-LOCAL-001 with 100 MiB package candidate, 1,000 managed assets, Cursor plugin manifest and npm files rules, when 3 warm-up runs and 30 measured runs execute in cold_and_warm state using nearest-rank p95 with a 60000 ms hard timeout, then nearest-rank p95; validation and dry-run inventory <= 30,000 ms and no run > 60,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- Feature-014-AC-08 — [resilience] Given sync interruption, when resumed, then installed managed assets resolve to either the previous complete version or the new complete version, never a mixed set.
- Feature-014-AC-09 — [failure_recovery] Given a managed conflict, when sync fails, then a deterministic conflict report and non-destructive resolution path are produced without deleting local work.
- Feature-014-AC-10 — [operations] Given a release package, when contents are audited, then source/output hashes, omitted files, deprecated paths, migration rules, and package version are reproducible.

## Directly applicable authority

- [std-npm-package-json-version: npm package metadata, version, and packaged-file authority](https://docs.npmjs.com/cli/v11/configuring-npm/package-json) — Use package.json as the direct authority for npm package version and declared package contents. Require a node-semver-parseable version and verify actual packed contents with npm pack --dry-run; do not substitute a generic lifecycle source for npm package semantics.
- [std-cursor-plugin-distribution: Cursor plugin manifest and distribution structure](https://cursor.com/docs/reference/plugins) — Require .cursor-plugin/plugin.json for a plugin, validate documented manifest fields and relative component paths, use the documented plugin/marketplace structure, test locally, and treat marketplace submission as a distinct detected distribution action.
- [std-source-verification-evidence: Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml) — Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

## Evidence inputs

`CJ-005`, Q-025–Q-036. Evidence must link role, state, criterion, environment, result, source hash, privacy class, and UTC time.

# Feature-019: Release readiness and distribution gate

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.3`
- Revision: 3
- Supersedes: `3.0.0-draft.2`
- Previous artifact hash: `sha256:3543cd942f16d299fd8bda45f3ac4a66cd690662ebb009d5b5d5a4614de6db56`
- Compatibility: stable feature ID retained; generic draft criteria and padded citations are superseded.

## Outcome and authority

- Journey: `Journey-007`
- Current customer flow: `CJ-007`
- Outcome: Block release until generation, tests, lint, fixtures, package contents, versions, migration notes, evidence, and authorized release decision are current.
- Requirement authority: `role_product_owner` for business outcome/risk.
- Technical authority: only the directly applicable refs below and detected first-party capability/project docs.

## Structured actor roles and permissions

- `role_toolkit_maintainer`
- `role_product_owner`
- `role_independent_verifier`
- `role_automated_enforcement`

- Authorized actor roles: role_toolkit_maintainer, role_product_owner, role_independent_verifier, role_automated_enforcement.
- Given a release candidate, when readiness passes, then role_toolkit_maintainer may prepare/publish only after role_product_owner records release authorization and role_independent_verifier confirms evidence; role_automated_enforcement cannot approve.
- Any role not explicitly authorized above is denied mutation; role_independent_verifier remains read-only and no role may self-approve.

## Reproducible performance benchmark

```yaml
benchmark_id: BF-019
fixture: release-readiness-cached
environment: BE-CI-001 with npm registry calls replaced by signed contract fixture; live publication excluded
data_profile: 100 MiB package candidate, 1,000 assets, complete portable fixture set
state: cold_and_warm
warm_up_runs: 1
measured_runs: 10
percentile_method: Nearest-rank p95 over measured runs; warm-up runs excluded; report raw durations and median.
timeout_ms: 1200000
pass_threshold: nearest-rank p95; readiness <= 1,200,000 ms; live registry latency reported separately and cannot convert failure to pass
rationale: The fixture exercises the capability boundary at an interactive, CI, or provider-specific scale without substituting a broad universal provider claim.
```

## Business-owner impact

- Consequence: Published versions have reproducible contents and an explicit decision trail.
- Tradeoff: A late packaging, evidence, or lineage defect stops publication even if code tests pass.
- Cost: Release candidate build, verification time, package inspection, and owner decision.
- Example: A package with mismatched managed headers fails before publish despite passing unit tests.

## Acceptance criteria by dimension

- Feature-019-AC-01 — [authorization] Given a release candidate, when readiness passes, then role_toolkit_maintainer may prepare/publish only after role_product_owner records release authorization and role_independent_verifier confirms evidence; role_automated_enforcement cannot approve.
- Feature-019-AC-02 — [input_validation] Given release inputs, when gated, then version/lineage, clean generated state, tests, lint, fixtures, package manifest, migration guide, changelog, licenses, evidence hashes, and target registry are complete.
- Feature-019-AC-03 — [browser_state] Given an owner release brief is viewed, when candidate is preparing, blocked, ready, publishing, failed, or released, then consequence, tradeoff, artifact version, and rollback action are visible.
- Feature-019-AC-04 — [accessibility] Given release review is browser-visible, when used, then semantic structure, keyboard operation, focus, status announcements, non-color state, contrast, reflow, and link purpose satisfy applicable WCAG 2.2 A/AA.
- Feature-019-AC-05 — [privacy] Given package/log/evidence contents, when prepublish scans run, then secrets, personal data, local paths, and restricted evidence are excluded or publication blocks.
- Feature-019-AC-06 — [security] Given registry credential misuse, package tampering, dependency-script abuse, or hash mismatch, when release runs, then publication stops and credentials are never logged.
- Feature-019-AC-07 — [performance] Given benchmark BF-019 (release-readiness-cached) on BE-CI-001 with npm registry calls replaced by signed contract fixture; live publication excluded with 100 MiB package candidate, 1,000 assets, complete portable fixture set, when 1 warm-up runs and 10 measured runs execute in cold_and_warm state using nearest-rank p95 with a 1200000 ms hard timeout, then nearest-rank p95; readiness <= 1,200,000 ms; live registry latency reported separately and cannot convert failure to pass; raw durations, median, p95, environment versions, and failures are retained.
- Feature-019-AC-08 — [resilience] Given registry outage after local readiness, when publish fails, then the candidate remains immutable/unreleased and retry reuses the same verified artifact hash.
- Feature-019-AC-09 — [failure_recovery] Given partial publication or wrong metadata, when detected, then incident/withdrawal guidance and a new corrective version are required; mutable replacement is not claimed as the same artifact.
- Feature-019-AC-10 — [operations] Given release completion, when recorded, then package digest, registry version, source revision, contract compatibility, approval, test report, migration guide, and release UTC time are linked.

## Directly applicable authority

- [std-npm-package-json-version: npm package metadata, version, and packaged-file authority](https://docs.npmjs.com/cli/v11/configuring-npm/package-json) — Use package.json as the direct authority for npm package version and declared package contents. Require a node-semver-parseable version and verify actual packed contents with npm pack --dry-run; do not substitute a generic lifecycle source for npm package semantics.
- [std-npm-publish: npm registry publication and immutable name/version identity](https://docs.npmjs.com/cli/v11/commands/npm-publish) — Inspect package contents with npm pack --dry-run, record registry/access/tag/provenance and tarball integrity, and treat a published package name/version as immutable and non-reusable.
- [std-npm-unpublish: npm registry unpublish and non-reuse behavior](https://docs.npmjs.com/cli/v11/commands/npm-unpublish) — Do not describe unpublish as rollback or mutable replacement. Prefer deprecation for upgrade guidance, require explicit authorization for removal, respect the 24-hour whole-package restriction, and publish corrections under a new version.
- [std-cursor-plugin-distribution: Cursor plugin manifest and distribution structure](https://cursor.com/docs/reference/plugins) — Require .cursor-plugin/plugin.json for a plugin, validate documented manifest fields and relative component paths, use the documented plugin/marketplace structure, test locally, and treat marketplace submission as a distinct detected distribution action.
- [std-source-verification-evidence: Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml) — Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

## Evidence inputs

`CJ-007`, Q-025–Q-036. Evidence must link role, state, criterion, environment, result, source hash, privacy class, and UTC time.

# Decision summary: Feature-019 — Release readiness and distribution gate

> Audience: review

**Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.

## Operational decision

Block release until generation, tests, lint, fixtures, package contents, versions, migration notes, evidence, and authorized release decision are current.

- **Consequence:** Published versions have reproducible contents and an explicit decision trail.
- **Tradeoff:** A late packaging, evidence, or lineage defect stops publication even if code tests pass.
- **Cost/effort:** Release candidate build, verification time, package inspection, and owner decision.
- **Example:** A package with mismatched managed headers fails before publish despite passing unit tests.

## Measurable acceptance

- **Feature-019-AC-01:** [authorization] Given a release candidate, when readiness passes, then role_toolkit_maintainer may prepare/publish only after role_product_owner records release authorization and role_independent_verifier confirms evidence; role_automated_enforcement cannot approve.
- **Feature-019-AC-02:** [input_validation] Given release inputs, when gated, then version/lineage, clean generated state, tests, lint, fixtures, package manifest, migration guide, changelog, licenses, evidence hashes, and target registry are complete.
- **Feature-019-AC-03:** [browser_state] Given an owner release brief is viewed, when candidate is preparing, blocked, ready, publishing, failed, or released, then consequence, tradeoff, artifact version, and rollback action are visible.
- **Feature-019-AC-04:** [accessibility] Given release review is browser-visible, when used, then semantic structure, keyboard operation, focus, status announcements, non-color state, contrast, reflow, and link purpose satisfy applicable WCAG 2.2 A/AA.
- **Feature-019-AC-05:** [privacy] Given package/log/evidence contents, when prepublish scans run, then secrets, personal data, local paths, and restricted evidence are excluded or publication blocks.
- **Feature-019-AC-06:** [security] Given registry credential misuse, package tampering, dependency-script abuse, or hash mismatch, when release runs, then publication stops and credentials are never logged.
- **Feature-019-AC-07:** [performance] Given benchmark BF-019 (release-readiness-cached) on BE-CI-001 with npm registry calls replaced by signed contract fixture; live publication excluded with 100 MiB package candidate, 1,000 assets, complete portable fixture set, when 1 warm-up runs and 10 measured runs execute in cold_and_warm state using nearest-rank p95 with a 1200000 ms hard timeout, then nearest-rank p95; readiness <= 1,200,000 ms; live registry latency reported separately and cannot convert failure to pass; raw durations, median, p95, environment versions, and failures are retained.
- **Feature-019-AC-08:** [resilience] Given registry outage after local readiness, when publish fails, then the candidate remains immutable/unreleased and retry reuses the same verified artifact hash.
- **Feature-019-AC-09:** [failure_recovery] Given partial publication or wrong metadata, when detected, then incident/withdrawal guidance and a new corrective version are required; mutable replacement is not claimed as the same artifact.
- **Feature-019-AC-10:** [operations] Given release completion, when recorded, then package digest, registry version, source revision, contract compatibility, approval, test report, migration guide, and release UTC time are linked.

## Why these authorities apply

- [`std-npm-package-json-version` — npm package metadata, version, and packaged-file authority](https://docs.npmjs.com/cli/v11/configuring-npm/package-json): Use package.json as the direct authority for npm package version and declared package contents. Require a node-semver-parseable version and verify actual packed contents with npm pack --dry-run; do not substitute a generic lifecycle source for npm package semantics.
- [`std-npm-publish` — npm registry publication and immutable name/version identity](https://docs.npmjs.com/cli/v11/commands/npm-publish): Inspect package contents with npm pack --dry-run, record registry/access/tag/provenance and tarball integrity, and treat a published package name/version as immutable and non-reusable.
- [`std-npm-unpublish` — npm registry unpublish and non-reuse behavior](https://docs.npmjs.com/cli/v11/commands/npm-unpublish): Do not describe unpublish as rollback or mutable replacement. Prefer deprecation for upgrade guidance, require explicit authorization for removal, respect the 24-hour whole-package restriction, and publish corrections under a new version.
- [`std-cursor-plugin-distribution` — Cursor plugin manifest and distribution structure](https://cursor.com/docs/reference/plugins): Require .cursor-plugin/plugin.json for a plugin, validate documented manifest fields and relative component paths, use the documented plugin/marketplace structure, test locally, and treat marketplace submission as a distinct detected distribution action.
- [`std-source-verification-evidence` — Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml): Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml): Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

No provider-specific adapter is implied unless detection enables it and records current first-party provider documentation, permissions, timeout, privacy, and recovery terms.

## Contract lineage

`3.0.0-draft.3`, revision 3, supersedes `3.0.0-draft.2` at `sha256:3543cd942f16d299fd8bda45f3ac4a66cd690662ebb009d5b5d5a4614de6db56`. Stable feature ID retained; prior generic criteria are superseded.

## Why this design makes sense

This design makes sense because:

- **Official documentation:** Honest source-cache and online verification claims — Honest source-cache and online verification claims directly governs the feature behavior described above. (std-source-verification-evidence)
- **User and role:** Toolkit maintainer — Published versions have reproducible contents and an explicit decision trail.
- **Visual identity:** Project-specific visual authority — Any visible state uses the approved project design authority and complete applicable accessibility behavior.

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative standards and source links.


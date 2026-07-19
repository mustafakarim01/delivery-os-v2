# Decision summary: Feature-015 — Central version and managed-header authority

> Audience: review

**Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.

## Operational decision

Derive package, contract, schema, guide, agent, fixture, plugin, and managed-header versions from one release manifest with compatibility lineage.

- **Consequence:** Version drift becomes a release-blocking fact instead of a manual search exercise.
- **Tradeoff:** Every generated consumer must declare compatibility and reject unsupported majors.
- **Cost/effort:** Version-manifest maintenance and migrations when contract majors change.
- **Example:** A draft contract revision carries its previous hash while package 2.x remains migration input, preventing false compatibility claims.

## Measurable acceptance

- **Feature-015-AC-01:** [authorization] Given a release version change, when proposed, then role_toolkit_maintainer may update the release manifest, role_independent_verifier checks propagation, and role_product_owner authorizes business-breaking release intent.
- **Feature-015-AC-02:** [input_validation] Given the release manifest, when validated, then semantic version, contract/schema ranges, revision, previous version/hash or initial marker, release channel, and generated target list are present.
- **Feature-015-AC-03:** [browser_state] N/A — version/header authority is machine metadata; release notes are owner-visible under Feature-019.
- **Feature-015-AC-04:** [accessibility] N/A — no standalone interface; generated release material follows Feature-010.
- **Feature-015-AC-05:** [privacy] Given headers and manifests, when generated, then they contain no developer identity, local path, secret, or customer data beyond approved public release metadata.
- **Feature-015-AC-06:** [security] Given an attempt to downgrade compatibility, forge a prior hash, or inject unmanaged header text, when validation runs, then the release is blocked and source authority is identified.
- **Feature-015-AC-07:** [performance] Given benchmark BF-015 (version-scan-1000-assets) on BE-LOCAL-001 with 1 release manifest and 1,000 managed headers/contracts, when 5 warm-up runs and 50 measured runs execute in warm state using nearest-rank p95 with a 30000 ms hard timeout, then nearest-rank p95; version consistency scan <= 10,000 ms and no run > 30,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- **Feature-015-AC-08:** [resilience] Given an older supported consumer, when it reads a newer incompatible contract major, then it fails with supported range and migration instruction rather than parsing partially.
- **Feature-015-AC-09:** [failure_recovery] Given version propagation mismatch, when generation fails, then the prior release manifest remains authoritative and no package is published.
- **Feature-015-AC-10:** [operations] Given a release is produced, when audited, then every managed header and contract reports the same declared version/compatibility lineage and exact source manifest hash.

## Why these authorities apply

- [`std-npm-package-json-version` — npm package metadata, version, and packaged-file authority](https://docs.npmjs.com/cli/v11/configuring-npm/package-json): Use package.json as the direct authority for npm package version and declared package contents. Require a node-semver-parseable version and verify actual packed contents with npm pack --dry-run; do not substitute a generic lifecycle source for npm package semantics.
- [`std-npm-semantic-versioning` — npm semantic version meaning](https://docs.npmjs.com/about-semantic-versioning): Use patch for backward-compatible fixes, minor for backward-compatible features, and major for backward-incompatible package changes. Keep npm package version, Delivery OS contract version, and schema version explicit rather than inferring one from another.
- [`std-cursor-plugin-distribution` — Cursor plugin manifest and distribution structure](https://cursor.com/docs/reference/plugins): Require .cursor-plugin/plugin.json for a plugin, validate documented manifest fields and relative component paths, use the documented plugin/marketplace structure, test locally, and treat marketplace submission as a distinct detected distribution action.
- [`std-versioned-snapshot-drift` — Versioned authority snapshots and drift handling](docs/delivery/research/standards-snapshot.yaml): Run drift checks before implementation planning and client handoff across composer.json, composer.lock, PHP runtimes/extensions, frontend manifests/lockfiles, CI/hosting configuration, official-source versions/retrieval dates, jurisdictions, and client constraints. Retain unchanged snapshots with check evidence, refresh non-material changes with a recorded diff, invalidate affected downstream artifacts on material change, and block touched scope when authority is stale or unavailable.
- [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml): Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

No provider-specific adapter is implied unless detection enables it and records current first-party provider documentation, permissions, timeout, privacy, and recovery terms.

## Contract lineage

`3.0.0-draft.3`, revision 3, supersedes `3.0.0-draft.2` at `sha256:90d4e96611db7443ddd3723bd899a962452c27ffef7369269e62909a0059ed99`. Stable feature ID retained; prior generic criteria are superseded.

## Why this design makes sense

This design makes sense because:

- **Official documentation:** Versioned authority snapshots and drift handling — Versioned authority snapshots and drift handling directly governs the feature behavior described above. (std-versioned-snapshot-drift)
- **User and role:** Toolkit maintainer — Version drift becomes a release-blocking fact instead of a manual search exercise.
- **Visual identity:** Project-specific visual authority — Any visible state uses the approved project design authority and complete applicable accessibility behavior.

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative standards and source links.


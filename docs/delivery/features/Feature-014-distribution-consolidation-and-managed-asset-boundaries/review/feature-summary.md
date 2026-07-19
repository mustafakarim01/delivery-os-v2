# Decision summary: Feature-014 — Distribution consolidation and managed asset boundaries

> Audience: review

**Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.

## Operational decision

Publish one authoritative package layout with declared generated distributions and conflict-safe synchronization into Cursor/project locations.

- **Consequence:** Installed copies can be traced to one source and obsolete duplicate trees can be removed safely.
- **Tradeoff:** Legacy layouts require explicit migration rather than remaining indefinitely writable.
- **Cost/effort:** Package migration tooling, distribution manifests, and conflict handling.
- **Example:** A managed skill with local edits is reported as a conflict; synchronization does not overwrite it silently.

## Measurable acceptance

- **Feature-014-AC-01:** [authorization] Given a distribution sync, when managed targets are written, then role_toolkit_maintainer publishes sources, role_builder installs declared copies, and neither role_capability_adapter nor role_client_reviewer may alter package authority.
- **Feature-014-AC-02:** [input_validation] Given a package manifest, when validated, then each shipped asset has one source, output path, managed header, version, hash, storage policy, and removal/migration rule.
- **Feature-014-AC-03:** [browser_state] N/A — distribution is filesystem/package behavior; Cursor’s own UI remains external platform behavior.
- **Feature-014-AC-04:** [accessibility] N/A — no Delivery OS web UI; shipped owner docs remain subject to Feature-010.
- **Feature-014-AC-05:** [privacy] Given package contents, when prepublish scans run, then credentials, local absolute paths, personal data, and sensitive evidence are rejected.
- **Feature-014-AC-06:** [security] Given package extraction or synchronization, when a path escapes target roots, uses a hostile symlink, overwrites unmanaged content, or changes executable permissions unexpectedly, then installation stops.
- **Feature-014-AC-07:** [performance] Given benchmark BF-014 (distribution-100mb) on BE-LOCAL-001 with 100 MiB package candidate, 1,000 managed assets, Cursor plugin manifest and npm files rules, when 3 warm-up runs and 30 measured runs execute in cold_and_warm state using nearest-rank p95 with a 60000 ms hard timeout, then nearest-rank p95; validation and dry-run inventory <= 30,000 ms and no run > 60,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- **Feature-014-AC-08:** [resilience] Given sync interruption, when resumed, then installed managed assets resolve to either the previous complete version or the new complete version, never a mixed set.
- **Feature-014-AC-09:** [failure_recovery] Given a managed conflict, when sync fails, then a deterministic conflict report and non-destructive resolution path are produced without deleting local work.
- **Feature-014-AC-10:** [operations] Given a release package, when contents are audited, then source/output hashes, omitted files, deprecated paths, migration rules, and package version are reproducible.

## Why these authorities apply

- [`std-npm-package-json-version` — npm package metadata, version, and packaged-file authority](https://docs.npmjs.com/cli/v11/configuring-npm/package-json): Use package.json as the direct authority for npm package version and declared package contents. Require a node-semver-parseable version and verify actual packed contents with npm pack --dry-run; do not substitute a generic lifecycle source for npm package semantics.
- [`std-cursor-plugin-distribution` — Cursor plugin manifest and distribution structure](https://cursor.com/docs/reference/plugins): Require .cursor-plugin/plugin.json for a plugin, validate documented manifest fields and relative component paths, use the documented plugin/marketplace structure, test locally, and treat marketplace submission as a distinct detected distribution action.
- [`std-source-verification-evidence` — Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml): Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml): Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

No provider-specific adapter is implied unless detection enables it and records current first-party provider documentation, permissions, timeout, privacy, and recovery terms.

## Contract lineage

`3.0.0-draft.3`, revision 3, supersedes `3.0.0-draft.2` at `sha256:243a51c35a0790e84afcec2cca689d97e5228b40c25442fde02f11712591f374`. Stable feature ID retained; prior generic criteria are superseded.

## Why this design makes sense

This design makes sense because:

- **Official documentation:** Flexible software lifecycle process application — Flexible software lifecycle process application directly governs the feature behavior described above. (std-iso-12207-2026-public-scope)
- **User and role:** Toolkit maintainer — Installed copies can be traced to one source and obsolete duplicate trees can be removed safely.
- **Visual identity:** Project-specific visual authority — Any visible state uses the approved project design authority and complete applicable accessibility behavior.

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative standards and source links.


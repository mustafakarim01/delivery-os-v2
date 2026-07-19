# Decision brief: Generate and distribute unified toolkit behavior

> Audience: review

**Decision requested:** confirm that this operational journey is ready for workplace validation, request changes, or request more evidence. This is not approval.

## Operational outcome

Change behavior once, regenerate all declared surfaces, and publish one consistent versioned distribution.

## What happens

1. Maintainer updates the canonical contract/schema and version lineage.
1. Generator validates sources and creates guides, agents, rules, validators, schemas, commands, and fixtures in staging.
1. Generation runs twice and proves byte-identical idempotency with a source-to-output manifest.
1. Distribution validator checks one source per asset, managed headers, package contents, and obsolete-path migrations.
1. Verifier confirms consistency; maintainer synchronizes/publishes the complete managed distribution.

## Decisions and consequences

### Canonical generator unification

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** Behavior changes once instead of drifting across manually maintained trees.
- **Tradeoff:** Generated files become non-authoritative and direct edits are rejected.
- **Cost/effort:** Generator implementation, golden output review, and migration of legacy hand-authored copies.
- **Example:** Adding a phase evidence role regenerates its guide, validator contract, specialist brief, and fixture in one run.
- **Authority:** [`std-iso-12207-2026-public-scope` — Flexible software lifecycle process application](https://www.iso.org/standard/90219.html), [`std-authority-separation` — Business and technical authority boundaries](docs/delivery/research/standards-snapshot.yaml), [`std-source-verification-evidence` — Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml).

### Distribution consolidation and managed asset boundaries

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** Installed copies can be traced to one source and obsolete duplicate trees can be removed safely.
- **Tradeoff:** Legacy layouts require explicit migration rather than remaining indefinitely writable.
- **Cost/effort:** Package migration tooling, distribution manifests, and conflict handling.
- **Example:** A managed skill with local edits is reported as a conflict; synchronization does not overwrite it silently.
- **Authority:** [`std-npm-package-json-version` — npm package metadata, version, and packaged-file authority](https://docs.npmjs.com/cli/v11/configuring-npm/package-json), [`std-cursor-plugin-distribution` — Cursor plugin manifest and distribution structure](https://cursor.com/docs/reference/plugins), [`std-source-verification-evidence` — Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml).

### Central version and managed-header authority

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** Version drift becomes a release-blocking fact instead of a manual search exercise.
- **Tradeoff:** Every generated consumer must declare compatibility and reject unsupported majors.
- **Cost/effort:** Version-manifest maintenance and migrations when contract majors change.
- **Example:** A draft contract revision carries its previous hash while package 2.x remains migration input, preventing false compatibility claims.
- **Authority:** [`std-npm-package-json-version` — npm package metadata, version, and packaged-file authority](https://docs.npmjs.com/cli/v11/configuring-npm/package-json), [`std-npm-semantic-versioning` — npm semantic version meaning](https://docs.npmjs.com/about-semantic-versioning), [`std-cursor-plugin-distribution` — Cursor plugin manifest and distribution structure](https://cursor.com/docs/reference/plugins), [`std-versioned-snapshot-drift` — Versioned authority snapshots and drift handling](docs/delivery/research/standards-snapshot.yaml), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml).

## Failure and recovery choices

- **If Generated output differs on the second run or targets report conflicting versions.** Generator blocks promotion and identifies source/template/output mismatch. Maintainer fixes canonical source or generator and reruns from clean staging.
- **If Installed managed file has local edits or output collides with unmanaged content.** Synchronizer reports conflict and performs no overwrite. Maintainer/builder explicitly preserves, migrates, or discards the local variant before retry.
- **If Package scan finds secret, local path, duplicate authority, or undeclared file.** Prepublish fails and quarantines the candidate. Maintainer removes the prohibited content and rebuilds a new candidate hash.

## Role boundary

- role_toolkit_maintainer edits canonical sources and publishes.
- role_builder installs declared distributions but does not author generated authority.
- role_independent_verifier checks output and package consistency read-only.

## Contract lineage

This is `3.0.0-draft.2`, revision 2, superseding `3.0.0-draft.1` at `sha256:e169a1ad78a05d9f017293a4bd04aa65e6a6984fb4c1d2cf0fb6f60671ca6b2a`. Stable journey/feature IDs are retained; generic draft behavior is not.

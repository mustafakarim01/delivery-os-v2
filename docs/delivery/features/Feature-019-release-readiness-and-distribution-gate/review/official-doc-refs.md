# Official documentation — Release readiness and distribution gate

> Audience: review

## npm package metadata, version, and packaged-file authority

- **Standard ID:** `std-npm-package-json-version`
- **Source:** [https://docs.npmjs.com/cli/v11/configuring-npm/package-json](https://docs.npmjs.com/cli/v11/configuring-npm/package-json)
- **Rule:** Use package.json as the direct authority for npm package version and declared package contents. Require a node-semver-parseable version and verify actual packed contents with npm pack --dry-run; do not substitute a generic lifecycle source for npm package semantics.

## npm registry publication and immutable name/version identity

- **Standard ID:** `std-npm-publish`
- **Source:** [https://docs.npmjs.com/cli/v11/commands/npm-publish](https://docs.npmjs.com/cli/v11/commands/npm-publish)
- **Rule:** Inspect package contents with npm pack --dry-run, record registry/access/tag/provenance and tarball integrity, and treat a published package name/version as immutable and non-reusable.

## npm registry unpublish and non-reuse behavior

- **Standard ID:** `std-npm-unpublish`
- **Source:** [https://docs.npmjs.com/cli/v11/commands/npm-unpublish](https://docs.npmjs.com/cli/v11/commands/npm-unpublish)
- **Rule:** Do not describe unpublish as rollback or mutable replacement. Prefer deprecation for upgrade guidance, require explicit authorization for removal, respect the 24-hour whole-package restriction, and publish corrections under a new version.

## Cursor plugin manifest and distribution structure

- **Standard ID:** `std-cursor-plugin-distribution`
- **Source:** [https://cursor.com/docs/reference/plugins](https://cursor.com/docs/reference/plugins)
- **Rule:** Require .cursor-plugin/plugin.json for a plugin, validate documented manifest fields and relative component paths, use the documented plugin/marketplace structure, test locally, and treat marketplace submission as a distinct detected distribution action.

## Honest source-cache and online verification claims

- **Standard ID:** `std-source-verification-evidence`
- **Source:** [phases/02_research_and_standards/official-doc-manifest.yaml](phases/02_research_and_standards/official-doc-manifest.yaml)
- **Rule:** Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.

## Privacy-safe delivery evidence

- **Standard ID:** `std-evidence-privacy`
- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Rule:** Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

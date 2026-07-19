# Official documentation — Central version and managed-header authority

> Audience: review

## npm package metadata, version, and packaged-file authority

- **Standard ID:** `std-npm-package-json-version`
- **Source:** [https://docs.npmjs.com/cli/v11/configuring-npm/package-json](https://docs.npmjs.com/cli/v11/configuring-npm/package-json)
- **Rule:** Use package.json as the direct authority for npm package version and declared package contents. Require a node-semver-parseable version and verify actual packed contents with npm pack --dry-run; do not substitute a generic lifecycle source for npm package semantics.

## npm semantic version meaning

- **Standard ID:** `std-npm-semantic-versioning`
- **Source:** [https://docs.npmjs.com/about-semantic-versioning](https://docs.npmjs.com/about-semantic-versioning)
- **Rule:** Use patch for backward-compatible fixes, minor for backward-compatible features, and major for backward-incompatible package changes. Keep npm package version, Delivery OS contract version, and schema version explicit rather than inferring one from another.

## Cursor plugin manifest and distribution structure

- **Standard ID:** `std-cursor-plugin-distribution`
- **Source:** [https://cursor.com/docs/reference/plugins](https://cursor.com/docs/reference/plugins)
- **Rule:** Require .cursor-plugin/plugin.json for a plugin, validate documented manifest fields and relative component paths, use the documented plugin/marketplace structure, test locally, and treat marketplace submission as a distinct detected distribution action.

## Versioned authority snapshots and drift handling

- **Standard ID:** `std-versioned-snapshot-drift`
- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Rule:** Run drift checks before implementation planning and client handoff across composer.json, composer.lock, PHP runtimes/extensions, frontend manifests/lockfiles, CI/hosting configuration, official-source versions/retrieval dates, jurisdictions, and client constraints. Retain unchanged snapshots with check evidence, refresh non-material changes with a recorded diff, invalidate affected downstream artifacts on material change, and block touched scope when authority is stale or unavailable.

## Privacy-safe delivery evidence

- **Standard ID:** `std-evidence-privacy`
- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Rule:** Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

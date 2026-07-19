# Decision brief: Release, deploy, rollback, and migrate safely

> Audience: review

**Decision requested:** confirm that this operational journey is ready for workplace validation, request changes, or request more evidence. This is not approval.

## Operational outcome

Publish a verified major release and move a governed Laravel project through explicit migration/deployment with tested rollback and read-only production proof.

## What happens

1. Maintainer runs release readiness and verifier confirms package/tests/evidence.
1. Product owner authorizes the exact release artifact; maintainer publishes it.
1. Builder inspects, plans, dry-runs, applies, and verifies project migration with journal/backups.
1. Builder executes detected-provider deployment/migration/process runbook under least privilege.
1. Verifier performs read-only production smoke/health checks and product owner records operational acceptance.

## Decisions and consequences

### Release readiness and distribution gate

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** Published versions have reproducible contents and an explicit decision trail.
- **Tradeoff:** A late packaging, evidence, or lineage defect stops publication even if code tests pass.
- **Cost/effort:** Release candidate build, verification time, package inspection, and owner decision.
- **Example:** A package with mismatched managed headers fails before publish despite passing unit tests.
- **Authority:** [`std-npm-package-json-version` — npm package metadata, version, and packaged-file authority](https://docs.npmjs.com/cli/v11/configuring-npm/package-json), [`std-npm-publish` — npm registry publication and immutable name/version identity](https://docs.npmjs.com/cli/v11/commands/npm-publish), [`std-npm-unpublish` — npm registry unpublish and non-reuse behavior](https://docs.npmjs.com/cli/v11/commands/npm-unpublish), [`std-cursor-plugin-distribution` — Cursor plugin manifest and distribution structure](https://cursor.com/docs/reference/plugins), [`std-source-verification-evidence` — Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml).

### New-major migration tooling

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** A project can see incompatibilities and manual actions before committing to migration.
- **Tradeoff:** Some 2.x behavior is deliberately archived rather than emulated, requiring owner decisions.
- **Cost/effort:** Migration adapters, backups, compatibility tests, and manual resolution of unsupported customizations.
- **Example:** Duplicate legacy skills are archived as migration evidence while one generated source becomes authoritative.
- **Authority:** [`std-iso-12207-2026-public-scope` — Flexible software lifecycle process application](https://www.iso.org/standard/90219.html), [`std-versioned-snapshot-drift` — Versioned authority snapshots and drift handling](docs/delivery/research/standards-snapshot.yaml), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml).

### Deployment, rollback, and production-readonly gates

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** Release success is tied to safe deployment and tested recovery, not package publication alone.
- **Tradeoff:** Deployment cannot proceed until provider-specific commands, rollback criteria, and environment parity are known.
- **Cost/effort:** Runbook preparation, staging rehearsal, backups, monitoring, and rollback testing.
- **Example:** A health-check regression after deploy triggers the pre-agreed rollback without a production data write from the smoke test.
- **Authority:** [`std-laravel-deployment` — Laravel deployment and process lifecycle](https://laravel.com/docs/13.x/deployment), [`std-laravel-isolated-migrations` — Multi-server migration concurrency](https://laravel.com/docs/13.x/migrations), [`std-php-support-lifecycle` — PHP runtime support](https://www.php.net/supported-versions.php), [`std-composer-platform` — PHP and extension platform requirements](https://getcomposer.org/doc/articles/composer-platform-dependencies.md), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml).

## Failure and recovery choices

- **If Release readiness, publication, or package integrity fails.** Candidate remains unpublished/immutable and the failing check or registry state is recorded. Maintainer builds a corrected candidate/new version and reruns full readiness.
- **If Migration dry-run finds unsupported customization, secret, or unmanaged conflict.** Apply is blocked with exact proposed changes and owner decisions. Builder resolves, excludes, or explicitly migrates each conflict before a new dry-run.
- **If Deployment health, migration, or process reload fails.** Runbook crosses the defined rollback threshold and authorized rollback/forward-fix is selected. System rechecks health, opens incident evidence, and never reports release success until recovered.

## Role boundary

- role_toolkit_maintainer publishes the toolkit.
- role_builder applies project migration/deployment runbooks.
- role_product_owner authorizes release, material migration, rollback, and operational acceptance.
- role_capability_adapter uses least privilege; role_independent_verifier remains read-only.

## Contract lineage

This is `3.0.0-draft.2`, revision 2, superseding `3.0.0-draft.1` at `sha256:18080423912d92782b057c3f7147e0065f267b42571a2b203733177b92a909e2`. Stable journey/feature IDs are retained; generic draft behavior is not.

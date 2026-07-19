# Journey-007: Release, deploy, rollback, and migrate safely

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.3`
- Revision: 3
- Status: supersedes `3.0.0-draft.2`
- Previous artifact hash: `sha256:86f59b721ba7eed2fcf189ba4b0a97bc1cbb4b5854ff3b4b9c6e84e45915ec42`
- Compatibility: stable IDs retained; behavior and acceptance detail are intentionally breaking draft corrections.

## Actor, goal, and trigger

- Actor: Toolkit maintainer, governed-project builder, product owner, and least-privilege deployment adapter
- Role IDs: `role_toolkit_maintainer`, `role_builder`, `role_product_owner`, `role_capability_adapter`, `role_independent_verifier`
- Goal: Publish a verified major release and move a governed Laravel project through explicit migration/deployment with tested rollback and read-only production proof.
- Trigger: A toolkit release candidate, project new-major adoption, deployment, or rollback decision is prepared.
- Current-flow source: `CJ-007`

## Preconditions

- Release candidate has immutable version, lineage, package hash, migration guide, and verifier report.
- Target project baseline and migration dry-run are current.
- Detected deployment provider runbook, environment parity, backups, health, and rollback criteria are approved.

## Happy path

1. **Journey-007-S01:** Maintainer runs release readiness and verifier confirms package/tests/evidence. — `Feature-019`
1. **Journey-007-S02:** Product owner authorizes the exact release artifact; maintainer publishes it. — `Feature-019`
1. **Journey-007-S03:** Builder inspects, plans, dry-runs, applies, and verifies project migration with journal/backups. — `Feature-020`
1. **Journey-007-S04:** Builder executes detected-provider deployment/migration/process runbook under least privilege. — `Feature-021`
1. **Journey-007-S05:** Verifier performs read-only production smoke/health checks and product owner records operational acceptance. — `Feature-021`

## Alternate, error, and degraded paths

### Journey-007-ALT-01: Release readiness, publication, or package integrity fails.

1. **Journey-007-A01-S01:** Candidate remains unpublished/immutable and the failing check or registry state is recorded. — `Feature-019`
1. **Journey-007-A01-S02:** Maintainer builds a corrected candidate/new version and reruns full readiness. — `Feature-019`

### Journey-007-ALT-02: Migration dry-run finds unsupported customization, secret, or unmanaged conflict.

1. **Journey-007-A02-S01:** Apply is blocked with exact proposed changes and owner decisions. — `Feature-020`
1. **Journey-007-A02-S02:** Builder resolves, excludes, or explicitly migrates each conflict before a new dry-run. — `Feature-020`

### Journey-007-ALT-03: Deployment health, migration, or process reload fails.

1. **Journey-007-A03-S01:** Runbook crosses the defined rollback threshold and authorized rollback/forward-fix is selected. — `Feature-021`
1. **Journey-007-A03-S02:** System rechecks health, opens incident evidence, and never reports release success until recovered. — `Feature-021`

## Validation rules

- Published artifact hash equals the authorized candidate.
- Migration apply matches a current dry-run and preserves unmanaged application code.
- Production checks are read-only unless a separate mutation plan and rollback are approved.

## Permissions

- role_toolkit_maintainer publishes the toolkit.
- role_builder applies project migration/deployment runbooks.
- role_product_owner authorizes release, material migration, rollback, and operational acceptance.
- role_capability_adapter uses least privilege; role_independent_verifier remains read-only.

## Recovery outcomes

- Failed publish retains immutable candidate state.
- Migration conflict blocks before write or restores verified backup.
- Deployment failure executes defined rollback/forward-fix and opens incident.

## Meaningful states

- `candidate_checking`
- `release_blocked`
- `migration_conflict`
- `deploying`
- `degraded`
- `rolling_back`
- `production_verified`

## Acceptance criteria

- Journey-007-AC-01 — Given the listed preconditions, when the happy path executes, then every actor action completes in order with step-to-feature evidence and no unauthorized role mutation.
- Journey-007-AC-02 — Given each listed alternate condition, when it occurs, then the unique blocked/degraded/failure state and recovery outcome are observable without claiming success.
- Journey-007-AC-03 — Given owner review, when the journey is presented, then consequence, tradeoff, cost, example, role permissions, and applicable authority are understandable in English.

## Directly applicable authority

- [std-source-verification-evidence: Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml) — Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [std-iso-12207-2026-public-scope: Flexible software lifecycle process application](https://www.iso.org/standard/90219.html) — Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.
- [std-versioned-snapshot-drift: Versioned authority snapshots and drift handling](docs/delivery/research/standards-snapshot.yaml) — Run drift checks before implementation planning and client handoff across composer.json, composer.lock, PHP runtimes/extensions, frontend manifests/lockfiles, CI/hosting configuration, official-source versions/retrieval dates, jurisdictions, and client constraints. Retain unchanged snapshots with check evidence, refresh non-material changes with a recorded diff, invalidate affected downstream artifacts on material change, and block touched scope when authority is stale or unavailable.
- [std-laravel-deployment: Laravel deployment and process lifecycle](https://laravel.com/docs/13.x/deployment) — Use Laravel optimize and health facilities where applicable, reload long-running Laravel services after release, and obtain exact build, release, rollback, and process commands from the detected hosting platform's first-party docs.
- [std-laravel-isolated-migrations: Multi-server migration concurrency](https://laravel.com/docs/13.x/migrations) — When deployment nodes can race, run migrations with isolation only after verifying the shared cache driver supports atomic locks; pair schema changes with an approved deployment and rollback strategy.
- [std-php-support-lifecycle: PHP runtime support](https://www.php.net/supported-versions.php) — Detect CLI, test, and hosting PHP versions. Classify each as active, security-only, or end-of-life; block end-of-life production targets and surface runtime parity differences.
- [std-composer-platform: PHP and extension platform requirements](https://getcomposer.org/doc/articles/composer-platform-dependencies.md) — Detect PHP and ext-*/lib-* requirements and run composer check-platform-reqs against deployment reality. Never infer hosting compatibility only from local dependency resolution or a configured fake platform.

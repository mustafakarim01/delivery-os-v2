# Decision brief: Evaluate contracts with portable fixtures

> Audience: review

**Decision requested:** confirm that this operational journey is ready for workplace validation, request changes, or request more evidence. This is not approval.

## Operational outcome

Reproduce contract, routing, generation, migration, adapter, and recovery behavior outside the mutable developer repository.

## What happens

1. Harness provisions a clean temporary fixture from checksum-verified portable inputs.
1. Suite runs unit/integration/CLI and conditional Laravel HTTP/database/browser layers.
1. Harness separates deterministic contract results from live provider availability.
1. Authority drift check compares project/source facts and classifies impact.
1. Results publish criterion coverage, durations, fixture hashes, environment, and cleanup outcome for verifier review.

## Decisions and consequences

### Portable isolated evaluation fixtures

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** Regression results can be reproduced in CI and by another maintainer.
- **Tradeoff:** Fixtures must model required project capabilities explicitly instead of borrowing the live repository.
- **Cost/effort:** Fixture construction, cleanup, dependency caches, and cross-environment maintenance.
- **Example:** A Laravel fixture declares its version and database topology; it does not point at a developer’s local golden project.
- **Authority:** [`std-laravel-testing` — Layered Laravel testing](https://laravel.com/docs/13.x/testing), [`std-laravel-database-tests` — Database test isolation](https://laravel.com/docs/13.x/database-testing), [`std-source-verification-evidence` — Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml).

### Contract, router, generator, and migration regression suite

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** A changed fixture expectation becomes an explicit reviewed contract decision.
- **Tradeoff:** The suite is broader and slower than unit-only testing, so layers and timeouts must be managed.
- **Cost/effort:** Maintaining unit, integration, CLI, Laravel HTTP/database, and conditional browser fixtures.
- **Example:** Migration dry-run idempotency is tested in an isolated 2.x fixture, while a browser journey uses the detected browser stack only where UI exists.
- **Authority:** [`std-laravel-testing` — Layered Laravel testing](https://laravel.com/docs/13.x/testing), [`std-laravel-http-tests` — Laravel HTTP behavior tests](https://laravel.com/docs/13.x/http-tests), [`std-laravel-browser-tests` — Browser-visible Laravel behavior](https://laravel.com/docs/13.x/dusk), [`std-source-verification-evidence` — Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml).

### Authority and source drift verification

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** Implementation and handoff cannot rely on old framework, provider, jurisdiction, or client authority unnoticed.
- **Tradeoff:** Drift checks may reopen accepted work when authoritative inputs materially change.
- **Cost/effort:** Snapshot refresh, source verification, impact analysis, and owner review of material changes.
- **Example:** A composer.lock patch refreshes exact packages; a Laravel support-policy change can block release planning for affected projects.
- **Authority:** [`std-versioned-snapshot-drift` — Versioned authority snapshots and drift handling](docs/delivery/research/standards-snapshot.yaml), [`std-project-authority-detection` — Exact project and platform authority detection](docs/delivery/research/standards-snapshot.yaml), [`std-source-verification-evidence` — Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml).

## Failure and recovery choices

- **If Fixture references a developer-local path, hidden credential, live personal data, or mutable source state.** Provisioning rejects the fixture before execution. Maintainer replaces the dependency with declared synthetic/portable input and reruns.
- **If External provider or network is unavailable.** Harness marks live capability checks blocked/degraded while contract fixtures continue. No unavailable online check is reported as verified; retry follows adapter budget.
- **If Expected output changes or a test times out/flakes.** Suite records failure, seed/environment, timeout owner, and changed contract relationship. Maintainer fixes behavior or submits an explicitly reviewed expectation change; rerun starts from isolated state.

## Role boundary

- role_toolkit_maintainer defines fixtures and expected behavior.
- role_automated_enforcement executes isolated tests.
- role_independent_verifier reviews results and expectation changes.

## Contract lineage

This is `3.0.0-draft.2`, revision 2, superseding `3.0.0-draft.1` at `sha256:a8d38a37205304c5651af82f5c5c167224c57aee01eabd0af62727dbe315ccd7`. Stable journey/feature IDs are retained; generic draft behavior is not.

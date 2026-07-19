# Journey-006: Evaluate contracts with portable fixtures

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.3`
- Revision: 3
- Status: supersedes `3.0.0-draft.2`
- Previous artifact hash: `sha256:af7e3fc95670aa31cb9462c93ba01aa28f783867414730c60f1693a7a1010a78`
- Compatibility: stable IDs retained; behavior and acceptance detail are intentionally breaking draft corrections.

## Actor, goal, and trigger

- Actor: Toolkit maintainer and automated test harness with read-only verifier
- Role IDs: `role_toolkit_maintainer`, `role_automated_enforcement`, `role_independent_verifier`
- Goal: Reproduce contract, routing, generation, migration, adapter, and recovery behavior outside the mutable developer repository.
- Trigger: Toolkit behavior changes, a fixture expectation changes, or a release candidate is prepared.
- Current-flow source: `CJ-006`

## Preconditions

- Fixture manifest declares runtime, framework, capabilities, data class, setup, assertions, and cleanup.
- Temporary workspace isolation is available.
- Expected outcomes trace to current acceptance criteria and contract version.

## Happy path

1. **Journey-006-S01:** Harness provisions a clean temporary fixture from checksum-verified portable inputs. — `Feature-016`
1. **Journey-006-S02:** Suite runs unit/integration/CLI and conditional Laravel HTTP/database/browser layers. — `Feature-017`
1. **Journey-006-S03:** Harness separates deterministic contract results from live provider availability. — `Feature-017`
1. **Journey-006-S04:** Authority drift check compares project/source facts and classifies impact. — `Feature-018`
1. **Journey-006-S05:** Results publish criterion coverage, durations, fixture hashes, environment, and cleanup outcome for verifier review. — `Feature-016`, `Feature-017`, `Feature-018`

## Alternate, error, and degraded paths

### Journey-006-ALT-01: Fixture references a developer-local path, hidden credential, live personal data, or mutable source state.

1. **Journey-006-A01-S01:** Provisioning rejects the fixture before execution. — `Feature-016`
1. **Journey-006-A01-S02:** Maintainer replaces the dependency with declared synthetic/portable input and reruns. — `Feature-016`

### Journey-006-ALT-02: External provider or network is unavailable.

1. **Journey-006-A02-S01:** Harness marks live capability checks blocked/degraded while contract fixtures continue. — `Feature-017`, `Feature-018`
1. **Journey-006-A02-S02:** No unavailable online check is reported as verified; retry follows adapter budget. — `Feature-018`

### Journey-006-ALT-03: Expected output changes or a test times out/flakes.

1. **Journey-006-A03-S01:** Suite records failure, seed/environment, timeout owner, and changed contract relationship. — `Feature-017`
1. **Journey-006-A03-S02:** Maintainer fixes behavior or submits an explicitly reviewed expectation change; rerun starts from isolated state. — `Feature-016`, `Feature-017`

## Validation rules

- No fixture depends on developer home paths, hidden credentials, or mutable live project state.
- Every acceptance criterion has test mapping or specific N/A rationale.
- Unavailable online sources remain unavailable, never pass.

## Permissions

- role_toolkit_maintainer defines fixtures and expected behavior.
- role_automated_enforcement executes isolated tests.
- role_independent_verifier reviews results and expectation changes.

## Recovery outcomes

- Rejected fixture executes nothing.
- Provider outage isolates only live checks.
- Failed/flaky tests rerun from clean fixture with retained diagnostics.

## Meaningful states

- `provisioning`
- `running`
- `blocked_external`
- `failed`
- `cleanup_failed`
- `passed`
- `drift_detected`

## Acceptance criteria

- Journey-006-AC-01 — Given the listed preconditions, when the happy path executes, then every actor action completes in order with step-to-feature evidence and no unauthorized role mutation.
- Journey-006-AC-02 — Given each listed alternate condition, when it occurs, then the unique blocked/degraded/failure state and recovery outcome are observable without claiming success.
- Journey-006-AC-03 — Given owner review, when the journey is presented, then consequence, tradeoff, cost, example, role permissions, and applicable authority are understandable in English.

## Directly applicable authority

- [std-laravel-testing: Layered Laravel testing](https://laravel.com/docs/13.x/testing) — Map each acceptance criterion to the least broad reliable test layer, while retaining HTTP, database, console, integration, and browser coverage where behavior crosses those boundaries.
- [std-laravel-database-tests: Database test isolation](https://laravel.com/docs/13.x/database-testing) — Use RefreshDatabase where transactional isolation is valid; use migrations or truncation where the runtime boundary requires a full reset, and prevent fixture leakage between tests.
- [std-source-verification-evidence: Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml) — Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.
- [std-laravel-http-tests: Laravel HTTP behavior tests](https://laravel.com/docs/13.x/http-tests) — Verify request validation, authorization, sessions, redirects, responses, and JSON contracts through Laravel HTTP tests when those boundaries are involved.
- [std-laravel-browser-tests: Browser-visible Laravel behavior](https://laravel.com/docs/13.x/dusk) — Exercise critical browser-visible states with the project's detected browser stack. Do not use RefreshDatabase transactions across browser HTTP requests; choose migration or truncation isolation.
- [std-versioned-snapshot-drift: Versioned authority snapshots and drift handling](docs/delivery/research/standards-snapshot.yaml) — Run drift checks before implementation planning and client handoff across composer.json, composer.lock, PHP runtimes/extensions, frontend manifests/lockfiles, CI/hosting configuration, official-source versions/retrieval dates, jurisdictions, and client constraints. Retain unchanged snapshots with check evidence, refresh non-material changes with a recorded diff, invalidate affected downstream artifacts on material change, and block touched scope when authority is stale or unavailable.
- [std-project-authority-detection: Exact project and platform authority detection](docs/delivery/research/standards-snapshot.yaml) — For every Laravel project, detect the exact Laravel framework version from composer.lock; CLI, test, and hosting PHP versions; Composer runtime, constraints, and locked packages; frontend manager, manifests, lockfiles, architecture, build tool, first- and third-party packages; and CI/hosting platforms. Do not assume Blade, Livewire, Inertia, Vite, Tailwind, a JavaScript framework, component library, package, or provider merely because Laravel can use it. Block unsupported Laravel majors and unresolved runtime/platform mismatches; require an explicit risk and upgrade decision for security-only majors.

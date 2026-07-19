# Feature-017: Contract, router, generator, and migration regression suite

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.3`
- Revision: 3
- Supersedes: `3.0.0-draft.2`
- Previous artifact hash: `sha256:43d71cd31cad41ac00e45115d041f9f5d57704ca20ad6744880155d9030c8572`
- Compatibility: stable feature ID retained; generic draft criteria and padded citations are superseded.

## Outcome and authority

- Journey: `Journey-006`
- Current customer flow: `CJ-006`
- Outcome: Test schema semantics, routing determinism, generation, gates, adapters, migration, failures, and repair at the least broad reliable layer.
- Requirement authority: `role_product_owner` for business outcome/risk.
- Technical authority: only the directly applicable refs below and detected first-party capability/project docs.

## Structured actor roles and permissions

- `role_toolkit_maintainer`
- `role_independent_verifier`
- `role_automated_enforcement`

- Authorized actor roles: role_toolkit_maintainer, role_independent_verifier, role_automated_enforcement.
- Given expected-output fixtures, when changed, then role_toolkit_maintainer proposes the update, role_independent_verifier checks contract intent, and role_automated_enforcement runs the suite; tests cannot self-authorize changed requirements.
- Any role not explicitly authorized above is denied mutation; role_independent_verifier remains read-only and no role may self-approve.

## Reproducible performance benchmark

```yaml
benchmark_id: BF-017
fixture: focused-governance-suite
environment: BE-CI-001 plus PHP 8.3, Composer 2.8, and Chromium stable
data_profile: portable focused suite covering 24 features and conditional browser fixtures
state: cold_and_warm
warm_up_runs: 1
measured_runs: 10
percentile_method: Nearest-rank p95 over measured runs; warm-up runs excluded; report raw durations and median.
timeout_ms: 900000
pass_threshold: nearest-rank p95; complete focused suite <= 900,000 ms and individual local test file <= 60,000 ms
rationale: The fixture exercises the capability boundary at an interactive, CI, or provider-specific scale without substituting a broad universal provider claim.
```

## Business-owner impact

- Consequence: A changed fixture expectation becomes an explicit reviewed contract decision.
- Tradeoff: The suite is broader and slower than unit-only testing, so layers and timeouts must be managed.
- Cost: Maintaining unit, integration, CLI, Laravel HTTP/database, and conditional browser fixtures.
- Example: Migration dry-run idempotency is tested in an isolated 2.x fixture, while a browser journey uses the detected browser stack only where UI exists.

## Acceptance criteria by dimension

- Feature-017-AC-01 — [authorization] Given expected-output fixtures, when changed, then role_toolkit_maintainer proposes the update, role_independent_verifier checks contract intent, and role_automated_enforcement runs the suite; tests cannot self-authorize changed requirements.
- Feature-017-AC-02 — [input_validation] Given a feature criterion, when test mapping is validated, then at least one test ID, layer, fixture, expected outcome, failure assertion, and evidence path exist or a specific N/A rationale is recorded.
- Feature-017-AC-03 — [browser_state] Given browser-visible features, when the suite runs, then success, loading, empty, validation, unauthorized, degraded, failure, and recovery states are exercised; machine-only features record browser N/A.
- Feature-017-AC-04 — [accessibility] Given browser tests, when executed, then keyboard/focus, accessible names/roles/states, announcements, errors, contrast/reflow evidence, and remaining manual WCAG checks are mapped.
- Feature-017-AC-05 — [privacy] Given test logs and artifacts, when retained, then secrets/personal data are scanned, fixtures are synthetic, sensitive diagnostics are redacted, and retention/deletion policy is applied.
- Feature-017-AC-06 — [security] Given hostile inputs, when mapped tests run, then authorization bypass, injection, secret exposure, cross-boundary data, path traversal, unsafe execution, and evidence forgery are asserted where applicable.
- Feature-017-AC-07 — [performance] Given benchmark BF-017 (focused-governance-suite) on BE-CI-001 plus PHP 8.3, Composer 2.8, and Chromium stable with portable focused suite covering 24 features and conditional browser fixtures, when 1 warm-up runs and 10 measured runs execute in cold_and_warm state using nearest-rank p95 with a 900000 ms hard timeout, then nearest-rank p95; complete focused suite <= 900,000 ms and individual local test file <= 60,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- Feature-017-AC-08 — [resilience] Given a flaky external provider, when adapter tests run, then contract fixtures isolate deterministic behavior and live checks report blocked/degraded separately.
- Feature-017-AC-09 — [failure_recovery] Given a failed assertion, when rerun, then seed/state isolation prevents leakage and the same input reproduces the failure or records justified nondeterminism.
- Feature-017-AC-10 — [operations] Given a release candidate, when the suite completes, then criterion coverage, pass/fail/blocked counts, durations, environment versions, fixture hashes, and changed expectations are published.

## Directly applicable authority

- [std-laravel-testing: Layered Laravel testing](https://laravel.com/docs/13.x/testing) — Map each acceptance criterion to the least broad reliable test layer, while retaining HTTP, database, console, integration, and browser coverage where behavior crosses those boundaries.
- [std-laravel-http-tests: Laravel HTTP behavior tests](https://laravel.com/docs/13.x/http-tests) — Verify request validation, authorization, sessions, redirects, responses, and JSON contracts through Laravel HTTP tests when those boundaries are involved.
- [std-laravel-browser-tests: Browser-visible Laravel behavior](https://laravel.com/docs/13.x/dusk) — Exercise critical browser-visible states with the project's detected browser stack. Do not use RefreshDatabase transactions across browser HTTP requests; choose migration or truncation isolation.
- [std-source-verification-evidence: Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml) — Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

## Evidence inputs

`CJ-006`, Q-025–Q-036. Evidence must link role, state, criterion, environment, result, source hash, privacy class, and UTC time.

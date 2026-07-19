# Decision summary: Feature-016 — Portable isolated evaluation fixtures

> Audience: review

**Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.

## Operational decision

Build evaluation projects from declared portable inputs in isolated temporary workspaces without developer-local paths, hidden credentials, or mutable source state.

- **Consequence:** Regression results can be reproduced in CI and by another maintainer.
- **Tradeoff:** Fixtures must model required project capabilities explicitly instead of borrowing the live repository.
- **Cost/effort:** Fixture construction, cleanup, dependency caches, and cross-environment maintenance.
- **Example:** A Laravel fixture declares its version and database topology; it does not point at a developer’s local golden project.

## Measurable acceptance

- **Feature-016-AC-01:** [authorization] Given an evaluation manifest, when executed, then role_toolkit_maintainer may define fixtures, role_automated_enforcement runs them, and role_independent_verifier may reproduce them without access to production credentials.
- **Feature-016-AC-02:** [input_validation] Given fixture inputs, when provisioned, then framework/runtime versions, dependencies, database strategy, expected files, capabilities, seed data classification, and cleanup are declared and checksum-verified.
- **Feature-016-AC-03:** [browser_state] Given a fixture includes browser behavior, when provisioned, then declared empty/loading/error/success states and viewport data are deterministic; otherwise browser-state coverage is explicitly N/A for that fixture.
- **Feature-016-AC-04:** [accessibility] Given a browser fixture, when evaluated, then applicable WCAG behaviors are asserted; non-browser fixtures record N/A because they expose no UI.
- **Feature-016-AC-05:** [privacy] Given fixture data, when created, then only synthetic/minimized values are used, secret-like values fail scanning, and temporary artifacts are deleted after retention expires.
- **Feature-016-AC-06:** [security] Given fixture archives, package scripts, symlinks, or path references, when provisioned, then extraction stays in the temp root and untrusted scripts do not run unless explicitly sandboxed and required.
- **Feature-016-AC-07:** [performance] Given benchmark BF-016 (portable-fixture-cached) on BE-LARAVEL-001 with dependency cache pre-seeded and isolated temp root with one declared Laravel fixture, 500 files, 1,000 synthetic records, when 3 warm-up runs and 30 measured runs execute in cold_and_warm state using nearest-rank p95 with a 240000 ms hard timeout, then nearest-rank p95; cached fixture provisioning <= 120,000 ms and no run > 240,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- **Feature-016-AC-08:** [resilience] Given network unavailability after dependencies are cached, when offline-capable fixtures run, then results remain reproducible; network-required fixtures report blocked rather than fail ambiguously.
- **Feature-016-AC-09:** [failure_recovery] Given fixture setup or teardown fails, when cleanup runs, then temporary resources are identified, best-effort removed, and no result is promoted as valid.
- **Feature-016-AC-10:** [operations] Given two clean supported environments, when the same fixture manifest runs, then source inputs, setup hash, expected state, assertions, result, and cleanup outcome are equivalent.

## Why these authorities apply

- [`std-laravel-testing` — Layered Laravel testing](https://laravel.com/docs/13.x/testing): Map each acceptance criterion to the least broad reliable test layer, while retaining HTTP, database, console, integration, and browser coverage where behavior crosses those boundaries.
- [`std-laravel-database-tests` — Database test isolation](https://laravel.com/docs/13.x/database-testing): Use RefreshDatabase where transactional isolation is valid; use migrations or truncation where the runtime boundary requires a full reset, and prevent fixture leakage between tests.
- [`std-source-verification-evidence` — Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml): Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml): Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

No provider-specific adapter is implied unless detection enables it and records current first-party provider documentation, permissions, timeout, privacy, and recovery terms.

## Contract lineage

`3.0.0-draft.3`, revision 3, supersedes `3.0.0-draft.2` at `sha256:a011e4ba413c75362a2fa468cb2d56fd04a8702221b6417dcc20d035d5a788b3`. Stable feature ID retained; prior generic criteria are superseded.

## Why this design makes sense

This design makes sense because:

- **Official documentation:** Layered Laravel testing — Layered Laravel testing directly governs the feature behavior described above. (std-laravel-testing)
- **User and role:** Toolkit maintainer — Regression results can be reproduced in CI and by another maintainer.
- **Visual identity:** Project-specific visual authority — Any visible state uses the approved project design authority and complete applicable accessibility behavior.

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative standards and source links.


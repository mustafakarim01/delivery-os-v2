# Decision summary: Feature-008 — Behavior-based state evidence

> Audience: review

**Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.

## Operational decision

Link every meaningful success, validation, permission, empty, loading, degraded, failure, and recovery state to reproducible behavior evidence.

- **Consequence:** A file or screenshot existing is no longer enough to prove the product behaves correctly.
- **Tradeoff:** Evidence capture and retention increase test time and storage, especially for browser-visible states.
- **Cost/effort:** Mapped automated checks, privacy-safe fixtures, screenshots/recordings where applicable, and evidence lifecycle management.
- **Example:** A permission-denied screen is proven by an unauthorized-role browser test and accessible screenshot, not inferred from controller code.

## Measurable acceptance

- **Feature-008-AC-01:** [authorization] Given a documented role/state pair, when evidence is captured, then role_builder may run checks, role_independent_verifier may inspect/reproduce them, and role_product_owner may decide adequacy but cannot rewrite results.
- **Feature-008-AC-02:** [input_validation] Given an acceptance criterion, when evidence is registered, then journey, step, feature, criterion, role, state, environment, command, result, source hash, and UTC capture time are required.
- **Feature-008-AC-03:** [browser_state] Given a browser-visible feature, when evidence coverage is evaluated, then success, empty, loading, validation, unauthorized, degraded, failure, and recovery states each have current desktop/mobile evidence or an explicit inapplicability rationale.
- **Feature-008-AC-04:** [accessibility] Given browser evidence, when reviewed, then keyboard path, focus visibility/order, names/roles/states, announcements, errors, contrast, zoom/reflow, target size, motion, and all other applicable WCAG 2.2 A/AA criteria are evidenced—not a reduced checklist.
- **Feature-008-AC-05:** [privacy] Given fixtures or production-readonly evidence, when captured, then synthetic/minimized data is preferred, sensitive fields are redacted, access and retention are recorded, and deletion is verifiable at policy expiry.
- **Feature-008-AC-06:** [security] Given an attempt to submit secrets, executable payloads, cross-tenant data, or forged evidence metadata, when capture/register runs, then the value is blocked or sanitized and the abuse case result is retained.
- **Feature-008-AC-07:** [performance] Given benchmark BF-008 (meaningful-state-capture) on BE-LARAVEL-001 plus Chromium stable and deterministic local HTTP fixture with 8 meaningful states, desktop and mobile viewport, synthetic data only, when 3 warm-up runs and 30 measured runs execute in cold_and_warm state using nearest-rank p95 with a 120000 ms hard timeout, then nearest-rank p95; non-browser state <= 30,000 ms, browser capture <= 120,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- **Feature-008-AC-08:** [resilience] Given flaky external dependencies, when evidence runs, then deterministic local behavior is separated from provider availability and retries cannot convert a failed check into a pass without a new result.
- **Feature-008-AC-09:** [failure_recovery] Given evidence capture fails, when recovery occurs, then no success claim is registered, diagnostics are retained safely, and the exact rerun command is available.
- **Feature-008-AC-10:** [operations] Given source, criterion, environment, or authority changes, when drift is detected, then stale evidence is invalidated only for dependent states and fresh evidence is required.

## Why these authorities apply

- [`std-laravel-testing` — Layered Laravel testing](https://laravel.com/docs/13.x/testing): Map each acceptance criterion to the least broad reliable test layer, while retaining HTTP, database, console, integration, and browser coverage where behavior crosses those boundaries.
- [`std-laravel-http-tests` — Laravel HTTP behavior tests](https://laravel.com/docs/13.x/http-tests): Verify request validation, authorization, sessions, redirects, responses, and JSON contracts through Laravel HTTP tests when those boundaries are involved.
- [`std-laravel-browser-tests` — Browser-visible Laravel behavior](https://laravel.com/docs/13.x/dusk): Exercise critical browser-visible states with the project's detected browser stack. Do not use RefreshDatabase transactions across browser HTTP requests; choose migration or truncation isolation.
- [`std-wcag-22-aa` — Complete WCAG 2.2 Level AA conformance floor](https://www.w3.org/TR/WCAG22/): Treat WCAG 2.2 Level AA as the universal floor for web projects. A six-item subset is only a smoke check and cannot support a conformance claim; evaluate every applicable A and AA criterion and add stricter jurisdictional duties when detected.
- [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml): Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

No provider-specific adapter is implied unless detection enables it and records current first-party provider documentation, permissions, timeout, privacy, and recovery terms.

## Contract lineage

`3.0.0-draft.3`, revision 3, supersedes `3.0.0-draft.2` at `sha256:ff076b51a0034bff2e95a9abcc82e68b756cc67cf47f779f7083d772fc7b4308`. Stable feature ID retained; prior generic criteria are superseded.

## Why this design makes sense

This design makes sense because:

- **Official documentation:** Layered Laravel testing — Layered Laravel testing directly governs the feature behavior described above. (std-laravel-testing)
- **User and role:** Solo Laravel builder — A file or screenshot existing is no longer enough to prove the product behaves correctly.
- **Visual identity:** Project-specific visual authority — Any visible state uses the approved project design authority and complete applicable accessibility behavior.

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative standards and source links.


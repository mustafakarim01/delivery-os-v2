# Decision summary: Feature-023 — Capability adapter contracts and degraded states

> Audience: review

**Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.

## Operational decision

Integrate detected external capabilities through least-privilege contracts with explicit unavailable, degraded, retryable, blocked, and policy-permitted fallback states.

- **Consequence:** An adapter failure cannot masquerade as successful online verification.
- **Tradeoff:** Each enabled adapter must supply its own current first-party authority, contract tests, timeout, permissions, and recovery semantics.
- **Cost/effort:** Per-provider research, credentials setup, contract fixtures, monitoring, and maintenance.
- **Example:** A review adapter timeout reports “unavailable”; repository evidence is used only if policy explicitly declares it equivalent.

## Measurable acceptance

- **Feature-023-AC-01:** [authorization] Given an enabled adapter, when called, then role_capability_adapter receives only scoped credentials/actions, role_builder may configure it, role_product_owner authorizes business fallback, and role_client_reviewer sees only scoped deliverables.
- **Feature-023-AC-02:** [input_validation] Given adapter configuration, when activated, then capability ID, detected provider/version, exact first-party docs, permissions, credential source, request/response contract, timeout, retry, idempotency, privacy, fallback, and disable path are complete.
- **Feature-023-AC-03:** [browser_state] Given adapter status is shown, when disabled, connecting, ready, unavailable, degraded, retryable, blocked, or bypass-permitted, then capability impact and next action are visible without exposing credentials.
- **Feature-023-AC-04:** [accessibility] Given adapter status/configuration is browser-visible, when used, then labels, errors, focus, announcements, keyboard operation, non-color status, contrast, and reflow meet applicable WCAG 2.2 A/AA.
- **Feature-023-AC-05:** [privacy] Given data crosses an adapter boundary, when sent/received, then fields are minimized/classified, destination/access/retention/deletion are recorded, and sensitive content is redacted from logs.
- **Feature-023-AC-06:** [security] Given SSRF-like endpoints, forged callbacks, replay, excessive privilege, secret leakage, hostile payloads, or tenant mismatch, when handled, then the adapter rejects/contains the request and records sanitized diagnostics.
- **Feature-023-AC-07:** [performance] Given benchmark BF-023 (adapter-contract-30-calls) on BE-ADAPTER-001: detected adapter contract fixture plus isolated live sandbox authorized by first-party provider docs with 30 idempotent requests including success, timeout, rate-limit, retry, duplicate, and denial states, when 5 warm-up runs and 30 measured runs execute in provider_bound state using nearest-rank p95 with a 120000 ms hard timeout, then nearest-rank p95; deterministic fixture <= 500 ms; live p95 and timeout must meet the detected provider contract and remain unspecified until detection; raw durations, median, p95, environment versions, and failures are retained.
- **Feature-023-AC-08:** [resilience] Given timeout/rate limit/provider outage, when retries are allowed, then backoff, idempotency, retry cap, circuit/degraded state, and duplicate-mutation prevention follow the adapter contract.
- **Feature-023-AC-09:** [failure_recovery] Given adapter failure, when recovered, then capability health is rechecked, pending work is reconciled exactly once, and prior failed checks are not rewritten as successful.
- **Feature-023-AC-10:** [operations] Given provider API/docs/permissions change, when drift is detected, then the adapter is marked stale, dependent evidence is invalidated, and re-verification uses current detected first-party authority.

## Why these authorities apply

- [`std-authority-precedence` — Universal, toolkit-global, and project-specific authority selection](docs/delivery/research/standards-snapshot.yaml): Use W3C, WHATWG, IETF, WCAG 2.2, and OWASP as universal web authorities; PHP, Composer, evidence privacy, traceability, and production safety as toolkit-global authorities; and exact Laravel/package/frontend/hosting/integration/brand/jurisdiction/client sources as project-specific authorities. GOV.UK is never universal and may be selected only when project context makes it applicable. Applicable public standards take precedence for their scope, then detected first-party project/platform docs, then a transparently labeled engineering decision.
- [`std-engineering-decision-fallback` — Transparent decisions where official sources are silent](docs/delivery/research/standards-snapshot.yaml): Record context, alternatives, rationale, risk, validation, approver, and refresh/expiry trigger. Label the result as an engineering decision, not an official requirement, and revisit it when evidence changes.
- [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml): Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.
- [`std-source-verification-evidence` — Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml): Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.

No provider-specific adapter is implied unless detection enables it and records current first-party provider documentation, permissions, timeout, privacy, and recovery terms.

## Contract lineage

`3.0.0-draft.3`, revision 3, supersedes `3.0.0-draft.2` at `sha256:3eac575d4d1e945e3d2f2d36b932e1d435185786b65aab230d3e0187ee6b25dd`. Stable feature ID retained; prior generic criteria are superseded.

## Why this design makes sense

This design makes sense because:

- **Official documentation:** Universal, toolkit-global, and project-specific authority selection — Universal, toolkit-global, and project-specific authority selection directly governs the feature behavior described above. (std-authority-precedence)
- **User and role:** Solo Laravel builder — An adapter failure cannot masquerade as successful online verification.
- **Visual identity:** Project-specific visual authority — Any visible state uses the approved project design authority and complete applicable accessibility behavior.

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative standards and source links.


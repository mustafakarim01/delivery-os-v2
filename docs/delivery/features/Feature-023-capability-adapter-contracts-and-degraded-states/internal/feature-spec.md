# Feature-023: Capability adapter contracts and degraded states

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.2`
- Revision: 2
- Supersedes: `3.0.0-draft.1`
- Previous artifact hash: `sha256:bcdc65c90f84ac8698d996a5435a5faaa273dcde96fa1c5f8e2531de418ac1cd`
- Compatibility: stable feature ID retained; generic draft criteria and padded citations are superseded.

## Outcome and authority

- Journey: `Journey-008`
- Current customer flow: `CJ-008`
- Outcome: Integrate detected external capabilities through least-privilege contracts with explicit unavailable, degraded, retryable, blocked, and policy-permitted fallback states.
- Requirement authority: `role_product_owner` for business outcome/risk.
- Technical authority: only the directly applicable refs below and detected first-party capability/project docs.

## Business-owner impact

- Consequence: An adapter failure cannot masquerade as successful online verification.
- Tradeoff: Each enabled adapter must supply its own current first-party authority, contract tests, timeout, permissions, and recovery semantics.
- Cost: Per-provider research, credentials setup, contract fixtures, monitoring, and maintenance.
- Example: A review adapter timeout reports “unavailable”; repository evidence is used only if policy explicitly declares it equivalent.

## Acceptance criteria by dimension

- Feature-023-AC-01 — [authorization] Given an enabled adapter, when called, then role_capability_adapter receives only scoped credentials/actions, role_builder may configure it, role_product_owner authorizes business fallback, and role_client_reviewer sees only scoped deliverables.
- Feature-023-AC-02 — [input_validation] Given adapter configuration, when activated, then capability ID, detected provider/version, exact first-party docs, permissions, credential source, request/response contract, timeout, retry, idempotency, privacy, fallback, and disable path are complete.
- Feature-023-AC-03 — [browser_state] Given adapter status is shown, when disabled, connecting, ready, unavailable, degraded, retryable, blocked, or bypass-permitted, then capability impact and next action are visible without exposing credentials.
- Feature-023-AC-04 — [accessibility] Given adapter status/configuration is browser-visible, when used, then labels, errors, focus, announcements, keyboard operation, non-color status, contrast, and reflow meet applicable WCAG 2.2 A/AA.
- Feature-023-AC-05 — [privacy] Given data crosses an adapter boundary, when sent/received, then fields are minimized/classified, destination/access/retention/deletion are recorded, and sensitive content is redacted from logs.
- Feature-023-AC-06 — [security] Given SSRF-like endpoints, forged callbacks, replay, excessive privilege, secret leakage, hostile payloads, or tenant mismatch, when handled, then the adapter rejects/contains the request and records sanitized diagnostics.
- Feature-023-AC-07 — [performance] N/A for one universal external timeout — each detected adapter must declare a first-party or justified engineering timeout/retry budget; missing budgets keep the adapter blocked.
- Feature-023-AC-08 — [resilience] Given timeout/rate limit/provider outage, when retries are allowed, then backoff, idempotency, retry cap, circuit/degraded state, and duplicate-mutation prevention follow the adapter contract.
- Feature-023-AC-09 — [failure_recovery] Given adapter failure, when recovered, then capability health is rechecked, pending work is reconciled exactly once, and prior failed checks are not rewritten as successful.
- Feature-023-AC-10 — [operations] Given provider API/docs/permissions change, when drift is detected, then the adapter is marked stale, dependent evidence is invalidated, and re-verification uses current detected first-party authority.

## Directly applicable authority

- [std-authority-precedence: Universal, toolkit-global, and project-specific authority selection](docs/delivery/research/standards-snapshot.yaml) — Use W3C, WHATWG, IETF, WCAG 2.2, and OWASP as universal web authorities; PHP, Composer, evidence privacy, traceability, and production safety as toolkit-global authorities; and exact Laravel/package/frontend/hosting/integration/brand/jurisdiction/client sources as project-specific authorities. GOV.UK is never universal and may be selected only when project context makes it applicable. Applicable public standards take precedence for their scope, then detected first-party project/platform docs, then a transparently labeled engineering decision.
- [std-engineering-decision-fallback: Transparent decisions where official sources are silent](docs/delivery/research/standards-snapshot.yaml) — Record context, alternatives, rationale, risk, validation, approver, and refresh/expiry trigger. Label the result as an engineering decision, not an official requirement, and revisit it when evidence changes.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.
- [std-source-verification-evidence: Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml) — Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.

## Evidence inputs

`CJ-008`, Q-025–Q-036. Evidence must link role, state, criterion, environment, result, source hash, privacy class, and UTC time.

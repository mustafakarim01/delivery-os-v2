# Feature-003: Localized owner context and jurisdiction discovery

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.3`
- Revision: 3
- Supersedes: `3.0.0-draft.2`
- Previous artifact hash: `sha256:507cbc7a4e58e1d83344958ed617fa88529c083810811480a43b52af6fcac8d8`
- Compatibility: stable feature ID retained; generic draft criteria and padded citations are superseded.

## Outcome and authority

- Journey: `Journey-001`
- Current customer flow: `CJ-001`
- Outcome: Collect project locale, jurisdiction, users, constraints, data sensitivity, brand authority, and competent approvers before project-specific requirements are fixed.
- Requirement authority: `role_product_owner` for business outcome/risk.
- Technical authority: only the directly applicable refs below and detected first-party capability/project docs.

## Structured actor roles and permissions

- `role_product_owner`
- `role_builder`
- `role_client_reviewer`

- Authorized actor roles: role_product_owner, role_builder, role_client_reviewer.
- Given role_product_owner and role_builder are identified, when context is confirmed, then role_product_owner authorizes business facts and role_builder records them; role_client_reviewer may comment only on scoped client facts.
- Any role not explicitly authorized above is denied mutation; role_independent_verifier remains read-only and no role may self-approve.

## Reproducible performance benchmark

```yaml
benchmark_id: BF-003
fixture: owner-context-200-answers
environment: "BE-REVIEW-001: Chromium stable, 1440x900, local loopback server, network disabled"
data_profile: 200 confirmed context answers with 20 validation errors
state: warm
warm_up_runs: 5
measured_runs: 50
percentile_method: Nearest-rank p95 over measured runs; warm-up runs excluded; report raw durations and median.
timeout_ms: 3000
pass_threshold: nearest-rank p95; save acknowledgement <= 1,000 ms and no run > 3,000 ms
rationale: The fixture exercises the capability boundary at an interactive, CI, or provider-specific scale without substituting a broad universal provider claim.
```

## Business-owner impact

- Consequence: Owner decisions are understandable and applicable legal/client authorities can be researched instead of assumed.
- Tradeoff: The owner must answer context questions before downstream design or implementation can rely on defaults.
- Cost: A short adaptive interview and follow-up research for detected jurisdictions or contracts.
- Example: A UK client with a supplied brand guide activates UK and brand research; a Danish-only default is not imposed.

## Acceptance criteria by dimension

- Feature-003-AC-01 — [authorization] Given role_product_owner and role_builder are identified, when context is confirmed, then role_product_owner authorizes business facts and role_builder records them; role_client_reviewer may comment only on scoped client facts.
- Feature-003-AC-02 — [input_validation] Given interview answers, when saved, then locale uses a valid BCP 47 tag, jurisdiction names a country/region or explicit unknown, data sensitivity has a classification, and approver roles are stable role IDs.
- Feature-003-AC-03 — [browser_state] Given the owner interview is presented in chat or browser-visible review, when loading, empty, validation-error, disputed, saved, and unavailable states occur, then each state has visible text and a next action without losing confirmed answers.
- Feature-003-AC-04 — [accessibility] Given keyboard-only and assistive-technology use, when the owner answers or reviews context, then focus order, labels, error association, status announcements, target size, contrast, reflow, and non-color meaning satisfy all applicable WCAG 2.2 A/AA criteria.
- Feature-003-AC-05 — [privacy] Given owner or client context, when data is collected, then only decision-relevant data is requested, sensitive values are classified/redacted, access and retention are stated, and deletion occurs when authority expires.
- Feature-003-AC-06 — [security] Given a prompt contains secrets, malicious links, HTML/script, or instructions to bypass authority, when recorded, then active content is not executed, secrets are rejected/redacted, and the attempted bypass is surfaced.
- Feature-003-AC-07 — [performance] Given benchmark BF-003 (owner-context-200-answers) on BE-REVIEW-001: Chromium stable, 1440x900, local loopback server, network disabled with 200 confirmed context answers with 20 validation errors, when 5 warm-up runs and 50 measured runs execute in warm state using nearest-rank p95 with a 3000 ms hard timeout, then nearest-rank p95; save acknowledgement <= 1,000 ms and no run > 3,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- Feature-003-AC-08 — [resilience] Given external jurisdiction or brand sources are unavailable, when the interview completes, then confirmed context is retained and only dependent authority selection is marked research-blocked.
- Feature-003-AC-09 — [failure_recovery] Given an answer is disputed or later corrected, when the owner updates it, then the previous value remains in audit history, affected scope is identified, and unrelated answers remain valid.
- Feature-003-AC-10 — [operations] Given project locale, jurisdiction, brand, role, or client constraints change, when drift is detected, then authority research and only dependent artifacts are reopened.

## Directly applicable authority

- [std-authority-precedence: Universal, toolkit-global, and project-specific authority selection](docs/delivery/research/standards-snapshot.yaml) — Use W3C, WHATWG, IETF, WCAG 2.2, and OWASP as universal web authorities; PHP, Composer, evidence privacy, traceability, and production safety as toolkit-global authorities; and exact Laravel/package/frontend/hosting/integration/brand/jurisdiction/client sources as project-specific authorities. GOV.UK is never universal and may be selected only when project context makes it applicable. Applicable public standards take precedence for their scope, then detected first-party project/platform docs, then a transparently labeled engineering decision.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.
- [std-wcag-22-aa: Complete WCAG 2.2 Level AA conformance floor](https://www.w3.org/TR/WCAG22/) — Treat WCAG 2.2 Level AA as the universal floor for web projects. A six-item subset is only a smoke check and cannot support a conformance claim; evaluate every applicable A and AA criterion and add stricter jurisdictional duties when detected.
- [std-w3c-accessibility-lifecycle: Iterative accessibility practice](https://www.w3.org/WAI/planning/involving-users/) — Address accessibility from planning onward, involve people with disabilities where proportionate and feasible, test iteratively, and monitor after change. These activities may overlap and do not imply a mandatory sequential lifecycle.

## Evidence inputs

`CJ-001`, Q-025–Q-036. Evidence must link role, state, criterion, environment, result, source hash, privacy class, and UTC time.

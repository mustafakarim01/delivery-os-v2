# Feature-024: Audited improvement and lifecycle feedback

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.3`
- Revision: 3
- Supersedes: `3.0.0-draft.2`
- Previous artifact hash: `sha256:a96e976c0fea51414f2f196ced4096f846035db5a6f4a7e5086c3756ddeebcd4`
- Compatibility: stable feature ID retained; generic draft criteria and padded citations are superseded.

## Outcome and authority

- Journey: `Journey-008`
- Current customer flow: `CJ-008`
- Outcome: Convert incidents, accessibility findings, authority drift, maintenance outcomes, metrics, and owner feedback into prioritized customer-flow improvements with impact-scoped re-entry.
- Requirement authority: `role_product_owner` for business outcome/risk.
- Technical authority: only the directly applicable refs below and detected first-party capability/project docs.

## Structured actor roles and permissions

- `role_builder`
- `role_client_reviewer`
- `role_independent_verifier`
- `role_product_owner`

- Authorized actor roles: role_builder, role_client_reviewer, role_independent_verifier, role_product_owner.
- Given improvement input, when accepted, then role_builder records evidence, role_client_reviewer may submit scoped feedback, role_independent_verifier checks claims, and role_product_owner prioritizes/authorizes business outcomes.
- Any role not explicitly authorized above is denied mutation; role_independent_verifier remains read-only and no role may self-approve.

## Reproducible performance benchmark

```yaml
benchmark_id: BF-024
fixture: improvement-trace-1000
environment: BE-LOCAL-001
data_profile: 1,000 improvement records, 5,000 trace edges, 100 evidence changes
state: warm
warm_up_runs: 5
measured_runs: 50
percentile_method: Nearest-rank p95 over measured runs; warm-up runs excluded; report raw durations and median.
timeout_ms: 10000
pass_threshold: nearest-rank p95; filter and trace resolution <= 2,000 ms and no run > 10,000 ms
rationale: The fixture exercises the capability boundary at an interactive, CI, or provider-specific scale without substituting a broad universal provider claim.
```

## Business-owner impact

- Consequence: Post-release learning changes the right requirement/flow instead of becoming detached backlog notes.
- Tradeoff: Improvements must carry evidence and authority even when they appear small.
- Cost: Triage, owner prioritization, fresh discovery/research where needed, and downstream revalidation.
- Example: Repeated timeout recovery becomes a resilience requirement for the affected adapter flow with evidence and acceptance criteria.

## Acceptance criteria by dimension

- Feature-024-AC-01 — [authorization] Given improvement input, when accepted, then role_builder records evidence, role_client_reviewer may submit scoped feedback, role_independent_verifier checks claims, and role_product_owner prioritizes/authorizes business outcomes.
- Feature-024-AC-02 — [input_validation] Given an improvement candidate, when triaged, then source evidence, problem/outcome, affected flows/roles, risk, authority, privacy class, measurable criterion, owner, priority, and lifecycle re-entry point are present.
- Feature-024-AC-03 — [browser_state] Given an improvement queue is reviewed, when empty, loading, proposed, evidence-needed, accepted, deferred, rejected, implementing, or verified, then rationale and next action are visible.
- Feature-024-AC-04 — [accessibility] Given owner/client improvement review is web-visible, when used, then semantic structure, keyboard/focus, status announcements, error handling, non-color priority, contrast, reflow, and plain language meet WCAG 2.2 A/AA.
- Feature-024-AC-05 — [privacy] Given feedback or incident evidence, when converted into an improvement, then personal/sensitive content is minimized/redacted, access and retention persist, and deletion remains possible without losing the decision trace.
- Feature-024-AC-06 — [security] Given spam, malicious feedback content, secret disclosure, forged evidence, or pressure to bypass technical authority, when triaged, then content is sanitized and cannot directly mutate requirements or priority.
- Feature-024-AC-07 — [performance] Given benchmark BF-024 (improvement-trace-1000) on BE-LOCAL-001 with 1,000 improvement records, 5,000 trace edges, 100 evidence changes, when 5 warm-up runs and 50 measured runs execute in warm state using nearest-rank p95 with a 10000 ms hard timeout, then nearest-rank p95; filter and trace resolution <= 2,000 ms and no run > 10,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- Feature-024-AC-08 — [resilience] Given source evidence becomes unavailable, when the record is reviewed, then retained hash/metadata identifies the gap and dependent claims are blocked without losing unrelated improvement history.
- Feature-024-AC-09 — [failure_recovery] Given an accepted improvement causes regression or authority conflict, when re-evaluated, then affected scope reopens, prior decision remains auditable, and safe rollback or redesign is selected.
- Feature-024-AC-10 — [operations] Given an improvement is verified, when closed, then before/after outcome measure, changed journeys/features, release link, evidence, residual risk, and monitoring trigger are retained.

## Directly applicable authority

- [std-w3c-accessibility-lifecycle: Iterative accessibility practice](https://www.w3.org/WAI/planning/involving-users/) — Address accessibility from planning onward, involve people with disabilities where proportionate and feasible, test iteratively, and monitor after change. These activities may overlap and do not imply a mandatory sequential lifecycle.
- [std-owasp-samm: Risk-driven lifecycle security](https://owaspsamm.org/about/) — Select and scale security activities from project risk and target maturity across the complete lifecycle. SAMM is technology- and process-agnostic; do not turn it into one universal phase sequence or require maximum maturity everywhere.
- [std-crosscutting-lifecycle: Concurrent lifecycle accessibility, security, and privacy](docs/delivery/research/standards-snapshot.yaml) — Treat Delivery OS phases as evidence and decision checkpoints, not a universal claim about work sequence. Apply complete applicable WCAG 2.2 A+AA accessibility, risk-driven OWASP security, and data minimization/classification/redaction/access/retention/deletion throughout discovery, design, implementation, verification, release, operation, and improvement; activities may be concurrent and iterative.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.
- [std-authority-separation: Business and technical authority boundaries](docs/delivery/research/standards-snapshot.yaml) — Business owners authorize outcomes, business rules, constraints, risk acceptance, and approvals. Applicable standards and detected first-party project/platform docs authorize technical behavior. Record conflicts and engineering decisions; never silently substitute one authority for another.

## Evidence inputs

`CJ-008`, Q-025–Q-036. Evidence must link role, state, criterion, environment, result, source hash, privacy class, and UTC time.

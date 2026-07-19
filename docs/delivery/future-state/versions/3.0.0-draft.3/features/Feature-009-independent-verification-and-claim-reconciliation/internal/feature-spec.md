# Feature-009: Independent verification and claim reconciliation

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.3`
- Revision: 3
- Supersedes: `3.0.0-draft.2`
- Previous artifact hash: `sha256:44f15e367b132a0504862dacc6bc59acc892eb6d5b04215211b5d2ae431b5d45`
- Compatibility: stable feature ID retained; generic draft criteria and padded citations are superseded.

## Outcome and authority

- Journey: `Journey-003`
- Current customer flow: `CJ-003`
- Outcome: Have a read-only verifier classify every completion claim as confirmed, contradicted, blocked, or not evidenced against current files and behavior.
- Requirement authority: `role_product_owner` for business outcome/risk.
- Technical authority: only the directly applicable refs below and detected first-party capability/project docs.

## Structured actor roles and permissions

- `role_independent_verifier`
- `role_builder`
- `role_product_owner`

- Authorized actor roles: role_independent_verifier, role_builder, role_product_owner.
- Given specialist claims, when verification starts, then role_independent_verifier has read-only access, role_builder may remediate findings, and only role_product_owner may later approve; verifier and specialist cannot alter approval fields.
- Any role not explicitly authorized above is denied mutation; role_independent_verifier remains read-only and no role may self-approve.

## Reproducible performance benchmark

```yaml
benchmark_id: BF-009
fixture: claim-reconciliation-200
environment: BE-LOCAL-001
data_profile: 200 claims, 400 evidence links, 50 stale hashes
state: warm
warm_up_runs: 5
measured_runs: 50
percentile_method: Nearest-rank p95 over measured runs; warm-up runs excluded; report raw durations and median.
timeout_ms: 30000
pass_threshold: nearest-rank p95; local claim classification <= 10,000 ms and asynchronous checks remain pending at 30,000 ms
rationale: The fixture exercises the capability boundary at an interactive, CI, or provider-specific scale without substituting a broad universal provider claim.
```

## Business-owner impact

- Consequence: Approval decisions receive an adversarial evidence check rather than the worker’s self-assessment.
- Tradeoff: A second pass adds elapsed time and can reopen work the specialist considered complete.
- Cost: Verifier runtime and remediation effort for contradicted or unsupported claims.
- Example: The verifier rejects “all tests pass” when the full suite has one state-sensitive failure, while separately confirming focused phase tests.

## Acceptance criteria by dimension

- Feature-009-AC-01 — [authorization] Given specialist claims, when verification starts, then role_independent_verifier has read-only access, role_builder may remediate findings, and only role_product_owner may later approve; verifier and specialist cannot alter approval fields.
- Feature-009-AC-02 — [input_validation] Given a claim list, when reconciled, then each claim names scope, expected evidence, current hash, verification method, result, and confidence; ambiguous claims are blocked rather than inferred.
- Feature-009-AC-03 — [browser_state] Given verification results are owner-visible, when findings are loading, confirmed, contradicted, blocked, or unavailable, then counts, severity, consequence, evidence link, and next action are explicit.
- Feature-009-AC-04 — [accessibility] Given owner-visible verifier output, when reviewed, then semantic headings/lists, keyboard navigation, focus, status announcements, non-color severity, contrast, reflow, and link purpose meet applicable WCAG 2.2 A/AA.
- Feature-009-AC-05 — [privacy] Given sensitive evidence, when verification reports findings, then it uses classified IDs and redacted excerpts, preserves access controls, and does not duplicate protected content.
- Feature-009-AC-06 — [security] Given forged hashes, prompt injection in artifacts, malicious links, or attempts to coerce approval, when verification runs, then claims remain data, hashes are recomputed, and policy cannot be overridden.
- Feature-009-AC-07 — [performance] Given benchmark BF-009 (claim-reconciliation-200) on BE-LOCAL-001 with 200 claims, 400 evidence links, 50 stale hashes, when 5 warm-up runs and 50 measured runs execute in warm state using nearest-rank p95 with a 30000 ms hard timeout, then nearest-rank p95; local claim classification <= 10,000 ms and asynchronous checks remain pending at 30,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- Feature-009-AC-08 — [resilience] Given one evidence source is unavailable, when other claims are verifiable, then only dependent claims are blocked and confirmed claims retain their evidence.
- Feature-009-AC-09 — [failure_recovery] Given a contradiction, when remediation is submitted, then the verifier reruns the exact check against new hashes and retains the prior finding in history.
- Feature-009-AC-10 — [operations] Given verification completes, when handed to the parent, then result counts, blockers, checked commands, artifact hashes, and recommendation are machine-readable and contain no approval claim.

## Directly applicable authority

- [std-source-verification-evidence: Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml) — Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [std-authority-separation: Business and technical authority boundaries](docs/delivery/research/standards-snapshot.yaml) — Business owners authorize outcomes, business rules, constraints, risk acceptance, and approvals. Applicable standards and detected first-party project/platform docs authorize technical behavior. Record conflicts and engineering decisions; never silently substitute one authority for another.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

## Evidence inputs

`CJ-003`, Q-025–Q-036. Evidence must link role, state, criterion, environment, result, source hash, privacy class, and UTC time.

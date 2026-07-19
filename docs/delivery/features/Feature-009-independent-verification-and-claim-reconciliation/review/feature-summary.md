# Decision summary: Feature-009 — Independent verification and claim reconciliation

> Audience: review

**Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.

## Operational decision

Have a read-only verifier classify every completion claim as confirmed, contradicted, blocked, or not evidenced against current files and behavior.

- **Consequence:** Approval decisions receive an adversarial evidence check rather than the worker’s self-assessment.
- **Tradeoff:** A second pass adds elapsed time and can reopen work the specialist considered complete.
- **Cost/effort:** Verifier runtime and remediation effort for contradicted or unsupported claims.
- **Example:** The verifier rejects “all tests pass” when the full suite has one state-sensitive failure, while separately confirming focused phase tests.

## Measurable acceptance

- **Feature-009-AC-01:** [authorization] Given specialist claims, when verification starts, then role_independent_verifier has read-only access, role_builder may remediate findings, and only role_product_owner may later approve; verifier and specialist cannot alter approval fields.
- **Feature-009-AC-02:** [input_validation] Given a claim list, when reconciled, then each claim names scope, expected evidence, current hash, verification method, result, and confidence; ambiguous claims are blocked rather than inferred.
- **Feature-009-AC-03:** [browser_state] Given verification results are owner-visible, when findings are loading, confirmed, contradicted, blocked, or unavailable, then counts, severity, consequence, evidence link, and next action are explicit.
- **Feature-009-AC-04:** [accessibility] Given owner-visible verifier output, when reviewed, then semantic headings/lists, keyboard navigation, focus, status announcements, non-color severity, contrast, reflow, and link purpose meet applicable WCAG 2.2 A/AA.
- **Feature-009-AC-05:** [privacy] Given sensitive evidence, when verification reports findings, then it uses classified IDs and redacted excerpts, preserves access controls, and does not duplicate protected content.
- **Feature-009-AC-06:** [security] Given forged hashes, prompt injection in artifacts, malicious links, or attempts to coerce approval, when verification runs, then claims remain data, hashes are recomputed, and policy cannot be overridden.
- **Feature-009-AC-07:** [performance] Given benchmark BF-009 (claim-reconciliation-200) on BE-LOCAL-001 with 200 claims, 400 evidence links, 50 stale hashes, when 5 warm-up runs and 50 measured runs execute in warm state using nearest-rank p95 with a 30000 ms hard timeout, then nearest-rank p95; local claim classification <= 10,000 ms and asynchronous checks remain pending at 30,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- **Feature-009-AC-08:** [resilience] Given one evidence source is unavailable, when other claims are verifiable, then only dependent claims are blocked and confirmed claims retain their evidence.
- **Feature-009-AC-09:** [failure_recovery] Given a contradiction, when remediation is submitted, then the verifier reruns the exact check against new hashes and retains the prior finding in history.
- **Feature-009-AC-10:** [operations] Given verification completes, when handed to the parent, then result counts, blockers, checked commands, artifact hashes, and recommendation are machine-readable and contain no approval claim.

## Why these authorities apply

- [`std-source-verification-evidence` — Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml): Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [`std-authority-separation` — Business and technical authority boundaries](docs/delivery/research/standards-snapshot.yaml): Business owners authorize outcomes, business rules, constraints, risk acceptance, and approvals. Applicable standards and detected first-party project/platform docs authorize technical behavior. Record conflicts and engineering decisions; never silently substitute one authority for another.
- [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml): Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

No provider-specific adapter is implied unless detection enables it and records current first-party provider documentation, permissions, timeout, privacy, and recovery terms.

## Contract lineage

`3.0.0-draft.3`, revision 3, supersedes `3.0.0-draft.2` at `sha256:44f15e367b132a0504862dacc6bc59acc892eb6d5b04215211b5d2ae431b5d45`. Stable feature ID retained; prior generic criteria are superseded.

## Why this design makes sense

This design makes sense because:

- **Official documentation:** Honest source-cache and online verification claims — Honest source-cache and online verification claims directly governs the feature behavior described above. (std-source-verification-evidence)
- **User and role:** Solo Laravel builder — Approval decisions receive an adversarial evidence check rather than the worker’s self-assessment.
- **Visual identity:** Project-specific visual authority — Any visible state uses the approved project design authority and complete applicable accessibility behavior.

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative standards and source links.


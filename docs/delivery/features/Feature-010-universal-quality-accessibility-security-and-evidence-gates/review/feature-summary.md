# Decision summary: Feature-010 — Universal quality, accessibility, security, and evidence gates

> Audience: review

**Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.

## Operational decision

Apply one non-reducible web/Laravel quality floor while allowing detected project obligations to add stricter gates.

- **Consequence:** Projects cannot claim quality from schema validity or a six-item accessibility smoke check.
- **Tradeoff:** The universal floor increases delivery effort but prevents hidden quality debt from being deferred to handoff.
- **Cost/effort:** Continuous testing, accessibility evaluation, security activities, evidence governance, and independent verification.
- **Example:** A form must pass full applicable WCAG 2.2 A/AA behavior, authorization tests, privacy handling, and failure recovery before its flow can pass.

## Measurable acceptance

- **Feature-010-AC-01:** [authorization] Given a gate configuration, when evaluated, then role_automated_enforcement executes immutable universal checks, role_builder may fix failures, role_independent_verifier may inspect, and role_product_owner may add but not weaken applicable technical obligations.
- **Feature-010-AC-02:** [input_validation] Given touched flows and features, when the gate resolves, then every applicable quality dimension maps to criteria and evidence; any N/A includes feature-specific rationale and verifier review.
- **Feature-010-AC-03:** [browser_state] Given browser-visible scope, when quality validation runs, then success, empty, loading, validation, permission, degraded, failure, and recovery states are covered across required viewports.
- **Feature-010-AC-04:** [accessibility] Given web scope, when conformance is evaluated, then every applicable WCAG 2.2 Level A and AA success criterion has evidence; automated checks alone cannot support a conformance claim.
- **Feature-010-AC-05:** [privacy] Given evidence or personal data, when gates run, then classification, minimization, redaction, access, retention, and deletion checks pass under std-evidence-privacy.
- **Feature-010-AC-06:** [security] Given applicable threats, when security gates run, then authorization bypass, injection, secret exposure, unsafe deserialization/execution, cross-boundary access, and abuse-rate cases are tested proportionately.
- **Feature-010-AC-07:** [performance] Given benchmark BF-010 (quality-gate-24-features) on BE-LARAVEL-001 plus Chromium stable with 24 features, 240 criteria, 88 journey steps, 8 browser states, when 3 warm-up runs and 30 measured runs execute in cold_and_warm state using nearest-rank p95 with a 900000 ms hard timeout, then nearest-rank p95; fast local partition <= 60,000 ms and complete CI partition <= 900,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- **Feature-010-AC-08:** [resilience] Given an unavailable optional scanner, when equivalent required evidence is absent, then the gate is blocked—not passed; approved provider-independent evidence may satisfy only explicitly equivalent checks.
- **Feature-010-AC-09:** [failure_recovery] Given any mandatory gate fails, when results return, then commit/CI/approval stops with dimension, criterion, evidence, owner, and rerun command; unrelated passed scope remains identified.
- **Feature-010-AC-10:** [operations] Given quality policy or project risk changes, when the gate set updates, then versioned configuration, generated enforcement, fixtures, and downstream impact are reconciled before use.

## Why these authorities apply

- [`std-wcag-22-aa` — Complete WCAG 2.2 Level AA conformance floor](https://www.w3.org/TR/WCAG22/): Treat WCAG 2.2 Level AA as the universal floor for web projects. A six-item subset is only a smoke check and cannot support a conformance claim; evaluate every applicable A and AA criterion and add stricter jurisdictional duties when detected.
- [`std-owasp-samm` — Risk-driven lifecycle security](https://owaspsamm.org/about/): Select and scale security activities from project risk and target maturity across the complete lifecycle. SAMM is technology- and process-agnostic; do not turn it into one universal phase sequence or require maximum maturity everywhere.
- [`std-crosscutting-lifecycle` — Concurrent lifecycle accessibility, security, and privacy](docs/delivery/research/standards-snapshot.yaml): Treat Delivery OS phases as evidence and decision checkpoints, not a universal claim about work sequence. Apply complete applicable WCAG 2.2 A+AA accessibility, risk-driven OWASP security, and data minimization/classification/redaction/access/retention/deletion throughout discovery, design, implementation, verification, release, operation, and improvement; activities may be concurrent and iterative.
- [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml): Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.
- [`std-laravel-testing` — Layered Laravel testing](https://laravel.com/docs/13.x/testing): Map each acceptance criterion to the least broad reliable test layer, while retaining HTTP, database, console, integration, and browser coverage where behavior crosses those boundaries.

No provider-specific adapter is implied unless detection enables it and records current first-party provider documentation, permissions, timeout, privacy, and recovery terms.

## Contract lineage

`3.0.0-draft.3`, revision 3, supersedes `3.0.0-draft.2` at `sha256:7a40d3630c72d3734561ad597ee2a2f4d2b3cdd6ac22d36683b19d02ca5227ba`. Stable feature ID retained; prior generic criteria are superseded.

## Why this design makes sense

This design makes sense because:

- **Official documentation:** Complete WCAG 2.2 Level AA conformance floor — Complete WCAG 2.2 Level AA conformance floor directly governs the feature behavior described above. (std-wcag-22-aa)
- **User and role:** Solo Laravel builder — Projects cannot claim quality from schema validity or a six-item accessibility smoke check.
- **Visual identity:** Project-specific visual authority — Any visible state uses the approved project design authority and complete applicable accessibility behavior.

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative standards and source links.


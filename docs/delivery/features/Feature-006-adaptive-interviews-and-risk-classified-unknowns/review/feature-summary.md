# Decision summary: Feature-006 — Adaptive interviews and risk-classified unknowns

> Audience: review

**Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.

## Operational decision

Ask only decision-relevant questions and classify unknowns as dependency-blocking, disputed, research-owned, or harmless for the affected scope.

- **Consequence:** Later-phase unanswered questions no longer block unrelated current work.
- **Tradeoff:** Question dependencies and competent authorities must be modeled rather than managed as one global checklist.
- **Cost/effort:** Maintaining phase/flow dependency metadata and reviewing new unknown classes.
- **Example:** An unanswered optional review-provider folder question blocks only that provider review, not future-state contract drafting.

## Measurable acceptance

- **Feature-006-AC-01:** [authorization] Given a question, when answered, then only its declared competent role may confirm it; role_builder may record observations, role_client_reviewer may answer scoped client questions, and role_capability_adapter cannot authorize business risk.
- **Feature-006-AC-02:** [input_validation] Given a question definition, when seeded, then phase, affected flow, decision dependency, competent role, allowed answer states, and evidence requirement are present; irrelevant questions are omitted rather than stored blank.
- **Feature-006-AC-03:** [browser_state] Given an interview is shown, when there are no applicable questions, loading questions, validation errors, disputed answers, saved answers, or unavailable research, then each state is explicit and preserves prior confirmations.
- **Feature-006-AC-04:** [accessibility] Given the interview is browser-visible, when navigating and correcting answers, then labels, instructions, error summaries, focus movement, status announcements, target sizes, contrast, and reflow satisfy applicable WCAG 2.2 A/AA.
- **Feature-006-AC-05:** [privacy] Given a question could solicit credentials or personal data, when presented or answered, then prohibited values are warned against, detected secrets are rejected/redacted, and retention/deletion rules are visible.
- **Feature-006-AC-06:** [security] Given prompt injection, hostile markup, or a request to fabricate a default, when processed, then content is treated as data, no policy is bypassed, and unknown remains explicit.
- **Feature-006-AC-07:** [performance] Given benchmark BF-006 (interview-selection-200) on BE-LOCAL-001 with 200 questions with phase, flow, role, risk, and dependency metadata, when 10 warm-up runs and 100 measured runs execute in warm state using nearest-rank p95 with a 2000 ms hard timeout, then nearest-rank p95; applicable-question selection <= 500 ms and no run > 2,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- **Feature-006-AC-08:** [resilience] Given research is asynchronous or unavailable, when an answer is research-owned, then owner, deadline, status, and affected scope persist without blocking unrelated questions.
- **Feature-006-AC-09:** [failure_recovery] Given an answer changes from confirmed to disputed, when saved, then dependent artifacts are invalidated, previous history remains, and unrelated decisions remain confirmed.
- **Feature-006-AC-10:** [operations] Given question definitions or dependencies change, when regenerated, then fixture coverage proves each route asks all and only applicable questions.

## Why these authorities apply

- [`std-engineering-decision-fallback` — Transparent decisions where official sources are silent](docs/delivery/research/standards-snapshot.yaml): Record context, alternatives, rationale, risk, validation, approver, and refresh/expiry trigger. Label the result as an engineering decision, not an official requirement, and revisit it when evidence changes.
- [`std-authority-separation` — Business and technical authority boundaries](docs/delivery/research/standards-snapshot.yaml): Business owners authorize outcomes, business rules, constraints, risk acceptance, and approvals. Applicable standards and detected first-party project/platform docs authorize technical behavior. Record conflicts and engineering decisions; never silently substitute one authority for another.
- [`std-owasp-samm` — Risk-driven lifecycle security](https://owaspsamm.org/about/): Select and scale security activities from project risk and target maturity across the complete lifecycle. SAMM is technology- and process-agnostic; do not turn it into one universal phase sequence or require maximum maturity everywhere.
- [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml): Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

No provider-specific adapter is implied unless detection enables it and records current first-party provider documentation, permissions, timeout, privacy, and recovery terms.

## Contract lineage

`3.0.0-draft.3`, revision 3, supersedes `3.0.0-draft.2` at `sha256:28fd8ec9cfeed508678daa94529ed2c658880061b0402fc9877e90eb8859b7e7`. Stable feature ID retained; prior generic criteria are superseded.

## Why this design makes sense

This design makes sense because:

- **Official documentation:** Transparent decisions where official sources are silent — Transparent decisions where official sources are silent directly governs the feature behavior described above. (std-engineering-decision-fallback)
- **User and role:** Solo Laravel builder — Later-phase unanswered questions no longer block unrelated current work.
- **Visual identity:** Project-specific visual authority — Any visible state uses the approved project design authority and complete applicable accessibility behavior.

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative standards and source links.


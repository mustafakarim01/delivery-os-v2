# Decision summary: Feature-005 — Router decision engine

> Audience: review

**Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.

## Operational decision

Resolve one next action from canonical state, affected customer flows, dependencies, risk, phase outcome, and available capabilities.

- **Consequence:** Status, brief, and next-action outputs cannot send the builder in conflicting directions.
- **Tradeoff:** The router refuses to guess when a dependency or authority decision is unresolved.
- **Cost/effort:** Up-front contract modeling and deterministic evaluation fixtures for every route class.
- **Example:** A missing hosting credential blocks deployment evidence only; it does not block documentation work for an unrelated customer flow.

## Measurable acceptance

- **Feature-005-AC-01:** [authorization] Given role_builder invokes routing, when a decision is returned, then role_builder may execute the scoped action; only role_product_owner may answer owner questions or accept risk; no agent may self-approve.
- **Feature-005-AC-02:** [input_validation] Given canonical progress, registry, contract, interview, evidence, and adapter state, when routing runs, then stale hashes, invalid IDs, incompatible contract versions, and contradictory states produce a blocker rather than a route.
- **Feature-005-AC-03:** [browser_state] Given router output is shown in chat, when state is evaluating, decision-required, blocked, degraded, ready, or failed, then the owner sees one current state, rationale, affected flow, and next action.
- **Feature-005-AC-04:** [accessibility] Given router output is rendered in a browser/chat surface, when read with keyboard or assistive technology, then headings, lists, links, status changes, focus, contrast, zoom/reflow, and error identification meet applicable WCAG 2.2 A/AA.
- **Feature-005-AC-05:** [privacy] Given evidence and adapter diagnostics inform routing, when the decision is rendered, then secrets and unnecessary personal data are omitted and sensitive evidence is referenced by classified ID only.
- **Feature-005-AC-06:** [security] Given manipulated progress, prompt injection in evidence, forged approval, or path traversal, when routing runs, then untrusted content cannot alter policy evaluation and the route is blocked with diagnostics.
- **Feature-005-AC-07:** [performance] Given benchmark BF-005 (router-500-evidence) on BE-LOCAL-001 with 500 evidence records, 100 trace rows, 76 interview questions, when 5 warm-up runs and 50 measured runs execute in warm state using nearest-rank p95 with a 5000 ms hard timeout, then nearest-rank p95; deterministic route <= 2,000 ms and no run > 5,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- **Feature-005-AC-08:** [resilience] Given an optional adapter is unavailable, when repository evidence can satisfy policy, then only adapter-dependent work is degraded and the authorized fallback is named.
- **Feature-005-AC-09:** [failure_recovery] Given status, brief, and next calculations disagree, when consistency validation runs, then no action is delegated and deterministic repair/revalidation steps are returned.
- **Feature-005-AC-10:** [operations] Given identical versioned inputs, when routing is repeated, then action ID, blocker set, rationale, and delegated contract hash are identical and logged.

## Why these authorities apply

- [`std-authority-separation` — Business and technical authority boundaries](docs/delivery/research/standards-snapshot.yaml): Business owners authorize outcomes, business rules, constraints, risk acceptance, and approvals. Applicable standards and detected first-party project/platform docs authorize technical behavior. Record conflicts and engineering decisions; never silently substitute one authority for another.
- [`std-engineering-decision-fallback` — Transparent decisions where official sources are silent](docs/delivery/research/standards-snapshot.yaml): Record context, alternatives, rationale, risk, validation, approver, and refresh/expiry trigger. Label the result as an engineering decision, not an official requirement, and revisit it when evidence changes.
- [`std-iso-12207-2026-public-scope` — Flexible software lifecycle process application](https://www.iso.org/standard/90219.html): Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.
- [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml): Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

No provider-specific adapter is implied unless detection enables it and records current first-party provider documentation, permissions, timeout, privacy, and recovery terms.

## Contract lineage

`3.0.0-draft.3`, revision 3, supersedes `3.0.0-draft.2` at `sha256:a53097e73766864db90a24b714a10253ca67c81ae80614ddb144b149a13168e1`. Stable feature ID retained; prior generic criteria are superseded.

## Why this design makes sense

This design makes sense because:

- **Official documentation:** Business and technical authority boundaries — Business and technical authority boundaries directly governs the feature behavior described above. (std-authority-separation)
- **User and role:** Solo Laravel builder — Status, brief, and next-action outputs cannot send the builder in conflicting directions.
- **Visual identity:** Project-specific visual authority — Any visible state uses the approved project design authority and complete applicable accessibility behavior.

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative standards and source links.


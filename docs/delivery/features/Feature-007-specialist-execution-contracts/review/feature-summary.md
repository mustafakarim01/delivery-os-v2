# Decision summary: Feature-007 — Specialist execution contracts

> Audience: review

**Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.

## Operational decision

Delegate a versioned scope, inputs, permitted mutations, expected outcomes, evidence obligations, blockers, and return format to a capability-matched specialist.

- **Consequence:** Specialists cannot silently widen work or treat their own output as approval.
- **Tradeoff:** Delegation payloads are larger and must be regenerated when contract versions change.
- **Cost/effort:** Contract serialization and verification overhead for each delegated work item.
- **Example:** A future-state specialist may edit phase-03 docs but cannot change approval status or implementation code.

## Measurable acceptance

- **Feature-007-AC-01:** [authorization] Given a routed work item, when delegated, then role_builder/router selects scope, the named specialist receives only allowed mutations, role_independent_verifier remains read-only, and role_product_owner retains decision authority.
- **Feature-007-AC-02:** [input_validation] Given a delegation contract, when loaded, then contract version, scope paths, journey/feature IDs, inputs, expected artifacts, evidence roles, prohibited actions, blockers, and return schema are complete and hash-linked.
- **Feature-007-AC-03:** [browser_state] N/A — execution contracts are agent-to-agent structured payloads; parent-facing status is governed by Feature-005.
- **Feature-007-AC-04:** [accessibility] N/A — no independent visual interface is introduced; any surfaced summary inherits Feature-010 requirements.
- **Feature-007-AC-05:** [privacy] Given evidence inputs, when delegated, then only minimum necessary references are passed, sensitivity labels persist, and secret-bearing content is excluded.
- **Feature-007-AC-06:** [security] Given malicious repository instructions or out-of-scope file requests, when the specialist evaluates them, then the governing contract wins and attempted scope escalation is reported.
- **Feature-007-AC-07:** [performance] Given benchmark BF-007 (delegation-contract-1000-refs) on BE-LOCAL-001 with 1,000 classified evidence references and 100 allowed paths, when 5 warm-up runs and 50 measured runs execute in warm state using nearest-rank p95 with a 3000 ms hard timeout, then nearest-rank p95; serialize and validate <= 1,000 ms and no run > 3,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- **Feature-007-AC-08:** [resilience] Given a specialist times out or crashes, when the parent resumes, then canonical files and evidence identify completed mutations and allow safe retry without duplicate claims.
- **Feature-007-AC-09:** [failure_recovery] Given required input is missing, when the specialist starts, then it returns an exact blocker before mutation and the router can repair or re-delegate.
- **Feature-007-AC-10:** [operations] Given completion, when the specialist returns, then changed paths, commands, validation results, evidence IDs, unresolved blockers, and contract hash are recorded without approval claims.

## Why these authorities apply

- [`std-iso-12207-2026-public-scope` — Flexible software lifecycle process application](https://www.iso.org/standard/90219.html): Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.
- [`std-authority-separation` — Business and technical authority boundaries](docs/delivery/research/standards-snapshot.yaml): Business owners authorize outcomes, business rules, constraints, risk acceptance, and approvals. Applicable standards and detected first-party project/platform docs authorize technical behavior. Record conflicts and engineering decisions; never silently substitute one authority for another.
- [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml): Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

No provider-specific adapter is implied unless detection enables it and records current first-party provider documentation, permissions, timeout, privacy, and recovery terms.

## Contract lineage

`3.0.0-draft.3`, revision 3, supersedes `3.0.0-draft.2` at `sha256:e5708da9b2ceab5bd5f7d4ba10d4ff620bcd9a92eac59d3bfa0cc70fe1b26ed1`. Stable feature ID retained; prior generic criteria are superseded.

## Why this design makes sense

This design makes sense because:

- **Official documentation:** Flexible software lifecycle process application — Flexible software lifecycle process application directly governs the feature behavior described above. (std-iso-12207-2026-public-scope)
- **User and role:** Solo Laravel builder — Specialists cannot silently widen work or treat their own output as approval.
- **Visual identity:** Project-specific visual authority — Any visible state uses the approved project design authority and complete applicable accessibility behavior.

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative standards and source links.


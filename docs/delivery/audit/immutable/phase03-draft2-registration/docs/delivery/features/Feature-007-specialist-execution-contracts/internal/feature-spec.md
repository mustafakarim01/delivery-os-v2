# Feature-007: Specialist execution contracts

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.2`
- Revision: 2
- Supersedes: `3.0.0-draft.1`
- Previous artifact hash: `sha256:8e82b12ce27eeb0ec4282841ae64f8ccbc9f247a9f3b0d615e4cda073ecab7f6`
- Compatibility: stable feature ID retained; generic draft criteria and padded citations are superseded.

## Outcome and authority

- Journey: `Journey-003`
- Current customer flow: `CJ-003`
- Outcome: Delegate a versioned scope, inputs, permitted mutations, expected outcomes, evidence obligations, blockers, and return format to a capability-matched specialist.
- Requirement authority: `role_product_owner` for business outcome/risk.
- Technical authority: only the directly applicable refs below and detected first-party capability/project docs.

## Business-owner impact

- Consequence: Specialists cannot silently widen work or treat their own output as approval.
- Tradeoff: Delegation payloads are larger and must be regenerated when contract versions change.
- Cost: Contract serialization and verification overhead for each delegated work item.
- Example: A future-state specialist may edit phase-03 docs but cannot change approval status or implementation code.

## Acceptance criteria by dimension

- Feature-007-AC-01 — [authorization] Given a routed work item, when delegated, then role_builder/router selects scope, the named specialist receives only allowed mutations, role_independent_verifier remains read-only, and role_product_owner retains decision authority.
- Feature-007-AC-02 — [input_validation] Given a delegation contract, when loaded, then contract version, scope paths, journey/feature IDs, inputs, expected artifacts, evidence roles, prohibited actions, blockers, and return schema are complete and hash-linked.
- Feature-007-AC-03 — [browser_state] N/A — execution contracts are agent-to-agent structured payloads; parent-facing status is governed by Feature-005.
- Feature-007-AC-04 — [accessibility] N/A — no independent visual interface is introduced; any surfaced summary inherits Feature-010 requirements.
- Feature-007-AC-05 — [privacy] Given evidence inputs, when delegated, then only minimum necessary references are passed, sensitivity labels persist, and secret-bearing content is excluded.
- Feature-007-AC-06 — [security] Given malicious repository instructions or out-of-scope file requests, when the specialist evaluates them, then the governing contract wins and attempted scope escalation is reported.
- Feature-007-AC-07 — [performance] Given a contract with 1,000 scoped evidence references, when serialized and validated locally, then P95 completes within 1 second to avoid delegation latency.
- Feature-007-AC-08 — [resilience] Given a specialist times out or crashes, when the parent resumes, then canonical files and evidence identify completed mutations and allow safe retry without duplicate claims.
- Feature-007-AC-09 — [failure_recovery] Given required input is missing, when the specialist starts, then it returns an exact blocker before mutation and the router can repair or re-delegate.
- Feature-007-AC-10 — [operations] Given completion, when the specialist returns, then changed paths, commands, validation results, evidence IDs, unresolved blockers, and contract hash are recorded without approval claims.

## Directly applicable authority

- [std-iso-12207-2026-public-scope: Flexible software lifecycle process application](https://www.iso.org/standard/90219.html) — Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.
- [std-authority-separation: Business and technical authority boundaries](docs/delivery/research/standards-snapshot.yaml) — Business owners authorize outcomes, business rules, constraints, risk acceptance, and approvals. Applicable standards and detected first-party project/platform docs authorize technical behavior. Record conflicts and engineering decisions; never silently substitute one authority for another.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

## Evidence inputs

`CJ-003`, Q-025–Q-036. Evidence must link role, state, criterion, environment, result, source hash, privacy class, and UTC time.

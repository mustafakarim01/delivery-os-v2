# Feature-007: Specialist execution contracts

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.3`
- Revision: 3
- Supersedes: `3.0.0-draft.2`
- Previous artifact hash: `sha256:e5708da9b2ceab5bd5f7d4ba10d4ff620bcd9a92eac59d3bfa0cc70fe1b26ed1`
- Compatibility: stable feature ID retained; generic draft criteria and padded citations are superseded.

## Outcome and authority

- Journey: `Journey-003`
- Current customer flow: `CJ-003`
- Outcome: Delegate a versioned scope, inputs, permitted mutations, expected outcomes, evidence obligations, blockers, and return format to a capability-matched specialist.
- Requirement authority: `role_product_owner` for business outcome/risk.
- Technical authority: only the directly applicable refs below and detected first-party capability/project docs.

## Structured actor roles and permissions

- `role_builder`
- `role_independent_verifier`
- `role_product_owner`

- Authorized actor roles: role_builder, role_independent_verifier, role_product_owner.
- Given a routed work item, when delegated, then role_builder/router selects scope, the named specialist receives only allowed mutations, role_independent_verifier remains read-only, and role_product_owner retains decision authority.
- Any role not explicitly authorized above is denied mutation; role_independent_verifier remains read-only and no role may self-approve.

## Reproducible performance benchmark

```yaml
benchmark_id: BF-007
fixture: delegation-contract-1000-refs
environment: BE-LOCAL-001
data_profile: 1,000 classified evidence references and 100 allowed paths
state: warm
warm_up_runs: 5
measured_runs: 50
percentile_method: Nearest-rank p95 over measured runs; warm-up runs excluded; report raw durations and median.
timeout_ms: 3000
pass_threshold: nearest-rank p95; serialize and validate <= 1,000 ms and no run > 3,000 ms
rationale: The fixture exercises the capability boundary at an interactive, CI, or provider-specific scale without substituting a broad universal provider claim.
```

## Business-owner impact

- Consequence: Specialists cannot silently widen work or treat their own output as approval.
- Tradeoff: Delegation payloads are larger and must be regenerated when contract versions change.
- Cost: Contract serialization and verification overhead for each delegated work item.
- Example: A future-state specialist may edit phase-03 docs but cannot change approval status or implementation code.

## Paused interview execution contract

- Returning a `question_request` ends the specialist turn without changing canonical state.
- After Product Owner HITL confirmation, the parent creates exact question-request and resumed-answer envelopes and invokes the deterministic CLI contract.
- Schema validation, state preconditions, actor policy, atomic writes, and hashed receipts control mutation. Prompt content, hooks, task IDs, and subagent identity do not authorize it.
- A custom subagent may prepare or independently verify the envelopes, but the observed result is runtime evidence rather than an authorization token.

## Acceptance criteria by dimension

- Feature-007-AC-01 — [authorization] Given a routed work item, when delegated, then role_builder/router selects scope, the named specialist receives only allowed mutations, role_independent_verifier remains read-only, and role_product_owner retains decision authority.
- Feature-007-AC-02 — [input_validation] Given a delegation contract, when loaded, then contract version, scope paths, journey/feature IDs, inputs, expected artifacts, evidence roles, prohibited actions, blockers, and return schema are complete and hash-linked.
- Feature-007-AC-03 — [browser_state] N/A — execution contracts are agent-to-agent structured payloads; parent-facing status is governed by Feature-005.
- Feature-007-AC-04 — [accessibility] N/A — no independent visual interface is introduced; any surfaced summary inherits Feature-010 requirements.
- Feature-007-AC-05 — [privacy] Given evidence inputs, when delegated, then only minimum necessary references are passed, sensitivity labels persist, and secret-bearing content is excluded.
- Feature-007-AC-06 — [security] Given malicious repository instructions or out-of-scope file requests, when the specialist evaluates them, then the governing contract wins and attempted scope escalation is reported.
- Feature-007-AC-07 — [performance] Given benchmark BF-007 (delegation-contract-1000-refs) on BE-LOCAL-001 with 1,000 classified evidence references and 100 allowed paths, when 5 warm-up runs and 50 measured runs execute in warm state using nearest-rank p95 with a 3000 ms hard timeout, then nearest-rank p95; serialize and validate <= 1,000 ms and no run > 3,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- Feature-007-AC-08 — [resilience] Given a specialist times out or crashes, when the parent resumes, then canonical files and evidence identify completed mutations and allow safe retry without duplicate claims.
- Feature-007-AC-09 — [failure_recovery] Given required input is missing, when the specialist starts, then it returns an exact blocker before mutation and the router can repair or re-delegate.
- Feature-007-AC-10 — [operations] Given completion, when the specialist returns, then changed paths, commands, validation results, evidence IDs, unresolved blockers, and contract hash are recorded without approval claims.

## Directly applicable authority

- [std-iso-12207-2026-public-scope: Flexible software lifecycle process application](https://www.iso.org/standard/90219.html) — Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.
- [std-authority-separation: Business and technical authority boundaries](docs/delivery/research/standards-snapshot.yaml) — Business owners authorize outcomes, business rules, constraints, risk acceptance, and approvals. Applicable standards and detected first-party project/platform docs authorize technical behavior. Record conflicts and engineering decisions; never silently substitute one authority for another.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

## Evidence inputs

`CJ-003`, Q-025–Q-036. Evidence must link role, state, criterion, environment, result, source hash, privacy class, and UTC time.

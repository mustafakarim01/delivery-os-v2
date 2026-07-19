# Feature-004: Canonical product and phase contract schemas

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.3`
- Revision: 3
- Supersedes: `3.0.0-draft.2`
- Previous artifact hash: `sha256:a14069003831fe3d1b70c825314433ade42ac785fa0c00e0b9624c5badb7dc66`
- Compatibility: stable feature ID retained; generic draft criteria and padded citations are superseded.

## Outcome and authority

- Journey: `Journey-002`
- Current customer flow: `CJ-002`
- Outcome: Represent product and phase behavior in versioned structured contracts that generate guides, agent contracts, validators, and evaluation fixtures.
- Requirement authority: `role_product_owner` for business outcome/risk.
- Technical authority: only the directly applicable refs below and detected first-party capability/project docs.

## Structured actor roles and permissions

- `role_toolkit_maintainer`
- `role_independent_verifier`
- `role_product_owner`

- Authorized actor roles: role_toolkit_maintainer, role_independent_verifier, role_product_owner.
- Given a proposed contract revision, when it is authored, then role_toolkit_maintainer may edit it; role_independent_verifier may inspect only; role_product_owner must authorize changed business outcomes but cannot redefine technical standards.
- Any role not explicitly authorized above is denied mutation; role_independent_verifier remains read-only and no role may self-approve.

## Reproducible performance benchmark

```yaml
benchmark_id: BF-004
fixture: contract-validation-14-phases
environment: BE-LOCAL-001
data_profile: 14 phase contracts, 8 journeys, 24 features, 240 criteria
state: warm
warm_up_runs: 5
measured_runs: 50
percentile_method: Nearest-rank p95 over measured runs; warm-up runs excluded; report raw durations and median.
timeout_ms: 5000
pass_threshold: nearest-rank p95; schema and reference validation <= 2,000 ms and no run > 5,000 ms
rationale: The fixture exercises the capability boundary at an interactive, CI, or provider-specific scale without substituting a broad universal provider claim.
```

## Business-owner impact

- Consequence: One behavioral source replaces manually synchronized phase descriptions.
- Tradeoff: Contract changes require schema migration and regeneration discipline before downstream copies update.
- Cost: Maintainer effort to model semantics and migration compatibility explicitly.
- Example: Changing a required evidence role updates the phase guide, router brief, validator, and fixture from one contract revision.

## Acceptance criteria by dimension

- Feature-004-AC-01 — [authorization] Given a proposed contract revision, when it is authored, then role_toolkit_maintainer may edit it; role_independent_verifier may inspect only; role_product_owner must authorize changed business outcomes but cannot redefine technical standards.
- Feature-004-AC-02 — [input_validation] Given a contract file, when validated, then semantic version, revision, lineage hash, stable IDs, transitions, required inputs, outputs, permissions, gates, evidence roles, and recovery actions are schema-valid and referentially complete.
- Feature-004-AC-03 — [browser_state] N/A — canonical contracts are machine sources; generated owner views are governed by their consuming feature.
- Feature-004-AC-04 — [accessibility] N/A — schema data has no direct UI; generated UI and documents remain subject to Feature-010.
- Feature-004-AC-05 — [privacy] Given a contract model, when fields are defined, then it stores classifications and retention rules but contains no credentials or live personal data.
- Feature-004-AC-06 — [security] Given untrusted contract input, when parsed or generated, then arbitrary code, external entity expansion, path escape, and template execution are rejected.
- Feature-004-AC-07 — [performance] Given benchmark BF-004 (contract-validation-14-phases) on BE-LOCAL-001 with 14 phase contracts, 8 journeys, 24 features, 240 criteria, when 5 warm-up runs and 50 measured runs execute in warm state using nearest-rank p95 with a 5000 ms hard timeout, then nearest-rank p95; schema and reference validation <= 2,000 ms and no run > 5,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- Feature-004-AC-08 — [resilience] Given an unknown future field or incompatible major, when a consumer loads the contract, then it rejects unsupported semantics with the supported version range rather than ignoring them.
- Feature-004-AC-09 — [failure_recovery] Given generation fails after a valid contract change, when recovery runs, then no partial generated set is promoted and the prior complete generated revision remains usable.
- Feature-004-AC-10 — [operations] Given a contract release, when distributed, then source hash, semantic version, compatibility range, generated-output manifest, and superseded revision remain auditable.

## Directly applicable authority

- [std-authority-separation: Business and technical authority boundaries](docs/delivery/research/standards-snapshot.yaml) — Business owners authorize outcomes, business rules, constraints, risk acceptance, and approvals. Applicable standards and detected first-party project/platform docs authorize technical behavior. Record conflicts and engineering decisions; never silently substitute one authority for another.
- [std-iso-12207-2026-public-scope: Flexible software lifecycle process application](https://www.iso.org/standard/90219.html) — Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.
- [std-versioned-snapshot-drift: Versioned authority snapshots and drift handling](docs/delivery/research/standards-snapshot.yaml) — Run drift checks before implementation planning and client handoff across composer.json, composer.lock, PHP runtimes/extensions, frontend manifests/lockfiles, CI/hosting configuration, official-source versions/retrieval dates, jurisdictions, and client constraints. Retain unchanged snapshots with check evidence, refresh non-material changes with a recorded diff, invalidate affected downstream artifacts on material change, and block touched scope when authority is stale or unavailable.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

## Evidence inputs

`CJ-002`, Q-025–Q-036. Evidence must link role, state, criterion, environment, result, source hash, privacy class, and UTC time.

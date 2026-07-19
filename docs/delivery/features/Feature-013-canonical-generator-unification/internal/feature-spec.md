# Feature-013: Canonical generator unification

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.3`
- Revision: 3
- Supersedes: `3.0.0-draft.2`
- Previous artifact hash: `sha256:5fecd53eb490518b52ea2a6bb280d2a90cef9af2504625dfd965d10c8ff4044c`
- Compatibility: stable feature ID retained; generic draft criteria and padded citations are superseded.

## Outcome and authority

- Journey: `Journey-005`
- Current customer flow: `CJ-005`
- Outcome: Generate phase guides, router/specialist contracts, rules, validators, schemas, commands, and evaluation fixtures from canonical product and phase contracts.
- Requirement authority: `role_product_owner` for business outcome/risk.
- Technical authority: only the directly applicable refs below and detected first-party capability/project docs.

## Structured actor roles and permissions

- `role_toolkit_maintainer`
- `role_builder`
- `role_independent_verifier`

- Authorized actor roles: role_toolkit_maintainer, role_builder, role_independent_verifier.
- Given canonical source changes, when generation runs, then role_toolkit_maintainer may modify source contracts and generated output; role_builder cannot hand-edit managed copies; role_independent_verifier inspects determinism.
- Any role not explicitly authorized above is denied mutation; role_independent_verifier remains read-only and no role may self-approve.

## Reproducible performance benchmark

```yaml
benchmark_id: BF-013
fixture: generator-full-toolkit
environment: BE-LOCAL-001
data_profile: 14 phases and every declared guide, agent, rule, validator, schema, command, and fixture output
state: cold_and_warm
warm_up_runs: 3
measured_runs: 30
percentile_method: Nearest-rank p95 over measured runs; warm-up runs excluded; report raw durations and median.
timeout_ms: 120000
pass_threshold: nearest-rank p95; generation <= 60,000 ms and second run is byte-identical
rationale: The fixture exercises the capability boundary at an interactive, CI, or provider-specific scale without substituting a broad universal provider claim.
```

## Business-owner impact

- Consequence: Behavior changes once instead of drifting across manually maintained trees.
- Tradeoff: Generated files become non-authoritative and direct edits are rejected.
- Cost: Generator implementation, golden output review, and migration of legacy hand-authored copies.
- Example: Adding a phase evidence role regenerates its guide, validator contract, specialist brief, and fixture in one run.

## Acceptance criteria by dimension

- Feature-013-AC-01 — [authorization] Given canonical source changes, when generation runs, then role_toolkit_maintainer may modify source contracts and generated output; role_builder cannot hand-edit managed copies; role_independent_verifier inspects determinism.
- Feature-013-AC-02 — [input_validation] Given source contracts and templates, when generation starts, then schema validity, stable IDs, output declarations, path boundaries, version compatibility, and template variables are complete.
- Feature-013-AC-03 — [browser_state] N/A — generator operation is local and produces files; generated browser content is validated by its owning feature.
- Feature-013-AC-04 — [accessibility] N/A — no independent UI; generated owner documents must preserve semantic headings, links, and language metadata under Feature-010.
- Feature-013-AC-05 — [privacy] Given source contracts and fixtures, when generation runs, then secrets/live personal data are rejected and only synthetic placeholders with classification may be emitted.
- Feature-013-AC-06 — [security] Given hostile template text, output path escape, symlink target, or executable injection, when generation runs, then writes remain within declared managed roots and templates cannot execute arbitrary code.
- Feature-013-AC-07 — [performance] Given benchmark BF-013 (generator-full-toolkit) on BE-LOCAL-001 with 14 phases and every declared guide, agent, rule, validator, schema, command, and fixture output, when 3 warm-up runs and 30 measured runs execute in cold_and_warm state using nearest-rank p95 with a 120000 ms hard timeout, then nearest-rank p95; generation <= 60,000 ms and second run is byte-identical; raw durations, median, p95, environment versions, and failures are retained.
- Feature-013-AC-08 — [resilience] Given generation is interrupted, when rerun, then temporary output is replaced atomically and the second successful run is byte-identical.
- Feature-013-AC-09 — [failure_recovery] Given one output fails validation, when generation ends, then no partial distribution is promoted and diagnostics identify source contract, template, output, and rule.
- Feature-013-AC-10 — [operations] Given generation succeeds twice without source changes, when repository state is compared, then the second run has zero managed-file diff and a complete source-to-output manifest.

## Directly applicable authority

- [std-iso-12207-2026-public-scope: Flexible software lifecycle process application](https://www.iso.org/standard/90219.html) — Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.
- [std-authority-separation: Business and technical authority boundaries](docs/delivery/research/standards-snapshot.yaml) — Business owners authorize outcomes, business rules, constraints, risk acceptance, and approvals. Applicable standards and detected first-party project/platform docs authorize technical behavior. Record conflicts and engineering decisions; never silently substitute one authority for another.
- [std-source-verification-evidence: Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml) — Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

## Evidence inputs

`CJ-005`, Q-025–Q-036. Evidence must link role, state, criterion, environment, result, source hash, privacy class, and UTC time.

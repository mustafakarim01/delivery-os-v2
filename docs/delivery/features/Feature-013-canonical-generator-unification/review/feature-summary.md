# Decision summary: Feature-013 — Canonical generator unification

> Audience: review

**Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.

## Operational decision

Generate phase guides, router/specialist contracts, rules, validators, schemas, commands, and evaluation fixtures from canonical product and phase contracts.

- **Consequence:** Behavior changes once instead of drifting across manually maintained trees.
- **Tradeoff:** Generated files become non-authoritative and direct edits are rejected.
- **Cost/effort:** Generator implementation, golden output review, and migration of legacy hand-authored copies.
- **Example:** Adding a phase evidence role regenerates its guide, validator contract, specialist brief, and fixture in one run.

## Measurable acceptance

- **Feature-013-AC-01:** [authorization] Given canonical source changes, when generation runs, then role_toolkit_maintainer may modify source contracts and generated output; role_builder cannot hand-edit managed copies; role_independent_verifier inspects determinism.
- **Feature-013-AC-02:** [input_validation] Given source contracts and templates, when generation starts, then schema validity, stable IDs, output declarations, path boundaries, version compatibility, and template variables are complete.
- **Feature-013-AC-03:** [browser_state] N/A — generator operation is local and produces files; generated browser content is validated by its owning feature.
- **Feature-013-AC-04:** [accessibility] N/A — no independent UI; generated owner documents must preserve semantic headings, links, and language metadata under Feature-010.
- **Feature-013-AC-05:** [privacy] Given source contracts and fixtures, when generation runs, then secrets/live personal data are rejected and only synthetic placeholders with classification may be emitted.
- **Feature-013-AC-06:** [security] Given hostile template text, output path escape, symlink target, or executable injection, when generation runs, then writes remain within declared managed roots and templates cannot execute arbitrary code.
- **Feature-013-AC-07:** [performance] Given benchmark BF-013 (generator-full-toolkit) on BE-LOCAL-001 with 14 phases and every declared guide, agent, rule, validator, schema, command, and fixture output, when 3 warm-up runs and 30 measured runs execute in cold_and_warm state using nearest-rank p95 with a 120000 ms hard timeout, then nearest-rank p95; generation <= 60,000 ms and second run is byte-identical; raw durations, median, p95, environment versions, and failures are retained.
- **Feature-013-AC-08:** [resilience] Given generation is interrupted, when rerun, then temporary output is replaced atomically and the second successful run is byte-identical.
- **Feature-013-AC-09:** [failure_recovery] Given one output fails validation, when generation ends, then no partial distribution is promoted and diagnostics identify source contract, template, output, and rule.
- **Feature-013-AC-10:** [operations] Given generation succeeds twice without source changes, when repository state is compared, then the second run has zero managed-file diff and a complete source-to-output manifest.

## Why these authorities apply

- [`std-iso-12207-2026-public-scope` — Flexible software lifecycle process application](https://www.iso.org/standard/90219.html): Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.
- [`std-authority-separation` — Business and technical authority boundaries](docs/delivery/research/standards-snapshot.yaml): Business owners authorize outcomes, business rules, constraints, risk acceptance, and approvals. Applicable standards and detected first-party project/platform docs authorize technical behavior. Record conflicts and engineering decisions; never silently substitute one authority for another.
- [`std-source-verification-evidence` — Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml): Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml): Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

No provider-specific adapter is implied unless detection enables it and records current first-party provider documentation, permissions, timeout, privacy, and recovery terms.

## Contract lineage

`3.0.0-draft.3`, revision 3, supersedes `3.0.0-draft.2` at `sha256:5fecd53eb490518b52ea2a6bb280d2a90cef9af2504625dfd965d10c8ff4044c`. Stable feature ID retained; prior generic criteria are superseded.

## Why this design makes sense

This design makes sense because:

- **Official documentation:** Flexible software lifecycle process application — Flexible software lifecycle process application directly governs the feature behavior described above. (std-iso-12207-2026-public-scope)
- **User and role:** Toolkit maintainer — Behavior changes once instead of drifting across manually maintained trees.
- **Visual identity:** Project-specific visual authority — Any visible state uses the approved project design authority and complete applicable accessibility behavior.

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative standards and source links.


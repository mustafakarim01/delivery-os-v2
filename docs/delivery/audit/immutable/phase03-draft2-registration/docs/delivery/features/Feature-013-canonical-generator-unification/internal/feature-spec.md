# Feature-013: Canonical generator unification

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.2`
- Revision: 2
- Supersedes: `3.0.0-draft.1`
- Previous artifact hash: `sha256:0bdbd5d2d5891ae06162746284a1a93fc4abb95f21117221ecd49c82fdb6a2d7`
- Compatibility: stable feature ID retained; generic draft criteria and padded citations are superseded.

## Outcome and authority

- Journey: `Journey-005`
- Current customer flow: `CJ-005`
- Outcome: Generate phase guides, router/specialist contracts, rules, validators, schemas, commands, and evaluation fixtures from canonical product and phase contracts.
- Requirement authority: `role_product_owner` for business outcome/risk.
- Technical authority: only the directly applicable refs below and detected first-party capability/project docs.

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
- Feature-013-AC-07 — [performance] Given the full toolkit contract set, when generation runs on the supported runtime, then P95 completes within 60 seconds; this supports prepublish and local review.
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

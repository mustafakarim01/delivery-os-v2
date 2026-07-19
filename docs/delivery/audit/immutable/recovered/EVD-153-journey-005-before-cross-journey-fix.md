# Journey-005: Generate and distribute unified toolkit behavior

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.2`
- Revision: 2
- Status: supersedes `3.0.0-draft.1`
- Previous artifact hash: `sha256:e169a1ad78a05d9f017293a4bd04aa65e6a6984fb4c1d2cf0fb6f60671ca6b2a`
- Compatibility: stable IDs retained; behavior and acceptance detail are intentionally breaking draft corrections.

## Actor, goal, and trigger

- Actor: Toolkit maintainer changing canonical contracts and publishing managed distributions
- Role IDs: `role_toolkit_maintainer`, `role_independent_verifier`
- Goal: Change behavior once, regenerate all declared surfaces, and publish one consistent versioned distribution.
- Trigger: A product/phase contract, schema, generator, guide, agent, rule, validator, fixture, or distribution declaration changes.
- Current-flow source: `CJ-005`

## Preconditions

- Canonical source contract and release manifest are identified.
- Generated output roots and unmanaged boundaries are declared.
- Current generated tree is coherent or conflicts are documented before generation.

## Happy path

1. **Journey-005-S01:** Maintainer updates the canonical contract/schema and version lineage. — `Feature-004`, `Feature-015`
1. **Journey-005-S02:** Generator validates sources and creates guides, agents, rules, validators, schemas, commands, and fixtures in staging. — `Feature-013`
1. **Journey-005-S03:** Generation runs twice and proves byte-identical idempotency with a source-to-output manifest. — `Feature-013`
1. **Journey-005-S04:** Distribution validator checks one source per asset, managed headers, package contents, and obsolete-path migrations. — `Feature-014`, `Feature-015`
1. **Journey-005-S05:** Verifier confirms consistency; maintainer synchronizes/publishes the complete managed distribution. — `Feature-014`

## Alternate, error, and degraded paths

### Journey-005-ALT-01: Generated output differs on the second run or targets report conflicting versions.

1. **Journey-005-A01-S01:** Generator blocks promotion and identifies source/template/output mismatch. — `Feature-013`, `Feature-015`
1. **Journey-005-A01-S02:** Maintainer fixes canonical source or generator and reruns from clean staging. — `Feature-013`

### Journey-005-ALT-02: Installed managed file has local edits or output collides with unmanaged content.

1. **Journey-005-A02-S01:** Synchronizer reports conflict and performs no overwrite. — `Feature-014`
1. **Journey-005-A02-S02:** Maintainer/builder explicitly preserves, migrates, or discards the local variant before retry. — `Feature-014`

### Journey-005-ALT-03: Package scan finds secret, local path, duplicate authority, or undeclared file.

1. **Journey-005-A03-S01:** Prepublish fails and quarantines the candidate. — `Feature-014`
1. **Journey-005-A03-S02:** Maintainer removes the prohibited content and rebuilds a new candidate hash. — `Feature-014`, `Feature-015`

## Validation rules

- Every generated asset traces to one source contract/template and declared output.
- Second generation has zero managed diff.
- Version and compatibility lineage match every managed target and package manifest.

## Permissions

- role_toolkit_maintainer edits canonical sources and publishes.
- role_builder installs declared distributions but does not author generated authority.
- role_independent_verifier checks output and package consistency read-only.

## Recovery outcomes

- Generation failure retains prior complete set.
- Managed conflict preserves local content.
- Invalid package candidate is never promoted.

## Meaningful states

- `source_changed`
- `generating`
- `non_deterministic`
- `managed_conflict`
- `candidate_blocked`
- `distribution_ready`

## Acceptance criteria

- Journey-005-AC-01 — Given the listed preconditions, when the happy path executes, then every actor action completes in order with step-to-feature evidence and no unauthorized role mutation.
- Journey-005-AC-02 — Given each listed alternate condition, when it occurs, then the unique blocked/degraded/failure state and recovery outcome are observable without claiming success.
- Journey-005-AC-03 — Given owner review, when the journey is presented, then consequence, tradeoff, cost, example, role permissions, and applicable authority are understandable in English.

## Directly applicable authority

- [std-iso-12207-2026-public-scope: Flexible software lifecycle process application](https://www.iso.org/standard/90219.html) — Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.
- [std-authority-separation: Business and technical authority boundaries](docs/delivery/research/standards-snapshot.yaml) — Business owners authorize outcomes, business rules, constraints, risk acceptance, and approvals. Applicable standards and detected first-party project/platform docs authorize technical behavior. Record conflicts and engineering decisions; never silently substitute one authority for another.
- [std-source-verification-evidence: Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml) — Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.
- [std-versioned-snapshot-drift: Versioned authority snapshots and drift handling](docs/delivery/research/standards-snapshot.yaml) — Run drift checks before implementation planning and client handoff across composer.json, composer.lock, PHP runtimes/extensions, frontend manifests/lockfiles, CI/hosting configuration, official-source versions/retrieval dates, jurisdictions, and client constraints. Retain unchanged snapshots with check evidence, refresh non-material changes with a recorded diff, invalidate affected downstream artifacts on material change, and block touched scope when authority is stale or unavailable.

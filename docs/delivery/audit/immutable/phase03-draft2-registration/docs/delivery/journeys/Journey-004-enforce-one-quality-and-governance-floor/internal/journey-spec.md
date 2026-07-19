# Journey-004: Enforce one quality and governance floor

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.2`
- Revision: 2
- Status: supersedes `3.0.0-draft.1`
- Previous artifact hash: `sha256:441ca16b655f6fff86bd9cf100eb450f1cfa7c8a123519d12de1ddd9b519e930`
- Compatibility: stable IDs retained; behavior and acceptance detail are intentionally breaking draft corrections.

## Actor, goal, and trigger

- Actor: Builder with local hooks, CI enforcement, and independent verification
- Role IDs: `role_builder`, `role_automated_enforcement`, `role_independent_verifier`
- Goal: Prevent commit, merge, release, or approval when mandatory applicable behavior and governance evidence fails.
- Trigger: A meaningful file change, iteration close, commit, pull request, release, repair, or approval attempt occurs.
- Current-flow source: `CJ-004`

## Preconditions

- Canonical gate contract and generated local/CI enforcement hashes match.
- Touched journeys/features and applicable quality dimensions can be resolved.
- Fast local and full CI commands are declared with supported runtimes.

## Happy path

1. **Journey-004-S01:** Builder changes scoped artifacts and pre-commit resolves touched journeys/features. — `Feature-011`
1. **Journey-004-S02:** Fast gates validate schemas, trace, refs, privacy, accessibility applicability, secrets, and focused tests. — `Feature-010`, `Feature-011`
1. **Journey-004-S03:** CI performs clean-install full gates and publishes criterion-level results. — `Feature-010`, `Feature-011`
1. **Journey-004-S04:** Material upstream changes trigger impact-scoped invalidation and dry-run repair. — `Feature-012`
1. **Journey-004-S05:** Builder repairs failures, refreshes evidence hashes through CLI, and reruns until verifier-confirmed pass. — `Feature-012`

## Alternate, error, and degraded paths

### Journey-004-ALT-01: Hook/CI is missing, bypassed, stale, or provider unavailable.

1. **Journey-004-A01-S01:** Enforcement reports fail-closed or blocked; local success is not called CI success. — `Feature-011`
1. **Journey-004-A01-S02:** Builder restores/synchronizes enforcement or waits for required provider evidence. — `Feature-011`, `Feature-012`

### Journey-004-ALT-02: A universal or project-specific quality dimension fails.

1. **Journey-004-A02-S01:** Gate identifies criterion, state, role, evidence, owner, and rerun command. — `Feature-010`
1. **Journey-004-A02-S02:** Only dependent scope remains blocked while unaffected pass results remain visible. — `Feature-010`, `Feature-012`

### Journey-004-ALT-03: Repair encounters unmanaged conflict, path escape, or validation failure.

1. **Journey-004-A03-S01:** Repair stops before unsafe promotion and preserves the previous coherent state. — `Feature-012`
1. **Journey-004-A03-S02:** Builder resolves the explicit conflict and reruns dry-run before apply. — `Feature-012`

## Validation rules

- Local and CI mandatory gate sets share the same contract version and required commands.
- N/A quality dimensions include feature-specific rationale and verifier review.
- Repair is deterministic, idempotent, path-safe, and approval-neutral.

## Permissions

- role_automated_enforcement runs immutable required gates.
- role_builder remediates but cannot mark failed gates passed.
- role_product_owner may add obligations or authorize documented temporary business exceptions, never falsify conformance.

## Recovery outcomes

- Provider outage remains blocked, not passed.
- Gate failure gives scoped remediation.
- Unsafe repair restores prior coherent state.

## Meaningful states

- `checking`
- `passed`
- `failed`
- `blocked_provider`
- `repair_dry_run`
- `repair_conflict`
- `repair_complete`

## Acceptance criteria

- Journey-004-AC-01 — Given the listed preconditions, when the happy path executes, then every actor action completes in order with step-to-feature evidence and no unauthorized role mutation.
- Journey-004-AC-02 — Given each listed alternate condition, when it occurs, then the unique blocked/degraded/failure state and recovery outcome are observable without claiming success.
- Journey-004-AC-03 — Given owner review, when the journey is presented, then consequence, tradeoff, cost, example, role permissions, and applicable authority are understandable in English.

## Directly applicable authority

- [std-wcag-22-aa: Complete WCAG 2.2 Level AA conformance floor](https://www.w3.org/TR/WCAG22/) — Treat WCAG 2.2 Level AA as the universal floor for web projects. A six-item subset is only a smoke check and cannot support a conformance claim; evaluate every applicable A and AA criterion and add stricter jurisdictional duties when detected.
- [std-owasp-samm: Risk-driven lifecycle security](https://owaspsamm.org/about/) — Select and scale security activities from project risk and target maturity across the complete lifecycle. SAMM is technology- and process-agnostic; do not turn it into one universal phase sequence or require maximum maturity everywhere.
- [std-crosscutting-lifecycle: Concurrent lifecycle accessibility, security, and privacy](docs/delivery/research/standards-snapshot.yaml) — Treat Delivery OS phases as evidence and decision checkpoints, not a universal claim about work sequence. Apply complete applicable WCAG 2.2 A+AA accessibility, risk-driven OWASP security, and data minimization/classification/redaction/access/retention/deletion throughout discovery, design, implementation, verification, release, operation, and improvement; activities may be concurrent and iterative.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.
- [std-laravel-testing: Layered Laravel testing](https://laravel.com/docs/13.x/testing) — Map each acceptance criterion to the least broad reliable test layer, while retaining HTTP, database, console, integration, and browser coverage where behavior crosses those boundaries.
- [std-composer-platform: PHP and extension platform requirements](https://getcomposer.org/doc/articles/composer-platform-dependencies.md) — Detect PHP and ext-*/lib-* requirements and run composer check-platform-reqs against deployment reality. Never infer hosting compatibility only from local dependency resolution or a configured fake platform.
- [std-frontend-lockfile: Exact frontend dependency detection](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/) — Detect the frontend package manager from committed lockfiles and package metadata. Use the matching lockfile for exact versions; do not assume npm, Vite, Tailwind, Inertia, React, Vue, Svelte, Livewire, or a component library unless detected.
- [std-source-verification-evidence: Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml) — Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [std-versioned-snapshot-drift: Versioned authority snapshots and drift handling](docs/delivery/research/standards-snapshot.yaml) — Run drift checks before implementation planning and client handoff across composer.json, composer.lock, PHP runtimes/extensions, frontend manifests/lockfiles, CI/hosting configuration, official-source versions/retrieval dates, jurisdictions, and client constraints. Retain unchanged snapshots with check evidence, refresh non-material changes with a recorded diff, invalidate affected downstream artifacts on material change, and block touched scope when authority is stale or unavailable.
- [std-iso-12207-2026-public-scope: Flexible software lifecycle process application](https://www.iso.org/standard/90219.html) — Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.

# Decision brief: Enforce one quality and governance floor

> Audience: review

**Decision requested:** confirm that this operational journey is ready for workplace validation, request changes, or request more evidence. This is not approval.

## Operational outcome

Prevent commit, merge, release, or approval when mandatory applicable behavior and governance evidence fails.

## What happens

1. Builder changes scoped artifacts and pre-commit resolves touched journeys/features.
1. Fast gates validate schemas, trace, refs, privacy, accessibility applicability, secrets, and focused tests.
1. CI performs clean-install full gates and publishes criterion-level results.
1. Material upstream changes trigger impact-scoped invalidation and dry-run repair.
1. Builder repairs failures, refreshes evidence hashes through CLI, and reruns until verifier-confirmed pass.

## Decisions and consequences

### Universal quality, accessibility, security, and evidence gates

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** Projects cannot claim quality from schema validity or a six-item accessibility smoke check.
- **Tradeoff:** The universal floor increases delivery effort but prevents hidden quality debt from being deferred to handoff.
- **Cost/effort:** Continuous testing, accessibility evaluation, security activities, evidence governance, and independent verification.
- **Example:** A form must pass full applicable WCAG 2.2 A/AA behavior, authorization tests, privacy handling, and failure recovery before its flow can pass.
- **Authority:** [`std-wcag-22-aa` — Complete WCAG 2.2 Level AA conformance floor](https://www.w3.org/TR/WCAG22/), [`std-owasp-samm` — Risk-driven lifecycle security](https://owaspsamm.org/about/), [`std-crosscutting-lifecycle` — Concurrent lifecycle accessibility, security, and privacy](docs/delivery/research/standards-snapshot.yaml), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml), [`std-laravel-testing` — Layered Laravel testing](https://laravel.com/docs/13.x/testing).

### Mandatory CI and fail-closed pre-commit enforcement

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** A governed repository cannot rely on optional developer memory for quality enforcement.
- **Tradeoff:** Commits and pull requests wait for checks; fast/slow partitioning is required to keep feedback usable.
- **Cost/effort:** CI minutes, hook maintenance, provider configuration, and occasional remediation of environment parity.
- **Example:** A local hook validates changed contracts quickly; CI repeats the authoritative full set and rejects a stale generated workflow.
- **Authority:** [`std-laravel-testing` — Layered Laravel testing](https://laravel.com/docs/13.x/testing), [`std-composer-platform` — PHP and extension platform requirements](https://getcomposer.org/doc/articles/composer-platform-dependencies.md), [`std-frontend-lockfile` — Exact frontend dependency detection](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/), [`std-source-verification-evidence` — Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml).

### Impact-scoped invalidation and deterministic safe repair

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** Teams avoid both false confidence and needless full-project resets.
- **Tradeoff:** Trace links and dependency rules must be complete enough to justify what remains valid.
- **Cost/effort:** Dependency graph maintenance and additional validation during every repair.
- **Example:** Changing one feature criterion invalidates its implementation/evidence, not unrelated journey approvals.
- **Authority:** [`std-versioned-snapshot-drift` — Versioned authority snapshots and drift handling](docs/delivery/research/standards-snapshot.yaml), [`std-source-verification-evidence` — Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml), [`std-iso-12207-2026-public-scope` — Flexible software lifecycle process application](https://www.iso.org/standard/90219.html), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml).

## Failure and recovery choices

- **If Hook/CI is missing, bypassed, stale, or provider unavailable.** Enforcement reports fail-closed or blocked; local success is not called CI success. Builder restores/synchronizes enforcement or waits for required provider evidence.
- **If A universal or project-specific quality dimension fails.** Gate identifies criterion, state, role, evidence, owner, and rerun command. Only dependent scope remains blocked while unaffected pass results remain visible.
- **If Repair encounters unmanaged conflict, path escape, or validation failure.** Repair stops before unsafe promotion and preserves the previous coherent state. Builder resolves the explicit conflict and reruns dry-run before apply.

## Role boundary

- role_automated_enforcement runs immutable required gates.
- role_builder remediates but cannot mark failed gates passed.
- role_product_owner may add obligations or authorize documented temporary business exceptions, never falsify conformance.

## Contract lineage

This is `3.0.0-draft.2`, revision 2, superseding `3.0.0-draft.1` at `sha256:441ca16b655f6fff86bd9cf100eb450f1cfa7c8a123519d12de1ddd9b519e930`. Stable journey/feature IDs are retained; generic draft behavior is not.

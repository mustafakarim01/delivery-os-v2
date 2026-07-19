# Feature-020: New-major migration tooling

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.3`
- Revision: 3
- Supersedes: `3.0.0-draft.2`
- Previous artifact hash: `sha256:6df31a4acd5caf31a37926e2292be3b3e95929d2beb4d87858038c1caf026664`
- Compatibility: stable feature ID retained; generic draft criteria and padded citations are superseded.

## Outcome and authority

- Journey: `Journey-007`
- Current customer flow: `CJ-007`
- Outcome: Provide inspect, plan, dry-run, apply, verify, and rollback-support stages from 2.x to the new major without silent unmanaged rewrites.
- Requirement authority: `role_product_owner` for business outcome/risk.
- Technical authority: only the directly applicable refs below and detected first-party capability/project docs.

## Structured actor roles and permissions

- `role_builder`
- `role_product_owner`
- `role_client_reviewer`
- `role_capability_adapter`

- Authorized actor roles: role_builder, role_product_owner, role_client_reviewer, role_capability_adapter.
- Given a migration, when inspect/plan/dry-run execute, then role_builder may run them; apply requires role_builder confirmation and business-impact decisions from role_product_owner; role_client_reviewer and role_capability_adapter cannot apply.
- Any role not explicitly authorized above is denied mutation; role_independent_verifier remains read-only and no role may self-approve.

## Reproducible performance benchmark

```yaml
benchmark_id: BF-020
fixture: migration-10000-governance-files
environment: BE-LOCAL-001
data_profile: 10,000 governance/managed files, 500 evidence records, 50 conflicts
state: cold_and_warm
warm_up_runs: 3
measured_runs: 30
percentile_method: Nearest-rank p95 over measured runs; warm-up runs excluded; report raw durations and median.
timeout_ms: 120000
pass_threshold: nearest-rank p95; inspect and dry-run each <= 60,000 ms and no run > 120,000 ms
rationale: The fixture exercises the capability boundary at an interactive, CI, or provider-specific scale without substituting a broad universal provider claim.
```

## Business-owner impact

- Consequence: A project can see incompatibilities and manual actions before committing to migration.
- Tradeoff: Some 2.x behavior is deliberately archived rather than emulated, requiring owner decisions.
- Cost: Migration adapters, backups, compatibility tests, and manual resolution of unsupported customizations.
- Example: Duplicate legacy skills are archived as migration evidence while one generated source becomes authoritative.

## Acceptance criteria by dimension

- Feature-020-AC-01 — [authorization] Given a migration, when inspect/plan/dry-run execute, then role_builder may run them; apply requires role_builder confirmation and business-impact decisions from role_product_owner; role_client_reviewer and role_capability_adapter cannot apply.
- Feature-020-AC-02 — [input_validation] Given a 2.x baseline, when planning runs, then source version, compatibility range, file ownership, custom changes, approvals, evidence, adapters, backups, target version, and manual actions are classified.
- Feature-020-AC-03 — [browser_state] Given migration review is owner-visible, when inspecting, planning, conflict, ready, applying, verifying, failed, rollback-required, or complete, then affected flows and irreversible decisions are explicit.
- Feature-020-AC-04 — [accessibility] Given owner-visible migration review, when navigated, then semantic change groups, keyboard access, focus, error summaries, status announcements, non-color conflict markers, contrast, and reflow meet WCAG 2.2 A/AA.
- Feature-020-AC-05 — [privacy] Given backups and legacy evidence, when migration stores them, then sensitive content is minimized/redacted, access/retention are declared, and secure deletion is verifiable when no longer authorized.
- Feature-020-AC-06 — [security] Given path escape, symlink conflict, malicious legacy managed file, secret in configuration, or forged approval, when migration runs, then apply stops before unsafe write.
- Feature-020-AC-07 — [performance] Given benchmark BF-020 (migration-10000-governance-files) on BE-LOCAL-001 with 10,000 governance/managed files, 500 evidence records, 50 conflicts, when 3 warm-up runs and 30 measured runs execute in cold_and_warm state using nearest-rank p95 with a 120000 ms hard timeout, then nearest-rank p95; inspect and dry-run each <= 60,000 ms and no run > 120,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- Feature-020-AC-08 — [resilience] Given interruption during apply, when resumed, then a journal identifies committed steps and supports deterministic resume or restore from verified backup.
- Feature-020-AC-09 — [failure_recovery] Given post-migration verification fails, when recovery is chosen, then generated governance files restore from backup or a documented forward-fix path is executed; application source remains untouched unless explicitly in scope.
- Feature-020-AC-10 — [operations] Given migration completes, when audited, then before/after versions and hashes, archived records, changed paths, manual actions, verification results, and recovery status are retained.

## Directly applicable authority

- [std-iso-12207-2026-public-scope: Flexible software lifecycle process application](https://www.iso.org/standard/90219.html) — Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.
- [std-versioned-snapshot-drift: Versioned authority snapshots and drift handling](docs/delivery/research/standards-snapshot.yaml) — Run drift checks before implementation planning and client handoff across composer.json, composer.lock, PHP runtimes/extensions, frontend manifests/lockfiles, CI/hosting configuration, official-source versions/retrieval dates, jurisdictions, and client constraints. Retain unchanged snapshots with check evidence, refresh non-material changes with a recorded diff, invalidate affected downstream artifacts on material change, and block touched scope when authority is stale or unavailable.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

## Evidence inputs

`CJ-007`, Q-025–Q-036. Evidence must link role, state, criterion, environment, result, source hash, privacy class, and UTC time.

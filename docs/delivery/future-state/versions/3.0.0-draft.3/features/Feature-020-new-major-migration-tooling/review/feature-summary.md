# Decision summary: Feature-020 — New-major migration tooling

> Audience: review

**Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.

## Operational decision

Provide inspect, plan, dry-run, apply, verify, and rollback-support stages from 2.x to the new major without silent unmanaged rewrites.

- **Consequence:** A project can see incompatibilities and manual actions before committing to migration.
- **Tradeoff:** Some 2.x behavior is deliberately archived rather than emulated, requiring owner decisions.
- **Cost/effort:** Migration adapters, backups, compatibility tests, and manual resolution of unsupported customizations.
- **Example:** Duplicate legacy skills are archived as migration evidence while one generated source becomes authoritative.

## Measurable acceptance

- **Feature-020-AC-01:** [authorization] Given a migration, when inspect/plan/dry-run execute, then role_builder may run them; apply requires role_builder confirmation and business-impact decisions from role_product_owner; role_client_reviewer and role_capability_adapter cannot apply.
- **Feature-020-AC-02:** [input_validation] Given a 2.x baseline, when planning runs, then source version, compatibility range, file ownership, custom changes, approvals, evidence, adapters, backups, target version, and manual actions are classified.
- **Feature-020-AC-03:** [browser_state] Given migration review is owner-visible, when inspecting, planning, conflict, ready, applying, verifying, failed, rollback-required, or complete, then affected flows and irreversible decisions are explicit.
- **Feature-020-AC-04:** [accessibility] Given owner-visible migration review, when navigated, then semantic change groups, keyboard access, focus, error summaries, status announcements, non-color conflict markers, contrast, and reflow meet WCAG 2.2 A/AA.
- **Feature-020-AC-05:** [privacy] Given backups and legacy evidence, when migration stores them, then sensitive content is minimized/redacted, access/retention are declared, and secure deletion is verifiable when no longer authorized.
- **Feature-020-AC-06:** [security] Given path escape, symlink conflict, malicious legacy managed file, secret in configuration, or forged approval, when migration runs, then apply stops before unsafe write.
- **Feature-020-AC-07:** [performance] Given benchmark BF-020 (migration-10000-governance-files) on BE-LOCAL-001 with 10,000 governance/managed files, 500 evidence records, 50 conflicts, when 3 warm-up runs and 30 measured runs execute in cold_and_warm state using nearest-rank p95 with a 120000 ms hard timeout, then nearest-rank p95; inspect and dry-run each <= 60,000 ms and no run > 120,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- **Feature-020-AC-08:** [resilience] Given interruption during apply, when resumed, then a journal identifies committed steps and supports deterministic resume or restore from verified backup.
- **Feature-020-AC-09:** [failure_recovery] Given post-migration verification fails, when recovery is chosen, then generated governance files restore from backup or a documented forward-fix path is executed; application source remains untouched unless explicitly in scope.
- **Feature-020-AC-10:** [operations] Given migration completes, when audited, then before/after versions and hashes, archived records, changed paths, manual actions, verification results, and recovery status are retained.

## Why these authorities apply

- [`std-iso-12207-2026-public-scope` — Flexible software lifecycle process application](https://www.iso.org/standard/90219.html): Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.
- [`std-versioned-snapshot-drift` — Versioned authority snapshots and drift handling](docs/delivery/research/standards-snapshot.yaml): Run drift checks before implementation planning and client handoff across composer.json, composer.lock, PHP runtimes/extensions, frontend manifests/lockfiles, CI/hosting configuration, official-source versions/retrieval dates, jurisdictions, and client constraints. Retain unchanged snapshots with check evidence, refresh non-material changes with a recorded diff, invalidate affected downstream artifacts on material change, and block touched scope when authority is stale or unavailable.
- [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml): Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

No provider-specific adapter is implied unless detection enables it and records current first-party provider documentation, permissions, timeout, privacy, and recovery terms.

## Contract lineage

`3.0.0-draft.3`, revision 3, supersedes `3.0.0-draft.2` at `sha256:6df31a4acd5caf31a37926e2292be3b3e95929d2beb4d87858038c1caf026664`. Stable feature ID retained; prior generic criteria are superseded.

## Why this design makes sense

This design makes sense because:

- **Official documentation:** Flexible software lifecycle process application — Flexible software lifecycle process application directly governs the feature behavior described above. (std-iso-12207-2026-public-scope)
- **User and role:** Toolkit maintainer — A project can see incompatibilities and manual actions before committing to migration.
- **Visual identity:** Project-specific visual authority — Any visible state uses the approved project design authority and complete applicable accessibility behavior.

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative standards and source links.


# Feature-020: New-major migration tooling

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.2`
- Revision: 2
- Supersedes: `3.0.0-draft.1`
- Previous artifact hash: `sha256:90a0c3376135a467c6b4d95603ab807664f1255ae6673580b8aa5c85c423d7d1`
- Compatibility: stable feature ID retained; generic draft criteria and padded citations are superseded.

## Outcome and authority

- Journey: `Journey-007`
- Current customer flow: `CJ-007`
- Outcome: Provide inspect, plan, dry-run, apply, verify, and rollback-support stages from 2.x to the new major without silent unmanaged rewrites.
- Requirement authority: `role_product_owner` for business outcome/risk.
- Technical authority: only the directly applicable refs below and detected first-party capability/project docs.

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
- Feature-020-AC-07 — [performance] Given 10,000 managed/governance files excluding application dependencies, when inspect and dry-run execute locally, then each completes within 60 seconds P95; apply reports per-step duration.
- Feature-020-AC-08 — [resilience] Given interruption during apply, when resumed, then a journal identifies committed steps and supports deterministic resume or restore from verified backup.
- Feature-020-AC-09 — [failure_recovery] Given post-migration verification fails, when recovery is chosen, then generated governance files restore from backup or a documented forward-fix path is executed; application source remains untouched unless explicitly in scope.
- Feature-020-AC-10 — [operations] Given migration completes, when audited, then before/after versions and hashes, archived records, changed paths, manual actions, verification results, and recovery status are retained.

## Directly applicable authority

- [std-iso-12207-2026-public-scope: Flexible software lifecycle process application](https://www.iso.org/standard/90219.html) — Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.
- [std-versioned-snapshot-drift: Versioned authority snapshots and drift handling](docs/delivery/research/standards-snapshot.yaml) — Run drift checks before implementation planning and client handoff across composer.json, composer.lock, PHP runtimes/extensions, frontend manifests/lockfiles, CI/hosting configuration, official-source versions/retrieval dates, jurisdictions, and client constraints. Retain unchanged snapshots with check evidence, refresh non-material changes with a recorded diff, invalidate affected downstream artifacts on material change, and block touched scope when authority is stale or unavailable.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

## Evidence inputs

`CJ-007`, Q-025–Q-036. Evidence must link role, state, criterion, environment, result, source hash, privacy class, and UTC time.

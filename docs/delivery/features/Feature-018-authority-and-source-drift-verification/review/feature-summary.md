# Decision summary: Feature-018 — Authority and source drift verification

> Audience: review

**Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.

## Operational decision

Distinguish unchanged, non-material, material, stale, and unavailable authority inputs and invalidate only dependent scope.

- **Consequence:** Implementation and handoff cannot rely on old framework, provider, jurisdiction, or client authority unnoticed.
- **Tradeoff:** Drift checks may reopen accepted work when authoritative inputs materially change.
- **Cost/effort:** Snapshot refresh, source verification, impact analysis, and owner review of material changes.
- **Example:** A composer.lock patch refreshes exact packages; a Laravel support-policy change can block release planning for affected projects.

## Measurable acceptance

- **Feature-018-AC-01:** [authorization] Given detected drift, when classified, then role_builder records observed changes, role_independent_verifier checks evidence, and role_product_owner decides business impact/risk; technical support status is not owner-overridable.
- **Feature-018-AC-02:** [input_validation] Given old/new authority snapshots, when compared, then source ID, retrieval/version, content hash, project fact hash, availability, affected rules, and dependency links are present.
- **Feature-018-AC-03:** [browser_state] Given drift results are owner-visible, when checking, unchanged, non-material, material, stale, unavailable, or blocked, then each state shows consequence and required action.
- **Feature-018-AC-04:** [accessibility] Given owner-visible drift reports, when reviewed, then semantic comparison, keyboard access, focus, non-color change indicators, contrast, reflow, and status announcements meet applicable WCAG 2.2 A/AA.
- **Feature-018-AC-05:** [privacy] Given client/jurisdiction/provider metadata, when compared or reported, then account identifiers and sensitive configuration are minimized/redacted with retention and deletion authority.
- **Feature-018-AC-06:** [security] Given a poisoned cache, redirected source, forged retrieval result, or hash mismatch, when verification runs, then authority is marked unverified and no online/content claim is made.
- **Feature-018-AC-07:** [performance] Given benchmark BF-018 (authority-drift-100) on BE-LOCAL-001 with network disabled for comparison stage with 100 authority records, 20 changed manifests, 10 stale sources, when 5 warm-up runs and 50 measured runs execute in warm state using nearest-rank p95 with a 15000 ms hard timeout, then nearest-rank p95; local comparison <= 5,000 ms and no run > 15,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- **Feature-018-AC-08:** [resilience] Given one official source is unavailable, when prior verified cache remains within policy, then the exact dependent scope is stale/blocked according to refresh rules while unrelated sources continue.
- **Feature-018-AC-09:** [failure_recovery] Given material drift, when remediation completes, then dependent artifacts are refreshed and reverified against new hashes while superseded snapshots remain auditable.
- **Feature-018-AC-10:** [operations] Given implementation planning or handoff begins, when checkpoint runs, then all required drift inputs have current status and no unavailable check is described as successful online verification.

## Why these authorities apply

- [`std-versioned-snapshot-drift` — Versioned authority snapshots and drift handling](docs/delivery/research/standards-snapshot.yaml): Run drift checks before implementation planning and client handoff across composer.json, composer.lock, PHP runtimes/extensions, frontend manifests/lockfiles, CI/hosting configuration, official-source versions/retrieval dates, jurisdictions, and client constraints. Retain unchanged snapshots with check evidence, refresh non-material changes with a recorded diff, invalidate affected downstream artifacts on material change, and block touched scope when authority is stale or unavailable.
- [`std-project-authority-detection` — Exact project and platform authority detection](docs/delivery/research/standards-snapshot.yaml): For every Laravel project, detect the exact Laravel framework version from composer.lock; CLI, test, and hosting PHP versions; Composer runtime, constraints, and locked packages; frontend manager, manifests, lockfiles, architecture, build tool, first- and third-party packages; and CI/hosting platforms. Do not assume Blade, Livewire, Inertia, Vite, Tailwind, a JavaScript framework, component library, package, or provider merely because Laravel can use it. Block unsupported Laravel majors and unresolved runtime/platform mismatches; require an explicit risk and upgrade decision for security-only majors.
- [`std-source-verification-evidence` — Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml): Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml): Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

No provider-specific adapter is implied unless detection enables it and records current first-party provider documentation, permissions, timeout, privacy, and recovery terms.

## Contract lineage

`3.0.0-draft.3`, revision 3, supersedes `3.0.0-draft.2` at `sha256:1a8efcd10217f89172df7efd13794188a4f18ea561b61f64d83c11bfba7a0ef0`. Stable feature ID retained; prior generic criteria are superseded.

## Why this design makes sense

This design makes sense because:

- **Official documentation:** Versioned authority snapshots and drift handling — Versioned authority snapshots and drift handling directly governs the feature behavior described above. (std-versioned-snapshot-drift)
- **User and role:** Toolkit maintainer — Implementation and handoff cannot rely on old framework, provider, jurisdiction, or client authority unnoticed.
- **Visual identity:** Project-specific visual authority — Any visible state uses the approved project design authority and complete applicable accessibility behavior.

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative standards and source links.


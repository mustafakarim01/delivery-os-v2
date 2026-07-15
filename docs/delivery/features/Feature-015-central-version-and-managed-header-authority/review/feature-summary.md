# Decision summary: Feature-015 — Central version and managed-header authority

> Audience: review

**Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.

## Operational decision

Derive package, contract, schema, guide, agent, fixture, plugin, and managed-header versions from one release manifest with compatibility lineage.

- **Consequence:** Version drift becomes a release-blocking fact instead of a manual search exercise.
- **Tradeoff:** Every generated consumer must declare compatibility and reject unsupported majors.
- **Cost/effort:** Version-manifest maintenance and migrations when contract majors change.
- **Example:** A draft contract revision carries its previous hash while package 2.x remains migration input, preventing false compatibility claims.

## Measurable acceptance

- **Feature-015-AC-01:** [authorization] Given a release version change, when proposed, then role_toolkit_maintainer may update the release manifest, role_independent_verifier checks propagation, and role_product_owner authorizes business-breaking release intent.
- **Feature-015-AC-02:** [input_validation] Given the release manifest, when validated, then semantic version, contract/schema ranges, revision, previous version/hash or initial marker, release channel, and generated target list are present.
- **Feature-015-AC-03:** [browser_state] N/A — version/header authority is machine metadata; release notes are owner-visible under Feature-019.
- **Feature-015-AC-04:** [accessibility] N/A — no standalone interface; generated release material follows Feature-010.
- **Feature-015-AC-05:** [privacy] Given headers and manifests, when generated, then they contain no developer identity, local path, secret, or customer data beyond approved public release metadata.
- **Feature-015-AC-06:** [security] Given an attempt to downgrade compatibility, forge a prior hash, or inject unmanaged header text, when validation runs, then the release is blocked and source authority is identified.
- **Feature-015-AC-07:** [performance] Given all declared managed assets, when version consistency scans run, then P95 completes within 10 seconds; it must be usable in pre-commit and release checks.
- **Feature-015-AC-08:** [resilience] Given an older supported consumer, when it reads a newer incompatible contract major, then it fails with supported range and migration instruction rather than parsing partially.
- **Feature-015-AC-09:** [failure_recovery] Given version propagation mismatch, when generation fails, then the prior release manifest remains authoritative and no package is published.
- **Feature-015-AC-10:** [operations] Given a release is produced, when audited, then every managed header and contract reports the same declared version/compatibility lineage and exact source manifest hash.

## Why these authorities apply

- [`std-versioned-snapshot-drift` — Versioned authority snapshots and drift handling](docs/delivery/research/standards-snapshot.yaml): Run drift checks before implementation planning and client handoff across composer.json, composer.lock, PHP runtimes/extensions, frontend manifests/lockfiles, CI/hosting configuration, official-source versions/retrieval dates, jurisdictions, and client constraints. Retain unchanged snapshots with check evidence, refresh non-material changes with a recorded diff, invalidate affected downstream artifacts on material change, and block touched scope when authority is stale or unavailable.
- [`std-iso-12207-2026-public-scope` — Flexible software lifecycle process application](https://www.iso.org/standard/90219.html): Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.
- [`std-source-verification-evidence` — Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml): Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml): Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

No provider-specific adapter is implied unless detection enables it and records current first-party provider documentation, permissions, timeout, privacy, and recovery terms.

## Contract lineage

`3.0.0-draft.2`, revision 2, supersedes `3.0.0-draft.1` at `sha256:210c381f774655fb23d392e07172ae31347d361a1d7f05943519e1b9591e754e`. Stable feature ID retained; prior generic criteria are superseded.

## Why this design makes sense

This design makes sense because:

- **Official documentation:** Versioned authority snapshots and drift handling — Versioned authority snapshots and drift handling directly governs the feature behavior described above. (std-versioned-snapshot-drift)
- **User and role:** Toolkit maintainer — Version drift becomes a release-blocking fact instead of a manual search exercise.
- **Visual identity:** Project-specific visual authority — Any visible state uses the approved project design authority and complete applicable accessibility behavior.

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative standards and source links.


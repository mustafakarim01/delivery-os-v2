# Decision summary: Feature-001 — Versioned 2.x baseline and migration input

> Audience: review

**Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.

## Operational decision

Capture a read-only 2.x baseline as migration input and regression evidence without treating legacy behavior as the new-major authority.

- **Consequence:** Migration can explain exactly what will be retained, transformed, archived, or rejected before any write occurs.
- **Tradeoff:** Baseline hashing and classification add onboarding time, but remove silent migration ambiguity.
- **Cost/effort:** Storage for one minimized metadata snapshot and operator time to resolve unclassified legacy records.
- **Example:** A 2.9 project with stale evidence is reported as migration input with stale hashes; it is not silently marked valid.

## Measurable acceptance

- **Feature-001-AC-01:** [authorization] Given a repository selected by role_builder, when baseline capture starts, then role_builder may create the snapshot; role_product_owner may confirm retention decisions; role_client_reviewer and role_capability_adapter cannot mutate it.
- **Feature-001-AC-02:** [input_validation] Given a 2.x project, when progress, registry, configuration, managed assets, and audit files are parsed, then malformed YAML/JSON, duplicate IDs, missing versions, and unresolved invalidations are reported by path and no baseline is finalized.
- **Feature-001-AC-03:** [browser_state] N/A — baseline capture is a local CLI and file operation with no browser-visible runtime state; owner review presentation is governed by Feature-003 and Feature-010.
- **Feature-001-AC-04:** [accessibility] N/A — this feature emits machine metadata only; any human-readable report must use the accessible review contract in Feature-010.
- **Feature-001-AC-05:** [privacy] Given candidate baseline content, when capture runs, then secrets and unnecessary personal data are rejected, evidence is classified, redaction is recorded, and retention/deletion authority is attached under std-evidence-privacy.
- **Feature-001-AC-06:** [security] Given a symlink outside the repository, secret-like value, path traversal, or unmanaged executable file, when scanning occurs, then the item is excluded and reported without dereferencing or executing it.
- **Feature-001-AC-07:** [performance] Given benchmark BF-001 (phase03-baseline-10k) on BE-LOCAL-001: arm64 8-core, 16 GiB RAM, APFS, Node.js 22 LTS, npm 11, network disabled with 10,000 tracked non-vendor files, 500 evidence records, 50 MiB total, when 3 warm-up runs and 30 measured runs execute in cold_and_warm state using nearest-rank p95 with a 45000 ms hard timeout, then nearest-rank p95; cold run <= 45,000 ms and warm p95 <= 30,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- **Feature-001-AC-08:** [resilience] Given capture interruption, when the command is rerun, then incomplete temporary output is discarded and the same source state yields the same baseline hash.
- **Feature-001-AC-09:** [failure_recovery] Given an unreadable or inconsistent source, when capture fails, then the prior project remains unchanged and recovery identifies the exact file, parser error, and safe retry condition.
- **Feature-001-AC-10:** [operations] Given a completed baseline, when migration planning begins, then the snapshot hash, capture tool version, actor, UTC time, and retention policy are available for audit.

## Why these authorities apply

- [`std-iso-12207-2026-public-scope` — Flexible software lifecycle process application](https://www.iso.org/standard/90219.html): Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.
- [`std-versioned-snapshot-drift` — Versioned authority snapshots and drift handling](docs/delivery/research/standards-snapshot.yaml): Run drift checks before implementation planning and client handoff across composer.json, composer.lock, PHP runtimes/extensions, frontend manifests/lockfiles, CI/hosting configuration, official-source versions/retrieval dates, jurisdictions, and client constraints. Retain unchanged snapshots with check evidence, refresh non-material changes with a recorded diff, invalidate affected downstream artifacts on material change, and block touched scope when authority is stale or unavailable.
- [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml): Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

No provider-specific adapter is implied unless detection enables it and records current first-party provider documentation, permissions, timeout, privacy, and recovery terms.

## Contract lineage

`3.0.0-draft.3`, revision 3, supersedes `3.0.0-draft.2` at `sha256:8345203ba1a221cda873f525de081ac802af92b3645a9dd6fb103a7b159e9ff3`. Stable feature ID retained; prior generic criteria are superseded.

## Why this design makes sense

This design makes sense because:

- **Official documentation:** Flexible software lifecycle process application — Flexible software lifecycle process application directly governs the feature behavior described above. (std-iso-12207-2026-public-scope)
- **User and role:** Solo Laravel builder — Migration can explain exactly what will be retained, transformed, archived, or rejected before any write occurs.
- **Visual identity:** Project-specific visual authority — Any visible state uses the approved project design authority and complete applicable accessibility behavior.

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative standards and source links.


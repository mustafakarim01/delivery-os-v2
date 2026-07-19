# Decision summary: Feature-012 — Impact-scoped invalidation and deterministic safe repair

> Audience: review

**Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.

## Operational decision

Invalidate only downstream records dependent on a material change and provide idempotent dry-run repair that preserves unmanaged files and audit history.

- **Consequence:** Teams avoid both false confidence and needless full-project resets.
- **Tradeoff:** Trace links and dependency rules must be complete enough to justify what remains valid.
- **Cost/effort:** Dependency graph maintenance and additional validation during every repair.
- **Example:** Changing one feature criterion invalidates its implementation/evidence, not unrelated journey approvals.

## Measurable acceptance

- **Feature-012-AC-01:** [authorization] Given a material change, when invalidation is proposed, then role_builder may compute impact, role_independent_verifier may check it, and role_product_owner authorizes required approval replacements; automated repair cannot approve.
- **Feature-012-AC-02:** [input_validation] Given source and trace graphs, when impact is computed, then missing links, cycles, stale hashes, and unknown contract versions block repair rather than expanding or shrinking scope silently.
- **Feature-012-AC-03:** [browser_state] Given repair is owner-visible, when dry-run, blocked, conflict, applying, failed, recovered, or complete states occur, then affected/unaffected scope and next action are explicit.
- **Feature-012-AC-04:** [accessibility] Given browser/chat repair output, when reviewed, then semantic diff summaries, focus, status announcements, non-color conflict cues, contrast, reflow, and actionable errors meet applicable WCAG 2.2 A/AA.
- **Feature-012-AC-05:** [privacy] Given repair diagnostics, when rendered or logged, then sensitive file content is not copied; paths and hashes are minimized and classified.
- **Feature-012-AC-06:** [security] Given path traversal, symlink escape, unmanaged file collision, malicious generated target, or approval forgery, when repair runs, then mutation stops before write and the conflict is audited.
- **Feature-012-AC-07:** [performance] Given benchmark BF-012 (impact-graph-5000) on BE-LOCAL-001 with 5,000 trace edges, 500 artifacts, 100 invalidations, when 5 warm-up runs and 50 measured runs execute in warm state using nearest-rank p95 with a 15000 ms hard timeout, then nearest-rank p95; dry-run impact analysis <= 5,000 ms and no run > 15,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- **Feature-012-AC-08:** [resilience] Given interruption after some managed files are staged, when recovery runs, then atomic promotion or rollback restores one coherent generated revision.
- **Feature-012-AC-09:** [failure_recovery] Given repair validation fails, when the command exits, then original unmanaged files and prior valid generated set remain, partial output is quarantined, and exact retry prerequisites are reported.
- **Feature-012-AC-10:** [operations] Given repair succeeds, when evidence refresh runs, then new hashes, superseded hashes, invalidations, preserved approvals, actor, UTC timestamp, and command version are recorded.

## Why these authorities apply

- [`std-versioned-snapshot-drift` — Versioned authority snapshots and drift handling](docs/delivery/research/standards-snapshot.yaml): Run drift checks before implementation planning and client handoff across composer.json, composer.lock, PHP runtimes/extensions, frontend manifests/lockfiles, CI/hosting configuration, official-source versions/retrieval dates, jurisdictions, and client constraints. Retain unchanged snapshots with check evidence, refresh non-material changes with a recorded diff, invalidate affected downstream artifacts on material change, and block touched scope when authority is stale or unavailable.
- [`std-source-verification-evidence` — Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml): Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [`std-iso-12207-2026-public-scope` — Flexible software lifecycle process application](https://www.iso.org/standard/90219.html): Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.
- [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml): Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

No provider-specific adapter is implied unless detection enables it and records current first-party provider documentation, permissions, timeout, privacy, and recovery terms.

## Contract lineage

`3.0.0-draft.3`, revision 3, supersedes `3.0.0-draft.2` at `sha256:f2116f70dd06cff41354fee8c6baeaaa7c84a7e674dedd9d1669808830a5607a`. Stable feature ID retained; prior generic criteria are superseded.

## Why this design makes sense

This design makes sense because:

- **Official documentation:** Versioned authority snapshots and drift handling — Versioned authority snapshots and drift handling directly governs the feature behavior described above. (std-versioned-snapshot-drift)
- **User and role:** Solo Laravel builder — Teams avoid both false confidence and needless full-project resets.
- **Visual identity:** Project-specific visual authority — Any visible state uses the approved project design authority and complete applicable accessibility behavior.

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative standards and source links.


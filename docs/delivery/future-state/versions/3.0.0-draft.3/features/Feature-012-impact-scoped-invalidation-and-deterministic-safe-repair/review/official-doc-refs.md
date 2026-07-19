# Official documentation — Impact-scoped invalidation and deterministic safe repair

> Audience: review

## Versioned authority snapshots and drift handling

- **Standard ID:** `std-versioned-snapshot-drift`
- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Rule:** Run drift checks before implementation planning and client handoff across composer.json, composer.lock, PHP runtimes/extensions, frontend manifests/lockfiles, CI/hosting configuration, official-source versions/retrieval dates, jurisdictions, and client constraints. Retain unchanged snapshots with check evidence, refresh non-material changes with a recorded diff, invalidate affected downstream artifacts on material change, and block touched scope when authority is stale or unavailable.

## Honest source-cache and online verification claims

- **Standard ID:** `std-source-verification-evidence`
- **Source:** [phases/02_research_and_standards/official-doc-manifest.yaml](phases/02_research_and_standards/official-doc-manifest.yaml)
- **Rule:** Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.

## Flexible software lifecycle process application

- **Standard ID:** `std-iso-12207-2026-public-scope`
- **Source:** [https://www.iso.org/standard/90219.html](https://www.iso.org/standard/90219.html)
- **Rule:** Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.

## Privacy-safe delivery evidence

- **Standard ID:** `std-evidence-privacy`
- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Rule:** Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

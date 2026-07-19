# Decision summary: Feature-011 — Mandatory CI and fail-closed pre-commit enforcement

> Audience: review

**Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.

## Operational decision

Run the same versioned mandatory contract locally and in the detected CI provider, failing closed on missing, bypassed, stale, or unsuccessful checks.

- **Consequence:** A governed repository cannot rely on optional developer memory for quality enforcement.
- **Tradeoff:** Commits and pull requests wait for checks; fast/slow partitioning is required to keep feedback usable.
- **Cost/effort:** CI minutes, hook maintenance, provider configuration, and occasional remediation of environment parity.
- **Example:** A local hook validates changed contracts quickly; CI repeats the authoritative full set and rejects a stale generated workflow.

## Measurable acceptance

- **Feature-011-AC-01:** [authorization] Given enforcement installation, when files are generated, then role_builder may install from the canonical contract, role_automated_enforcement runs checks, and only role_product_owner may authorize a documented temporary policy exception.
- **Feature-011-AC-02:** [input_validation] Given hook and CI definitions, when validated, then contract version, required commands, runtime versions, lockfile install mode, artifact upload policy, and protected bypass rules match.
- **Feature-011-AC-03:** [browser_state] N/A — enforcement is command/CI behavior; provider web pages are external adapter surfaces governed by detected provider documentation.
- **Feature-011-AC-04:** [accessibility] N/A — no Delivery OS browser UI is introduced; generated textual failures must remain structured and readable.
- **Feature-011-AC-05:** [privacy] Given CI logs and artifacts, when checks run, then secrets are masked, production data is prohibited, artifacts are classified, and retention/deletion follow repository/provider policy.
- **Feature-011-AC-06:** [security] Given bypass flags, modified hook paths, untrusted pull requests, secret exfiltration attempts, or executable generated config, when enforcement runs, then tampering is detected and protected secrets are unavailable to untrusted contexts.
- **Feature-011-AC-07:** [performance] Given benchmark BF-011 (enforcement-doc-change) on BE-CI-001: clean Linux arm64 4-core, 8 GiB RAM, Node.js 22 LTS, npm 11, lockfile cache warm with documentation-only change plus full 388-test suite, when 3 warm-up runs and 30 measured runs execute in cold_and_warm state using nearest-rank p95 with a 900000 ms hard timeout, then nearest-rank p95; pre-commit <= 60,000 ms and full CI <= 900,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- **Feature-011-AC-08:** [resilience] Given CI provider outage, when a protected change is proposed, then local results may inform diagnosis but cannot be reported as remote CI success or permit protected merge.
- **Feature-011-AC-09:** [failure_recovery] Given environment parity failure, when diagnosed, then exact local/CI runtime and dependency differences are shown and rerun occurs from a clean lockfile install.
- **Feature-011-AC-10:** [operations] Given gate contracts change, when enforcement regenerates, then hook and CI hashes are compared and stale copies block until synchronized.

## Why these authorities apply

- [`std-laravel-testing` — Layered Laravel testing](https://laravel.com/docs/13.x/testing): Map each acceptance criterion to the least broad reliable test layer, while retaining HTTP, database, console, integration, and browser coverage where behavior crosses those boundaries.
- [`std-composer-platform` — PHP and extension platform requirements](https://getcomposer.org/doc/articles/composer-platform-dependencies.md): Detect PHP and ext-*/lib-* requirements and run composer check-platform-reqs against deployment reality. Never infer hosting compatibility only from local dependency resolution or a configured fake platform.
- [`std-frontend-lockfile` — Exact frontend dependency detection](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/): Detect the frontend package manager from committed lockfiles and package metadata. Use the matching lockfile for exact versions; do not assume npm, Vite, Tailwind, Inertia, React, Vue, Svelte, Livewire, or a component library unless detected.
- [`std-source-verification-evidence` — Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml): Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml): Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

No provider-specific adapter is implied unless detection enables it and records current first-party provider documentation, permissions, timeout, privacy, and recovery terms.

## Contract lineage

`3.0.0-draft.3`, revision 3, supersedes `3.0.0-draft.2` at `sha256:75e978d80ddd19ae5bf42e87e395bcf5e19c27ec722c1fc1943fb0e9a7f98506`. Stable feature ID retained; prior generic criteria are superseded.

## Why this design makes sense

This design makes sense because:

- **Official documentation:** Layered Laravel testing — Layered Laravel testing directly governs the feature behavior described above. (std-laravel-testing)
- **User and role:** Solo Laravel builder — A governed repository cannot rely on optional developer memory for quality enforcement.
- **Visual identity:** Project-specific visual authority — Any visible state uses the approved project design authority and complete applicable accessibility behavior.

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative standards and source links.


# Feature-011: Mandatory CI and fail-closed pre-commit enforcement

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.3`
- Revision: 3
- Supersedes: `3.0.0-draft.2`
- Previous artifact hash: `sha256:75e978d80ddd19ae5bf42e87e395bcf5e19c27ec722c1fc1943fb0e9a7f98506`
- Compatibility: stable feature ID retained; generic draft criteria and padded citations are superseded.

## Outcome and authority

- Journey: `Journey-004`
- Current customer flow: `CJ-004`
- Outcome: Run the same versioned mandatory contract locally and in the detected CI provider, failing closed on missing, bypassed, stale, or unsuccessful checks.
- Requirement authority: `role_product_owner` for business outcome/risk.
- Technical authority: only the directly applicable refs below and detected first-party capability/project docs.

## Structured actor roles and permissions

- `role_builder`
- `role_automated_enforcement`
- `role_product_owner`

- Authorized actor roles: role_builder, role_automated_enforcement, role_product_owner.
- Given enforcement installation, when files are generated, then role_builder may install from the canonical contract, role_automated_enforcement runs checks, and only role_product_owner may authorize a documented temporary policy exception.
- Any role not explicitly authorized above is denied mutation; role_independent_verifier remains read-only and no role may self-approve.

## Reproducible performance benchmark

```yaml
benchmark_id: BF-011
fixture: enforcement-doc-change
environment: "BE-CI-001: clean Linux arm64 4-core, 8 GiB RAM, Node.js 22 LTS, npm 11, lockfile cache warm"
data_profile: documentation-only change plus full 388-test suite
state: cold_and_warm
warm_up_runs: 3
measured_runs: 30
percentile_method: Nearest-rank p95 over measured runs; warm-up runs excluded; report raw durations and median.
timeout_ms: 900000
pass_threshold: nearest-rank p95; pre-commit <= 60,000 ms and full CI <= 900,000 ms
rationale: The fixture exercises the capability boundary at an interactive, CI, or provider-specific scale without substituting a broad universal provider claim.
```

## Business-owner impact

- Consequence: A governed repository cannot rely on optional developer memory for quality enforcement.
- Tradeoff: Commits and pull requests wait for checks; fast/slow partitioning is required to keep feedback usable.
- Cost: CI minutes, hook maintenance, provider configuration, and occasional remediation of environment parity.
- Example: A local hook validates changed contracts quickly; CI repeats the authoritative full set and rejects a stale generated workflow.

## Acceptance criteria by dimension

- Feature-011-AC-01 — [authorization] Given enforcement installation, when files are generated, then role_builder may install from the canonical contract, role_automated_enforcement runs checks, and only role_product_owner may authorize a documented temporary policy exception.
- Feature-011-AC-02 — [input_validation] Given hook and CI definitions, when validated, then contract version, required commands, runtime versions, lockfile install mode, artifact upload policy, and protected bypass rules match.
- Feature-011-AC-03 — [browser_state] N/A — enforcement is command/CI behavior; provider web pages are external adapter surfaces governed by detected provider documentation.
- Feature-011-AC-04 — [accessibility] N/A — no Delivery OS browser UI is introduced; generated textual failures must remain structured and readable.
- Feature-011-AC-05 — [privacy] Given CI logs and artifacts, when checks run, then secrets are masked, production data is prohibited, artifacts are classified, and retention/deletion follow repository/provider policy.
- Feature-011-AC-06 — [security] Given bypass flags, modified hook paths, untrusted pull requests, secret exfiltration attempts, or executable generated config, when enforcement runs, then tampering is detected and protected secrets are unavailable to untrusted contexts.
- Feature-011-AC-07 — [performance] Given benchmark BF-011 (enforcement-doc-change) on BE-CI-001: clean Linux arm64 4-core, 8 GiB RAM, Node.js 22 LTS, npm 11, lockfile cache warm with documentation-only change plus full 388-test suite, when 3 warm-up runs and 30 measured runs execute in cold_and_warm state using nearest-rank p95 with a 900000 ms hard timeout, then nearest-rank p95; pre-commit <= 60,000 ms and full CI <= 900,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- Feature-011-AC-08 — [resilience] Given CI provider outage, when a protected change is proposed, then local results may inform diagnosis but cannot be reported as remote CI success or permit protected merge.
- Feature-011-AC-09 — [failure_recovery] Given environment parity failure, when diagnosed, then exact local/CI runtime and dependency differences are shown and rerun occurs from a clean lockfile install.
- Feature-011-AC-10 — [operations] Given gate contracts change, when enforcement regenerates, then hook and CI hashes are compared and stale copies block until synchronized.

## Directly applicable authority

- [std-laravel-testing: Layered Laravel testing](https://laravel.com/docs/13.x/testing) — Map each acceptance criterion to the least broad reliable test layer, while retaining HTTP, database, console, integration, and browser coverage where behavior crosses those boundaries.
- [std-composer-platform: PHP and extension platform requirements](https://getcomposer.org/doc/articles/composer-platform-dependencies.md) — Detect PHP and ext-*/lib-* requirements and run composer check-platform-reqs against deployment reality. Never infer hosting compatibility only from local dependency resolution or a configured fake platform.
- [std-frontend-lockfile: Exact frontend dependency detection](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/) — Detect the frontend package manager from committed lockfiles and package metadata. Use the matching lockfile for exact versions; do not assume npm, Vite, Tailwind, Inertia, React, Vue, Svelte, Livewire, or a component library unless detected.
- [std-source-verification-evidence: Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml) — Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

## Evidence inputs

`CJ-004`, Q-025–Q-036. Evidence must link role, state, criterion, environment, result, source hash, privacy class, and UTC time.

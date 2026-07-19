# Decision summary: Feature-002 — Adaptive Laravel and runtime detection

> Audience: review

**Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.

## Operational decision

Detect exact Laravel, PHP, Composer, extension, frontend, CI, and hosting facts and risk-gate unsupported or mismatched environments.

- **Consequence:** The project receives authorities and gates matching what is installed rather than a guessed Laravel stack.
- **Tradeoff:** Projects with missing lockfiles or unsupported versions stop earlier instead of proceeding with optimistic defaults.
- **Cost/effort:** Local manifest/runtime inspection plus owner time for upgrade or risk decisions.
- **Example:** Laravel 12 in security-only support produces an explicit upgrade-or-risk decision; Laravel 10 cannot proceed as supported.

## Measurable acceptance

- **Feature-002-AC-01:** [authorization] Given role_builder invokes detection, when facts are collected, then role_builder may record observed facts; only role_product_owner may accept a security-only support risk; neither role_client_reviewer nor role_capability_adapter may approve it.
- **Feature-002-AC-02:** [input_validation] Given composer.lock and runtime output, when detection runs, then laravel/framework version, PHP versions/extensions, Composer version, package-manager lockfile, CI provider, and hosting evidence are either exact or explicitly unknown—never inferred from framework possibility.
- **Feature-002-AC-03:** [browser_state] N/A — project detection is local; any later browser stack selection remains unknown until manifests prove it.
- **Feature-002-AC-04:** [accessibility] N/A — no interface is produced by detection; accessible owner communication is covered by Feature-003.
- **Feature-002-AC-05:** [privacy] Given environment and provider metadata, when facts are stored, then credentials, tokens, host secrets, and unnecessary account identifiers are redacted while capability and version facts remain auditable.
- **Feature-002-AC-06:** [security] Given forged lock data, command injection characters, hostile package names, or executable manifest hooks, when detection runs, then files are parsed as data and no package script or project code executes.
- **Feature-002-AC-07:** [performance] Given benchmark BF-002 (laravel-detection-20mb) on BE-LARAVEL-001: BE-LOCAL-001 plus PHP 8.3 and Composer 2.8; project code/scripts disabled with 20 MiB composer.lock, 10,000 package/file metadata records, when 5 warm-up runs and 50 measured runs execute in cold_and_warm state using nearest-rank p95 with a 10000 ms hard timeout, then nearest-rank p95; warm p95 <= 5,000 ms and no measured run > 10,000 ms; raw durations, median, p95, environment versions, and failures are retained.
- **Feature-002-AC-08:** [resilience] Given one runtime probe is unavailable, when other authoritative files are readable, then detection returns a partial state with the exact missing probe and blocks only decisions depending on it.
- **Feature-002-AC-09:** [failure_recovery] Given an unsupported Laravel major or EOL PHP target, when classified, then implementation and release scopes are blocked with upgrade evidence requirements while read-only discovery remains available.
- **Feature-002-AC-10:** [operations] Given manifest, runtime, CI, or hosting drift, when detection is rerun, then changed facts produce a new snapshot and impact-scoped invalidation under std-versioned-snapshot-drift.

## Why these authorities apply

- [`std-project-authority-detection` — Exact project and platform authority detection](docs/delivery/research/standards-snapshot.yaml): For every Laravel project, detect the exact Laravel framework version from composer.lock; CLI, test, and hosting PHP versions; Composer runtime, constraints, and locked packages; frontend manager, manifests, lockfiles, architecture, build tool, first- and third-party packages; and CI/hosting platforms. Do not assume Blade, Livewire, Inertia, Vite, Tailwind, a JavaScript framework, component library, package, or provider merely because Laravel can use it. Block unsupported Laravel majors and unresolved runtime/platform mismatches; require an explicit risk and upgrade decision for security-only majors.
- [`std-laravel-release-support` — Laravel release compatibility and support risk](https://laravel.com/docs/13.x/releases): Detect the exact installed laravel/framework version from composer.lock. Laravel 13 released 2026-03-17 and requires PHP >=8.3; Laravel 12 receives security fixes until 2027-02-24. Block unsupported majors, and risk-gate security-only majors with an explicit upgrade decision.
- [`std-php-support-lifecycle` — PHP runtime support](https://www.php.net/supported-versions.php): Detect CLI, test, and hosting PHP versions. Classify each as active, security-only, or end-of-life; block end-of-life production targets and surface runtime parity differences.
- [`std-composer-lock` — Exact PHP dependency detection](https://getcomposer.org/doc/01-basic-usage.md): Treat composer.json as declared constraints and a valid composer.lock as exact installed dependency authority. Record the Composer runtime version separately.
- [`std-composer-platform` — PHP and extension platform requirements](https://getcomposer.org/doc/articles/composer-platform-dependencies.md): Detect PHP and ext-*/lib-* requirements and run composer check-platform-reqs against deployment reality. Never infer hosting compatibility only from local dependency resolution or a configured fake platform.
- [`std-frontend-lockfile` — Exact frontend dependency detection](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/): Detect the frontend package manager from committed lockfiles and package metadata. Use the matching lockfile for exact versions; do not assume npm, Vite, Tailwind, Inertia, React, Vue, Svelte, Livewire, or a component library unless detected.
- [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml): Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

No provider-specific adapter is implied unless detection enables it and records current first-party provider documentation, permissions, timeout, privacy, and recovery terms.

## Contract lineage

`3.0.0-draft.3`, revision 3, supersedes `3.0.0-draft.2` at `sha256:4f5a790f6ac722d073080eb02e2576b710d742d221b37ad2546df9fea206a8d4`. Stable feature ID retained; prior generic criteria are superseded.

## Why this design makes sense

This design makes sense because:

- **Official documentation:** Exact project and platform authority detection — Exact project and platform authority detection directly governs the feature behavior described above. (std-project-authority-detection)
- **User and role:** Solo Laravel builder — The project receives authorities and gates matching what is installed rather than a guessed Laravel stack.
- **Visual identity:** Project-specific visual authority — Any visible state uses the approved project design authority and complete applicable accessibility behavior.

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative standards and source links.


# Official documentation — Mandatory CI and fail-closed pre-commit enforcement

> Audience: review

## Layered Laravel testing

- **Standard ID:** `std-laravel-testing`
- **Source:** [https://laravel.com/docs/13.x/testing](https://laravel.com/docs/13.x/testing)
- **Rule:** Map each acceptance criterion to the least broad reliable test layer, while retaining HTTP, database, console, integration, and browser coverage where behavior crosses those boundaries.

## PHP and extension platform requirements

- **Standard ID:** `std-composer-platform`
- **Source:** [https://getcomposer.org/doc/articles/composer-platform-dependencies.md](https://getcomposer.org/doc/articles/composer-platform-dependencies.md)
- **Rule:** Detect PHP and ext-*/lib-* requirements and run composer check-platform-reqs against deployment reality. Never infer hosting compatibility only from local dependency resolution or a configured fake platform.

## Exact frontend dependency detection

- **Standard ID:** `std-frontend-lockfile`
- **Source:** [https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/)
- **Rule:** Detect the frontend package manager from committed lockfiles and package metadata. Use the matching lockfile for exact versions; do not assume npm, Vite, Tailwind, Inertia, React, Vue, Svelte, Livewire, or a component library unless detected.

## Honest source-cache and online verification claims

- **Standard ID:** `std-source-verification-evidence`
- **Source:** [phases/02_research_and_standards/official-doc-manifest.yaml](phases/02_research_and_standards/official-doc-manifest.yaml)
- **Rule:** Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.

## Privacy-safe delivery evidence

- **Standard ID:** `std-evidence-privacy`
- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Rule:** Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

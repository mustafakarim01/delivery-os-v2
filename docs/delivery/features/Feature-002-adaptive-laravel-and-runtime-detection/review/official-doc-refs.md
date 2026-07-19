# Official documentation — Adaptive Laravel and runtime detection

> Audience: review

## Exact project and platform authority detection

- **Standard ID:** `std-project-authority-detection`
- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Rule:** For every Laravel project, detect the exact Laravel framework version from composer.lock; CLI, test, and hosting PHP versions; Composer runtime, constraints, and locked packages; frontend manager, manifests, lockfiles, architecture, build tool, first- and third-party packages; and CI/hosting platforms. Do not assume Blade, Livewire, Inertia, Vite, Tailwind, a JavaScript framework, component library, package, or provider merely because Laravel can use it. Block unsupported Laravel majors and unresolved runtime/platform mismatches; require an explicit risk and upgrade decision for security-only majors.

## Laravel release compatibility and support risk

- **Standard ID:** `std-laravel-release-support`
- **Source:** [https://laravel.com/docs/13.x/releases](https://laravel.com/docs/13.x/releases)
- **Rule:** Detect the exact installed laravel/framework version from composer.lock. Laravel 13 released 2026-03-17 and requires PHP >=8.3; Laravel 12 receives security fixes until 2027-02-24. Block unsupported majors, and risk-gate security-only majors with an explicit upgrade decision.

## PHP runtime support

- **Standard ID:** `std-php-support-lifecycle`
- **Source:** [https://www.php.net/supported-versions.php](https://www.php.net/supported-versions.php)
- **Rule:** Detect CLI, test, and hosting PHP versions. Classify each as active, security-only, or end-of-life; block end-of-life production targets and surface runtime parity differences.

## Exact PHP dependency detection

- **Standard ID:** `std-composer-lock`
- **Source:** [https://getcomposer.org/doc/01-basic-usage.md](https://getcomposer.org/doc/01-basic-usage.md)
- **Rule:** Treat composer.json as declared constraints and a valid composer.lock as exact installed dependency authority. Record the Composer runtime version separately.

## PHP and extension platform requirements

- **Standard ID:** `std-composer-platform`
- **Source:** [https://getcomposer.org/doc/articles/composer-platform-dependencies.md](https://getcomposer.org/doc/articles/composer-platform-dependencies.md)
- **Rule:** Detect PHP and ext-*/lib-* requirements and run composer check-platform-reqs against deployment reality. Never infer hosting compatibility only from local dependency resolution or a configured fake platform.

## Exact frontend dependency detection

- **Standard ID:** `std-frontend-lockfile`
- **Source:** [https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/)
- **Rule:** Detect the frontend package manager from committed lockfiles and package metadata. Use the matching lockfile for exact versions; do not assume npm, Vite, Tailwind, Inertia, React, Vue, Svelte, Livewire, or a component library unless detected.

## Privacy-safe delivery evidence

- **Standard ID:** `std-evidence-privacy`
- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Rule:** Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

# Official documentation — Deployment, rollback, and production-readonly gates

> Audience: review

## Laravel deployment and process lifecycle

- **Standard ID:** `std-laravel-deployment`
- **Source:** [https://laravel.com/docs/13.x/deployment](https://laravel.com/docs/13.x/deployment)
- **Rule:** Use Laravel optimize and health facilities where applicable, reload long-running Laravel services after release, and obtain exact build, release, rollback, and process commands from the detected hosting platform's first-party docs.

## Multi-server migration concurrency

- **Standard ID:** `std-laravel-isolated-migrations`
- **Source:** [https://laravel.com/docs/13.x/migrations](https://laravel.com/docs/13.x/migrations)
- **Rule:** When deployment nodes can race, run migrations with isolation only after verifying the shared cache driver supports atomic locks; pair schema changes with an approved deployment and rollback strategy.

## PHP runtime support

- **Standard ID:** `std-php-support-lifecycle`
- **Source:** [https://www.php.net/supported-versions.php](https://www.php.net/supported-versions.php)
- **Rule:** Detect CLI, test, and hosting PHP versions. Classify each as active, security-only, or end-of-life; block end-of-life production targets and surface runtime parity differences.

## PHP and extension platform requirements

- **Standard ID:** `std-composer-platform`
- **Source:** [https://getcomposer.org/doc/articles/composer-platform-dependencies.md](https://getcomposer.org/doc/articles/composer-platform-dependencies.md)
- **Rule:** Detect PHP and ext-*/lib-* requirements and run composer check-platform-reqs against deployment reality. Never infer hosting compatibility only from local dependency resolution or a configured fake platform.

## Privacy-safe delivery evidence

- **Standard ID:** `std-evidence-privacy`
- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Rule:** Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

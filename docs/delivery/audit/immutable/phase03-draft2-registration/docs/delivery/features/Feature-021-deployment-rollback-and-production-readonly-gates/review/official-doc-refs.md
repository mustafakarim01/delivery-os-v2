# Official documentation — Deployment, rollback, and production-readonly gates

These are the authoritative standards and official sources this capability must follow.

**Feature:** Feature-021
**Journey:** Journey-007

### Laravel deployment and process lifecycle

- **Source:** [https://laravel.com/docs/13.x/deployment](https://laravel.com/docs/13.x/deployment)
- **Type:** Official documentation
- **Retrieved:** 2026-07-15
- **What we follow:** Use Laravel optimize and health facilities where applicable, reload long-running Laravel services after release, and obtain exact build, release, rollback, and process commands from the detected hosting platform's first-party docs.

### Multi-server migration concurrency

- **Source:** [https://laravel.com/docs/13.x/migrations](https://laravel.com/docs/13.x/migrations)
- **Type:** Official documentation
- **Retrieved:** 2026-07-15
- **What we follow:** When deployment nodes can race, run migrations with isolation only after verifying the shared cache driver supports atomic locks; pair schema changes with an approved deployment and rollback strategy.

### PHP runtime support

- **Source:** [https://www.php.net/supported-versions.php](https://www.php.net/supported-versions.php)
- **Type:** Official documentation
- **Retrieved:** 2026-07-15
- **What we follow:** Detect CLI, test, and hosting PHP versions. Classify each as active, security-only, or end-of-life; block end-of-life production targets and surface runtime parity differences.

### PHP and extension platform requirements

- **Source:** [https://getcomposer.org/doc/articles/composer-platform-dependencies.md](https://getcomposer.org/doc/articles/composer-platform-dependencies.md)
- **Type:** Official documentation
- **Retrieved:** 2026-07-15
- **What we follow:** Detect PHP and ext-*/lib-* requirements and run composer check-platform-reqs against deployment reality. Never infer hosting compatibility only from local dependency resolution or a configured fake platform.

### Privacy-safe delivery evidence

- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Type:** internal policy
- **Retrieved:** 2026-07-15
- **What we follow:** Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

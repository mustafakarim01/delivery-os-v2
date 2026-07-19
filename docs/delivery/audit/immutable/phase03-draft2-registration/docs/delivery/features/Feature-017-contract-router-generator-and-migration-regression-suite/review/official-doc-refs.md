# Official documentation — Contract, router, generator, and migration regression suite

These are the authoritative standards and official sources this capability must follow.

**Feature:** Feature-017
**Journey:** Journey-006

### Layered Laravel testing

- **Source:** [https://laravel.com/docs/13.x/testing](https://laravel.com/docs/13.x/testing)
- **Type:** Official documentation
- **Retrieved:** 2026-07-15
- **What we follow:** Map each acceptance criterion to the least broad reliable test layer, while retaining HTTP, database, console, integration, and browser coverage where behavior crosses those boundaries.

### Laravel HTTP behavior tests

- **Source:** [https://laravel.com/docs/13.x/http-tests](https://laravel.com/docs/13.x/http-tests)
- **Type:** Official documentation
- **Retrieved:** 2026-07-15
- **What we follow:** Verify request validation, authorization, sessions, redirects, responses, and JSON contracts through Laravel HTTP tests when those boundaries are involved.

### Browser-visible Laravel behavior

- **Source:** [https://laravel.com/docs/13.x/dusk](https://laravel.com/docs/13.x/dusk)
- **Type:** Official documentation
- **Retrieved:** 2026-07-15
- **What we follow:** Exercise critical browser-visible states with the project's detected browser stack. Do not use RefreshDatabase transactions across browser HTTP requests; choose migration or truncation isolation.

### Honest source-cache and online verification claims

- **Source:** [phases/02_research_and_standards/official-doc-manifest.yaml](phases/02_research_and_standards/official-doc-manifest.yaml)
- **Type:** internal policy
- **Retrieved:** 2026-07-15
- **What we follow:** Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.

### Privacy-safe delivery evidence

- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Type:** internal policy
- **Retrieved:** 2026-07-15
- **What we follow:** Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

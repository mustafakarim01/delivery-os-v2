# Official documentation — Evaluate contracts with portable fixtures

These are the authoritative standards and official sources this capability must follow.

**Journey:** Journey-006

### Layered Laravel testing

- **Source:** [https://laravel.com/docs/13.x/testing](https://laravel.com/docs/13.x/testing)
- **Type:** Official documentation
- **Retrieved:** 2026-07-15
- **What we follow:** Map each acceptance criterion to the least broad reliable test layer, while retaining HTTP, database, console, integration, and browser coverage where behavior crosses those boundaries.

### Database test isolation

- **Source:** [https://laravel.com/docs/13.x/database-testing](https://laravel.com/docs/13.x/database-testing)
- **Type:** Official documentation
- **Retrieved:** 2026-07-15
- **What we follow:** Use RefreshDatabase where transactional isolation is valid; use migrations or truncation where the runtime boundary requires a full reset, and prevent fixture leakage between tests.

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

### Versioned authority snapshots and drift handling

- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Type:** internal policy
- **Retrieved:** 2026-07-15
- **What we follow:** Run drift checks before implementation planning and client handoff across composer.json, composer.lock, PHP runtimes/extensions, frontend manifests/lockfiles, CI/hosting configuration, official-source versions/retrieval dates, jurisdictions, and client constraints. Retain unchanged snapshots with check evidence, refresh non-material changes with a recorded diff, invalidate affected downstream artifacts on material change, and block touched scope when authority is stale or unavailable.

### Exact project and platform authority detection

- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Type:** internal policy
- **Retrieved:** 2026-07-15
- **What we follow:** For every Laravel project, detect the exact Laravel framework version from composer.lock; CLI, test, and hosting PHP versions; Composer runtime, constraints, and locked packages; frontend manager, manifests, lockfiles, architecture, build tool, first- and third-party packages; and CI/hosting platforms. Do not assume Blade, Livewire, Inertia, Vite, Tailwind, a JavaScript framework, component library, package, or provider merely because Laravel can use it. Block unsupported Laravel majors and unresolved runtime/platform mismatches; require an explicit risk and upgrade decision for security-only majors.

# Official documentation — Behavior-based state evidence

These are the authoritative standards and official sources this capability must follow.

**Feature:** Feature-008
**Journey:** Journey-003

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

### Complete WCAG 2.2 Level AA conformance floor

- **Source:** [https://www.w3.org/TR/WCAG22/](https://www.w3.org/TR/WCAG22/)
- **Type:** Industry standard
- **Retrieved:** 2026-07-15
- **What we follow:** Treat WCAG 2.2 Level AA as the universal floor for web projects. A six-item subset is only a smoke check and cannot support a conformance claim; evaluate every applicable A and AA criterion and add stricter jurisdictional duties when detected.

### Privacy-safe delivery evidence

- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Type:** internal policy
- **Retrieved:** 2026-07-15
- **What we follow:** Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

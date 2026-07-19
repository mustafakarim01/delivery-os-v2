# Official documentation — Contract, router, generator, and migration regression suite

> Audience: review

## Layered Laravel testing

- **Standard ID:** `std-laravel-testing`
- **Source:** [https://laravel.com/docs/13.x/testing](https://laravel.com/docs/13.x/testing)
- **Rule:** Map each acceptance criterion to the least broad reliable test layer, while retaining HTTP, database, console, integration, and browser coverage where behavior crosses those boundaries.

## Laravel HTTP behavior tests

- **Standard ID:** `std-laravel-http-tests`
- **Source:** [https://laravel.com/docs/13.x/http-tests](https://laravel.com/docs/13.x/http-tests)
- **Rule:** Verify request validation, authorization, sessions, redirects, responses, and JSON contracts through Laravel HTTP tests when those boundaries are involved.

## Browser-visible Laravel behavior

- **Standard ID:** `std-laravel-browser-tests`
- **Source:** [https://laravel.com/docs/13.x/dusk](https://laravel.com/docs/13.x/dusk)
- **Rule:** Exercise critical browser-visible states with the project's detected browser stack. Do not use RefreshDatabase transactions across browser HTTP requests; choose migration or truncation isolation.

## Honest source-cache and online verification claims

- **Standard ID:** `std-source-verification-evidence`
- **Source:** [phases/02_research_and_standards/official-doc-manifest.yaml](phases/02_research_and_standards/official-doc-manifest.yaml)
- **Rule:** Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.

## Privacy-safe delivery evidence

- **Standard ID:** `std-evidence-privacy`
- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Rule:** Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

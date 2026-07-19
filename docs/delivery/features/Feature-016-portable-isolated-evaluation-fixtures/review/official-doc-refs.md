# Official documentation — Portable isolated evaluation fixtures

> Audience: review

## Layered Laravel testing

- **Standard ID:** `std-laravel-testing`
- **Source:** [https://laravel.com/docs/13.x/testing](https://laravel.com/docs/13.x/testing)
- **Rule:** Map each acceptance criterion to the least broad reliable test layer, while retaining HTTP, database, console, integration, and browser coverage where behavior crosses those boundaries.

## Database test isolation

- **Standard ID:** `std-laravel-database-tests`
- **Source:** [https://laravel.com/docs/13.x/database-testing](https://laravel.com/docs/13.x/database-testing)
- **Rule:** Use RefreshDatabase where transactional isolation is valid; use migrations or truncation where the runtime boundary requires a full reset, and prevent fixture leakage between tests.

## Honest source-cache and online verification claims

- **Standard ID:** `std-source-verification-evidence`
- **Source:** [phases/02_research_and_standards/official-doc-manifest.yaml](phases/02_research_and_standards/official-doc-manifest.yaml)
- **Rule:** Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.

## Privacy-safe delivery evidence

- **Standard ID:** `std-evidence-privacy`
- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Rule:** Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

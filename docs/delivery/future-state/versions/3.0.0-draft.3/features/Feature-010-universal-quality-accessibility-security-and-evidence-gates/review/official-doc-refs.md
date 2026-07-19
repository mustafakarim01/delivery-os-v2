# Official documentation — Universal quality, accessibility, security, and evidence gates

> Audience: review

## Complete WCAG 2.2 Level AA conformance floor

- **Standard ID:** `std-wcag-22-aa`
- **Source:** [https://www.w3.org/TR/WCAG22/](https://www.w3.org/TR/WCAG22/)
- **Rule:** Treat WCAG 2.2 Level AA as the universal floor for web projects. A six-item subset is only a smoke check and cannot support a conformance claim; evaluate every applicable A and AA criterion and add stricter jurisdictional duties when detected.

## Risk-driven lifecycle security

- **Standard ID:** `std-owasp-samm`
- **Source:** [https://owaspsamm.org/about/](https://owaspsamm.org/about/)
- **Rule:** Select and scale security activities from project risk and target maturity across the complete lifecycle. SAMM is technology- and process-agnostic; do not turn it into one universal phase sequence or require maximum maturity everywhere.

## Concurrent lifecycle accessibility, security, and privacy

- **Standard ID:** `std-crosscutting-lifecycle`
- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Rule:** Treat Delivery OS phases as evidence and decision checkpoints, not a universal claim about work sequence. Apply complete applicable WCAG 2.2 A+AA accessibility, risk-driven OWASP security, and data minimization/classification/redaction/access/retention/deletion throughout discovery, design, implementation, verification, release, operation, and improvement; activities may be concurrent and iterative.

## Privacy-safe delivery evidence

- **Standard ID:** `std-evidence-privacy`
- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Rule:** Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

## Layered Laravel testing

- **Standard ID:** `std-laravel-testing`
- **Source:** [https://laravel.com/docs/13.x/testing](https://laravel.com/docs/13.x/testing)
- **Rule:** Map each acceptance criterion to the least broad reliable test layer, while retaining HTTP, database, console, integration, and browser coverage where behavior crosses those boundaries.

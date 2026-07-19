# Official documentation — Operations, maintenance, incident, and recovery lifecycle

> Audience: review

## Laravel deployment and process lifecycle

- **Standard ID:** `std-laravel-deployment`
- **Source:** [https://laravel.com/docs/13.x/deployment](https://laravel.com/docs/13.x/deployment)
- **Rule:** Use Laravel optimize and health facilities where applicable, reload long-running Laravel services after release, and obtain exact build, release, rollback, and process commands from the detected hosting platform's first-party docs.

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

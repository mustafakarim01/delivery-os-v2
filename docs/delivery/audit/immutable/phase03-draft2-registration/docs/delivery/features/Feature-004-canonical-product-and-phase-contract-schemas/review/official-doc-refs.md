# Official documentation — Canonical product and phase contract schemas

These are the authoritative standards and official sources this capability must follow.

**Feature:** Feature-004
**Journey:** Journey-002

### Business and technical authority boundaries

- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Type:** internal policy
- **Retrieved:** 2026-07-15
- **What we follow:** Business owners authorize outcomes, business rules, constraints, risk acceptance, and approvals. Applicable standards and detected first-party project/platform docs authorize technical behavior. Record conflicts and engineering decisions; never silently substitute one authority for another.

### Flexible software lifecycle process application

- **Source:** [https://www.iso.org/standard/90219.html](https://www.iso.org/standard/90219.html)
- **Type:** Industry standard
- **Retrieved:** 2026-07-15
- **What we follow:** Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.

### Versioned authority snapshots and drift handling

- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Type:** internal policy
- **Retrieved:** 2026-07-15
- **What we follow:** Run drift checks before implementation planning and client handoff across composer.json, composer.lock, PHP runtimes/extensions, frontend manifests/lockfiles, CI/hosting configuration, official-source versions/retrieval dates, jurisdictions, and client constraints. Retain unchanged snapshots with check evidence, refresh non-material changes with a recorded diff, invalidate affected downstream artifacts on material change, and block touched scope when authority is stale or unavailable.

### Privacy-safe delivery evidence

- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Type:** internal policy
- **Retrieved:** 2026-07-15
- **What we follow:** Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

# Official documentation — Capability adapter contracts and degraded states

These are the authoritative standards and official sources this capability must follow.

**Feature:** Feature-023
**Journey:** Journey-008

### Universal, toolkit-global, and project-specific authority selection

- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Type:** internal policy
- **Retrieved:** 2026-07-15
- **What we follow:** Use W3C, WHATWG, IETF, WCAG 2.2, and OWASP as universal web authorities; PHP, Composer, evidence privacy, traceability, and production safety as toolkit-global authorities; and exact Laravel/package/frontend/hosting/integration/brand/jurisdiction/client sources as project-specific authorities. GOV.UK is never universal and may be selected only when project context makes it applicable. Applicable public standards take precedence for their scope, then detected first-party project/platform docs, then a transparently labeled engineering decision.

### Transparent decisions where official sources are silent

- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Type:** internal policy
- **Retrieved:** 2026-07-15
- **What we follow:** Record context, alternatives, rationale, risk, validation, approver, and refresh/expiry trigger. Label the result as an engineering decision, not an official requirement, and revisit it when evidence changes.

### Privacy-safe delivery evidence

- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Type:** internal policy
- **Retrieved:** 2026-07-15
- **What we follow:** Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

### Honest source-cache and online verification claims

- **Source:** [phases/02_research_and_standards/official-doc-manifest.yaml](phases/02_research_and_standards/official-doc-manifest.yaml)
- **Type:** internal policy
- **Retrieved:** 2026-07-15
- **What we follow:** Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.

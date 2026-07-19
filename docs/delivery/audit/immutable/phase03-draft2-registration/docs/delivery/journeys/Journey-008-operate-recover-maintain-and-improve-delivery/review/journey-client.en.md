# Decision brief: Operate, recover, maintain, and improve delivery

> Audience: review

**Decision requested:** confirm that this operational journey is ready for workplace validation, request changes, or request more evidence. This is not approval.

## Operational outcome

Contain and recover operational failures safely, maintain authority/capabilities, and feed verified learning into customer-flow improvements.

## What happens

1. Builder opens an event with severity, affected flows, evidence class, owner, and current impact.
1. Adapter diagnostics classify capability as ready, degraded, unavailable, retryable, or blocked.
1. Product owner selects authorized containment/recovery/communication based on consequence and runbook.
1. Builder/adapter executes scoped recovery; verifier checks customer-flow health and evidence read-only.
1. Team records resolution, maintenance follow-up, and evidence-backed improvement with impact-scoped lifecycle re-entry.

## Decisions and consequences

### Operations, maintenance, incident, and recovery lifecycle

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** Operational failures enter a governed recovery path instead of ad hoc mutation.
- **Tradeoff:** Owners must define support and recovery responsibilities before launch.
- **Cost/effort:** Monitoring, on-call/support time, maintenance windows, incident review, and evidence retention.
- **Example:** A queue backlog incident is contained, workers are safely restarted under runbook, customer-flow health is reverified, and follow-up becomes an improvement record.
- **Authority:** [`std-laravel-deployment` — Laravel deployment and process lifecycle](https://laravel.com/docs/13.x/deployment), [`std-owasp-samm` — Risk-driven lifecycle security](https://owaspsamm.org/about/), [`std-crosscutting-lifecycle` — Concurrent lifecycle accessibility, security, and privacy](docs/delivery/research/standards-snapshot.yaml), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml).

### Capability adapter contracts and degraded states

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** An adapter failure cannot masquerade as successful online verification.
- **Tradeoff:** Each enabled adapter must supply its own current first-party authority, contract tests, timeout, permissions, and recovery semantics.
- **Cost/effort:** Per-provider research, credentials setup, contract fixtures, monitoring, and maintenance.
- **Example:** A review adapter timeout reports “unavailable”; repository evidence is used only if policy explicitly declares it equivalent.
- **Authority:** [`std-authority-precedence` — Universal, toolkit-global, and project-specific authority selection](docs/delivery/research/standards-snapshot.yaml), [`std-engineering-decision-fallback` — Transparent decisions where official sources are silent](docs/delivery/research/standards-snapshot.yaml), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml), [`std-source-verification-evidence` — Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml).

### Audited improvement and lifecycle feedback

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** Post-release learning changes the right requirement/flow instead of becoming detached backlog notes.
- **Tradeoff:** Improvements must carry evidence and authority even when they appear small.
- **Cost/effort:** Triage, owner prioritization, fresh discovery/research where needed, and downstream revalidation.
- **Example:** Repeated timeout recovery becomes a resilience requirement for the affected adapter flow with evidence and acceptance criteria.
- **Authority:** [`std-w3c-accessibility-lifecycle` — Iterative accessibility practice](https://www.w3.org/WAI/planning/involving-users/), [`std-owasp-samm` — Risk-driven lifecycle security](https://owaspsamm.org/about/), [`std-crosscutting-lifecycle` — Concurrent lifecycle accessibility, security, and privacy](docs/delivery/research/standards-snapshot.yaml), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml), [`std-authority-separation` — Business and technical authority boundaries](docs/delivery/research/standards-snapshot.yaml).

## Failure and recovery choices

- **If Credentials are missing, privilege is excessive, or production mutation is not authorized.** Adapter refuses the action and records sanitized permission diagnostics. Authorized owner provisions least privilege or selects a non-mutating containment path.
- **If Optional capability is unavailable but policy permits an equivalent fallback.** System marks degraded state and names exactly which evidence/action is unavailable. Builder uses the approved equivalent fallback; unavailable online verification remains unclaimed.
- **If Recovery fails, impact expands, or security/privacy compromise is suspected.** Unsafe retries and normal mutations stop; security/incident escalation preserves evidence. Product owner coordinates accurate communication and rollback/containment until verifier confirms return-to-service criteria.

## Role boundary

- role_builder diagnoses and runs approved recovery/maintenance.
- role_product_owner authorizes material risk, communication, rollback, and return-to-service.
- role_client_reviewer receives/submits scoped information only.
- role_capability_adapter is least-privilege; role_independent_verifier is read-only.

## Contract lineage

This is `3.0.0-draft.2`, revision 2, superseding `3.0.0-draft.1` at `sha256:90aceba2c0c04b2df637a3d6e6b933419fc240f330f107e6933959558a9bf174`. Stable journey/feature IDs are retained; generic draft behavior is not.

# Journey-008: Operate, recover, maintain, and improve delivery

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.3`
- Revision: 3
- Status: supersedes `3.0.0-draft.2`
- Previous artifact hash: `sha256:db78ab79f0ba86e9cbf9f35eced72d9a862ad6e5d6edf4fd582d7f1a56ff5034`
- Compatibility: stable IDs retained; behavior and acceptance detail are intentionally breaking draft corrections.

## Actor, goal, and trigger

- Actor: Builder operating the service with product owner, client reviewer, verifier, and capability adapters
- Role IDs: `role_builder`, `role_product_owner`, `role_client_reviewer`, `role_capability_adapter`, `role_independent_verifier`
- Goal: Contain and recover operational failures safely, maintain authority/capabilities, and feed verified learning into customer-flow improvements.
- Trigger: Monitoring, a user, adapter, validator, maintenance schedule, or improvement review reports an operational event.
- Current-flow source: `CJ-008`

## Preconditions

- Operational ownership, monitoring sources, support/escalation path, and approved runbooks are known.
- Production access is least-privilege and mutation requires an authorized runbook.
- Customer flows and current release/deployment lineage are traceable.

## Happy path

1. **Journey-008-S01:** Builder opens an event with severity, affected flows, evidence class, owner, and current impact. — `Feature-022`
1. **Journey-008-S02:** Adapter diagnostics classify capability as ready, degraded, unavailable, retryable, or blocked. — `Feature-023`
1. **Journey-008-S03:** Product owner selects authorized containment/recovery/communication based on consequence and runbook. — `Feature-022`
1. **Journey-008-S04:** Builder/adapter executes scoped recovery; verifier checks customer-flow health and evidence read-only. — `Feature-022`, `Feature-023`
1. **Journey-008-S05:** Team records resolution, maintenance follow-up, and evidence-backed improvement with impact-scoped lifecycle re-entry. — `Feature-024`

## Alternate, error, and degraded paths

### Journey-008-ALT-01: Credentials are missing, privilege is excessive, or production mutation is not authorized.

1. **Journey-008-A01-S01:** Adapter refuses the action and records sanitized permission diagnostics. — `Feature-023`
1. **Journey-008-A01-S02:** Authorized owner provisions least privilege or selects a non-mutating containment path. — `Feature-022`, `Feature-023`

### Journey-008-ALT-02: Optional capability is unavailable but policy permits an equivalent fallback.

1. **Journey-008-A02-S01:** System marks degraded state and names exactly which evidence/action is unavailable. — `Feature-023`
1. **Journey-008-A02-S02:** Builder uses the approved equivalent fallback; unavailable online verification remains unclaimed. — `Feature-023`

### Journey-008-ALT-03: Recovery fails, impact expands, or security/privacy compromise is suspected.

1. **Journey-008-A03-S01:** Unsafe retries and normal mutations stop; security/incident escalation preserves evidence. — `Feature-022`
1. **Journey-008-A03-S02:** Product owner coordinates accurate communication and rollback/containment until verifier confirms return-to-service criteria. — `Feature-022`

## Validation rules

- Every event maps to affected customer flows, current release, owner, severity, and evidence class.
- Adapter retries are bounded/idempotent and never rewrite failed checks as passed.
- Improvement closure includes measured outcome and residual monitoring trigger.

## Permissions

- role_builder diagnoses and runs approved recovery/maintenance.
- role_product_owner authorizes material risk, communication, rollback, and return-to-service.
- role_client_reviewer receives/submits scoped information only.
- role_capability_adapter is least-privilege; role_independent_verifier is read-only.

## Recovery outcomes

- Permission failure stops mutation.
- Optional outage uses only policy-approved fallback.
- Failed recovery escalates and remains open until customer-flow health is reverified.

## Meaningful states

- `healthy`
- `degraded`
- `investigating`
- `contained`
- `recovering`
- `blocked_permission`
- `resolved`
- `improvement_open`

## Acceptance criteria

- Journey-008-AC-01 — Given the listed preconditions, when the happy path executes, then every actor action completes in order with step-to-feature evidence and no unauthorized role mutation.
- Journey-008-AC-02 — Given each listed alternate condition, when it occurs, then the unique blocked/degraded/failure state and recovery outcome are observable without claiming success.
- Journey-008-AC-03 — Given owner review, when the journey is presented, then consequence, tradeoff, cost, example, role permissions, and applicable authority are understandable in English.

## Directly applicable authority

- [std-laravel-deployment: Laravel deployment and process lifecycle](https://laravel.com/docs/13.x/deployment) — Use Laravel optimize and health facilities where applicable, reload long-running Laravel services after release, and obtain exact build, release, rollback, and process commands from the detected hosting platform's first-party docs.
- [std-owasp-samm: Risk-driven lifecycle security](https://owaspsamm.org/about/) — Select and scale security activities from project risk and target maturity across the complete lifecycle. SAMM is technology- and process-agnostic; do not turn it into one universal phase sequence or require maximum maturity everywhere.
- [std-crosscutting-lifecycle: Concurrent lifecycle accessibility, security, and privacy](docs/delivery/research/standards-snapshot.yaml) — Treat Delivery OS phases as evidence and decision checkpoints, not a universal claim about work sequence. Apply complete applicable WCAG 2.2 A+AA accessibility, risk-driven OWASP security, and data minimization/classification/redaction/access/retention/deletion throughout discovery, design, implementation, verification, release, operation, and improvement; activities may be concurrent and iterative.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.
- [std-authority-precedence: Universal, toolkit-global, and project-specific authority selection](docs/delivery/research/standards-snapshot.yaml) — Use W3C, WHATWG, IETF, WCAG 2.2, and OWASP as universal web authorities; PHP, Composer, evidence privacy, traceability, and production safety as toolkit-global authorities; and exact Laravel/package/frontend/hosting/integration/brand/jurisdiction/client sources as project-specific authorities. GOV.UK is never universal and may be selected only when project context makes it applicable. Applicable public standards take precedence for their scope, then detected first-party project/platform docs, then a transparently labeled engineering decision.
- [std-engineering-decision-fallback: Transparent decisions where official sources are silent](docs/delivery/research/standards-snapshot.yaml) — Record context, alternatives, rationale, risk, validation, approver, and refresh/expiry trigger. Label the result as an engineering decision, not an official requirement, and revisit it when evidence changes.
- [std-source-verification-evidence: Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml) — Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [std-w3c-accessibility-lifecycle: Iterative accessibility practice](https://www.w3.org/WAI/planning/involving-users/) — Address accessibility from planning onward, involve people with disabilities where proportionate and feasible, test iteratively, and monitor after change. These activities may overlap and do not imply a mandatory sequential lifecycle.
- [std-authority-separation: Business and technical authority boundaries](docs/delivery/research/standards-snapshot.yaml) — Business owners authorize outcomes, business rules, constraints, risk acceptance, and approvals. Applicable standards and detected first-party project/platform docs authorize technical behavior. Record conflicts and engineering decisions; never silently substitute one authority for another.

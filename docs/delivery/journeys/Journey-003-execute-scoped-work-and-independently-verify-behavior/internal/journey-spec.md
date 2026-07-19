# Journey-003: Execute scoped work and independently verify behavior

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.3`
- Revision: 3
- Status: supersedes `3.0.0-draft.2`
- Previous artifact hash: `sha256:24816d1f61f7abf4a006beef16671ca74070fac96bbb65925ec97521b3c61692`
- Compatibility: stable IDs retained; behavior and acceptance detail are intentionally breaking draft corrections.

## Actor, goal, and trigger

- Actor: Specialist working under a bounded contract and a separate read-only verifier
- Role IDs: `role_builder`, `role_independent_verifier`
- Goal: Produce the delegated phase outcome and reconcile every claim against current behavior evidence.
- Trigger: The router returns a confirmed work contract with no blocking dependency.
- Current-flow source: `CJ-003`

## Preconditions

- Delegation includes contract version/hash, allowed paths/mutations, expected artifacts, criteria, and evidence roles.
- Specialist capability matches the work and required inputs are current.
- role_independent_verifier is separate from the specialist execution role.

## Happy path

1. **Journey-003-S01:** Parent delegates the signed scope and specialist validates inputs before mutation. — `Feature-007`
1. **Journey-003-S02:** Specialist executes only allowed work and captures mapped evidence for each meaningful state. — `Feature-007`, `Feature-008`
1. **Journey-003-S03:** Specialist returns changed paths, commands, criteria results, evidence IDs, and blockers without approval claims. — `Feature-007`
1. **Journey-003-S04:** Independent verifier recomputes hashes, reruns checks, and classifies every claim. — `Feature-009`
1. **Journey-003-S05:** Parent receives confirmed/contradicted/blocked results and either accepts remediation work or prepares owner review. — `Feature-009`

## Alternate, error, and degraded paths

### Journey-003-ALT-01: Required input is missing or specialist encounters out-of-scope work.

1. **Journey-003-A01-S01:** Specialist stops before unauthorized mutation and returns the exact blocker. — `Feature-007`
1. **Journey-003-A01-S02:** Router repairs scope/input or issues a new contract version before retry. — `Feature-007`

### Journey-003-ALT-02: Verifier contradicts a claim or evidence is stale/incomplete.

1. **Journey-003-A02-S01:** Verifier records the failed claim, method, current hash, and missing behavior evidence. — `Feature-009`
1. **Journey-003-A02-S02:** Builder remediates; verifier reruns the exact check while prior finding remains auditable. — `Feature-008`, `Feature-009`

### Journey-003-ALT-03: Specialist, asynchronous test, or external evidence capture times out.

1. **Journey-003-A03-S01:** Parent records pending/failed status without claiming completion and preserves safe diagnostics. — `Feature-007`, `Feature-008`
1. **Journey-003-A03-S02:** Work resumes from canonical artifacts or is re-delegated with an explicit capability timeout. — `Feature-007`

## Validation rules

- All mutations fall within declared paths and permitted action types.
- Each completion claim maps to current criterion evidence and a verifier result.
- Sensitive evidence retains classification and is not duplicated into summaries.

## Permissions

- Specialist mutates only delegated scope.
- role_independent_verifier is read-only and cannot approve.
- role_product_owner decides approval only after verifier handoff.

## Recovery outcomes

- Missing input stops before mutation.
- Contradicted claims return to remediation with prior history.
- Timeout resumes from canonical state without duplicate evidence claims.

## Meaningful states

- `delegated`
- `executing`
- `evidence_pending`
- `verification_pending`
- `contradicted`
- `blocked`
- `verified`

## Acceptance criteria

- Journey-003-AC-01 — Given the listed preconditions, when the happy path executes, then every actor action completes in order with step-to-feature evidence and no unauthorized role mutation.
- Journey-003-AC-02 — Given each listed alternate condition, when it occurs, then the unique blocked/degraded/failure state and recovery outcome are observable without claiming success.
- Journey-003-AC-03 — Given owner review, when the journey is presented, then consequence, tradeoff, cost, example, role permissions, and applicable authority are understandable in English.

## Directly applicable authority

- [std-iso-12207-2026-public-scope: Flexible software lifecycle process application](https://www.iso.org/standard/90219.html) — Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.
- [std-authority-separation: Business and technical authority boundaries](docs/delivery/research/standards-snapshot.yaml) — Business owners authorize outcomes, business rules, constraints, risk acceptance, and approvals. Applicable standards and detected first-party project/platform docs authorize technical behavior. Record conflicts and engineering decisions; never silently substitute one authority for another.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.
- [std-laravel-testing: Layered Laravel testing](https://laravel.com/docs/13.x/testing) — Map each acceptance criterion to the least broad reliable test layer, while retaining HTTP, database, console, integration, and browser coverage where behavior crosses those boundaries.
- [std-laravel-http-tests: Laravel HTTP behavior tests](https://laravel.com/docs/13.x/http-tests) — Verify request validation, authorization, sessions, redirects, responses, and JSON contracts through Laravel HTTP tests when those boundaries are involved.
- [std-laravel-browser-tests: Browser-visible Laravel behavior](https://laravel.com/docs/13.x/dusk) — Exercise critical browser-visible states with the project's detected browser stack. Do not use RefreshDatabase transactions across browser HTTP requests; choose migration or truncation isolation.
- [std-wcag-22-aa: Complete WCAG 2.2 Level AA conformance floor](https://www.w3.org/TR/WCAG22/) — Treat WCAG 2.2 Level AA as the universal floor for web projects. A six-item subset is only a smoke check and cannot support a conformance claim; evaluate every applicable A and AA criterion and add stricter jurisdictional duties when detected.
- [std-source-verification-evidence: Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml) — Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.

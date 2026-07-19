# Journey-002: Route the next customer-flow decision

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.3`
- Revision: 3
- Status: supersedes `3.0.0-draft.2`
- Previous artifact hash: `sha256:4539549e611d223359cb7618b19c35fd221cbc57d3cd99ed1c6743ab56f50cb2`
- Compatibility: stable IDs retained; behavior and acceptance detail are intentionally breaking draft corrections.

## Actor, goal, and trigger

- Actor: Builder invoking the router with product-owner answers
- Role IDs: `role_builder`, `role_product_owner`
- Goal: Return one deterministic action and block only the customer-flow scope that lacks authority or evidence.
- Trigger: The builder invokes next/brief for a new, changed, in-progress, or newly unblocked scope.
- Current-flow source: `CJ-002`

## Preconditions

- Canonical progress, registry, product contract, and current phase contract are readable.
- Project detection and contract compatibility are current.
- The invoking role is role_builder and any pending question has a declared competent role.

## Happy path

1. **Journey-002-S01:** Router validates contract versions, hashes, registry links, current phase, and affected customer-flow IDs. — `Feature-004`, `Feature-005`
1. **Journey-002-S02:** Router evaluates dependencies, risk, invalidations, evidence, and adapter capability for only that scope. — `Feature-005`
1. **Journey-002-S03:** If a decision is needed, it asks the smallest applicable question with consequence and competent role. — `Feature-006`
1. **Journey-002-S04:** Product owner confirms or disputes the answer through the CLI; history and impact are recorded. — `Feature-006`
1. **Journey-002-S05:** Router recomputes and returns one action ID, rationale, delegated contract hash, blockers, and recovery path. — `Feature-005`

## Alternate, error, and degraded paths

### Journey-002-ALT-01: A required answer is unknown, disputed, or assigned to the wrong role.

1. **Journey-002-A01-S01:** Router classifies the unknown and names the exact dependent decision and flow. — `Feature-006`
1. **Journey-002-A01-S02:** Only affected scope remains blocked while research or competent-role confirmation proceeds. — `Feature-005`, `Feature-006`

### Journey-002-ALT-02: Progress, brief, and next calculations disagree or a hash/version is stale.

1. **Journey-002-A02-S01:** Router delegates no work and reports the conflicting inputs. — `Feature-005`
1. **Journey-002-A02-S02:** Builder runs deterministic validation/repair, then reroutes from canonical state. — `Feature-004`, `Feature-005`

### Journey-002-ALT-03: No work is applicable to the current scope.

1. **Journey-002-A03-S01:** Router returns no_action with evidence of satisfied or not-applicable dependencies. — `Feature-005`
1. **Journey-002-A03-S02:** It does not invent a downstream task or ask irrelevant later-phase questions. — `Feature-006`

## Validation rules

- Identical versioned inputs produce identical action, blocker, and rationale output.
- Every asked question maps to an affected decision, flow, phase, and competent role.
- No global interview status overrides phase-scoped dependency evaluation.

## Permissions

- role_builder invokes routing and executes the returned action.
- role_product_owner confirms business decisions and risk.
- Agents and adapters cannot answer owner questions or mark approvals.

## Recovery outcomes

- Unknown/disputed answers remain visible and scoped.
- Consistency conflict blocks delegation until repair.
- Optional adapter outage degrades only adapter-dependent work.

## Meaningful states

- `evaluating`
- `decision_required`
- `research_pending`
- `blocked_conflict`
- `degraded_adapter`
- `ready`
- `no_action`

## Acceptance criteria

- Journey-002-AC-01 — Given the listed preconditions, when the happy path executes, then every actor action completes in order with step-to-feature evidence and no unauthorized role mutation.
- Journey-002-AC-02 — Given each listed alternate condition, when it occurs, then the unique blocked/degraded/failure state and recovery outcome are observable without claiming success.
- Journey-002-AC-03 — Given owner review, when the journey is presented, then consequence, tradeoff, cost, example, role permissions, and applicable authority are understandable in English.

## Directly applicable authority

- [std-authority-separation: Business and technical authority boundaries](docs/delivery/research/standards-snapshot.yaml) — Business owners authorize outcomes, business rules, constraints, risk acceptance, and approvals. Applicable standards and detected first-party project/platform docs authorize technical behavior. Record conflicts and engineering decisions; never silently substitute one authority for another.
- [std-iso-12207-2026-public-scope: Flexible software lifecycle process application](https://www.iso.org/standard/90219.html) — Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.
- [std-versioned-snapshot-drift: Versioned authority snapshots and drift handling](docs/delivery/research/standards-snapshot.yaml) — Run drift checks before implementation planning and client handoff across composer.json, composer.lock, PHP runtimes/extensions, frontend manifests/lockfiles, CI/hosting configuration, official-source versions/retrieval dates, jurisdictions, and client constraints. Retain unchanged snapshots with check evidence, refresh non-material changes with a recorded diff, invalidate affected downstream artifacts on material change, and block touched scope when authority is stale or unavailable.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.
- [std-engineering-decision-fallback: Transparent decisions where official sources are silent](docs/delivery/research/standards-snapshot.yaml) — Record context, alternatives, rationale, risk, validation, approver, and refresh/expiry trigger. Label the result as an engineering decision, not an official requirement, and revisit it when evidence changes.
- [std-owasp-samm: Risk-driven lifecycle security](https://owaspsamm.org/about/) — Select and scale security activities from project risk and target maturity across the complete lifecycle. SAMM is technology- and process-agnostic; do not turn it into one universal phase sequence or require maximum maturity everywhere.

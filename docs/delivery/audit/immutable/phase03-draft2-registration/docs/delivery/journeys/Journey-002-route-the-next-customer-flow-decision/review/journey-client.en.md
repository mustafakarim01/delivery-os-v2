# Decision brief: Route the next customer-flow decision

> Audience: review

**Decision requested:** confirm that this operational journey is ready for workplace validation, request changes, or request more evidence. This is not approval.

## Operational outcome

Return one deterministic action and block only the customer-flow scope that lacks authority or evidence.

## What happens

1. Router validates contract versions, hashes, registry links, current phase, and affected customer-flow IDs.
1. Router evaluates dependencies, risk, invalidations, evidence, and adapter capability for only that scope.
1. If a decision is needed, it asks the smallest applicable question with consequence and competent role.
1. Product owner confirms or disputes the answer through the CLI; history and impact are recorded.
1. Router recomputes and returns one action ID, rationale, delegated contract hash, blockers, and recovery path.

## Decisions and consequences

### Canonical product and phase contract schemas

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** One behavioral source replaces manually synchronized phase descriptions.
- **Tradeoff:** Contract changes require schema migration and regeneration discipline before downstream copies update.
- **Cost/effort:** Maintainer effort to model semantics and migration compatibility explicitly.
- **Example:** Changing a required evidence role updates the phase guide, router brief, validator, and fixture from one contract revision.
- **Authority:** [`std-authority-separation` — Business and technical authority boundaries](docs/delivery/research/standards-snapshot.yaml), [`std-iso-12207-2026-public-scope` — Flexible software lifecycle process application](https://www.iso.org/standard/90219.html), [`std-versioned-snapshot-drift` — Versioned authority snapshots and drift handling](docs/delivery/research/standards-snapshot.yaml), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml).

### Router decision engine

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** Status, brief, and next-action outputs cannot send the builder in conflicting directions.
- **Tradeoff:** The router refuses to guess when a dependency or authority decision is unresolved.
- **Cost/effort:** Up-front contract modeling and deterministic evaluation fixtures for every route class.
- **Example:** A missing hosting credential blocks deployment evidence only; it does not block documentation work for an unrelated customer flow.
- **Authority:** [`std-authority-separation` — Business and technical authority boundaries](docs/delivery/research/standards-snapshot.yaml), [`std-engineering-decision-fallback` — Transparent decisions where official sources are silent](docs/delivery/research/standards-snapshot.yaml), [`std-iso-12207-2026-public-scope` — Flexible software lifecycle process application](https://www.iso.org/standard/90219.html), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml).

### Adaptive interviews and risk-classified unknowns

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** Later-phase unanswered questions no longer block unrelated current work.
- **Tradeoff:** Question dependencies and competent authorities must be modeled rather than managed as one global checklist.
- **Cost/effort:** Maintaining phase/flow dependency metadata and reviewing new unknown classes.
- **Example:** An unanswered optional review-provider folder question blocks only that provider review, not future-state contract drafting.
- **Authority:** [`std-engineering-decision-fallback` — Transparent decisions where official sources are silent](docs/delivery/research/standards-snapshot.yaml), [`std-authority-separation` — Business and technical authority boundaries](docs/delivery/research/standards-snapshot.yaml), [`std-owasp-samm` — Risk-driven lifecycle security](https://owaspsamm.org/about/), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml).

## Failure and recovery choices

- **If A required answer is unknown, disputed, or assigned to the wrong role.** Router classifies the unknown and names the exact dependent decision and flow. Only affected scope remains blocked while research or competent-role confirmation proceeds.
- **If Progress, brief, and next calculations disagree or a hash/version is stale.** Router delegates no work and reports the conflicting inputs. Builder runs deterministic validation/repair, then reroutes from canonical state.
- **If No work is applicable to the current scope.** Router returns no_action with evidence of satisfied or not-applicable dependencies. It does not invent a downstream task or ask irrelevant later-phase questions.

## Role boundary

- role_builder invokes routing and executes the returned action.
- role_product_owner confirms business decisions and risk.
- Agents and adapters cannot answer owner questions or mark approvals.

## Contract lineage

This is `3.0.0-draft.2`, revision 2, superseding `3.0.0-draft.1` at `sha256:846584ff59298d62ae415947691bcea714b1089ce200724edd7866f0e633a281`. Stable journey/feature IDs are retained; generic draft behavior is not.

# Draft.4 owner review package

> Audience: review

**Decision requested:** Review the corrected draft.4 contract; do not approve while INV-001, INV-002, and INV-003 remain unresolved.

## Boundaries

- Role and permission validation is a documentation cross-reference, not runtime behavior.
- Benchmark fixtures, command, algorithm, and schemas are specified; the executable runner is future implementation.
- npm and Cursor claims use the direct first-party authorities listed below.

## Journeys

### Journey-001 — Onboard or migrate a Laravel project
- **Decision requested:** confirm that this operational journey is ready for workplace validation, request changes, or request more evidence. This is not approval.
- **Consequence:** See the structured contract and acceptance criteria.
- **Tradeoff:** Baseline hashing and classification add onboarding time, but remove silent migration ambiguity.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** A 2.9 project with stale evidence is reported as migration input with stale hashes; it is not silently marked valid.
- **Authority IDs:** `std-iso-12207-2026-public-scope`, `std-versioned-snapshot-drift`, `std-evidence-privacy`, `std-project-authority-detection`, `std-laravel-release-support`, `std-php-support-lifecycle`, `std-composer-lock`, `std-composer-platform`, `std-frontend-lockfile`, `std-authority-precedence`, `std-wcag-22-aa`, `std-w3c-accessibility-lifecycle`

### Journey-002 — Route the next customer-flow decision
- **Decision requested:** confirm that this operational journey is ready for workplace validation, request changes, or request more evidence. This is not approval.
- **Consequence:** See the structured contract and acceptance criteria.
- **Tradeoff:** Contract changes require schema migration and regeneration discipline before downstream copies update.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** Changing a required evidence role updates the phase guide, router brief, validator, and fixture from one contract revision.
- **Authority IDs:** `std-authority-separation`, `std-iso-12207-2026-public-scope`, `std-versioned-snapshot-drift`, `std-evidence-privacy`, `std-engineering-decision-fallback`, `std-owasp-samm`

### Journey-003 — Execute scoped work and independently verify behavior
- **Decision requested:** confirm that this operational journey is ready for workplace validation, request changes, or request more evidence. This is not approval.
- **Consequence:** See the structured contract and acceptance criteria.
- **Tradeoff:** Delegation payloads are larger and must be regenerated when contract versions change.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** A future-state specialist may edit phase-03 docs but cannot change approval status or implementation code.
- **Authority IDs:** `std-iso-12207-2026-public-scope`, `std-authority-separation`, `std-evidence-privacy`, `std-laravel-testing`, `std-laravel-http-tests`, `std-laravel-browser-tests`, `std-wcag-22-aa`, `std-source-verification-evidence`

### Journey-004 — Enforce one quality and governance floor
- **Decision requested:** confirm that this operational journey is ready for workplace validation, request changes, or request more evidence. This is not approval.
- **Consequence:** See the structured contract and acceptance criteria.
- **Tradeoff:** The universal floor increases delivery effort but prevents hidden quality debt from being deferred to handoff.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** A form must pass full applicable WCAG 2.2 A/AA behavior, authorization tests, privacy handling, and failure recovery before its flow can pass.
- **Authority IDs:** `std-wcag-22-aa`, `std-owasp-samm`, `std-crosscutting-lifecycle`, `std-evidence-privacy`, `std-laravel-testing`, `std-composer-platform`, `std-frontend-lockfile`, `std-source-verification-evidence`, `std-versioned-snapshot-drift`, `std-iso-12207-2026-public-scope`

### Journey-005 — Generate and distribute unified toolkit behavior
- **Decision requested:** confirm that this operational journey is ready for workplace validation, request changes, or request more evidence. This is not approval.
- **Consequence:** See the structured contract and acceptance criteria.
- **Tradeoff:** Generated files become non-authoritative and direct edits are rejected.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** Adding a phase evidence role regenerates its guide, validator contract, specialist brief, and fixture in one run.
- **Authority IDs:** `std-iso-12207-2026-public-scope`, `std-authority-separation`, `std-source-verification-evidence`, `std-evidence-privacy`, `std-npm-package-json-version`, `std-cursor-plugin-distribution`, `std-npm-semantic-versioning`, `std-versioned-snapshot-drift`

### Journey-006 — Evaluate contracts with portable fixtures
- **Decision requested:** confirm that this operational journey is ready for workplace validation, request changes, or request more evidence. This is not approval.
- **Consequence:** See the structured contract and acceptance criteria.
- **Tradeoff:** Fixtures must model required project capabilities explicitly instead of borrowing the live repository.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** A Laravel fixture declares its version and database topology; it does not point at a developer’s local golden project.
- **Authority IDs:** `std-laravel-testing`, `std-laravel-database-tests`, `std-source-verification-evidence`, `std-evidence-privacy`, `std-laravel-http-tests`, `std-laravel-browser-tests`, `std-versioned-snapshot-drift`, `std-project-authority-detection`

### Journey-007 — Release, deploy, rollback, and migrate safely
- **Decision requested:** confirm that this operational journey is ready for workplace validation, request changes, or request more evidence. This is not approval.
- **Consequence:** See the structured contract and acceptance criteria.
- **Tradeoff:** A late packaging, evidence, or lineage defect stops publication even if code tests pass.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** A package with mismatched managed headers fails before publish despite passing unit tests.
- **Authority IDs:** `std-npm-package-json-version`, `std-npm-publish`, `std-npm-unpublish`, `std-cursor-plugin-distribution`, `std-source-verification-evidence`, `std-evidence-privacy`, `std-iso-12207-2026-public-scope`, `std-versioned-snapshot-drift`, `std-laravel-deployment`, `std-laravel-isolated-migrations`, `std-php-support-lifecycle`, `std-composer-platform`

### Journey-008 — Operate, recover, maintain, and improve delivery
- **Decision requested:** confirm that this operational journey is ready for workplace validation, request changes, or request more evidence. This is not approval.
- **Consequence:** See the structured contract and acceptance criteria.
- **Tradeoff:** Owners must define support and recovery responsibilities before launch.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** A queue backlog incident is contained, workers are safely restarted under runbook, customer-flow health is reverified, and follow-up becomes an improvement record.
- **Authority IDs:** `std-laravel-deployment`, `std-owasp-samm`, `std-crosscutting-lifecycle`, `std-evidence-privacy`, `std-authority-precedence`, `std-engineering-decision-fallback`, `std-source-verification-evidence`, `std-w3c-accessibility-lifecycle`, `std-authority-separation`

## Features

### Feature-001 — Versioned 2.x baseline and migration input
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** Migration can explain exactly what will be retained, transformed, archived, or rejected before any write occurs.
- **Tradeoff:** Baseline hashing and classification add onboarding time, but remove silent migration ambiguity.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** A 2.9 project with stale evidence is reported as migration input with stale hashes; it is not silently marked valid.
- **Actor roles:** `role_builder`, `role_product_owner`, `role_client_reviewer`, `role_capability_adapter`
- **Benchmark:** `BF-001`
- **Authority:** [`std-iso-12207-2026-public-scope`](https://www.iso.org/standard/90219.html), [`std-versioned-snapshot-drift`](docs/delivery/research/standards-snapshot.yaml), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml)

### Feature-002 — Adaptive Laravel and runtime detection
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** The project receives authorities and gates matching what is installed rather than a guessed Laravel stack.
- **Tradeoff:** Projects with missing lockfiles or unsupported versions stop earlier instead of proceeding with optimistic defaults.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** Laravel 12 in security-only support produces an explicit upgrade-or-risk decision; Laravel 10 cannot proceed as supported.
- **Actor roles:** `role_builder`, `role_product_owner`, `role_client_reviewer`, `role_capability_adapter`
- **Benchmark:** `BF-002`
- **Authority:** [`std-project-authority-detection`](docs/delivery/research/standards-snapshot.yaml), [`std-laravel-release-support`](https://laravel.com/docs/13.x/releases), [`std-php-support-lifecycle`](https://www.php.net/supported-versions.php), [`std-composer-lock`](https://getcomposer.org/doc/01-basic-usage.md), [`std-composer-platform`](https://getcomposer.org/doc/articles/composer-platform-dependencies.md), [`std-frontend-lockfile`](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml)

### Feature-003 — Localized owner context and jurisdiction discovery
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** Owner decisions are understandable and applicable legal/client authorities can be researched instead of assumed.
- **Tradeoff:** The owner must answer context questions before downstream design or implementation can rely on defaults.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** A UK client with a supplied brand guide activates UK and brand research; a Danish-only default is not imposed.
- **Actor roles:** `role_product_owner`, `role_builder`, `role_client_reviewer`
- **Benchmark:** `BF-003`
- **Authority:** [`std-authority-precedence`](docs/delivery/research/standards-snapshot.yaml), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml), [`std-wcag-22-aa`](https://www.w3.org/TR/WCAG22/), [`std-w3c-accessibility-lifecycle`](https://www.w3.org/WAI/planning/involving-users/)

### Feature-004 — Canonical product and phase contract schemas
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** One behavioral source replaces manually synchronized phase descriptions.
- **Tradeoff:** Contract changes require schema migration and regeneration discipline before downstream copies update.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** Changing a required evidence role updates the phase guide, router brief, validator, and fixture from one contract revision.
- **Actor roles:** `role_toolkit_maintainer`, `role_independent_verifier`, `role_product_owner`
- **Benchmark:** `BF-004`
- **Authority:** [`std-authority-separation`](docs/delivery/research/standards-snapshot.yaml), [`std-iso-12207-2026-public-scope`](https://www.iso.org/standard/90219.html), [`std-versioned-snapshot-drift`](docs/delivery/research/standards-snapshot.yaml), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml)

### Feature-005 — Router decision engine
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** Status, brief, and next-action outputs cannot send the builder in conflicting directions.
- **Tradeoff:** The router refuses to guess when a dependency or authority decision is unresolved.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** A missing hosting credential blocks deployment evidence only; it does not block documentation work for an unrelated customer flow.
- **Actor roles:** `role_builder`, `role_product_owner`
- **Benchmark:** `BF-005`
- **Authority:** [`std-authority-separation`](docs/delivery/research/standards-snapshot.yaml), [`std-engineering-decision-fallback`](docs/delivery/research/standards-snapshot.yaml), [`std-iso-12207-2026-public-scope`](https://www.iso.org/standard/90219.html), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml)

### Feature-006 — Adaptive interviews and risk-classified unknowns
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** Later-phase unanswered questions no longer block unrelated current work.
- **Tradeoff:** Question dependencies and competent authorities must be modeled rather than managed as one global checklist.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** An unanswered optional review-provider folder question blocks only that provider review, not future-state contract drafting.
- **Actor roles:** `role_product_owner`, `role_builder`, `role_client_reviewer`, `role_capability_adapter`
- **Benchmark:** `BF-006`
- **Authority:** [`std-engineering-decision-fallback`](docs/delivery/research/standards-snapshot.yaml), [`std-authority-separation`](docs/delivery/research/standards-snapshot.yaml), [`std-owasp-samm`](https://owaspsamm.org/about/), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml)

### Feature-007 — Specialist execution contracts
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** Specialists cannot silently widen work or treat their own output as approval.
- **Tradeoff:** Delegation payloads are larger and must be regenerated when contract versions change.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** A future-state specialist may edit phase-03 docs but cannot change approval status or implementation code.
- **Actor roles:** `role_builder`, `role_independent_verifier`, `role_product_owner`
- **Benchmark:** `BF-007`
- **Authority:** [`std-iso-12207-2026-public-scope`](https://www.iso.org/standard/90219.html), [`std-authority-separation`](docs/delivery/research/standards-snapshot.yaml), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml)

### Feature-008 — Behavior-based state evidence
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** A file or screenshot existing is no longer enough to prove the product behaves correctly.
- **Tradeoff:** Evidence capture and retention increase test time and storage, especially for browser-visible states.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** A permission-denied screen is proven by an unauthorized-role browser test and accessible screenshot, not inferred from controller code.
- **Actor roles:** `role_builder`, `role_independent_verifier`, `role_product_owner`
- **Benchmark:** `BF-008`
- **Authority:** [`std-laravel-testing`](https://laravel.com/docs/13.x/testing), [`std-laravel-http-tests`](https://laravel.com/docs/13.x/http-tests), [`std-laravel-browser-tests`](https://laravel.com/docs/13.x/dusk), [`std-wcag-22-aa`](https://www.w3.org/TR/WCAG22/), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml)

### Feature-009 — Independent verification and claim reconciliation
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** Approval decisions receive an adversarial evidence check rather than the worker’s self-assessment.
- **Tradeoff:** A second pass adds elapsed time and can reopen work the specialist considered complete.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** The verifier rejects “all tests pass” when the full suite has one state-sensitive failure, while separately confirming focused phase tests.
- **Actor roles:** `role_independent_verifier`, `role_builder`, `role_product_owner`
- **Benchmark:** `BF-009`
- **Authority:** [`std-source-verification-evidence`](phases/02_research_and_standards/official-doc-manifest.yaml), [`std-authority-separation`](docs/delivery/research/standards-snapshot.yaml), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml)

### Feature-010 — Universal quality, accessibility, security, and evidence gates
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** Projects cannot claim quality from schema validity or a six-item accessibility smoke check.
- **Tradeoff:** The universal floor increases delivery effort but prevents hidden quality debt from being deferred to handoff.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** A form must pass full applicable WCAG 2.2 A/AA behavior, authorization tests, privacy handling, and failure recovery before its flow can pass.
- **Actor roles:** `role_automated_enforcement`, `role_builder`, `role_independent_verifier`, `role_product_owner`
- **Benchmark:** `BF-010`
- **Authority:** [`std-wcag-22-aa`](https://www.w3.org/TR/WCAG22/), [`std-owasp-samm`](https://owaspsamm.org/about/), [`std-crosscutting-lifecycle`](docs/delivery/research/standards-snapshot.yaml), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml), [`std-laravel-testing`](https://laravel.com/docs/13.x/testing)

### Feature-011 — Mandatory CI and fail-closed pre-commit enforcement
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** A governed repository cannot rely on optional developer memory for quality enforcement.
- **Tradeoff:** Commits and pull requests wait for checks; fast/slow partitioning is required to keep feedback usable.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** A local hook validates changed contracts quickly; CI repeats the authoritative full set and rejects a stale generated workflow.
- **Actor roles:** `role_builder`, `role_automated_enforcement`, `role_product_owner`
- **Benchmark:** `BF-011`
- **Authority:** [`std-laravel-testing`](https://laravel.com/docs/13.x/testing), [`std-composer-platform`](https://getcomposer.org/doc/articles/composer-platform-dependencies.md), [`std-frontend-lockfile`](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/), [`std-source-verification-evidence`](phases/02_research_and_standards/official-doc-manifest.yaml), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml)

### Feature-012 — Impact-scoped invalidation and deterministic safe repair
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** Teams avoid both false confidence and needless full-project resets.
- **Tradeoff:** Trace links and dependency rules must be complete enough to justify what remains valid.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** Changing one feature criterion invalidates its implementation/evidence, not unrelated journey approvals.
- **Actor roles:** `role_builder`, `role_independent_verifier`, `role_product_owner`
- **Benchmark:** `BF-012`
- **Authority:** [`std-versioned-snapshot-drift`](docs/delivery/research/standards-snapshot.yaml), [`std-source-verification-evidence`](phases/02_research_and_standards/official-doc-manifest.yaml), [`std-iso-12207-2026-public-scope`](https://www.iso.org/standard/90219.html), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml)

### Feature-013 — Canonical generator unification
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** Behavior changes once instead of drifting across manually maintained trees.
- **Tradeoff:** Generated files become non-authoritative and direct edits are rejected.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** Adding a phase evidence role regenerates its guide, validator contract, specialist brief, and fixture in one run.
- **Actor roles:** `role_toolkit_maintainer`, `role_builder`, `role_independent_verifier`
- **Benchmark:** `BF-013`
- **Authority:** [`std-iso-12207-2026-public-scope`](https://www.iso.org/standard/90219.html), [`std-authority-separation`](docs/delivery/research/standards-snapshot.yaml), [`std-source-verification-evidence`](phases/02_research_and_standards/official-doc-manifest.yaml), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml)

### Feature-014 — Distribution consolidation and managed asset boundaries
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** Installed copies can be traced to one source and obsolete duplicate trees can be removed safely.
- **Tradeoff:** Legacy layouts require explicit migration rather than remaining indefinitely writable.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** A managed skill with local edits is reported as a conflict; synchronization does not overwrite it silently.
- **Actor roles:** `role_toolkit_maintainer`, `role_builder`, `role_capability_adapter`, `role_client_reviewer`
- **Benchmark:** `BF-014`
- **Authority:** [`std-npm-package-json-version`](https://docs.npmjs.com/cli/v11/configuring-npm/package-json), [`std-cursor-plugin-distribution`](https://cursor.com/docs/reference/plugins), [`std-source-verification-evidence`](phases/02_research_and_standards/official-doc-manifest.yaml), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml)

### Feature-015 — Central version and managed-header authority
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** Version drift becomes a release-blocking fact instead of a manual search exercise.
- **Tradeoff:** Every generated consumer must declare compatibility and reject unsupported majors.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** A draft contract revision carries its previous hash while package 2.x remains migration input, preventing false compatibility claims.
- **Actor roles:** `role_toolkit_maintainer`, `role_independent_verifier`, `role_product_owner`
- **Benchmark:** `BF-015`
- **Authority:** [`std-npm-package-json-version`](https://docs.npmjs.com/cli/v11/configuring-npm/package-json), [`std-npm-semantic-versioning`](https://docs.npmjs.com/about-semantic-versioning), [`std-cursor-plugin-distribution`](https://cursor.com/docs/reference/plugins), [`std-versioned-snapshot-drift`](docs/delivery/research/standards-snapshot.yaml), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml)

### Feature-016 — Portable isolated evaluation fixtures
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** Regression results can be reproduced in CI and by another maintainer.
- **Tradeoff:** Fixtures must model required project capabilities explicitly instead of borrowing the live repository.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** A Laravel fixture declares its version and database topology; it does not point at a developer’s local golden project.
- **Actor roles:** `role_toolkit_maintainer`, `role_automated_enforcement`, `role_independent_verifier`
- **Benchmark:** `BF-016`
- **Authority:** [`std-laravel-testing`](https://laravel.com/docs/13.x/testing), [`std-laravel-database-tests`](https://laravel.com/docs/13.x/database-testing), [`std-source-verification-evidence`](phases/02_research_and_standards/official-doc-manifest.yaml), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml)

### Feature-017 — Contract, router, generator, and migration regression suite
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** A changed fixture expectation becomes an explicit reviewed contract decision.
- **Tradeoff:** The suite is broader and slower than unit-only testing, so layers and timeouts must be managed.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** Migration dry-run idempotency is tested in an isolated 2.x fixture, while a browser journey uses the detected browser stack only where UI exists.
- **Actor roles:** `role_toolkit_maintainer`, `role_independent_verifier`, `role_automated_enforcement`
- **Benchmark:** `BF-017`
- **Authority:** [`std-laravel-testing`](https://laravel.com/docs/13.x/testing), [`std-laravel-http-tests`](https://laravel.com/docs/13.x/http-tests), [`std-laravel-browser-tests`](https://laravel.com/docs/13.x/dusk), [`std-source-verification-evidence`](phases/02_research_and_standards/official-doc-manifest.yaml), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml)

### Feature-018 — Authority and source drift verification
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** Implementation and handoff cannot rely on old framework, provider, jurisdiction, or client authority unnoticed.
- **Tradeoff:** Drift checks may reopen accepted work when authoritative inputs materially change.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** A composer.lock patch refreshes exact packages; a Laravel support-policy change can block release planning for affected projects.
- **Actor roles:** `role_builder`, `role_independent_verifier`, `role_product_owner`
- **Benchmark:** `BF-018`
- **Authority:** [`std-versioned-snapshot-drift`](docs/delivery/research/standards-snapshot.yaml), [`std-project-authority-detection`](docs/delivery/research/standards-snapshot.yaml), [`std-source-verification-evidence`](phases/02_research_and_standards/official-doc-manifest.yaml), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml)

### Feature-019 — Release readiness and distribution gate
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** Published versions have reproducible contents and an explicit decision trail.
- **Tradeoff:** A late packaging, evidence, or lineage defect stops publication even if code tests pass.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** A package with mismatched managed headers fails before publish despite passing unit tests.
- **Actor roles:** `role_toolkit_maintainer`, `role_product_owner`, `role_independent_verifier`, `role_automated_enforcement`
- **Benchmark:** `BF-019`
- **Authority:** [`std-npm-package-json-version`](https://docs.npmjs.com/cli/v11/configuring-npm/package-json), [`std-npm-publish`](https://docs.npmjs.com/cli/v11/commands/npm-publish), [`std-npm-unpublish`](https://docs.npmjs.com/cli/v11/commands/npm-unpublish), [`std-cursor-plugin-distribution`](https://cursor.com/docs/reference/plugins), [`std-source-verification-evidence`](phases/02_research_and_standards/official-doc-manifest.yaml), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml)

### Feature-020 — New-major migration tooling
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** A project can see incompatibilities and manual actions before committing to migration.
- **Tradeoff:** Some 2.x behavior is deliberately archived rather than emulated, requiring owner decisions.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** Duplicate legacy skills are archived as migration evidence while one generated source becomes authoritative.
- **Actor roles:** `role_builder`, `role_product_owner`, `role_client_reviewer`, `role_capability_adapter`
- **Benchmark:** `BF-020`
- **Authority:** [`std-iso-12207-2026-public-scope`](https://www.iso.org/standard/90219.html), [`std-versioned-snapshot-drift`](docs/delivery/research/standards-snapshot.yaml), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml)

### Feature-021 — Deployment, rollback, and production-readonly gates
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** Release success is tied to safe deployment and tested recovery, not package publication alone.
- **Tradeoff:** Deployment cannot proceed until provider-specific commands, rollback criteria, and environment parity are known.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** A health-check regression after deploy triggers the pre-agreed rollback without a production data write from the smoke test.
- **Actor roles:** `role_builder`, `role_product_owner`, `role_independent_verifier`, `role_capability_adapter`
- **Benchmark:** `BF-021`
- **Authority:** [`std-laravel-deployment`](https://laravel.com/docs/13.x/deployment), [`std-laravel-isolated-migrations`](https://laravel.com/docs/13.x/migrations), [`std-php-support-lifecycle`](https://www.php.net/supported-versions.php), [`std-composer-platform`](https://getcomposer.org/doc/articles/composer-platform-dependencies.md), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml)

### Feature-022 — Operations, maintenance, incident, and recovery lifecycle
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** Operational failures enter a governed recovery path instead of ad hoc mutation.
- **Tradeoff:** Owners must define support and recovery responsibilities before launch.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** A queue backlog incident is contained, workers are safely restarted under runbook, customer-flow health is reverified, and follow-up becomes an improvement record.
- **Actor roles:** `role_builder`, `role_product_owner`, `role_capability_adapter`, `role_client_reviewer`
- **Benchmark:** `BF-022`
- **Authority:** [`std-laravel-deployment`](https://laravel.com/docs/13.x/deployment), [`std-owasp-samm`](https://owaspsamm.org/about/), [`std-crosscutting-lifecycle`](docs/delivery/research/standards-snapshot.yaml), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml)

### Feature-023 — Capability adapter contracts and degraded states
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** An adapter failure cannot masquerade as successful online verification.
- **Tradeoff:** Each enabled adapter must supply its own current first-party authority, contract tests, timeout, permissions, and recovery semantics.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** A review adapter timeout reports “unavailable”; repository evidence is used only if policy explicitly declares it equivalent.
- **Actor roles:** `role_capability_adapter`, `role_builder`, `role_product_owner`, `role_client_reviewer`
- **Benchmark:** `BF-023`
- **Authority:** [`std-authority-precedence`](docs/delivery/research/standards-snapshot.yaml), [`std-engineering-decision-fallback`](docs/delivery/research/standards-snapshot.yaml), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml), [`std-source-verification-evidence`](phases/02_research_and_standards/official-doc-manifest.yaml)

### Feature-024 — Audited improvement and lifecycle feedback
- **Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.
- **Consequence:** Post-release learning changes the right requirement/flow instead of becoming detached backlog notes.
- **Tradeoff:** Improvements must carry evidence and authority even when they appear small.
- **Cost:** See the structured contract and acceptance criteria.
- **Example:** Repeated timeout recovery becomes a resilience requirement for the affected adapter flow with evidence and acceptance criteria.
- **Actor roles:** `role_builder`, `role_client_reviewer`, `role_independent_verifier`, `role_product_owner`
- **Benchmark:** `BF-024`
- **Authority:** [`std-w3c-accessibility-lifecycle`](https://www.w3.org/WAI/planning/involving-users/), [`std-owasp-samm`](https://owaspsamm.org/about/), [`std-crosscutting-lifecycle`](docs/delivery/research/standards-snapshot.yaml), [`std-evidence-privacy`](docs/delivery/research/standards-snapshot.yaml), [`std-authority-separation`](docs/delivery/research/standards-snapshot.yaml)


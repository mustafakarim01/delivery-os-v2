# Research standards snapshot

Project-wide official and industry standards approved in phase 01. Each feature and journey cites the relevant subset.

**Project:** delivery-os-v2
**Generated:** 2026-07-15T11:46:12Z

## Laravel release compatibility and support risk

- **Standard ID:** std-laravel-release-support
- **Source:** [https://laravel.com/docs/13.x/releases](https://laravel.com/docs/13.x/releases)
- **Type:** Official documentation
- **Version scope:** Laravel 13.x current major; support table includes maintained earlier majors
- **Retrieved:** 2026-07-15
- **What we follow:** Detect the exact installed laravel/framework version from composer.lock. Laravel 13 released 2026-03-17 and requires PHP >=8.3; Laravel 12 receives security fixes until 2027-02-24. Block unsupported majors, and risk-gate security-only majors with an explicit upgrade decision.
- **Used by:** all_laravel_projects, onboarding, implementation_planning, handoff
- **Refresh when:** Before implementation and handoff; on Laravel release/support-table change or composer.lock drift

## PHP runtime support

- **Standard ID:** std-php-support-lifecycle
- **Source:** [https://www.php.net/supported-versions.php](https://www.php.net/supported-versions.php)
- **Type:** Official documentation
- **Version scope:** PHP project's live supported-version table
- **Retrieved:** 2026-07-15
- **What we follow:** Detect CLI, test, and hosting PHP versions. Classify each as active, security-only, or end-of-life; block end-of-life production targets and surface runtime parity differences.
- **Used by:** all_laravel_projects, testing, deployment, handoff
- **Refresh when:** Before implementation and handoff; on runtime, hosting, or PHP lifecycle change

## Exact PHP dependency detection

- **Standard ID:** std-composer-lock
- **Source:** [https://getcomposer.org/doc/01-basic-usage.md](https://getcomposer.org/doc/01-basic-usage.md)
- **Type:** Official documentation
- **Version scope:** Composer 2.x behavior documented by current official docs
- **Retrieved:** 2026-07-15
- **What we follow:** Treat composer.json as declared constraints and a valid composer.lock as exact installed dependency authority. Record the Composer runtime version separately.
- **Used by:** all_laravel_projects, stack_detection, reproducible_builds
- **Refresh when:** On composer.json, composer.lock, or Composer runtime drift

## PHP and extension platform requirements

- **Standard ID:** std-composer-platform
- **Source:** [https://getcomposer.org/doc/articles/composer-platform-dependencies.md](https://getcomposer.org/doc/articles/composer-platform-dependencies.md)
- **Type:** Official documentation
- **Version scope:** Composer platform packages and Composer 2.x platform checks
- **Retrieved:** 2026-07-15
- **What we follow:** Detect PHP and ext-*/lib-* requirements and run composer check-platform-reqs against deployment reality. Never infer hosting compatibility only from local dependency resolution or a configured fake platform.
- **Used by:** all_laravel_projects, continuous_integration, deployment
- **Refresh when:** On platform requirements, lockfile, PHP extensions, or hosting-image drift

## Exact frontend dependency detection

- **Standard ID:** std-frontend-lockfile
- **Source:** [https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/)
- **Type:** Official documentation
- **Version scope:** npm CLI v11 package-lock semantics; equivalent first-party source required for detected alternative managers
- **Retrieved:** 2026-07-15
- **What we follow:** Detect the frontend package manager from committed lockfiles and package metadata. Use the matching lockfile for exact versions; do not assume npm, Vite, Tailwind, Inertia, React, Vue, Svelte, Livewire, or a component library unless detected.
- **Used by:** all_laravel_projects, stack_detection, frontend_builds
- **Refresh when:** On package manifest, lockfile, package-manager, or build-tool drift

## Layered Laravel testing

- **Standard ID:** std-laravel-testing
- **Source:** [https://laravel.com/docs/13.x/testing](https://laravel.com/docs/13.x/testing)
- **Type:** Official documentation
- **Version scope:** Laravel 13.x; resolve matching docs for the detected supported major
- **Retrieved:** 2026-07-15
- **What we follow:** Map each acceptance criterion to the least broad reliable test layer, while retaining HTTP, database, console, integration, and browser coverage where behavior crosses those boundaries.
- **Used by:** all_future_journeys, all_future_features, implementation, verification
- **Refresh when:** On Laravel major or test-runner/package change

## Laravel HTTP behavior tests

- **Standard ID:** std-laravel-http-tests
- **Source:** [https://laravel.com/docs/13.x/http-tests](https://laravel.com/docs/13.x/http-tests)
- **Type:** Official documentation
- **Version scope:** Laravel 13.x HTTP testing APIs
- **Retrieved:** 2026-07-15
- **What we follow:** Verify request validation, authorization, sessions, redirects, responses, and JSON contracts through Laravel HTTP tests when those boundaries are involved.
- **Used by:** all_future_web_journeys, all_future_web_features
- **Refresh when:** On Laravel major or HTTP contract change

## Database test isolation

- **Standard ID:** std-laravel-database-tests
- **Source:** [https://laravel.com/docs/13.x/database-testing](https://laravel.com/docs/13.x/database-testing)
- **Type:** Official documentation
- **Version scope:** Laravel 13.x database testing
- **Retrieved:** 2026-07-15
- **What we follow:** Use RefreshDatabase where transactional isolation is valid; use migrations or truncation where the runtime boundary requires a full reset, and prevent fixture leakage between tests.
- **Used by:** data_features, integration_tests, browser_tests
- **Refresh when:** On Laravel major, database driver, test topology, or schema strategy change

## Browser-visible Laravel behavior

- **Standard ID:** std-laravel-browser-tests
- **Source:** [https://laravel.com/docs/13.x/dusk](https://laravel.com/docs/13.x/dusk)
- **Type:** Official documentation
- **Version scope:** Laravel Dusk 13.x guidance; use detected project's first-party browser test path
- **Retrieved:** 2026-07-15
- **What we follow:** Exercise critical browser-visible states with the project's detected browser stack. Do not use RefreshDatabase transactions across browser HTTP requests; choose migration or truncation isolation.
- **Used by:** all_future_browser_journeys, visual_verification, production_readiness
- **Refresh when:** On Laravel, browser runner, frontend architecture, or journey-state change

## Laravel deployment and process lifecycle

- **Standard ID:** std-laravel-deployment
- **Source:** [https://laravel.com/docs/13.x/deployment](https://laravel.com/docs/13.x/deployment)
- **Type:** Official documentation
- **Version scope:** Laravel 13.x deployment guidance plus detected hosting-platform docs
- **Retrieved:** 2026-07-15
- **What we follow:** Use Laravel optimize and health facilities where applicable, reload long-running Laravel services after release, and obtain exact build, release, rollback, and process commands from the detected hosting platform's first-party docs.
- **Used by:** deployment, operations, production_safety, handoff
- **Refresh when:** Before every release/handoff and on Laravel, hosting, process, or build-image change

## Multi-server migration concurrency

- **Standard ID:** std-laravel-isolated-migrations
- **Source:** [https://laravel.com/docs/13.x/migrations](https://laravel.com/docs/13.x/migrations)
- **Type:** Official documentation
- **Version scope:** Laravel 13.x migration isolation
- **Retrieved:** 2026-07-15
- **What we follow:** When deployment nodes can race, run migrations with isolation only after verifying the shared cache driver supports atomic locks; pair schema changes with an approved deployment and rollback strategy.
- **Used by:** database_changes, multi_server_deployment
- **Refresh when:** On migration, topology, cache-driver, or deployment-strategy change

## Queued work and transaction commits

- **Standard ID:** std-laravel-queues-after-commit
- **Source:** [https://laravel.com/docs/13.x/queues](https://laravel.com/docs/13.x/queues)
- **Type:** Official documentation
- **Version scope:** Laravel 13.x queue transaction behavior
- **Retrieved:** 2026-07-15
- **What we follow:** When queued work depends on records changed in an open transaction, use connection-level after_commit or explicit afterCommit behavior and test rollback/non-dispatch paths.
- **Used by:** queued_features, transactional_workflows, integrations
- **Refresh when:** On queue connection, transaction boundary, or Laravel major change

## HTML semantics and browser behavior

- **Standard ID:** std-whatwg-html
- **Source:** [https://html.spec.whatwg.org/multipage/](https://html.spec.whatwg.org/multipage/)
- **Type:** Industry standard
- **Version scope:** WHATWG HTML Living Standard snapshot retrieved 2026-07-15
- **Retrieved:** 2026-07-15
- **What we follow:** Use native HTML semantics and behavior before custom abstractions. Record retrieval date and re-check affected sections because the authority is continuously maintained.
- **Used by:** all_future_web_journeys, all_future_web_features
- **Refresh when:** Before implementation/handoff when affected HTML behavior changed or snapshot exceeds 90 days

## HTTP semantics

- **Standard ID:** std-ietf-rfc9110
- **Source:** [https://www.rfc-editor.org/rfc/rfc9110.html](https://www.rfc-editor.org/rfc/rfc9110.html)
- **Type:** Industry standard
- **Version scope:** RFC 9110 / STD 97, including current errata status
- **Retrieved:** 2026-07-15
- **What we follow:** Use RFC 9110 semantics for methods, status codes, representation metadata, caching meaning, and conditional behavior; framework convenience APIs do not override protocol semantics.
- **Used by:** all_http_features, api_features, integrations
- **Refresh when:** On HTTP contract change, relevant erratum, or superseding Internet Standard

## Complete WCAG 2.2 Level AA conformance floor

- **Standard ID:** std-wcag-22-aa
- **Source:** [https://www.w3.org/TR/WCAG22/](https://www.w3.org/TR/WCAG22/)
- **Type:** Industry standard
- **Version scope:** WCAG 2.2 W3C Recommendation, all applicable Level A and AA success criteria
- **Retrieved:** 2026-07-15
- **What we follow:** Treat WCAG 2.2 Level AA as the universal floor for web projects. A six-item subset is only a smoke check and cannot support a conformance claim; evaluate every applicable A and AA criterion and add stricter jurisdictional duties when detected.
- **Used by:** all_future_web_journeys, all_future_web_features, prototype_review, production_review
- **Refresh when:** At each design/implementation review; on W3C errata, successor recommendation, jurisdiction, or UI change

## Iterative accessibility practice

- **Standard ID:** std-w3c-accessibility-lifecycle
- **Source:** [https://www.w3.org/WAI/planning/involving-users/](https://www.w3.org/WAI/planning/involving-users/)
- **Type:** Industry standard
- **Version scope:** Current W3C WAI planning guidance
- **Retrieved:** 2026-07-15
- **What we follow:** Address accessibility from planning onward, involve people with disabilities where proportionate and feasible, test iteratively, and monitor after change. These activities may overlap and do not imply a mandatory sequential lifecycle.
- **Used by:** discovery, design, prototype, implementation, operations
- **Refresh when:** On lifecycle, user-research, accessibility guidance, or product-risk change

## Accessible interaction patterns

- **Standard ID:** std-wai-aria-apg
- **Source:** [https://www.w3.org/WAI/ARIA/apg/](https://www.w3.org/WAI/ARIA/apg/)
- **Type:** Industry standard
- **Version scope:** Current WAI-ARIA Authoring Practices Guide
- **Retrieved:** 2026-07-15
- **What we follow:** Prefer native HTML. When a custom widget is necessary, implement its documented roles, states, properties, focus behavior, and keyboard interaction, then verify with browsers and assistive technology.
- **Used by:** interactive_features, component_systems, accessibility_review
- **Refresh when:** On component, ARIA, browser, or assistive-technology behavior change

## Risk-driven lifecycle security

- **Standard ID:** std-owasp-samm
- **Source:** [https://owaspsamm.org/about/](https://owaspsamm.org/about/)
- **Type:** Industry standard
- **Version scope:** Current OWASP SAMM public model overview
- **Retrieved:** 2026-07-15
- **What we follow:** Select and scale security activities from project risk and target maturity across the complete lifecycle. SAMM is technology- and process-agnostic; do not turn it into one universal phase sequence or require maximum maturity everywhere.
- **Used by:** discovery, requirements, design, implementation, verification, operations
- **Refresh when:** On threat, data, integration, hosting, maturity target, or OWASP SAMM version change

## Flexible software lifecycle process application

- **Standard ID:** std-iso-12207-2026-public-scope
- **Source:** [https://www.iso.org/standard/90219.html](https://www.iso.org/standard/90219.html)
- **Type:** Industry standard
- **Version scope:** ISO/IEC/IEEE 12207:2026 public title, abstract, and scope only
- **Retrieved:** 2026-07-15
- **What we follow:** Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.
- **Used by:** delivery_os_product_model, all_delivery_phases
- **Refresh when:** On standard revision, public corrigendum, or lifecycle-contract redesign

## Project-specific visual authority

- **Standard ID:** std-design-authority-selection
- **Source:** [docs/delivery/research/design-standards-decision.yaml](docs/delivery/research/design-standards-decision.yaml)
- **Type:** internal policy
- **Version scope:** Confirmed answers Q-005 through Q-010
- **Retrieved:** 2026-07-15
- **What we follow:** Select visual authority from detected frontend/component docs, applicable web standards, confirmed user/context evidence, and an approved project design or client brand foundation. Figma is conditional; never impose GOV.UK or a fixed Delivery OS visual brand universally.
- **Used by:** all_future_ui_journeys, all_future_ui_features, prototype_review
- **Refresh when:** On brand, frontend, component library, Figma adapter, context, or approver change

## Portable design-token representation

- **Standard ID:** std-design-token-format
- **Source:** [https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/)
- **Type:** Industry standard
- **Version scope:** Design Tokens Community Group Final Report 2025.10
- **Retrieved:** 2026-07-15
- **What we follow:** When a project exchanges design tokens across tools, use the detected design system first and adopt the DTCG format where compatible; the format does not dictate the project's visual choices.
- **Used by:** design_foundations, component_systems, optional_figma_adapter
- **Refresh when:** On design-system, token-tooling, or DTCG report change

## Business and technical authority boundaries

- **Standard ID:** std-authority-separation
- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Type:** internal policy
- **Version scope:** New-major research contract input v1.0.0
- **Retrieved:** 2026-07-15
- **What we follow:** Business owners authorize outcomes, business rules, constraints, risk acceptance, and approvals. Applicable standards and detected first-party project/platform docs authorize technical behavior. Record conflicts and engineering decisions; never silently substitute one authority for another.
- **Used by:** all_future_journeys, all_future_features, approvals, implementation
- **Refresh when:** On requirement, authority, role, risk, jurisdiction, or platform change

## Privacy-safe delivery evidence

- **Standard ID:** std-evidence-privacy
- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Type:** internal policy
- **Version scope:** Delivery OS universal privacy policy; project law remains jurisdiction-specific
- **Retrieved:** 2026-07-15
- **What we follow:** Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.
- **Used by:** all_delivery_phases, evidence, external_review, production_verification
- **Refresh when:** On data, jurisdiction, client contract, evidence destination, retention, or access change

## Transparent decisions where official sources are silent

- **Standard ID:** std-engineering-decision-fallback
- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Type:** internal policy
- **Version scope:** New-major research contract input v1.0.0
- **Retrieved:** 2026-07-15
- **What we follow:** Record context, alternatives, rationale, risk, validation, approver, and refresh/expiry trigger. Label the result as an engineering decision, not an official requirement, and revisit it when evidence changes.
- **Used by:** all_future_journeys, all_future_features, architecture, operations
- **Refresh when:** When assumptions, official guidance, implementation evidence, or risk changes

## Exact project and platform authority detection

- **Standard ID:** std-project-authority-detection
- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Type:** internal policy
- **Version scope:** New-major Delivery OS authority contract v1.0.0
- **Retrieved:** 2026-07-15
- **What we follow:** For every Laravel project, detect the exact Laravel framework version from composer.lock; CLI, test, and hosting PHP versions; Composer runtime, constraints, and locked packages; frontend manager, manifests, lockfiles, architecture, build tool, first- and third-party packages; and CI/hosting platforms. Do not assume Blade, Livewire, Inertia, Vite, Tailwind, a JavaScript framework, component library, package, or provider merely because Laravel can use it. Block unsupported Laravel majors and unresolved runtime/platform mismatches; require an explicit risk and upgrade decision for security-only majors.
- **Used by:** project_onboarding, research, implementation_planning, handoff
- **Refresh when:** On any project manifest, lockfile, runtime, package, CI, hosting, or Laravel support-policy change

## Universal, toolkit-global, and project-specific authority selection

- **Standard ID:** std-authority-precedence
- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Type:** internal policy
- **Version scope:** New-major Delivery OS authority contract v1.0.0
- **Retrieved:** 2026-07-15
- **What we follow:** Use W3C, WHATWG, IETF, WCAG 2.2, and OWASP as universal web authorities; PHP, Composer, evidence privacy, traceability, and production safety as toolkit-global authorities; and exact Laravel/package/frontend/hosting/integration/brand/jurisdiction/client sources as project-specific authorities. GOV.UK is never universal and may be selected only when project context makes it applicable. Applicable public standards take precedence for their scope, then detected first-party project/platform docs, then a transparently labeled engineering decision.
- **Used by:** all_delivery_phases, all_future_journeys, all_future_features
- **Refresh when:** On authority, project scope, jurisdiction, client contract, package, platform, or standard change

## Concurrent lifecycle accessibility, security, and privacy

- **Standard ID:** std-crosscutting-lifecycle
- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Type:** internal policy
- **Version scope:** New-major Delivery OS lifecycle policy v1.0.0
- **Retrieved:** 2026-07-15
- **What we follow:** Treat Delivery OS phases as evidence and decision checkpoints, not a universal claim about work sequence. Apply complete applicable WCAG 2.2 A+AA accessibility, risk-driven OWASP security, and data minimization/classification/redaction/access/retention/deletion throughout discovery, design, implementation, verification, release, operation, and improvement; activities may be concurrent and iterative.
- **Used by:** discovery, design, implementation, verification, release, operations
- **Refresh when:** On lifecycle, accessibility, threat, data, jurisdiction, evidence, release, or operations change

## Versioned authority snapshots and drift handling

- **Standard ID:** std-versioned-snapshot-drift
- **Source:** [docs/delivery/research/standards-snapshot.yaml](docs/delivery/research/standards-snapshot.yaml)
- **Type:** internal policy
- **Version scope:** Phase-02 standards snapshot v1.0.0
- **Retrieved:** 2026-07-15
- **What we follow:** Run drift checks before implementation planning and client handoff across composer.json, composer.lock, PHP runtimes/extensions, frontend manifests/lockfiles, CI/hosting configuration, official-source versions/retrieval dates, jurisdictions, and client constraints. Retain unchanged snapshots with check evidence, refresh non-material changes with a recorded diff, invalidate affected downstream artifacts on material change, and block touched scope when authority is stale or unavailable.
- **Used by:** implementation_planning, change_control, handoff
- **Refresh when:** At required checkpoints and whenever a listed drift input changes

## Honest source-cache and online verification claims

- **Standard ID:** std-source-verification-evidence
- **Source:** [phases/02_research_and_standards/official-doc-manifest.yaml](phases/02_research_and_standards/official-doc-manifest.yaml)
- **Type:** internal policy
- **Version scope:** Delivery OS phase-source verification policy v1.0.0
- **Retrieved:** 2026-07-15
- **What we follow:** Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- **Used by:** research, validation, implementation_planning, handoff
- **Refresh when:** On fetch, cache, verifier, network-check, source URL, or evidence-hash change

## Cursor runtime authority (hooks ≠ HITL)

- **Standard IDs:** `std-cursor-hooks-fail-closed`, `std-cursor-agent-ask-questions`, `std-cursor-plan-mode-questions`, `std-cursor-acp-ask-question`, `std-cursor-model-tool-claims`, `std-cursor-runtime-authority-map`
- **Source:** [cursor-runtime-authority-map.yaml](cursor-runtime-authority-map.yaml); caches under `packages/official-docs/sources/cursor/`
- **Type:** Official documentation + internal authority map
- **Retrieved:** 2026-07-19
- **What we follow:** Hooks provide optional observation and never establish identity or mutation authority. Interview answers require observed parent Desktop Ask questions or ACP `cursor/ask_question`, followed by a schema-valid deterministic CLI state transition. Never hook-certify HITL; never set `interview_ready` from `--session-attested --ask-question`; never claim docs ban Grok. Refresh with `delivery-os docs fetch --cursor` / `npm run docs:fetch:cursor`.
- **Used by:** interview, router, hooks, validation, runtime_capability
- **Refresh when:** After each Cursor docs corpus refresh or runtime policy change

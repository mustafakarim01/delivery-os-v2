# Phase 02 — Research and standards (for product owners)

> Audience: review

## Research basis

Every step in this phase maps to a row in [official-doc-manifest.yaml](./official-doc-manifest.yaml). Cross-phase audit: [OFFICIAL_DOC_RESEARCH_REVIEW.md](../OFFICIAL_DOC_RESEARCH_REVIEW.md).

External authority toolkit caches under `packages/official-docs/sources/` are **HTTP-fetched** (not hand-written summaries). Each verified cache contains:

1. **Fetched public source** — verbatim excerpt from the official URL
2. **Delivery OS interpretation** — how we map the source to phase artifacts

ISO clause references are verified at `npm run validate:verified-sources`; EVS preview text is not stored in the repo.

Authority types follow [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md):

- **Official documentation** — vendor sources cited in the manifest
- **Industry standards** — ISO, W3C, and similar bodies cited in the manifest
- **Delivery OS policy** — explicit internal governance; not presented as an external mandate.

## In one sentence

Capture authoritative standards (framework docs, accessibility, design tokens) in standards-snapshot.yaml before any journey or feature design. Phase completes when: standards-snapshot.yaml is recorded and phase is approved.

## What happens (summary)

**1. Interview — answer phase questions**

Answer the questions in [interview-gate.yaml](./interview-gate.yaml) (Design standards and visual authority). Each question in the guide below includes why we ask it and its documentation basis. The agent records answers via `delivery-os question answer`.

**2. Execute — via `delivery-research-standards` subagent**

`/delivery-router` delegates phase work to [`delivery-research-standards`](./subagents/delivery-research-standards.md).

**3. Verify — via `delivery-verifier`**

Readonly checks after the specialist completes — see [delivery-verifier](./subagents/delivery-verifier.md). You may approve once the checklist below is confirmed.

Details for each part — including official doc sources — are below.

---

## What happens in this phase (and why)

### standards snapshot

**What we do:** Phase 02 requires standards-snapshot.yaml with official doc refs during Research and standards.

**Why (Delivery OS policy):** Phase 02 requires standards-snapshot.yaml with official doc refs. Delivery OS enforces a bounded authority registry before journey/feature work; follows ISO 9241-210 specify-solution-criteria after phase 01 context-of-use discovery.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — manifest rule: `standards_snapshot`

---

### documentation first

**What we do:** No journey/feature without official doc refs during Research and standards.

**Why (Delivery OS policy):** No journey/feature without official doc refs. Delivery OS operationalizes vendor/standards authority: WCAG techniques come from documented sources; framework behavior from vendor docs cited in phase 02 snapshot.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — manifest rule: `documentation_first`

---

### online source verification limits

**What we do:** Treat network verification warnings as fail-open diagnostics, not live authority proof during Research and standards.

**Why (Delivery OS policy):** Treat network verification warnings as fail-open diagnostics, not live authority proof. Normative claims rely on fetched cache content, recorded hashes, and direct source checks. Network HEAD/availability warnings do not prove or disprove source content and must not be presented as live validator proof.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — manifest rule: `online_source_verification_limits`

---

### laravel release and support policy

**What we do:** Detect exact Laravel versions and risk-gate unsupported or security-only majors during Research and standards.

**Why (official documentation):** The fetched source states: description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things.

**Source:** [https://laravel.com/docs/13.x/releases](https://laravel.com/docs/13.x/releases) — toolkit cache: [`packages/official-docs/sources/laravel/laravel-13-releases.md`](../../packages/official-docs/sources/laravel/laravel-13-releases.md) — manifest rule: `laravel_release_and_support_policy`

---

### php support lifecycle

**What we do:** Detect exact PHP runtimes and compare them with PHP support status during Research and standards.

**Why (official documentation):** Detect exact PHP runtimes and compare them with PHP support status. The PHP project distinguishes active support, security-fixes-only, and end-of-life branches.

**Source:** [https://www.php.net/supported-versions.php](https://www.php.net/supported-versions.php) — toolkit cache: [`packages/official-docs/sources/php/php-supported-versions.md`](../../packages/official-docs/sources/php/php-supported-versions.md) — manifest rule: `php_support_lifecycle`

---

### composer lock authority

**What we do:** Use composer.lock for exact installed PHP dependency versions during Research and standards.

**Why (official documentation):** Use composer.lock for exact installed PHP dependency versions. composer.json declares constraints while a valid composer.lock records exact resolved versions.

**Source:** [https://getcomposer.org/doc/01-basic-usage.md](https://getcomposer.org/doc/01-basic-usage.md) — toolkit cache: [`packages/official-docs/sources/composer/composer-basic-usage.md`](../../packages/official-docs/sources/composer/composer-basic-usage.md) — manifest rule: `composer_lock_authority`

---

### composer platform detection

**What we do:** Detect PHP and extension requirements and verify deployment platform compatibility during Research and standards.

**Why (official documentation):** Detect PHP and extension requirements and verify deployment platform compatibility. Use Composer platform packages and check-platform-reqs; do not infer hosting compatibility from local resolution alone.

**Source:** [https://getcomposer.org/doc/articles/composer-platform-dependencies.md](https://getcomposer.org/doc/articles/composer-platform-dependencies.md) — toolkit cache: [`packages/official-docs/sources/composer/composer-platform-dependencies.md`](../../packages/official-docs/sources/composer/composer-platform-dependencies.md) — manifest rule: `composer_platform_detection`

---

### frontend lockfile detection

**What we do:** Detect the frontend package manager and exact dependency versions from its lockfile during Research and standards.

**Why (official documentation):** Detect the frontend package manager and exact dependency versions from its lockfile. npm documents package-lock.json as the exact generated dependency tree; alternative managers require their matching first-party lockfile docs.

**Source:** [https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/) — toolkit cache: [`packages/official-docs/sources/npm/npm-package-lock.md`](../../packages/official-docs/sources/npm/npm-package-lock.md) — manifest rule: `frontend_lockfile_detection`

---

### laravel test layers

**What we do:** Select Laravel test layers according to behavior and risk during Research and standards.

**Why (official documentation):** The fetched source states: description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things.

**Source:** [https://laravel.com/docs/13.x/testing](https://laravel.com/docs/13.x/testing) — toolkit cache: [`packages/official-docs/sources/laravel/laravel-13-testing.md`](../../packages/official-docs/sources/laravel/laravel-13-testing.md) — manifest rule: `laravel_test_layers`

---

### laravel http tests

**What we do:** Verify Laravel request and response behavior with first-party HTTP test APIs during Research and standards.

**Why (official documentation):** The fetched source states: description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things.

**Source:** [https://laravel.com/docs/13.x/http-tests](https://laravel.com/docs/13.x/http-tests) — toolkit cache: [`packages/official-docs/sources/laravel/laravel-13-http-tests.md`](../../packages/official-docs/sources/laravel/laravel-13-http-tests.md) — manifest rule: `laravel_http_tests`

---

### laravel database tests

**What we do:** Isolate database tests with the strategy appropriate to the runtime boundary during Research and standards.

**Why (official documentation):** The fetched source states: description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things.

**Source:** [https://laravel.com/docs/13.x/database-testing](https://laravel.com/docs/13.x/database-testing) — toolkit cache: [`packages/official-docs/sources/laravel/laravel-13-database-testing.md`](../../packages/official-docs/sources/laravel/laravel-13-database-testing.md) — manifest rule: `laravel_database_tests`

---

### laravel browser tests

**What we do:** Use the detected first-party browser test path for browser-visible Laravel behavior during Research and standards.

**Why (official documentation):** The fetched source states: description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things.

**Source:** [https://laravel.com/docs/13.x/dusk](https://laravel.com/docs/13.x/dusk) — toolkit cache: [`packages/official-docs/sources/laravel/laravel-13-dusk.md`](../../packages/official-docs/sources/laravel/laravel-13-dusk.md) — manifest rule: `laravel_browser_tests`

---

### laravel deployment operations

**What we do:** Apply Laravel deployment optimization, health, and process reload guidance during Research and standards.

**Why (official documentation):** The fetched source states: description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things.

**Source:** [https://laravel.com/docs/13.x/deployment](https://laravel.com/docs/13.x/deployment) — toolkit cache: [`packages/official-docs/sources/laravel/laravel-13-deployment.md`](../../packages/official-docs/sources/laravel/laravel-13-deployment.md) — manifest rule: `laravel_deployment_operations`

---

### laravel isolated migrations

**What we do:** Prevent concurrent multi-server migration execution where deployment nodes can race during Research and standards.

**Why (official documentation):** The fetched source states: description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things.

**Source:** [https://laravel.com/docs/13.x/migrations](https://laravel.com/docs/13.x/migrations) — toolkit cache: [`packages/official-docs/sources/laravel/laravel-13-migrations.md`](../../packages/official-docs/sources/laravel/laravel-13-migrations.md) — manifest rule: `laravel_isolated_migrations`

---

### laravel queues after commit

**What we do:** Defer transaction-dependent queued work until database commit during Research and standards.

**Why (official documentation):** The fetched source states: description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things.

**Source:** [https://laravel.com/docs/13.x/queues](https://laravel.com/docs/13.x/queues) — toolkit cache: [`packages/official-docs/sources/laravel/laravel-13-queues.md`](../../packages/official-docs/sources/laravel/laravel-13-queues.md) — manifest rule: `laravel_queues_after_commit`

---

### whatwg html authority

**What we do:** Use the WHATWG HTML Living Standard for HTML semantics and browser behavior during Research and standards.

**Why (industry standard):** Use the WHATWG HTML Living Standard for HTML semantics and browser behavior. Record retrieval date because WHATWG HTML is continuously maintained.

**Source:** [https://html.spec.whatwg.org/multipage/](https://html.spec.whatwg.org/multipage/) — toolkit cache: [`packages/official-docs/sources/whatwg/html-living-standard.md`](../../packages/official-docs/sources/whatwg/html-living-standard.md) — manifest rule: `whatwg_html_authority`

---

### ietf http semantics

**What we do:** Use IETF RFC 9110 / STD 97 for HTTP semantics during Research and standards.

**Why (industry standard):** Use IETF RFC 9110 / STD 97 for HTTP semantics. RFC 9110 defines semantics shared by HTTP versions.

**Source:** [https://www.rfc-editor.org/rfc/rfc9110.html](https://www.rfc-editor.org/rfc/rfc9110.html) — toolkit cache: [`packages/official-docs/sources/ietf/rfc-9110-http-semantics.md`](../../packages/official-docs/sources/ietf/rfc-9110-http-semantics.md) — manifest rule: `ietf_http_semantics`

---

### accessibility iterative lifecycle

**What we do:** Integrate accessibility requirements and user involvement throughout iterative delivery during Research and standards.

**Why (industry standard):** Integrate accessibility requirements and user involvement throughout iterative delivery. W3C advises addressing accessibility from the earliest stage and throughout design and development; this does not prescribe a sequential lifecycle.

**Source:** [https://www.w3.org/WAI/planning/involving-users/](https://www.w3.org/WAI/planning/involving-users/) — toolkit cache: [`packages/official-docs/sources/wai/wai-involving-users.md`](../../packages/official-docs/sources/wai/wai-involving-users.md) — manifest rule: `accessibility_iterative_lifecycle`

---

### owasp samm lifecycle security

**What we do:** Apply risk-driven security activities throughout the complete software lifecycle during Research and standards.

**Why (industry standard):** Apply risk-driven security activities throughout the complete software lifecycle. OWASP SAMM is technology- and process-agnostic, evolutive, and risk-driven.

**Source:** [https://owaspsamm.org/about/](https://owaspsamm.org/about/) — toolkit cache: [`packages/official-docs/sources/owasp/owasp-samm-about.md`](../../packages/official-docs/sources/owasp/owasp-samm-about.md) — manifest rule: `owasp_samm_lifecycle_security`

---

### software lifecycle process flexibility

**What we do:** Treat Delivery OS phases as governance checkpoints rather than a universal mandated lifecycle order during Research and standards.

**Why (industry standard):** Treat Delivery OS phases as governance checkpoints rather than a universal mandated lifecycle order. The public ISO/IEC/IEEE 12207:2026 scope permits concurrent, iterative, recursive, and incremental process application. No paid clauses were accessed or reproduced.

**Source:** [https://www.iso.org/standard/90219.html](https://www.iso.org/standard/90219.html) — toolkit cache: [`packages/official-docs/sources/iso/iso-12207-2026-public-scope.md`](../../packages/official-docs/sources/iso/iso-12207-2026-public-scope.md) — manifest rule: `software_lifecycle_process_flexibility`

---

### stack standards mirror

**What we do:** Record adapter-specific vendor documentation in standards-snapshot.yaml during Research and standards.

**Why (official documentation):** The fetched source states: export const InlineNewsletterForm = ({id}) => <div className="newsletter-card-container"> <div className="newsletter-card-content"> <h1 className="font-medium text-2xl sm:text-3xl text-gray-800 dark:text-white">Laravel Herd Quick Wins</h1> <div className="text-lg text-gray-800 dark:text-white mb-4">Make the most of Herd in your first week — even if

**Source:** [https://herd.laravel.com/docs/macos/getting-started/installation](https://herd.laravel.com/docs/macos/getting-started/installation) — toolkit cache: [`packages/official-docs/sources/laravel/herd-installation.md`](../../packages/official-docs/sources/laravel/herd-installation.md) — [`packages/official-docs/sources/tailwind/tailwind-theme.md`](../../packages/official-docs/sources/tailwind/tailwind-theme.md) — [`packages/official-docs/sources/shopify/shopify-theme-check.md`](../../packages/official-docs/sources/shopify/shopify-theme-check.md) — manifest rule: `stack_standards_mirror`

---

### human centred design authority

**What we do:** Confirm design standards authority after context-of-use discovery via human-centred design during Research and standards.

**Why (industry standard):** The fetched source states: Ergonomics of human-system interaction — Part 11: Usability: Definitions and concepts ISO 9241-11:2018 provides a framework for understanding the concept of usability and applying it to situations where people use interactive systems, and other types of systems (including built environments), and products (including industrial and consumer products

**Source:** [https://www.iso.org/standard/77520.html](https://www.iso.org/standard/77520.html) — toolkit cache: [`packages/official-docs/sources/iso/iso-9241-210-context-of-use.md`](../../packages/official-docs/sources/iso/iso-9241-210-context-of-use.md) — [`packages/official-docs/sources/iso/iso-9241-11-context-of-use.md`](../../packages/official-docs/sources/iso/iso-9241-11-context-of-use.md) — manifest rule: `human_centred_design_authority`

---

### wcag accessibility floor

**What we do:** WCAG 2.2 AA as accessibility standard option during Research and standards.

**Why (industry standard):** WCAG 2.2 AA as accessibility standard option.

**Source:** [https://www.w3.org/TR/WCAG22/](https://www.w3.org/TR/WCAG22/) — toolkit cache: [`packages/official-docs/sources/wcag/wcag-22-spec.md`](../../packages/official-docs/sources/wcag/wcag-22-spec.md) — manifest rule: `wcag_accessibility_floor`

---

### design tokens format

**What we do:** W3C Design Tokens Format for visual identity specs during Research and standards.

**Why (industry standard):** W3C Design Tokens Format for visual identity specs.

**Source:** [https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/) — toolkit cache: [`packages/official-docs/sources/design_tokens/w3c-dtcg-format-2025.10.md`](../../packages/official-docs/sources/design_tokens/w3c-dtcg-format-2025.10.md) — manifest rule: `design_tokens_format`

---

### wai aria interaction patterns

**What we do:** WAI-ARIA APG for interaction standards in the snapshot during Research and standards.

**Why (industry standard):** WAI-ARIA APG for interaction standards in the snapshot.

**Source:** [https://www.w3.org/WAI/ARIA/apg/](https://www.w3.org/WAI/ARIA/apg/) — toolkit cache: [`packages/official-docs/sources/wai/wai-aria-apg.md`](../../packages/official-docs/sources/wai/wai-aria-apg.md) — manifest rule: `wai_aria_interaction_patterns`

---

### std-npm-package-json-version

**What we do:** npm package metadata, version, and packaged-file authority during Research and standards.

**Why (official documentation):** npm package metadata, version, and packaged-file authority. Use package.json as the direct authority for npm package version and declared package contents. Require a node-semver-parseable version and verify actual packed contents with npm pack --dry-run; do not substitute a generic lifecycle source for npm package semantics.

**Source:** [https://docs.npmjs.com/cli/v11/configuring-npm/package-json](https://docs.npmjs.com/cli/v11/configuring-npm/package-json) — toolkit cache: [`packages/official-docs/sources/npm/npm-package-json.md`](../../packages/official-docs/sources/npm/npm-package-json.md) — manifest rule: `std-npm-package-json-version`

---

### std-npm-semantic-versioning

**What we do:** npm semantic version meaning during Research and standards.

**Why (official documentation):** npm semantic version meaning. Use patch for backward-compatible fixes, minor for backward-compatible features, and major for backward-incompatible package changes. Keep npm package version, Delivery OS contract version, and schema version explicit rather than inferring one from another.

**Source:** [https://docs.npmjs.com/about-semantic-versioning](https://docs.npmjs.com/about-semantic-versioning) — toolkit cache: [`packages/official-docs/sources/npm/npm-semantic-versioning.md`](../../packages/official-docs/sources/npm/npm-semantic-versioning.md) — manifest rule: `std-npm-semantic-versioning`

---

### std-npm-publish

**What we do:** npm registry publication and immutable name/version identity during Research and standards.

**Why (official documentation):** npm registry publication and immutable name/version identity. Inspect package contents with npm pack --dry-run, record registry/access/tag/provenance and tarball integrity, and treat a published package name/version as immutable and non-reusable.

**Source:** [https://docs.npmjs.com/cli/v11/commands/npm-publish](https://docs.npmjs.com/cli/v11/commands/npm-publish) — toolkit cache: [`packages/official-docs/sources/npm/npm-publish.md`](../../packages/official-docs/sources/npm/npm-publish.md) — manifest rule: `std-npm-publish`

---

### std-npm-unpublish

**What we do:** npm registry unpublish and non-reuse behavior during Research and standards.

**Why (official documentation):** npm registry unpublish and non-reuse behavior. Do not describe unpublish as rollback or mutable replacement. Prefer deprecation for upgrade guidance, require explicit authorization for removal, respect the 24-hour whole-package restriction, and publish corrections under a new version.

**Source:** [https://docs.npmjs.com/cli/v11/commands/npm-unpublish](https://docs.npmjs.com/cli/v11/commands/npm-unpublish) — toolkit cache: [`packages/official-docs/sources/npm/npm-unpublish.md`](../../packages/official-docs/sources/npm/npm-unpublish.md) — manifest rule: `std-npm-unpublish`

---

### std-cursor-plugin-distribution

**What we do:** Cursor plugin manifest and distribution structure during Research and standards.

**Why (official documentation):** The fetched source states: Reference documentation for building, structuring, and submitting Cursor plugins. Plugins package rules, skills, agents, commands, MCP servers, and hooks into distributable bundles that work in the Cursor IDE.

**Source:** [https://cursor.com/docs/reference/plugins](https://cursor.com/docs/reference/plugins) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-plugins-ref.md`](../../packages/official-docs/sources/cursor/cursor-plugins-ref.md) — manifest rule: `std-cursor-plugin-distribution`

---

### std-cursor-hooks-fail-closed

**What we do:** Fail-closed Cursor Task and preToolUse hooks during Research and standards.

**Why (official documentation):** The fetched source states: Hooks let you observe, control, and extend the agent loop using custom scripts. Define hooks in `hooks.json` files at the project or user level, or install them through plugins from **Customize**.

**Source:** [https://cursor.com/docs/hooks](https://cursor.com/docs/hooks) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-hooks.md`](../../packages/official-docs/sources/cursor/cursor-hooks.md) — manifest rule: `std-cursor-hooks-fail-closed`

---

### std-cursor-agent-ask-questions

**What we do:** Desktop Agent Ask questions HITL surface during Research and standards.

**Why (official documentation):** The fetched source states: Agent is Cursor's assistant that can complete complex coding tasks independently, run terminal commands, and edit code. Access in sidepane with Cmd+I.

**Source:** [https://cursor.com/docs/agent/overview](https://cursor.com/docs/agent/overview) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-agent-overview.md`](../../packages/official-docs/sources/cursor/cursor-agent-overview.md) — manifest rule: `std-cursor-agent-ask-questions`

---

### std-cursor-plan-mode-questions

**What we do:** Plan Mode clarifying questions during Research and standards.

**Why (official documentation):** The fetched source states: Plan Mode creates detailed implementation plans before writing any code. Agent researches your codebase, asks clarifying questions, and generates a reviewable plan you can edit before building.

**Source:** [https://cursor.com/docs/agent/plan-mode](https://cursor.com/docs/agent/plan-mode) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-plan-mode.md`](../../packages/official-docs/sources/cursor/cursor-plan-mode.md) — manifest rule: `std-cursor-plan-mode-questions`

---

### std-cursor-acp-ask-question

**What we do:** Blocking ACP ask_question and task telemetry during Research and standards.

**Why (official documentation):** Blocking ACP ask_question and task telemetry. Use blocking structured cursor/ask_question when available; treat answered, skipped, and cancelled as distinct outcomes; Task telemetry is evidence not a routing gate. ACP is the durable HITL alternate when Desktop injection is unavailable.

**Source:** [https://cursor.com/docs/cli/acp](https://cursor.com/docs/cli/acp) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-acp.md`](../../packages/official-docs/sources/cursor/cursor-acp.md) — manifest rule: `std-cursor-acp-ask-question`

---

### std-cursor-model-tool-claims

**What we do:** Model pages claim all agent tools; injection is late-bound during Research and standards.

**Why (official documentation):** The fetched source states: Composer 2.5 is Cursor's own agentic model. It builds on [Composer 2](/blog/composer-2) with stronger intelligence on long agentic tasks, better effort calibration, tool selection, intent understanding, and reliability.

**Source:** [https://cursor.com/docs/models/cursor-composer-2-5](https://cursor.com/docs/models/cursor-composer-2-5) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-model-composer-2-5.md`](../../packages/official-docs/sources/cursor/cursor-model-composer-2-5.md) — manifest rule: `std-cursor-model-tool-claims`

---

### std-nist-sp-800-53-ac-au

**What we do:** Separation of duties, least privilege, audit protection during Research and standards.

**Why (industry standard):** Separation of duties, least privilege, audit protection. Separate specialist mutation from verifier and approval; deny by least privilege; protect audit records against unauthorized modification or deletion.

**Source:** [https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final) — toolkit cache: [`packages/official-docs/sources/nist/nist-sp-800-53-r5-public-scope.md`](../../packages/official-docs/sources/nist/nist-sp-800-53-r5-public-scope.md) — manifest rule: `std-nist-sp-800-53-ac-au`

---

### std-owasp-authorization

**What we do:** Deny-by-default authorization during Research and standards.

**Why (industry standard):** Deny-by-default authorization. Authorize every protected mutation server-side; treat missing/expired/unknown policy as denial; test negative authorization paths.

**Source:** [https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) — toolkit cache: [`packages/official-docs/sources/owasp/owasp-authorization-cheat-sheet.md`](../../packages/official-docs/sources/owasp/owasp-authorization-cheat-sheet.md) — manifest rule: `std-owasp-authorization`

---

### std-fips-180-4-sha2

**What we do:** SHA-2 integrity digests during Research and standards.

**Why (industry standard):** SHA-2 integrity digests. Use SHA-256 digests for contract, receipt, and audit chaining; do not claim producer identity from digests alone.

**Source:** [https://csrc.nist.gov/pubs/fips/180-4/upd1/final](https://csrc.nist.gov/pubs/fips/180-4/upd1/final) — toolkit cache: [`packages/official-docs/sources/nist/nist-fips-180-4-sha2.md`](../../packages/official-docs/sources/nist/nist-fips-180-4-sha2.md) — manifest rule: `std-fips-180-4-sha2`

---

### std-json-schema-2020-12

**What we do:** JSON Schema structural validation during Research and standards.

**Why (industry standard):** JSON Schema structural validation. Validate governed JSON instances before acting; structural validity is not authorization or approval.

**Source:** [https://json-schema.org/draft/2020-12/json-schema-validation](https://json-schema.org/draft/2020-12/json-schema-validation) — toolkit cache: [`packages/official-docs/sources/json-schema/json-schema-2020-12-validation.md`](../../packages/official-docs/sources/json-schema/json-schema-2020-12-validation.md) — manifest rule: `std-json-schema-2020-12`

---

### cursor subagents delegation

**What we do:** Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents during Research and standards.

**Why (official documentation):** The fetched source states: Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent.

**Source:** [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — manifest rule: `cursor_subagents_delegation`

---
## Subagent delegation

**What we do:** `/delivery-router` delegates execution to [`delivery-research-standards`](./subagents/delivery-research-standards.md), then [`delivery-verifier`](./subagents/delivery-verifier.md) before approval.

**Why (official documentation):** The fetched source states: Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent.

**Source:** [cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — manifest rule: `cursor_subagents_delegation` — human instructions: [subagents/](./subagents/README.md)

---

## Interview gate

**What we do:** Before phase work proceeds, you answer interview questions in chat. The agent records confirmed answers via CLI. Each question below includes why we ask it and the documentation basis.

**Why (Delivery OS policy):** Delivery OS does not proceed on assumptions — interview answers become canonical requirements input recorded in `progress.yaml`.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — [interview-gate.yaml](./interview-gate.yaml) — canonical question catalog: `packages/schemas/interview-domains.yaml`

#### Design standards and visual authority (`design_standards`)

**Why (industry standard):** ISO 9241-210 requires establishing design criteria after context-of-use discovery; phase 02 records accessibility floor, visual authority, and stack standards in standards-snapshot.yaml.

**Source:** [https://www.iso.org/standard/77520.html](https://www.iso.org/standard/77520.html) — [`packages/official-docs/sources/iso/iso-9241-210-context-of-use.md`](../../packages/official-docs/sources/iso/iso-9241-210-context-of-use.md) — [`packages/official-docs/sources/iso/iso-9241-11-context-of-use.md`](../../packages/official-docs/sources/iso/iso-9241-11-context-of-use.md) — [`packages/official-docs/sources/wcag/wcag-22-spec.md`](../../packages/official-docs/sources/wcag/wcag-22-spec.md) — [`packages/official-docs/sources/design_tokens/w3c-dtcg-format-2025.10.md`](../../packages/official-docs/sources/design_tokens/w3c-dtcg-format-2025.10.md) — manifest rule: `human_centred_design_authority` — [interview-gate.yaml](./interview-gate.yaml)

- **Is WCAG 2.2 AA the non-negotiable accessibility floor for all projects?**
  - **Why we ask:** WCAG 2.2 AA must be an explicit PO decision before UI design or review — recorded in standards-snapshot.yaml per wcag_accessibility_floor.
- **Should visual system authority come from detected stack docs (Tailwind + component library in delivery.config.yaml)?**
  - **Why we ask:** Locks whether stack vendor docs or client brand assets govern visual implementation — avoids mixed authority during prototype build.
- **Will clients supply Figma files as a mandatory gate, or only as optional reference?**
  - **Why we ask:** Determines whether design authority blocks journey approval or supplements documented stack standards.
- **Do you want a Delivery OS house default for projects without a client brand guide?**
  - **Why we ask:** ISO 9241-210 solution-criteria activities need a documented fallback when no client visual identity exists.
- **Which UI stacks must the official-docs mirror support (Laravel + Tailwind + Inertia/Vue, Shopify, other)?**
  - **Why we ask:** stack_standards_mirror records adapter-specific vendor documentation; PO confirms which stacks apply to this project.
- **Which standards are toolkit-global vs project-specific (brand colors, component library)?**
  - **Why we ask:** Separates reusable Delivery OS defaults from per-client standards-snapshot entries.
- **Who approves the design standards snapshot — product owner only, or PO plus designer?**
  - **Why we ask:** Establishes accountability before phase 02 approval and downstream journey/feature design.

---

## What “done” means for you

Phase 02 is complete when all manifest-backed outcomes and output-contract criteria are true:

| Outcome | Reference |
|---------|-----------|
| Phase 02 requires standards-snapshot.yaml with official doc refs | `standards_snapshot` |
| No journey/feature without official doc refs | `documentation_first` |
| Treat network verification warnings as fail-open diagnostics, not live authority proof | `online_source_verification_limits` |
| Detect exact Laravel versions and risk-gate unsupported or security-only majors | `laravel_release_and_support_policy` |
| Detect exact PHP runtimes and compare them with PHP support status | `php_support_lifecycle` |
| Use composer.lock for exact installed PHP dependency versions | `composer_lock_authority` |
| Detect PHP and extension requirements and verify deployment platform compatibility | `composer_platform_detection` |
| Detect the frontend package manager and exact dependency versions from its lockfile | `frontend_lockfile_detection` |
| Select Laravel test layers according to behavior and risk | `laravel_test_layers` |
| Verify Laravel request and response behavior with first-party HTTP test APIs | `laravel_http_tests` |
| Isolate database tests with the strategy appropriate to the runtime boundary | `laravel_database_tests` |
| Use the detected first-party browser test path for browser-visible Laravel behavior | `laravel_browser_tests` |
| Apply Laravel deployment optimization, health, and process reload guidance | `laravel_deployment_operations` |
| Prevent concurrent multi-server migration execution where deployment nodes can race | `laravel_isolated_migrations` |
| Defer transaction-dependent queued work until database commit | `laravel_queues_after_commit` |
| Use the WHATWG HTML Living Standard for HTML semantics and browser behavior | `whatwg_html_authority` |
| Use IETF RFC 9110 / STD 97 for HTTP semantics | `ietf_http_semantics` |
| Integrate accessibility requirements and user involvement throughout iterative delivery | `accessibility_iterative_lifecycle` |
| Apply risk-driven security activities throughout the complete software lifecycle | `owasp_samm_lifecycle_security` |
| Treat Delivery OS phases as governance checkpoints rather than a universal mandated lifecycle order | `software_lifecycle_process_flexibility` |
| Record adapter-specific vendor documentation in standards-snapshot.yaml | `stack_standards_mirror` |
| Confirm design standards authority after context-of-use discovery via human-centred design | `human_centred_design_authority` |
| WCAG 2.2 AA as accessibility standard option | `wcag_accessibility_floor` |
| W3C Design Tokens Format for visual identity specs | `design_tokens_format` |
| WAI-ARIA APG for interaction standards in the snapshot | `wai_aria_interaction_patterns` |
| npm package metadata, version, and packaged-file authority | `std-npm-package-json-version` |
| npm semantic version meaning | `std-npm-semantic-versioning` |
| npm registry publication and immutable name/version identity | `std-npm-publish` |
| npm registry unpublish and non-reuse behavior | `std-npm-unpublish` |
| Cursor plugin manifest and distribution structure | `std-cursor-plugin-distribution` |
| Fail-closed Cursor Task and preToolUse hooks | `std-cursor-hooks-fail-closed` |
| Desktop Agent Ask questions HITL surface | `std-cursor-agent-ask-questions` |
| Plan Mode clarifying questions | `std-cursor-plan-mode-questions` |
| Blocking ACP ask_question and task telemetry | `std-cursor-acp-ask-question` |
| Model pages claim all agent tools; injection is late-bound | `std-cursor-model-tool-claims` |
| Separation of duties, least privilege, audit protection | `std-nist-sp-800-53-ac-au` |
| Deny-by-default authorization | `std-owasp-authorization` |
| SHA-2 integrity digests | `std-fips-180-4-sha2` |
| JSON Schema structural validation | `std-json-schema-2020-12` |
| Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | `cursor_subagents_delegation` |
| Stack standards documented with official doc citations | (output contract) |
| Research artifacts registered in progress.yaml evidence | (output contract) |
| Verified external source caches pass `npm run validate:verified-sources` | (fetch verification) |

You may approve this phase once the delivery team confirms the checklist above and interview answers are recorded.

---

## Common blockers (and what to ask the team)

| Situation | What to ask |
|-----------|-------------|
| Phase seems stuck | “Has `/delivery-router` delegated to `delivery-research-standards`? What blockers remain in `progress.yaml`?” |
| Team runs work inline instead of delegating | “Are we using the `delivery-research-standards` subagent, or skipping subagent delegation?” |
| Validation fails | “What did `delivery-os validate` report? Which manifest rule or output-contract item failed?” |
| Verifier skipped | “Did `delivery-verifier` run before approval?” |
| External source cache stale or missing | “Did the team run `npm run docs:build:verified-sources` and `npm run validate:verified-sources`?” |
| Interview incomplete | “Which interview domains in interview-gate.yaml are still unanswered?” |

---

## Further reading (this phase only)

- [Subagents used in this phase](./subagents/README.md) — `delivery-research-standards` and `delivery-verifier`.
- [Phase technical guide](./README.md) — full phase spec for the delivery team and agents.
- [Official doc manifest](./official-doc-manifest.yaml) — research matrix for this phase.
- [Phase index](../README.md) — find other phases’ guides when you reach them.

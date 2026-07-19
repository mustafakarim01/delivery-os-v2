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

**Why (official documentation):** The fetched source states: PHP is a popular general-purpose scripting language that powers everything from your blog to the most popular websites in the world. Downloads Documentation Get Involved Help Search docs International PHP Conference Munich 2026 Getting Started Introduction A simple tutorial Language Reference Basic syntax Types Variables Constants Expressions Opera

**Source:** [https://www.php.net/supported-versions.php](https://www.php.net/supported-versions.php) — toolkit cache: [`packages/official-docs/sources/php/php-supported-versions.md`](../../packages/official-docs/sources/php/php-supported-versions.md) — manifest rule: `php_support_lifecycle`

---

### composer lock authority

**What we do:** Use composer.lock for exact installed PHP dependency versions during Research and standards.

**Why (official documentation):** The fetched source states: A Dependency Manager for PHP For our basic usage introduction, we will be installing monolog/monolog , a logging library. If you have not yet installed Composer, refer to the Intro chapter.

**Source:** [https://getcomposer.org/doc/01-basic-usage.md](https://getcomposer.org/doc/01-basic-usage.md) — toolkit cache: [`packages/official-docs/sources/composer/composer-basic-usage.md`](../../packages/official-docs/sources/composer/composer-basic-usage.md) — manifest rule: `composer_lock_authority`

---

### composer platform detection

**What we do:** Detect PHP and extension requirements and verify deployment platform compatibility during Research and standards.

**Why (official documentation):** The fetched source states: A Dependency Manager for PHP Composer makes information about the environment Composer runs in available as virtual packages. This allows other packages to define dependencies ( require , conflict , provide , replace ) on different aspects of the platform, like PHP, extensions or system libraries, including version constraints.

**Source:** [https://getcomposer.org/doc/articles/composer-platform-dependencies.md](https://getcomposer.org/doc/articles/composer-platform-dependencies.md) — toolkit cache: [`packages/official-docs/sources/composer/composer-platform-dependencies.md`](../../packages/official-docs/sources/composer/composer-platform-dependencies.md) — manifest rule: `composer_platform_detection`

---

### frontend lockfile detection

**What we do:** Detect the frontend package manager and exact dependency versions from its lockfile during Research and standards.

**Why (official documentation):** The fetched source states: A manifestation of the manifest npm Docs npmjs.com Status Support Site navigation About npm Getting started Setting up your npm user account Creating a new user account on the public registry Creating a strong password Receiving a one-time password over email About two-factor authentication Configuring two-factor authentication Accessing npm using 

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

**Why (industry standard):** The fetched source states: HTML Standard HTML Living Standard — Last Updated 13 July 2026 One-Page Version html.spec.whatwg.org Multipage Version /multipage Version for Web Devs /dev PDF Version /print.pdf Translations 日本語 • 简体中文 FAQ on GitHub Chat on Matrix Contribute on GitHub whatwg/html repository Commits on GitHub Snapshot as of this commit Open Issues filed on GitHub O

**Source:** [https://html.spec.whatwg.org/multipage/](https://html.spec.whatwg.org/multipage/) — toolkit cache: [`packages/official-docs/sources/whatwg/html-living-standard.md`](../../packages/official-docs/sources/whatwg/html-living-standard.md) — manifest rule: `whatwg_html_authority`

---

### ietf http semantics

**What we do:** Use IETF RFC 9110 / STD 97 for HTTP semantics during Research and standards.

**Why (industry standard):** The fetched source states: The Hypertext Transfer Protocol (HTTP) is a stateless application-level protocol for distributed, collaborative, hypertext information systems. This document describes the overall architecture of HTTP, establishes common terminology, and defines aspects of the protocol that are shared by all versions.

**Source:** [https://www.rfc-editor.org/rfc/rfc9110.html](https://www.rfc-editor.org/rfc/rfc9110.html) — toolkit cache: [`packages/official-docs/sources/ietf/rfc-9110-http-semantics.md`](../../packages/official-docs/sources/ietf/rfc-9110-http-semantics.md) — manifest rule: `ietf_http_semantics`

---

### accessibility iterative lifecycle

**What we do:** Integrate accessibility requirements and user involvement throughout iterative delivery during Research and standards.

**Why (industry standard):** The fetched source states: This page gets you started reaping the benefits of involving people with disabilities early and throughout different types of projects. Web Accessibility Initiative (WAI) homepage Strategies, standards, resources to make the Web accessible to people with disabilities Menu Get Involved About W3C WAI Search: Accessibility Fundamentals Planning &amp; 

**Source:** [https://www.w3.org/WAI/planning/involving-users/](https://www.w3.org/WAI/planning/involving-users/) — toolkit cache: [`packages/official-docs/sources/wai/wai-involving-users.md`](../../packages/official-docs/sources/wai/wai-involving-users.md) — manifest rule: `accessibility_iterative_lifecycle`

---

### owasp samm lifecycle security

**What we do:** Apply risk-driven security activities throughout the complete software lifecycle during Research and standards.

**Why (industry standard):** The fetched source states: About SAMM What is SAMM The team The Model Docs Blog Community User Day SAMM Users Practitioners Sponsors Benchmark What is OWASP SAMM? SAMM stands for Software Assurance Maturity Model.

**Source:** [https://owaspsamm.org/about/](https://owaspsamm.org/about/) — toolkit cache: [`packages/official-docs/sources/owasp/owasp-samm-about.md`](../../packages/official-docs/sources/owasp/owasp-samm-about.md) — manifest rule: `owasp_samm_lifecycle_security`

---

### software lifecycle process flexibility

**What we do:** Treat Delivery OS phases as governance checkpoints rather than a universal mandated lifecycle order during Research and standards.

**Why (industry standard):** The fetched source states: Systems and software engineering — Software life cycle processes Preview this standard in our Online Browsing Platform (OBP) This document establishes a common framework for software life cycle processes. Its terminology can be referenced and applied across the software industry.

**Source:** [https://www.iso.org/standard/90219.html](https://www.iso.org/standard/90219.html) — toolkit cache: [`packages/official-docs/sources/iso/iso-12207-2026-public-scope.md`](../../packages/official-docs/sources/iso/iso-12207-2026-public-scope.md) — manifest rule: `software_lifecycle_process_flexibility`

---

### stack standards mirror

**What we do:** Record adapter-specific vendor documentation in standards-snapshot.yaml during Research and standards.

**Why (official documentation):** The fetched source states: Herd is a blazing fast, native Laravel and PHP development environment for macOS. It provides everything that you need to get started with Laravel development.

**Source:** [https://herd.laravel.com/docs/macos/getting-started/installation](https://herd.laravel.com/docs/macos/getting-started/installation) — toolkit cache: [`packages/official-docs/sources/laravel/herd-installation.md`](../../packages/official-docs/sources/laravel/herd-installation.md) — [`packages/official-docs/sources/tailwind/tailwind-theme.md`](../../packages/official-docs/sources/tailwind/tailwind-theme.md) — [`packages/official-docs/sources/shopify/shopify-theme-check.md`](../../packages/official-docs/sources/shopify/shopify-theme-check.md) — manifest rule: `stack_standards_mirror`

---

### human centred design authority

**What we do:** Confirm design standards authority after context-of-use discovery via human-centred design during Research and standards.

**Why (industry standard):** The fetched source states: Ergonomics of human-system interaction — Part 210: Human-centred design for interactive systems This document provides requirements and recommendations for human-centred design principles and activities throughout the life cycle of computer-based interactive systems. It is intended to be used by those managing design processes, and is concerned wit

**Source:** [https://www.iso.org/standard/77520.html](https://www.iso.org/standard/77520.html) — toolkit cache: [`packages/official-docs/sources/iso/iso-9241-210-context-of-use.md`](../../packages/official-docs/sources/iso/iso-9241-210-context-of-use.md) — [`packages/official-docs/sources/iso/iso-9241-11-context-of-use.md`](../../packages/official-docs/sources/iso/iso-9241-11-context-of-use.md) — manifest rule: `human_centred_design_authority`

---

### wcag accessibility floor

**What we do:** WCAG 2.2 AA as accessibility standard option during Research and standards.

**Why (industry standard):** The fetched source states: Web Content Accessibility Guidelines (WCAG) 2.2 covers a wide range of recommendations for making web content more accessible. Following these guidelines will make content more accessible to a wider range of people with disabilities, including accommodations for blindness and low vision, deafness and hearing loss, limited movement, speech disabilit

**Source:** [https://www.w3.org/TR/WCAG22/](https://www.w3.org/TR/WCAG22/) — toolkit cache: [`packages/official-docs/sources/wcag/wcag-22-spec.md`](../../packages/official-docs/sources/wcag/wcag-22-spec.md) — manifest rule: `wcag_accessibility_floor`

---

### design tokens format

**What we do:** W3C Design Tokens Format for visual identity specs during Research and standards.

**Why (industry standard):** The fetched source states: This document describes the technical specification for a file format to exchange design tokens between different tools.

**Source:** [https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/) — toolkit cache: [`packages/official-docs/sources/design_tokens/w3c-dtcg-format-2025.10.md`](../../packages/official-docs/sources/design_tokens/w3c-dtcg-format-2025.10.md) — manifest rule: `design_tokens_format`

---

### wai aria interaction patterns

**What we do:** WAI-ARIA APG for interaction standards in the snapshot during Research and standards.

**Why (industry standard):** The fetched source states: Accessibility resources free online from the international standards organization: W3C Web Accessibility Initiative (WAI). How to build accessibility semantics into web patterns and widgets Learn how to make accessible web components and widgets with ARIA roles, states and properties and by implementing keyboard support.

**Source:** [https://www.w3.org/WAI/ARIA/apg/](https://www.w3.org/WAI/ARIA/apg/) — toolkit cache: [`packages/official-docs/sources/wai/wai-aria-apg.md`](../../packages/official-docs/sources/wai/wai-aria-apg.md) — manifest rule: `wai_aria_interaction_patterns`

---

### cursor subagents delegation

**What we do:** Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents during Research and standards.

**Why (official documentation):** The fetched source states: Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent.

**Source:** [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — manifest rule: `cursor_subagents_delegation`

---
### npm package json version authority

**What we do:** Use npm package.json rules for package version and packed-file boundaries during Research and standards.

**Why (official documentation):** The fetched source states: The `version` field must be parseable by node-semver, and the `files` field describes package entries included when installed.

**Source:** [https://docs.npmjs.com/cli/v11/configuring-npm/package-json](https://docs.npmjs.com/cli/v11/configuring-npm/package-json) — toolkit cache: [`packages/official-docs/sources/npm/npm-package-json.md`](../../packages/official-docs/sources/npm/npm-package-json.md) — manifest rule: `npm_package_json_version_authority`

---
### npm semantic version authority

**What we do:** Use npm semantic-version guidance for package compatibility meaning during Research and standards.

**Why (official documentation):** The fetched source states: Backward-compatible fixes increment patch, backward-compatible features increment minor, and backward-incompatible changes increment major.

**Source:** [https://docs.npmjs.com/about-semantic-versioning](https://docs.npmjs.com/about-semantic-versioning) — toolkit cache: [`packages/official-docs/sources/npm/npm-semantic-versioning.md`](../../packages/official-docs/sources/npm/npm-semantic-versioning.md) — manifest rule: `npm_semantic_version_authority`

---
### npm publish authority

**What we do:** Use npm publish rules for package contents and immutable name/version identity during Research and standards.

**Why (official documentation):** The fetched source states: Publication fails when a package name and version already exist, and that name/version combination cannot be reused even after unpublish.

**Source:** [https://docs.npmjs.com/cli/v11/commands/npm-publish](https://docs.npmjs.com/cli/v11/commands/npm-publish) — toolkit cache: [`packages/official-docs/sources/npm/npm-publish.md`](../../packages/official-docs/sources/npm/npm-publish.md) — manifest rule: `npm_publish_authority`

---
### npm unpublish authority

**What we do:** Use npm unpublish rules for removal, deprecation preference, and non-reuse during Research and standards.

**Why (official documentation):** The fetched source states: npm recommends deprecation for upgrade guidance, unpublished name/version combinations cannot be reused, and whole-package removal imposes a 24-hour publication restriction.

**Source:** [https://docs.npmjs.com/cli/v11/commands/npm-unpublish](https://docs.npmjs.com/cli/v11/commands/npm-unpublish) — toolkit cache: [`packages/official-docs/sources/npm/npm-unpublish.md`](../../packages/official-docs/sources/npm/npm-unpublish.md) — manifest rule: `npm_unpublish_authority`

---
### cursor plugin distribution authority

**What we do:** Use Cursor's plugin manifest, component discovery, marketplace, and submission rules during Research and standards.

**Why (official documentation):** The fetched source states: Every plugin requires `.cursor-plugin/plugin.json`; the plugin reference defines manifest fields, default component discovery, marketplace structure, and submission checks.

**Source:** [https://cursor.com/docs/reference/plugins](https://cursor.com/docs/reference/plugins) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-plugins-ref.md`](../../packages/official-docs/sources/cursor/cursor-plugins-ref.md) — manifest rule: `cursor_plugin_distribution_authority`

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

**Why (industry standard):** ISO 9241-210 requires establishing design criteria after context-of-use discovery; phase 02 records accessibility floor, visual authority, and stack standards in standards-snapshot.yaml. The fetched source states: Ergonomics of human-system interaction — Part 210: Human-centred design for interactive systems This document provides requirements and recommendations for human-centred design principles and activities throughout the life cycle of computer-based interactive systems. It is intended to be used by those managing design processes, and is concerned wit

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

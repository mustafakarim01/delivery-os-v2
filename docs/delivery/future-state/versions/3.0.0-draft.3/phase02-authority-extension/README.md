# Phase research and standards (02_research_and_standards)

> Audience: review

**Product owners:** read [product-owner-guide.md](./product-owner-guide.md). Subagents used in this phase: [subagents/](./subagents/README.md).

## Purpose

Capture authoritative standards (framework docs, accessibility, design tokens) in standards-snapshot.yaml before any journey or feature design.

## When this phase starts

Phase 01 is approved and phase 02 interview is confirmed.

## When this phase ends

standards-snapshot.yaml is recorded and phase is approved.

## What happens (step by step)

1. Detect project stack from delivery.config.yaml.
2. Fetch or cite official documentation URLs for the stack.
3. Create docs/delivery/research/standards-snapshot.yaml with standard_id entries.
4. Create design-standards-decision.yaml and role-registry.yaml when design authority applies.
5. Answer phase 02 interview (design standards authority).
6. Register research_standards_snapshot evidence and approve phase.

## Artifacts produced

- `docs/delivery/research/standards-snapshot.yaml`
- `docs/delivery/research/design-standards-decision.yaml`
- `phases/02_research_and_standards/subagents/`

## Required evidence (approval gate)

- `research_standards_snapshot` (approval_file, browser_snapshot)


## Interview gate

Before this phase begins, you must answer the questions in [interview-gate.yaml](./interview-gate.yaml). The agent asks you in chat and records answers via CLI.


## Roles

| Role | Responsibility |
|------|----------------|
| Product owner / stakeholder | Validate accessibility level, stack standards, and design authority choices. |
| AI agent (Cursor) | Research official docs, draft snapshot, register evidence, run validate. |

## Official documentation basis

See [official-doc-manifest.yaml](./official-doc-manifest.yaml) for the full research matrix. Per-rule fetched excerpts:

- **`laravel_release_and_support_policy`** (official docs) — [https://laravel.com/docs/13.x/releases](https://laravel.com/docs/13.x/releases) — cache [`packages/official-docs/sources/laravel/laravel-13-releases.md`](../../packages/official-docs/sources/laravel/laravel-13-releases.md) — excerpt: "description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things."
- **`php_support_lifecycle`** (official docs) — [https://www.php.net/supported-versions.php](https://www.php.net/supported-versions.php) — cache [`packages/official-docs/sources/php/php-supported-versions.md`](../../packages/official-docs/sources/php/php-supported-versions.md) — excerpt: "PHP is a popular general-purpose scripting language that powers everything from your blog to the most popular websites in the world. Downloads Documentation Get Involved Help Search docs International PHP Conference Munich 2026 Getting Started Introduction A simple tutorial Language Reference Basic syntax Types Variables Constants Expressions Opera"
- **`composer_lock_authority`** (official docs) — [https://getcomposer.org/doc/01-basic-usage.md](https://getcomposer.org/doc/01-basic-usage.md) — cache [`packages/official-docs/sources/composer/composer-basic-usage.md`](../../packages/official-docs/sources/composer/composer-basic-usage.md) — excerpt: "A Dependency Manager for PHP For our basic usage introduction, we will be installing monolog/monolog , a logging library. If you have not yet installed Composer, refer to the Intro chapter."
- **`composer_platform_detection`** (official docs) — [https://getcomposer.org/doc/articles/composer-platform-dependencies.md](https://getcomposer.org/doc/articles/composer-platform-dependencies.md) — cache [`packages/official-docs/sources/composer/composer-platform-dependencies.md`](../../packages/official-docs/sources/composer/composer-platform-dependencies.md) — excerpt: "A Dependency Manager for PHP Composer makes information about the environment Composer runs in available as virtual packages. This allows other packages to define dependencies ( require , conflict , provide , replace ) on different aspects of the platform, like PHP, extensions or system libraries, including version constraints."
- **`frontend_lockfile_detection`** (official docs) — [https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/) — cache [`packages/official-docs/sources/npm/npm-package-lock.md`](../../packages/official-docs/sources/npm/npm-package-lock.md) — excerpt: "A manifestation of the manifest npm Docs npmjs.com Status Support Site navigation About npm Getting started Setting up your npm user account Creating a new user account on the public registry Creating a strong password Receiving a one-time password over email About two-factor authentication Configuring two-factor authentication Accessing npm using "
- **`laravel_test_layers`** (official docs) — [https://laravel.com/docs/13.x/testing](https://laravel.com/docs/13.x/testing) — cache [`packages/official-docs/sources/laravel/laravel-13-testing.md`](../../packages/official-docs/sources/laravel/laravel-13-testing.md) — excerpt: "description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things."
- **`laravel_http_tests`** (official docs) — [https://laravel.com/docs/13.x/http-tests](https://laravel.com/docs/13.x/http-tests) — cache [`packages/official-docs/sources/laravel/laravel-13-http-tests.md`](../../packages/official-docs/sources/laravel/laravel-13-http-tests.md) — excerpt: "description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things."
- **`laravel_database_tests`** (official docs) — [https://laravel.com/docs/13.x/database-testing](https://laravel.com/docs/13.x/database-testing) — cache [`packages/official-docs/sources/laravel/laravel-13-database-testing.md`](../../packages/official-docs/sources/laravel/laravel-13-database-testing.md) — excerpt: "description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things."
- **`laravel_browser_tests`** (official docs) — [https://laravel.com/docs/13.x/dusk](https://laravel.com/docs/13.x/dusk) — cache [`packages/official-docs/sources/laravel/laravel-13-dusk.md`](../../packages/official-docs/sources/laravel/laravel-13-dusk.md) — excerpt: "description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things."
- **`laravel_deployment_operations`** (official docs) — [https://laravel.com/docs/13.x/deployment](https://laravel.com/docs/13.x/deployment) — cache [`packages/official-docs/sources/laravel/laravel-13-deployment.md`](../../packages/official-docs/sources/laravel/laravel-13-deployment.md) — excerpt: "description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things."
- **`laravel_isolated_migrations`** (official docs) — [https://laravel.com/docs/13.x/migrations](https://laravel.com/docs/13.x/migrations) — cache [`packages/official-docs/sources/laravel/laravel-13-migrations.md`](../../packages/official-docs/sources/laravel/laravel-13-migrations.md) — excerpt: "description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things."
- **`laravel_queues_after_commit`** (official docs) — [https://laravel.com/docs/13.x/queues](https://laravel.com/docs/13.x/queues) — cache [`packages/official-docs/sources/laravel/laravel-13-queues.md`](../../packages/official-docs/sources/laravel/laravel-13-queues.md) — excerpt: "description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things."
- **`whatwg_html_authority`** (industry standard) — [https://html.spec.whatwg.org/multipage/](https://html.spec.whatwg.org/multipage/) — cache [`packages/official-docs/sources/whatwg/html-living-standard.md`](../../packages/official-docs/sources/whatwg/html-living-standard.md) — excerpt: "HTML Standard HTML Living Standard — Last Updated 13 July 2026 One-Page Version html.spec.whatwg.org Multipage Version /multipage Version for Web Devs /dev PDF Version /print.pdf Translations 日本語 • 简体中文 FAQ on GitHub Chat on Matrix Contribute on GitHub whatwg/html repository Commits on GitHub Snapshot as of this commit Open Issues filed on GitHub O"
- **`ietf_http_semantics`** (industry standard) — [https://www.rfc-editor.org/rfc/rfc9110.html](https://www.rfc-editor.org/rfc/rfc9110.html) — cache [`packages/official-docs/sources/ietf/rfc-9110-http-semantics.md`](../../packages/official-docs/sources/ietf/rfc-9110-http-semantics.md) — excerpt: "The Hypertext Transfer Protocol (HTTP) is a stateless application-level protocol for distributed, collaborative, hypertext information systems. This document describes the overall architecture of HTTP, establishes common terminology, and defines aspects of the protocol that are shared by all versions."
- **`accessibility_iterative_lifecycle`** (industry standard) — [https://www.w3.org/WAI/planning/involving-users/](https://www.w3.org/WAI/planning/involving-users/) — cache [`packages/official-docs/sources/wai/wai-involving-users.md`](../../packages/official-docs/sources/wai/wai-involving-users.md) — excerpt: "This page gets you started reaping the benefits of involving people with disabilities early and throughout different types of projects. Web Accessibility Initiative (WAI) homepage Strategies, standards, resources to make the Web accessible to people with disabilities Menu Get Involved About W3C WAI Search: Accessibility Fundamentals Planning &amp; "
- **`owasp_samm_lifecycle_security`** (industry standard) — [https://owaspsamm.org/about/](https://owaspsamm.org/about/) — cache [`packages/official-docs/sources/owasp/owasp-samm-about.md`](../../packages/official-docs/sources/owasp/owasp-samm-about.md) — excerpt: "About SAMM What is SAMM The team The Model Docs Blog Community User Day SAMM Users Practitioners Sponsors Benchmark What is OWASP SAMM? SAMM stands for Software Assurance Maturity Model."
- **`software_lifecycle_process_flexibility`** (industry standard) — [https://www.iso.org/standard/90219.html](https://www.iso.org/standard/90219.html) — cache [`packages/official-docs/sources/iso/iso-12207-2026-public-scope.md`](../../packages/official-docs/sources/iso/iso-12207-2026-public-scope.md) — excerpt: "Systems and software engineering — Software life cycle processes Preview this standard in our Online Browsing Platform (OBP) This document establishes a common framework for software life cycle processes. Its terminology can be referenced and applied across the software industry."
- **`stack_standards_mirror`** (official docs) — [https://herd.laravel.com/docs/macos/getting-started/installation](https://herd.laravel.com/docs/macos/getting-started/installation) — cache [`packages/official-docs/sources/laravel/herd-installation.md`](../../packages/official-docs/sources/laravel/herd-installation.md) — excerpt: "Herd is a blazing fast, native Laravel and PHP development environment for macOS. It provides everything that you need to get started with Laravel development."
- **`human_centred_design_authority`** (industry standard) — [https://www.iso.org/standard/77520.html](https://www.iso.org/standard/77520.html) — cache [`packages/official-docs/sources/iso/iso-9241-210-context-of-use.md`](../../packages/official-docs/sources/iso/iso-9241-210-context-of-use.md) — excerpt: "Ergonomics of human-system interaction — Part 210: Human-centred design for interactive systems This document provides requirements and recommendations for human-centred design principles and activities throughout the life cycle of computer-based interactive systems. It is intended to be used by those managing design processes, and is concerned wit"
- **`wcag_accessibility_floor`** (industry standard) — [https://www.w3.org/TR/WCAG22/](https://www.w3.org/TR/WCAG22/) — cache [`packages/official-docs/sources/wcag/wcag-22-spec.md`](../../packages/official-docs/sources/wcag/wcag-22-spec.md) — excerpt: "Web Content Accessibility Guidelines (WCAG) 2.2 covers a wide range of recommendations for making web content more accessible. Following these guidelines will make content more accessible to a wider range of people with disabilities, including accommodations for blindness and low vision, deafness and hearing loss, limited movement, speech disabilit"
- **`design_tokens_format`** (industry standard) — [https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/) — cache [`packages/official-docs/sources/design_tokens/w3c-dtcg-format-2025.10.md`](../../packages/official-docs/sources/design_tokens/w3c-dtcg-format-2025.10.md) — excerpt: "This document describes the technical specification for a file format to exchange design tokens between different tools."
- **`wai_aria_interaction_patterns`** (industry standard) — [https://www.w3.org/WAI/ARIA/apg/](https://www.w3.org/WAI/ARIA/apg/) — cache [`packages/official-docs/sources/wai/wai-aria-apg.md`](../../packages/official-docs/sources/wai/wai-aria-apg.md) — excerpt: "Accessibility resources free online from the international standards organization: W3C Web Accessibility Initiative (WAI). How to build accessibility semantics into web patterns and widgets Learn how to make accessible web components and widgets with ARIA roles, states and properties and by implementing keyboard support."
- **`cursor_subagents_delegation`** (official docs) — [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — cache [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — excerpt: "Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent."
- **`npm_package_json_version_authority`** (official docs) — [https://docs.npmjs.com/cli/v11/configuring-npm/package-json](https://docs.npmjs.com/cli/v11/configuring-npm/package-json) — cache [`packages/official-docs/sources/npm/npm-package-json.md`](../../packages/official-docs/sources/npm/npm-package-json.md) — package version and packed-file boundaries.
- **`npm_semantic_version_authority`** (official docs) — [https://docs.npmjs.com/about-semantic-versioning](https://docs.npmjs.com/about-semantic-versioning) — cache [`packages/official-docs/sources/npm/npm-semantic-versioning.md`](../../packages/official-docs/sources/npm/npm-semantic-versioning.md) — package compatibility meaning.
- **`npm_publish_authority`** (official docs) — [https://docs.npmjs.com/cli/v11/commands/npm-publish](https://docs.npmjs.com/cli/v11/commands/npm-publish) — cache [`packages/official-docs/sources/npm/npm-publish.md`](../../packages/official-docs/sources/npm/npm-publish.md) — package publication and immutable name/version identity.
- **`npm_unpublish_authority`** (official docs) — [https://docs.npmjs.com/cli/v11/commands/npm-unpublish](https://docs.npmjs.com/cli/v11/commands/npm-unpublish) — cache [`packages/official-docs/sources/npm/npm-unpublish.md`](../../packages/official-docs/sources/npm/npm-unpublish.md) — removal, deprecation preference, and non-reuse.
- **`cursor_plugin_distribution_authority`** (official docs) — [https://cursor.com/docs/reference/plugins](https://cursor.com/docs/reference/plugins) — cache [`packages/official-docs/sources/cursor/cursor-plugins-ref.md`](../../packages/official-docs/sources/cursor/cursor-plugins-ref.md) — plugin manifest, component discovery, marketplace, and submission rules.

## Delivery OS policy (no external official doc)

- **`standards_snapshot`** — Phase 02 requires standards-snapshot.yaml with official doc refs
- **`documentation_first`** — No journey/feature without official doc refs
- **`online_source_verification_limits`** — Treat network verification warnings as fail-open diagnostics, not live authority proof

Rules marked `authority: delivery_os_policy` in the manifest are intentional Delivery OS governance. They are not presented as externally mandated.

## Specialist subagent

`/delivery-router` delegates phase work to the **`delivery-research-standards`** subagent (`.cursor/agents/delivery-research-standards.md`) with isolated context per [Cursor Subagents](https://cursor.com/docs/subagents). The subagent reads `.cursor/skills/delivery-research-standards/SKILL.md` as the workflow contract. After completion, delegate `delivery-verifier` before approval.

## For the AI agent

See [ai-commands.md](./ai-commands.md) — CLI commands the agent runs; you do not need to run these yourself.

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
- **`php_support_lifecycle`** (official docs) — [https://www.php.net/supported-versions.php](https://www.php.net/supported-versions.php) — cache [`packages/official-docs/sources/php/php-supported-versions.md`](../../packages/official-docs/sources/php/php-supported-versions.md)
- **`composer_lock_authority`** (official docs) — [https://getcomposer.org/doc/01-basic-usage.md](https://getcomposer.org/doc/01-basic-usage.md) — cache [`packages/official-docs/sources/composer/composer-basic-usage.md`](../../packages/official-docs/sources/composer/composer-basic-usage.md)
- **`composer_platform_detection`** (official docs) — [https://getcomposer.org/doc/articles/composer-platform-dependencies.md](https://getcomposer.org/doc/articles/composer-platform-dependencies.md) — cache [`packages/official-docs/sources/composer/composer-platform-dependencies.md`](../../packages/official-docs/sources/composer/composer-platform-dependencies.md)
- **`frontend_lockfile_detection`** (official docs) — [https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/) — cache [`packages/official-docs/sources/npm/npm-package-lock.md`](../../packages/official-docs/sources/npm/npm-package-lock.md)
- **`laravel_test_layers`** (official docs) — [https://laravel.com/docs/13.x/testing](https://laravel.com/docs/13.x/testing) — cache [`packages/official-docs/sources/laravel/laravel-13-testing.md`](../../packages/official-docs/sources/laravel/laravel-13-testing.md) — excerpt: "description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things."
- **`laravel_http_tests`** (official docs) — [https://laravel.com/docs/13.x/http-tests](https://laravel.com/docs/13.x/http-tests) — cache [`packages/official-docs/sources/laravel/laravel-13-http-tests.md`](../../packages/official-docs/sources/laravel/laravel-13-http-tests.md) — excerpt: "description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things."
- **`laravel_database_tests`** (official docs) — [https://laravel.com/docs/13.x/database-testing](https://laravel.com/docs/13.x/database-testing) — cache [`packages/official-docs/sources/laravel/laravel-13-database-testing.md`](../../packages/official-docs/sources/laravel/laravel-13-database-testing.md) — excerpt: "description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things."
- **`laravel_browser_tests`** (official docs) — [https://laravel.com/docs/13.x/dusk](https://laravel.com/docs/13.x/dusk) — cache [`packages/official-docs/sources/laravel/laravel-13-dusk.md`](../../packages/official-docs/sources/laravel/laravel-13-dusk.md) — excerpt: "description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things."
- **`laravel_deployment_operations`** (official docs) — [https://laravel.com/docs/13.x/deployment](https://laravel.com/docs/13.x/deployment) — cache [`packages/official-docs/sources/laravel/laravel-13-deployment.md`](../../packages/official-docs/sources/laravel/laravel-13-deployment.md) — excerpt: "description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things."
- **`laravel_isolated_migrations`** (official docs) — [https://laravel.com/docs/13.x/migrations](https://laravel.com/docs/13.x/migrations) — cache [`packages/official-docs/sources/laravel/laravel-13-migrations.md`](../../packages/official-docs/sources/laravel/laravel-13-migrations.md) — excerpt: "description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things."
- **`laravel_queues_after_commit`** (official docs) — [https://laravel.com/docs/13.x/queues](https://laravel.com/docs/13.x/queues) — cache [`packages/official-docs/sources/laravel/laravel-13-queues.md`](../../packages/official-docs/sources/laravel/laravel-13-queues.md) — excerpt: "description: Laravel is a PHP web application framework with expressive, elegant syntax. We&#39;ve already laid the foundation — freeing you to create without sweating the small things."
- **`whatwg_html_authority`** (industry standard) — [https://html.spec.whatwg.org/multipage/](https://html.spec.whatwg.org/multipage/) — cache [`packages/official-docs/sources/whatwg/html-living-standard.md`](../../packages/official-docs/sources/whatwg/html-living-standard.md)
- **`ietf_http_semantics`** (industry standard) — [https://www.rfc-editor.org/rfc/rfc9110.html](https://www.rfc-editor.org/rfc/rfc9110.html) — cache [`packages/official-docs/sources/ietf/rfc-9110-http-semantics.md`](../../packages/official-docs/sources/ietf/rfc-9110-http-semantics.md)
- **`accessibility_iterative_lifecycle`** (industry standard) — [https://www.w3.org/WAI/planning/involving-users/](https://www.w3.org/WAI/planning/involving-users/) — cache [`packages/official-docs/sources/wai/wai-involving-users.md`](../../packages/official-docs/sources/wai/wai-involving-users.md)
- **`owasp_samm_lifecycle_security`** (industry standard) — [https://owaspsamm.org/about/](https://owaspsamm.org/about/) — cache [`packages/official-docs/sources/owasp/owasp-samm-about.md`](../../packages/official-docs/sources/owasp/owasp-samm-about.md)
- **`software_lifecycle_process_flexibility`** (industry standard) — [https://www.iso.org/standard/90219.html](https://www.iso.org/standard/90219.html) — cache [`packages/official-docs/sources/iso/iso-12207-2026-public-scope.md`](../../packages/official-docs/sources/iso/iso-12207-2026-public-scope.md)
- **`stack_standards_mirror`** (official docs) — [https://herd.laravel.com/docs/macos/getting-started/installation](https://herd.laravel.com/docs/macos/getting-started/installation) — cache [`packages/official-docs/sources/laravel/herd-installation.md`](../../packages/official-docs/sources/laravel/herd-installation.md) — excerpt: "export const InlineNewsletterForm = ({id}) => <div className="newsletter-card-container"> <div className="newsletter-card-content"> <h1 className="font-medium text-2xl sm:text-3xl text-gray-800 dark:text-white">Laravel Herd Quick Wins</h1> <div className="text-lg text-gray-800 dark:text-white mb-4">Make the most of Herd in your first week — even if"
- **`human_centred_design_authority`** (industry standard) — [https://www.iso.org/standard/77520.html](https://www.iso.org/standard/77520.html) — cache [`packages/official-docs/sources/iso/iso-9241-210-context-of-use.md`](../../packages/official-docs/sources/iso/iso-9241-210-context-of-use.md) — excerpt: "Ergonomics of human-system interaction — Part 11: Usability: Definitions and concepts ISO 9241-11:2018 provides a framework for understanding the concept of usability and applying it to situations where people use interactive systems, and other types of systems (including built environments), and products (including industrial and consumer products"
- **`wcag_accessibility_floor`** (industry standard) — [https://www.w3.org/TR/WCAG22/](https://www.w3.org/TR/WCAG22/) — cache [`packages/official-docs/sources/wcag/wcag-22-spec.md`](../../packages/official-docs/sources/wcag/wcag-22-spec.md)
- **`design_tokens_format`** (industry standard) — [https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/) — cache [`packages/official-docs/sources/design_tokens/w3c-dtcg-format-2025.10.md`](../../packages/official-docs/sources/design_tokens/w3c-dtcg-format-2025.10.md)
- **`wai_aria_interaction_patterns`** (industry standard) — [https://www.w3.org/WAI/ARIA/apg/](https://www.w3.org/WAI/ARIA/apg/) — cache [`packages/official-docs/sources/wai/wai-aria-apg.md`](../../packages/official-docs/sources/wai/wai-aria-apg.md)
- **`std-npm-package-json-version`** (official docs) — [https://docs.npmjs.com/cli/v11/configuring-npm/package-json](https://docs.npmjs.com/cli/v11/configuring-npm/package-json) — cache [`packages/official-docs/sources/npm/npm-package-json.md`](../../packages/official-docs/sources/npm/npm-package-json.md)
- **`std-npm-semantic-versioning`** (official docs) — [https://docs.npmjs.com/about-semantic-versioning](https://docs.npmjs.com/about-semantic-versioning) — cache [`packages/official-docs/sources/npm/npm-semantic-versioning.md`](../../packages/official-docs/sources/npm/npm-semantic-versioning.md)
- **`std-npm-publish`** (official docs) — [https://docs.npmjs.com/cli/v11/commands/npm-publish](https://docs.npmjs.com/cli/v11/commands/npm-publish) — cache [`packages/official-docs/sources/npm/npm-publish.md`](../../packages/official-docs/sources/npm/npm-publish.md)
- **`std-npm-unpublish`** (official docs) — [https://docs.npmjs.com/cli/v11/commands/npm-unpublish](https://docs.npmjs.com/cli/v11/commands/npm-unpublish) — cache [`packages/official-docs/sources/npm/npm-unpublish.md`](../../packages/official-docs/sources/npm/npm-unpublish.md)
- **`std-cursor-plugin-distribution`** (official docs) — [https://cursor.com/docs/reference/plugins](https://cursor.com/docs/reference/plugins) — cache [`packages/official-docs/sources/cursor/cursor-plugins-ref.md`](../../packages/official-docs/sources/cursor/cursor-plugins-ref.md) — excerpt: "Reference documentation for building, structuring, and submitting Cursor plugins. Plugins package rules, skills, agents, commands, MCP servers, and hooks into distributable bundles that work in the Cursor IDE."
- **`std-cursor-hooks-fail-closed`** (official docs) — [https://cursor.com/docs/hooks](https://cursor.com/docs/hooks) — cache [`packages/official-docs/sources/cursor/cursor-hooks.md`](../../packages/official-docs/sources/cursor/cursor-hooks.md) — excerpt: "Hooks let you observe, control, and extend the agent loop using custom scripts. Define hooks in `hooks.json` files at the project or user level, or install them through plugins from **Customize**."
- **`std-cursor-agent-ask-questions`** (official docs) — [https://cursor.com/docs/agent/overview](https://cursor.com/docs/agent/overview) — cache [`packages/official-docs/sources/cursor/cursor-agent-overview.md`](../../packages/official-docs/sources/cursor/cursor-agent-overview.md) — excerpt: "Agent is Cursor's assistant that can complete complex coding tasks independently, run terminal commands, and edit code. Access in sidepane with Cmd+I."
- **`std-cursor-plan-mode-questions`** (official docs) — [https://cursor.com/docs/agent/plan-mode](https://cursor.com/docs/agent/plan-mode) — cache [`packages/official-docs/sources/cursor/cursor-plan-mode.md`](../../packages/official-docs/sources/cursor/cursor-plan-mode.md) — excerpt: "Plan Mode creates detailed implementation plans before writing any code. Agent researches your codebase, asks clarifying questions, and generates a reviewable plan you can edit before building."
- **`std-cursor-acp-ask-question`** (official docs) — [https://cursor.com/docs/cli/acp](https://cursor.com/docs/cli/acp) — cache [`packages/official-docs/sources/cursor/cursor-acp.md`](../../packages/official-docs/sources/cursor/cursor-acp.md)
- **`std-cursor-model-tool-claims`** (official docs) — [https://cursor.com/docs/models/cursor-composer-2-5](https://cursor.com/docs/models/cursor-composer-2-5) — cache [`packages/official-docs/sources/cursor/cursor-model-composer-2-5.md`](../../packages/official-docs/sources/cursor/cursor-model-composer-2-5.md) — excerpt: "Composer 2.5 is Cursor's own agentic model. It builds on [Composer 2](/blog/composer-2) with stronger intelligence on long agentic tasks, better effort calibration, tool selection, intent understanding, and reliability."
- **`std-nist-sp-800-53-ac-au`** (industry standard) — [https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final) — cache [`packages/official-docs/sources/nist/nist-sp-800-53-r5-public-scope.md`](../../packages/official-docs/sources/nist/nist-sp-800-53-r5-public-scope.md)
- **`std-owasp-authorization`** (industry standard) — [https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) — cache [`packages/official-docs/sources/owasp/owasp-authorization-cheat-sheet.md`](../../packages/official-docs/sources/owasp/owasp-authorization-cheat-sheet.md)
- **`std-fips-180-4-sha2`** (industry standard) — [https://csrc.nist.gov/pubs/fips/180-4/upd1/final](https://csrc.nist.gov/pubs/fips/180-4/upd1/final) — cache [`packages/official-docs/sources/nist/nist-fips-180-4-sha2.md`](../../packages/official-docs/sources/nist/nist-fips-180-4-sha2.md)
- **`std-json-schema-2020-12`** (industry standard) — [https://json-schema.org/draft/2020-12/json-schema-validation](https://json-schema.org/draft/2020-12/json-schema-validation) — cache [`packages/official-docs/sources/json-schema/json-schema-2020-12-validation.md`](../../packages/official-docs/sources/json-schema/json-schema-2020-12-validation.md)
- **`cursor_subagents_delegation`** (official docs) — [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — cache [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — excerpt: "Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent."

## Delivery OS policy (no external official doc)

- **`standards_snapshot`** — Phase 02 requires standards-snapshot.yaml with official doc refs
- **`documentation_first`** — No journey/feature without official doc refs
- **`online_source_verification_limits`** — Treat network verification warnings as fail-open diagnostics, not live authority proof

Rules marked `authority: delivery_os_policy` in the manifest are intentional Delivery OS governance. They are not presented as externally mandated.

## Specialist subagent

`/delivery-router` delegates phase work to the **`delivery-research-standards`** subagent (`.cursor/agents/delivery-research-standards.md`) with isolated context per [Cursor Subagents](https://cursor.com/docs/subagents). The subagent reads `.cursor/skills/delivery-research-standards/SKILL.md` as the workflow contract. After completion, delegate `delivery-verifier` before approval.

## For the AI agent

See [ai-commands.md](./ai-commands.md) — CLI commands the agent runs; you do not need to run these yourself.

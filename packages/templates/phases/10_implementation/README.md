# Phase implementation (10_implementation)

> Audience: review

**Product owners:** read [product-owner-guide.md](./product-owner-guide.md). Subagents used in this phase: [subagents/](./subagents/README.md).

## Purpose

Implement production code per trace rows with tests and CI checks.

## When this phase starts

Phase 09 is approved and phase 10 interview is confirmed.

## When this phase ends

Code merged, test_result and github_check evidence registered.

## What happens (step by step)

1. Answer phase 10 interview (implementation assumptions, integration behavior).
2. Implement features per trace rows with official doc refs.
3. Run test suite and CI checks.
4. Register implementation_test_result and github_check evidence.

## Artifacts produced

- `Application code`
- `docs/delivery/implementation/implementation-trace.yaml`
- `phases/10_implementation/subagents/`

## Required evidence (approval gate)

- `implementation_test_result` (test_result)
- `implementation_github_check` (github_check)


## Interview gate

Before this phase begins, you must answer the questions in [interview-gate.yaml](./interview-gate.yaml). The agent asks you in chat and records answers via CLI.


## Roles

| Role | Responsibility |
|------|----------------|
| Product owner / stakeholder | Available for scope questions; does not write code. |
| AI agent (Cursor) | Implement per delivery-implementation skill, run tests, register evidence. |

## Official documentation basis

See [official-doc-manifest.yaml](./official-doc-manifest.yaml) for the full research matrix. Per-rule fetched excerpts:

- **`stack_official_docs`** (official docs) — [https://herd.laravel.com/docs/macos/getting-started/installation](https://herd.laravel.com/docs/macos/getting-started/installation) — cache [`packages/official-docs/sources/laravel/herd-installation.md`](../../packages/official-docs/sources/laravel/herd-installation.md) — excerpt: "export const InlineNewsletterForm = ({id}) => <div className="newsletter-card-container"> <div className="newsletter-card-content"> <h1 className="font-medium text-2xl sm:text-3xl text-gray-800 dark:text-white">Laravel Herd Quick Wins</h1> <div className="text-lg text-gray-800 dark:text-white mb-4">Make the most of Herd in your first week — even if"
- **`shopify_theme_check`** (official docs) — [https://shopify.dev/docs/storefronts/themes/tools/theme-check/index](https://shopify.dev/docs/storefronts/themes/tools/theme-check/index) — cache [`packages/official-docs/sources/shopify/shopify-theme-check.md`](../../packages/official-docs/sources/shopify/shopify-theme-check.md) — excerpt: "title: Theme Check description: Check your theme's Liquid and JSON to identify errors and apply best practices."
- **`cursor_subagents_delegation`** (official docs) — [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — cache [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — excerpt: "Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent."

## Delivery OS policy (no external official doc)

- **`test_and_ci_evidence`** — test_result and github_check evidence required

Rules marked `authority: delivery_os_policy` in the manifest are intentional Delivery OS governance. They are not presented as externally mandated.

## Specialist subagent

`/delivery-router` delegates phase work to the **`delivery-implementation`** subagent (`.cursor/agents/delivery-implementation.md`) with isolated context per [Cursor Subagents](https://cursor.com/docs/subagents). The subagent reads `.cursor/skills/delivery-implementation/SKILL.md` as the workflow contract. After completion, delegate `delivery-verifier` before approval.

## For the AI agent

See [ai-commands.md](./ai-commands.md) — CLI commands the agent runs; you do not need to run these yourself.

# Phase project setup (00_project_setup)

> Audience: review

**Product owners:** read [product-owner-guide.md](./product-owner-guide.md) first. Subagents used in this phase: [subagents/](./subagents/README.md).

## Purpose

Initialize project governance: delivery.config.yaml, progress.yaml, registry.yaml, Cursor plugin installation (skills, rules, hooks), and phase specialist subagents in `.cursor/agents/`.

## When this phase starts

A new or existing repo adopts Delivery OS.

## When this phase ends

Setup wizard completes, adapter is locked, and plugin assets (including subagents) are installed.

## What happens (step by step)

1. Install @delivery-os/toolkit and run delivery-os install-plugin (copies skills, rules, hooks, and subagents to `.cursor/`).
2. Run delivery-os init --from-detect to scaffold docs/delivery/ and phases/.
3. Run delivery-os setup with full governance mode.
4. Lock adapter when stack and adapters are agreed.
5. Confirm `.cursor/agents/` contains phase specialist subagents and `delivery-verifier` (manifest rule `cursor_subagents_delegation`).

## Artifacts produced

- `delivery.config.yaml`
- `docs/delivery/progress.yaml`
- `docs/delivery/registry.yaml`
- `.cursor/skills/`
- `.cursor/rules/`
- `.cursor/agents/`
- `phases/00_project_setup/subagents/`

## Required evidence (approval gate)

- None required beyond phase approval


## Interview gate

This phase has no PO interview gate — infrastructure setup only. Per-phase interviews begin in phase 01.


## Roles

| Role | Responsibility |
|------|----------------|
| Product owner / stakeholder | Awareness only — no decisions required in this phase. See product-owner-guide.md. |
| AI agent (Cursor) | Run setup wizard, install plugin (skills + subagents), validate, lock adapter; delegate phase work via `/delivery-router` → specialist subagent. |

## Official documentation basis

See [official-doc-manifest.yaml](./official-doc-manifest.yaml) for the full research matrix. Per-rule fetched excerpts:

- **`cursor_plugin_install`** (official docs) — [https://cursor.com/docs/reference/plugins](https://cursor.com/docs/reference/plugins) — cache [`packages/official-docs/sources/cursor/cursor-plugins-ref.md`](../../packages/official-docs/sources/cursor/cursor-plugins-ref.md) — excerpt: "Reference documentation for building, structuring, and submitting Cursor plugins. Plugins package rules, skills, agents, commands, MCP servers, and hooks into distributable bundles that work in the Cursor IDE."
- **`cursor_rules_governance`** (official docs) — [https://cursor.com/docs/rules](https://cursor.com/docs/rules) — cache [`packages/official-docs/sources/cursor/cursor-rules.md`](../../packages/official-docs/sources/cursor/cursor-rules.md) — excerpt: "Rules provide system-level instructions to Agent. They bundle prompts, scripts, and more together, making it easy to manage and share workflows across your team."
- **`cursor_subagents_delegation`** (official docs) — [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — cache [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — excerpt: "Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent."

## Delivery OS policy (no external official doc)

- **`setup_wizard`** — delivery-os setup orchestrates init, config, adapter lock
- **`progress_yaml_canonical`** — progress.yaml is canonical machine state

Rules marked `authority: delivery_os_policy` in the manifest are intentional Delivery OS governance. They are not presented as externally mandated.

## Specialist subagent

`/delivery-router` delegates phase work to the **`delivery-orchestrator`** subagent (`.cursor/agents/delivery-orchestrator.md`) with isolated context per [Cursor Subagents](https://cursor.com/docs/subagents). The subagent reads `.cursor/skills/delivery-orchestrator/SKILL.md` as the workflow contract. After completion, delegate `delivery-verifier` before approval.

## For the AI agent

See [ai-commands.md](./ai-commands.md) — CLI commands the agent runs; you do not need to run these yourself.

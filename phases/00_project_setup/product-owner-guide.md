# Phase 00 — Project setup (for product owners)

> Audience: review

## Research basis

Every step in this phase maps to a row in [official-doc-manifest.yaml](./official-doc-manifest.yaml). Cross-phase audit: [OFFICIAL_DOC_RESEARCH_REVIEW.md](../OFFICIAL_DOC_RESEARCH_REVIEW.md) (phase 00 rows only).

External authority toolkit caches under `packages/official-docs/sources/` are **HTTP-fetched** (not hand-written summaries). Each verified cache contains a **Fetched public source** excerpt and **Delivery OS interpretation**. Run `npm run validate:verified-sources` before approval.

Authority types follow [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md):

- **Official documentation** — vendor sources cited in the manifest
- **Delivery OS policy** — explicit internal governance; not presented as an external mandate

## In one sentence

The delivery team bootstraps Cursor governance into the repo, then delegates phase 00 execution to the **`delivery-orchestrator`** specialist subagent — because subagent files must exist before delegation can run, and Cursor’s official docs recommend isolated subagent context for multi-step phase work.

You are **not interviewed** in this phase. The delivery team runs setup; you read this guide to understand what is being put in place.

## What happens (summary)

**1. Bootstrap — install governance assets (one-time)**

Run `delivery-os install-plugin` to copy skills, rules, hooks, and phase specialist subagents into `.cursor/`. This must happen first — subagents cannot delegate work until their files exist on disk.

**2. Execute phase 00 — via `delivery-orchestrator` subagent**

After bootstrap, the team runs `/delivery-router` in Cursor. The router delegates to the **`delivery-orchestrator`** subagent (phase 00 specialist). That subagent runs the setup wizard, locks the adapter, and initializes `progress.yaml` / `registry.yaml` — not the parent agent inline.

**3. Verify — confirm outcomes**

Confirm all manifest-backed outcomes in the checklist below. **`delivery-verifier`** subagent runs readonly checks after setup completes — see [subagents/delivery-verifier.md](./subagents/delivery-verifier.md). No PO interview is required.

Details for each part — including official doc sources — are below.

---

## What happens in phase 00 (and why)

### Bootstrap — install Cursor governance assets

These outcomes come from a single `delivery-os install-plugin` run. They are listed separately because each maps to a manifest rule, but they are **not** delegated to a subagent — the subagent files do not exist yet.

#### Install the Delivery OS Cursor plugin

**What we do:** Run `delivery-os install-plugin` so Delivery OS skills, rules, hooks, and prompt cards are copied into your repository’s `.cursor/` folder.

**Why (official documentation):** The fetched source states: Reference documentation for building, structuring, and submitting Cursor plugins. Plugins package rules, skills, agents, commands, MCP servers, and hooks into distributable bundles that work in the Cursor IDE.

**Source:** [cursor.com/docs/reference/plugins](https://cursor.com/docs/reference/plugins) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-plugins-ref.md`](../../packages/official-docs/sources/cursor/cursor-plugins-ref.md) — manifest rule: `cursor_plugin_install`

---

#### Install managed Cursor rules for governance

**What we do:** Sync `.cursor/rules/*.mdc` files that tell the AI agent when to validate, interview, and stop on governance gates.

**Why (official documentation):** The fetched source states: Rules provide system-level instructions to Agent. They bundle prompts, scripts, and more together, making it easy to manage and share workflows across your team. Project rules live in `.cursor/rules`, version-controlled and scoped to your codebase.

**Source:** [cursor.com/docs/rules](https://cursor.com/docs/rules) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-rules.md`](../../packages/official-docs/sources/cursor/cursor-rules.md) — manifest rule: `cursor_rules_governance`

---

#### Install phase specialist subagents

**What we do:** Copy phase specialist **subagents** into `.cursor/agents/` (e.g. `delivery-orchestrator`, `delivery-discovery`). This is part of `install-plugin`, not a separate manual step.

**Why (official documentation):** The fetched source states: Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent.

**Source:** [cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — manifest rule: `cursor_subagents_delegation`

---

### Execute phase 00 — via `delivery-orchestrator` subagent

Once bootstrap is complete, setup work runs through subagent delegation — the same pattern used in every later phase.

Subagent detail: [subagents/delivery-orchestrator.md](./subagents/delivery-orchestrator.md)

#### Run setup wizard and lock configuration

**What we do:** Run `/delivery-router` in Cursor. The router delegates to the **`delivery-orchestrator`** subagent, which runs `delivery-os init`, `delivery-os setup`, and locks the adapter once the stack is agreed. The parent agent does not run these commands inline.

**Why (official documentation + Delivery OS policy):** Cursor recommends subagents for multi-step specialized work with isolated context. Delivery OS requires a validated project configuration and adapter lock before work advances so stack and quality rules cannot drift silently.

**Source:** [cursor.com/docs/subagents](https://cursor.com/docs/subagents) — [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — manifest rules: `cursor_subagents_delegation`, `setup_wizard` — technical steps: [README.md](./README.md)

---

#### Establish canonical project state

**What we do:** The same **`delivery-orchestrator`** subagent run initializes `docs/delivery/progress.yaml` and `registry.yaml` as the single record of current phase, approvals, interview state, and evidence.

**Why (Delivery OS policy):** Delivery OS treats `progress.yaml` as canonical machine state so humans and AI cannot mark phases approved or skip gates by editing markdown alone. This is an explicit product governance decision — not an external standard.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — manifest rule: `progress_yaml_canonical`

---

## No PO interview in this phase

**What we do:** Complete phase 00 without asking you interview questions. The phase 00 [interview-gate.yaml](./interview-gate.yaml) has no domains.

**Why (Delivery OS policy):** Setup is infrastructure only — no product decisions are required from you until a later phase’s own guide applies.

**Source:** [interview-gate.yaml](./interview-gate.yaml) — manifest rule: (none — empty gate for phase 00)

---

## What “done” means for you

Phase 00 is complete when all manifest-backed outcomes are true:

| Outcome | Manifest rule |
|---------|---------------|
| Cursor plugin installed (skills, rules, hooks in `.cursor/`) | `cursor_plugin_install` |
| Managed governance rules active | `cursor_rules_governance` |
| Phase specialist subagents in `.cursor/agents/` | `cursor_subagents_delegation` |
| Setup wizard finished; adapter locked (via `delivery-orchestrator`) | `setup_wizard` |
| `progress.yaml` and delivery structure valid (via `delivery-orchestrator`) | `progress_yaml_canonical` |
| Verified external source caches pass `npm run validate:verified-sources` | (fetch verification) |

No interview answers are required from you. You may approve phase 00 once the delivery team confirms the checklist above.

---

## Common blockers (and what to ask the team)

| Situation | What to ask |
|-----------|-------------|
| Setup seems stuck | “Has bootstrap finished and has `/delivery-router` delegated to `delivery-orchestrator`? Can you show me the locked `delivery.config.yaml` and valid `progress.yaml`?” |
| Team runs setup inline instead of delegating | “Are we using the `delivery-orchestrator` subagent for phase 00, or skipping subagent delegation?” |
| Team skips bootstrap | “Has `delivery-os install-plugin` run? Subagents in `.cursor/agents/` must exist before delegation.” |
| You expected to be interviewed now | “Does phase 00’s interview gate apply to me?” (Answer: no — [interview-gate.yaml](./interview-gate.yaml) is empty.) |

---

## Further reading (this phase only)

- [Subagents used in phase 00](./subagents/README.md) — `delivery-orchestrator` and `delivery-verifier` only.
- [Phase 00 technical guide](./README.md) — full phase spec for the delivery team and agents.
- [Official doc manifest](./official-doc-manifest.yaml) — research matrix for phase 00.
- [Phase index](../README.md) — find other phases’ guides when you reach them.

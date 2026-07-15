# Setup Verification

**Last verified:** 2026-07-10  
**Toolkit version:** 2.5.1 (`@delivery-os/toolkit`)  
**Compliance status:** PASS (80 passed, 0 failed, 1 documented warning)

This document proves that the Delivery OS v2 toolkit setup aligns with official Cursor, Agent Skills, MCP, and stack-specific documentation. Run the verification command locally or in CI to reproduce the proof.

## Verification command

From the toolkit repo root:

```bash
npm run validate:setup
```

Full release-quality sequence:

```bash
npm run docs:fetch -- --force
npm run validate:setup
npm run lint && npm test
npm run eval:router && npm run eval:skills && npm run eval:trigger
npm run validate:fixture
```

Machine-readable output: [`packages/official-docs/compliance-report.json`](../packages/official-docs/compliance-report.json)

CI gate: [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) runs `validate:setup` on every push and pull request.

## Version naming

| Label | Meaning |
|-------|---------|
| **Delivery OS v2** | npm package `@delivery-os/toolkit`, repo folder `delivery-os-v2`, current semver `2.5.1` |
| **Delivery OS v3 (internal)** | Feature era: workspace registry + plugin-only install — not a separate npm major |

## Install topology

```mermaid
flowchart TB
  subgraph toolkit [delivery-os-v2 toolkit repo]
    plugin[packages/delivery-os-plugin]
    cli[src/cli/delivery-os.mjs]
    schemas[packages/schemas]
    official[packages/official-docs/sources]
  end
  subgraph target [Target app repo after install-plugin]
    cursor_skills[.cursor/skills]
    cursor_rules[.cursor/rules]
    cursor_hooks[.cursor/hooks.json]
    cursor_hook_scripts[.cursor/hooks/session-brief.mjs]
    cursor_mcp[.cursor/mcp.json]
    progress[docs/delivery/progress.yaml]
    config[delivery.config.yaml]
  end
  plugin -->|install-plugin| cursor_skills
  plugin --> cursor_rules
  plugin --> cursor_hooks
  plugin --> cursor_hook_scripts
  plugin --> cursor_mcp
  cli --> progress
  cli --> config
```

Canonical bootstrap order (see [DAY1.md](DAY1.md)):

```text
install-plugin → init --from-detect → setup --mode <mode> → validate → /delivery-router
```

## Compliance matrix

Each row maps an implementation decision to its official authority, local path, and automated check ID from `validate:setup`.

| Component | Official source | Local path | Check ID | Status |
|-----------|-----------------|------------|----------|--------|
| Plugin manifest | [Cursor plugins reference](https://cursor.com/docs/reference/plugins) | `packages/delivery-os-plugin/.cursor-plugin/plugin.json` | `plugin.manifest.*` | PASS |
| Skill directory structure (16 skills) | [Agent Skills specification](https://agentskills.io/specification.md) | `packages/delivery-os-plugin/skills/*/SKILL.md` | `skills.count`, `skills.*.name_match` | PASS |
| Skill descriptions | [Agent Skills best practices](https://agentskills.io/skill-creation/best-practices.md) | Each skill `SKILL.md` frontmatter | `skills.*.description` | PASS |
| Router slash-command mode | [Cursor skills](https://cursor.com/docs/skills) | `skills/delivery-router/SKILL.md` | `skills.delivery-router.disable_model_invocation` | PASS |
| Cursor rules (6) | [Cursor rules](https://cursor.com/docs/rules) | `packages/delivery-os-plugin/rules/*.mdc` | `rules.count`, `rules.*.description` | PASS |
| Documentation-first policy | Internal governance | `packages/templates/docs/delivery/documentation-first-policy.md` | `delivery-os validate` feature/journey coverage | PASS |
| Feature artifact gates | Internal governance | `src/lib/governance/feature_artifacts.mjs` | `feature_artifacts.complete` via validate | PASS |
| Journey-step feature coverage | Internal governance | `src/lib/governance/journey_feature_coverage.mjs` | `journey_feature_coverage.complete` via validate | PASS |
| Official doc ref validation | Internal + standards snapshot | `src/lib/governance/official_doc_refs.mjs` | `official_doc_refs.valid` via validate | PASS |
| Always-on governance gate | [Cursor rules](https://cursor.com/docs/rules) | `rules/delivery-governance-gate.mdc` | `rules.governance.always_apply` | PASS |
| Session start hook config | [Cursor hooks](https://cursor.com/docs/hooks) | Plugin: `hooks/hooks.json` → Target: `.cursor/hooks.json` | `hooks.config.parse`, `hooks.session_start.command` | PASS |
| Hook install path | [Cursor hooks](https://cursor.com/docs/hooks) | `src/lib/sync/install_plugin.mjs` | Integration test in `tests/integration/polish.test.mjs` | PASS |
| Session brief script | [Cursor hooks sessionStart output](https://cursor.com/docs/hooks) | `hooks/session-brief.mjs` | `hooks.session_brief.exists` | PASS |
| Frame.io MCP (remote URL) | [Cursor MCP](https://cursor.com/docs/mcp) | `packages/delivery-os-plugin/mcp.json` | `mcp.frameio.url` | PASS |
| Native browser/Herd MCPs | [Cursor MCP](https://cursor.com/docs/mcp) | Documented in `_delivery_os_notes`, not duplicated | `mcp.browser.duplicate` | PASS |
| JSON Schema contracts | Internal + brief contract | `packages/schemas/*.schema.json` | `schemas.count`, `schemas.brief.exists` | PASS |
| Official docs archive | MANIFEST-driven fetch | `packages/official-docs/sources/` | `official_docs.fetch_failed` | PASS (92 pages, 0 failed) |
| Version sync | Internal | `package.json`, `plugin.json`, `DELIVERY_OS_VERSION` | `version.*` | PASS (2.5.1) |
| Router structural evals | [Evaluating skills](https://agentskills.io/skill-creation/evaluating-skills.md) | `skills/delivery-router/evals/` | `evals.delivery-router.*` | PASS |
| Specialist structural evals (4) | [Evaluating skills](https://agentskills.io/skill-creation/evaluating-skills.md) | approval, ui-ux-review, journey-artifacts, implementation | `evals.*.cases` | PASS |
| Herd local dev | [Herd installation](https://herd.laravel.com/docs/macos/getting-started/installation) | `~/.delivery-os/workspaces.yaml`, MCP notes | Documented in gap-analysis | PASS |
| Frame.io V4 API | [Frame.io comments API](https://next.developer.frame.io/platform/api-reference/comments/index.mdx) | `fetch_frameio_comments.mjs` + fixture evals | `npm run eval:router` | PASS |
| WCAG 2.2 UI review | [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) | `validate_wcag_aa.mjs` + 6-item checklist | Scoped subset — see honest limits | PASS (scoped) |
| Shopify Theme Check | [Shopify Theme Check](https://shopify.dev/docs/storefronts/themes/tools/theme-check/index) | `run_theme_check.mjs` | When Shopify CLI present | PASS (conditional) |

## What was fixed in this verification pass

Two hook compliance issues blocked an honest "100% correct" claim and are now resolved:

1. **Truncated `hooks.json`** — plugin bundle had invalid JSON; restored complete config with `version: 1` and `sessionStart` command.
2. **Wrong install path** — `install-plugin` now writes hook config to `.cursor/hooks.json` (Cursor project standard), not `.cursor/hooks/hooks.json`. Hook scripts remain under `.cursor/hooks/`.

## Honest limits

These are intentional or documented boundaries — not failures of the automated verifier.

| Area | Status | Notes |
|------|--------|-------|
| WCAG gate | 6-item AA checklist | Not full 87-criteria W3C conformance |
| Skill structural evals | 5 of 15 skills | Router + 4 specialists; 10 skills documented as unevaluated (`evals.coverage.honest_limit` warning) |
| Golden artifacts | Phases 02, 09, 10, 11 | Templates TBD in `packages/templates/golden/` |
| Cursor marketplace | Not published | Internal `install-plugin` only — by design |
| SDK evals in CI | Main branch + label | Requires `CURSOR_API_KEY` secret |
| Live Frame.io in CI | Optional | Fixture mode always runs; live fetch needs token |

## Custom governance (intentional, not in official docs)

| Rule | Rationale |
|------|-----------|
| 13-phase lifecycle from `progress.yaml` | Autonomous delivery state machine |
| Exhaustive domain interview | Seeds requirements once; router reads answers |
| CLI-only approvals and evidence | Prevents agents corrupting canonical state |
| Journey media uniqueness gates | Defines done per phase |
| Frame.io reconciliation gates | Required stakeholder workflow |
| Legacy source map | Prevents stale docs from becoming truth |

## Refresh procedure

Re-verify setup compliance when changing plugin assets, official doc sources, or release version:

1. `npm run docs:fetch -- --force` — refresh priority-tier official docs
2. `npm run validate:setup` — regenerate compliance report
3. Update this document's **Last verified** date if all checks pass
4. Review [`packages/official-docs/gap-analysis.md`](../packages/official-docs/gap-analysis.md) for any new official-doc deltas

Recommended cadence: before each npm publish and after any Cursor or Agent Skills platform doc changes.

## Related documents

- [docs/INDEX.md](INDEX.md) — documentation hub
- [docs/DAY1.md](DAY1.md) — canonical bootstrap path
- [SETUP_GUIDE.md](../SETUP_GUIDE.md) — full setup reference
- [packages/official-docs/gap-analysis.md](../packages/official-docs/gap-analysis.md) — historical compliance matrix
- [packages/official-docs/INDEX.md](../packages/official-docs/INDEX.md) — official docs archive index

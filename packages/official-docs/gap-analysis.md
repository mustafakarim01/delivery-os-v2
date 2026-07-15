# Delivery OS Gap Analysis vs Official Documentation

**Date:** 2026-07-10 (Phase 3 refresh + setup compliance verification)  
**Toolkit version:** 2.5.1  
**Golden project:** `app.byenshvidevareservice` (phase 06, validate passes)  
**Official docs:** `packages/official-docs/sources/` (92 priority pages)  
**Compliance report:** `packages/official-docs/compliance-report.json` (`npm run validate:setup`)

## Executive summary

Delivery OS v3 + Phase 2 + Phase 3 **close internal-tool compliance gaps** and add universal bootstrap paths (setup modes, stack detection, golden artifacts, eval depth). Automated setup verification (`npm run validate:setup`) confirms plugin, skills, rules, hooks, MCP, schemas, and version sync against official documentation.

**Out of scope (by design):** Cursor marketplace publish — internal `install-plugin` only.

**Custom governance** (13-phase CLI gates, `progress.yaml` canonical state, Frame.io reconciliation rules) is **intentional** and not prescribed by Cursor or Agent Skills docs.

---

## Phase 2 compliance matrix

| # | Official standard | Source doc | Phase 2 status | Verdict |
|---|-------------------|------------|----------------|---------|
| 1 | Skill directory structure | `agentskills/agentskills-spec.md` | 15 skills with `scripts/`, `references/`, `assets/` in plugin bundle | **Resolved** |
| 2 | Skill best practices | `agentskills/agentskills-best-practices.md` | Output templates, phase contracts, PDF/browser/Theme Check/WCAG validators | **Resolved** (scoped WCAG AA subset) |
| 3 | Skill evaluation | `agentskills/agentskills-evaluating.md` | Brief-proxy + SDK with/without-skill + structural + trigger query evals for router + 4 specialists | **Resolved** — SDK requires `CURSOR_API_KEY` |
| 4 | Progressive disclosure | `agentskills/agentskills-spec.md` | Short SKILL.md + `references/` per skill | **Resolved** |
| 5 | Slash commands | `cursor/cursor-skills.md` | `disable-model-invocation: true` on `delivery-router` | **Resolved** |
| 6 | Cursor plugin model | `cursor/cursor-plugins-ref.md` | Plugin-only `install-plugin`; `sync-cursor` deprecated alias | **Resolved** (local install; marketplace N/A) |
| 7 | Cursor MCP | `cursor/cursor-mcp.md` | Project `.cursor/mcp.json` (Frame.io + notes for native browser/Herd) | **Resolved** |
| 8 | Cursor hooks | `cursor/cursor-hooks.md` | `sessionStart` → `delivery-os brief --quiet`; config at `.cursor/hooks.json`; scripts under `.cursor/hooks/` | **Resolved** — verified by `npm run validate:setup` + install-plugin integration test |
| 9 | MCP architecture | `mcp/mcp-intro.md` | Brief lists MCP actions; Frame.io official MCP URL | **Resolved** |
| 10 | Frame.io V4 API | `frameio/frameio-comments-list.mdx` | `fetch_frameio_comments.mjs` + fixture mode + router structural eval | **Resolved** |
| 11 | Herd local dev | `laravel/herd-installation.md` | `~/.delivery-os/workspaces.yaml` + `herd_domain` | **Resolved** |
| 12 | WCAG 2.2 | `wcag/wcag-22-spec.md` | `validate_wcag_aa.mjs` on 6-item AA checklist + progress evidence gate | **Resolved** (scoped subset, not full 87 criteria) |
| 13 | Shopify Theme Check | `shopify/shopify-theme-check.md` | `run_theme_check.mjs` in implementation skill | **Resolved** when Shopify CLI present |
| 14 | Brief machine output | v3 plan deliverable | `delivery-os brief --json` + `packages/schemas/brief.schema.json` | **Resolved** |

---

## Phase 3 deliverables

| Deliverable | Location |
|-------------|----------|
| Specialist SDK evals | `npm run eval:skills:sdk` + `evals/sdk-evals.json` per specialist skill |
| Description trigger evals | `npm run eval:trigger` + `evals/trigger-queries.json` (20 queries/skill) |
| Setup modes | `delivery-os setup --mode light\|standard\|full` |
| Stack detection | `delivery-os init --from-detect` + `src/lib/setup/stack_templates.mjs` |
| Golden artifact library | `packages/templates/golden/` |
| Day 1 onboarding | `docs/DAY1.md` |

---

## Phase 2 deliverables

| Deliverable | Location |
|-------------|----------|
| Plugin-only install | `src/lib/sync/install_plugin.mjs` — no `sync_cursor_assets()` call |
| Deprecated sync alias | `delivery-os sync-cursor` → `install-plugin` |
| Shared router scorer | `src/lib/eval/score_router_output.mjs` |
| Brief-proxy evals | `npm run eval:router` |
| SDK agent evals | `npm run eval:router:sdk` + `evals/sdk-config.json` |
| WCAG gate | `delivery-ui-ux-review/scripts/validate_wcag_aa.mjs` |
| Frame.io fixture eval | `tests/fixtures/frameio-comments-response.json` + integration test |
| Per-skill evals | `npm run eval:skills` for approval, ui-ux-review, journey-artifacts, implementation |

---

## Remaining honest limits

| Limit | Notes |
|-------|-------|
| WCAG full 87-criteria gate | Scoped 6-item checklist + evidence registration only |
| SDK eval in CI | Runs on main when `CURSOR_API_KEY` secret present; skips locally without key |
| Cursor marketplace | Internal tool — local plugin install only |
| Live Frame.io fetch in CI | Optional when `FRAMEIO_ACCESS_TOKEN` + manifest present; fixture mode always runs |

---

## Custom governance (not in official docs — by design)

| Rule | Kept | Rationale |
|------|------|-----------|
| 14-phase lifecycle | Yes | Autonomous state from `progress.yaml`; documented in `phases/` |
| Per-phase interview gates | Yes | Each phase has `interview-gate.yaml`; domains scoped by `phase_id` |
| CLI-only approvals/evidence | Yes | Prevents agent corrupting canonical state |
| Journey media gates | Yes | Defines done per phase |
| Frame.io reconciliation gates | Yes | Required stakeholder workflow |
| Legacy-source-map | Yes | Prevents stale docs as truth |

---

## Per-phase official doc matrix

Each phase folder under `phases/{phase_id}/` contains:

| File | Purpose |
|------|---------|
| `README.md` | Complete human phase guide |
| `official-doc-manifest.yaml` | Rule-by-rule authority: `official_docs`, `industry_standard`, or `delivery_os_policy` |
| `interview-gate.yaml` | Phase entry questions |
| `ai-commands.md` | Agent-only CLI reference |

Cross-phase summary: `phases/OFFICIAL_DOC_RESEARCH_REVIEW.md`

Regenerate: `npm run phases:generate`

---

## CI eval commands

```bash
npm run validate:setup   # plugin/skills/rules/hooks/MCP compliance — every PR
npm run eval:router      # brief-proxy — every PR
npm run eval:skills      # specialist structural — every PR
npm run eval:trigger     # description trigger heuristics — every PR
npm run eval:router:sdk  # SDK with/without skill — main + CURSOR_API_KEY
npm run eval:skills:sdk  # specialist SDK evals — main/label + CURSOR_API_KEY
```

---

## Architecture (v3 + Phase 2)

```mermaid
flowchart TB
  subgraph plugin [Delivery OS Plugin]
    skills[skills/rules/hooks]
    mcp[mcp.json template]
    evals[router + skill evals]
  end
  subgraph cli [delivery-os CLI]
    brief[brief --json]
    validate[validate / approve / evidence]
  end
  subgraph eval [Eval gates]
    proxy[eval:router brief-proxy]
    sdk[eval:router:sdk Agent.prompt]
    skill_eval[eval:skills structural]
  end
  plugin --> cli
  brief --> proxy
  sdk --> golden[Golden project cwd]
  skill_eval --> plugin
```

# Official Documentation Archive

Local mirror of **official** documentation used to validate Delivery OS design decisions. Not blog posts, not Delivery OS self-docs.

**Fetched:** 2026-07-10 (92 priority pages, refreshed via `npm run docs:fetch -- --force`)  
**Refresh:** `npm run docs:sync-phase-sources && npm run docs:fetch:all`  
**Phase cache validation:** `npm run validate:phase-doc-cache` (every `official_docs` / `industry_standard` phase manifest rule must resolve to `packages/official-docs/sources/`)

## Structure

```
packages/official-docs/
├── MANIFEST.yaml          # source registry with relevance tags
├── INDEX.md               # this file
├── gap-analysis.md        # Delivery OS vs official standards
├── fetch-report.json      # last fetch results
├── scripts/
│   └── fetch-official-docs.mjs
└── sources/
    ├── agentskills/       # Agent Skills open standard (11 files)
    ├── cursor/            # Cursor platform docs (6 files)
    ├── mcp/               # Model Context Protocol (29 files)
    ├── laravel/           # Laravel Herd local dev (22 files)
    ├── frameio/           # Frame.io V4 API (12 files)
    ├── wcag/              # W3C WCAG 2.2 (3 files)
    └── shopify/           # Shopify Theme Check (3 files)
```

## What each category proves

| Category | Official authority | Validates in Delivery OS |
|----------|-------------------|--------------------------|
| **agentskills** | [agentskills.io](https://agentskills.io) | Skill structure: `scripts/`, `references/`, `assets/`, evals, progressive disclosure |
| **cursor** | [cursor.com/docs](https://cursor.com/docs/skills) | Skill discovery, rules, hooks, MCP, plugin distribution model |
| **mcp** | [modelcontextprotocol.io](https://modelcontextprotocol.io) | Browser/Herd/Frame.io/Shopify tool integration architecture |
| **laravel** | [herd.laravel.com/docs](https://herd.laravel.com/docs) | Local `.test` domains, `herd.yml`, parked directories |
| **frameio** | [next.developer.frame.io](https://next.developer.frame.io) | V4 comment/review API, live verification, official MCP server |
    | **wcag** | [w3.org/WAI](https://www.w3.org/WAI/standards-guidelines/wcag/) | UI review rubric success criteria (Level AA) |
    | **tailwind** | [tailwindcss.com/docs](https://tailwindcss.com/docs) | Utility-first layout, responsive breakpoints, theme tokens |
    | **shadcn** | [ui.shadcn.com/docs](https://ui.shadcn.com/docs) | Accessible component primitives |
    | **wai** | [w3.org/WAI/ARIA/apg](https://www.w3.org/WAI/ARIA/apg/) | Interaction patterns for forms, dialogs, navigation |
    | **inertia** | [inertiajs.com](https://inertiajs.com/forms) | Form loading and validation UX for Vue/React stacks |
    | **shopify** | [shopify.dev](https://shopify.dev/docs/storefronts/themes/tools/theme-check) | Theme Check linter for Shopify project quality gates |

## Priority sources (start here)

### Agent Skills (skill authoring canon)

| File | Source |
|------|--------|
| `sources/agentskills/agentskills-spec.md` | https://agentskills.io/specification.md |
| `sources/agentskills/agentskills-best-practices.md` | https://agentskills.io/skill-creation/best-practices.md |
| `sources/agentskills/agentskills-evaluating.md` | https://agentskills.io/skill-creation/evaluating-skills.md |

### Cursor platform

| File | Source |
|------|--------|
| `sources/cursor/cursor-skills.md` | https://cursor.com/docs/skills |
| `sources/cursor/cursor-rules.md` | https://cursor.com/docs/rules |
| `sources/cursor/cursor-hooks.md` | https://cursor.com/docs/hooks |
| `sources/cursor/cursor-mcp.md` | https://cursor.com/docs/mcp |
| `sources/cursor/cursor-plugins-ref.md` | https://cursor.com/docs/reference/plugins |

### Local dev (your golden project stack)

| File | Source |
|------|--------|
| `sources/laravel/herd-installation.md` | https://herd.laravel.com/docs/macos/getting-started/installation |
| `sources/laravel/herd-services.md` | https://herd.laravel.com/docs/macos/herd-pro-services/services |

### Frame.io (required approvals)

| File | Source |
|------|--------|
| `sources/frameio/frameio-comments-list.mdx` | V4 list comments API |
| `sources/frameio/frameio-comments-create.mdx` | V4 create comment API |

### Quality bars

| File | Source |
|------|--------|
| `sources/wcag/wcag-22-spec.md` | W3C WCAG 2.2 full spec |
| `sources/shopify/shopify-theme-check.md` | Shopify Theme Check |

## Expand later (per stack)

Run `npm run docs:fetch:all` to also fetch:
- Laravel full docs index (`laravel.com/docs/llms.txt`)
- Shopify Online Store 2.0 patterns

## Provenance

Every snapshotted file has YAML frontmatter:

```yaml
source_id: agentskills-spec
source_url: "https://agentskills.io/specification.md"
fetched_at: 2026-07-10T12:36:01.061Z
relevance: "Skill file format, scripts/references/assets directories"
```

Do not edit snapshotted content — re-fetch with `npm run docs:fetch -- --force` if sources update.

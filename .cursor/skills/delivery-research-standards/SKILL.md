---
name: delivery-research-standards
description: Creates and refreshes official-documentation and industry-standard snapshots for project-specific frameworks, packages, UI systems, accessibility, testing, and implementation standards. Use before implementation planning, package choices, framework patterns, or stack-sensitive work.
---
# @delivery-os/managed version=3.0.0

# Delivery Research Standards

Use this skill for `02_research_and_standards`.

Primary artifact:

- `docs/delivery/research/standards-snapshot.yaml`
- schema: `packages/schemas/delivery-research-standards-snapshot.schema.json`
- phase evidence role: `research_standards_snapshot`

## Non-negotiables

- Treat `docs/delivery/progress.yaml` as canonical state.
- Run `delivery-os status` before phase work when available.
- Never directly mark approvals/statuses in `progress.yaml`; use `delivery-os approve`.
- Legacy docs and existing code are evidence, not truth, until classified.
- After meaningful changes, run `delivery-os iteration-close` and `delivery-os validate`.

## Required behavior

- Prefer official framework, package, platform, accessibility, and testing documentation.
- Create a bounded standards snapshot; do not dump unbounded docs or raw copy/paste notes.
- Record source, retrieval date, version/scope, derived implementation rule, affected journey/feature, and refresh trigger.
- Block implementation planning when the touched area is missing, stale, or contradicted by repo evidence.
- Capture **design authority** in `docs/delivery/research/design-standards-decision.yaml` after the design_standards interview domain is complete (Option A default: official standards + stack docs).
- Include visual, interaction, accessibility, implementation, and content standards in `standards-snapshot.yaml` using `category` and optional `design_token_refs`.
- Prefer toolkit cache paths (`packages/official-docs/sources/...`) via `toolkit_cache_path` when the mirror exists.
- Block standards snapshot registration when a cited `toolkit_cache_path` does not exist on disk.
- Run `npm run validate:phase-doc-cache` after updating phase manifests or official-docs sources.

## Design standards decision

After interview domain `design_standards` is answered, write:

- `docs/delivery/research/design-standards-decision.yaml` (split layout: `docs/delivery/machine/research/design-standards-decision.yaml`)
- schema: `packages/schemas/delivery-design-standards-decision.schema.json`

Register it as supplementary phase evidence when the product owner confirms design authority.
The file is schema-validated by `delivery-os validate`, but the artifact contract registry
does not define a distinct `design_standards_decision` evidence role. Do not reuse
`research_standards_snapshot`, `visual_identity_spec`, or another inaccurate role:

```bash
delivery-os evidence add \
  --path docs/delivery/research/design-standards-decision.yaml \
  --type approval_file \
  --phase 02_research_and_standards
```

## Visual and UI standard categories

| category | Examples |
|----------|----------|
| `visual` | Tailwind theme, spacing scale, typography |
| `interaction` | WAI-ARIA APG patterns, Inertia form states |
| `accessibility` | WCAG 2.2 AA scoped checklist |
| `implementation` | Framework routing, validation, APIs |
| `content` | Danish stakeholder copy rules, terminology |

## Register standards evidence

Prefer YAML or JSON for standards snapshots so validators can apply schema checks.

```bash
delivery-os evidence add \
  --path docs/delivery/research/standards-snapshot.yaml \
  --type approval_file \
  --phase 02_research_and_standards \
  --artifact-role research_standards_snapshot
```

## Project adapter

Auto-detection may propose the adapter, but the user must approve the locked adapter in `delivery.config.yaml` before implementation planning.

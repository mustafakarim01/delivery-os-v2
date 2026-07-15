---
name: delivery-implementation
description: Plans and implements code from approved journeys/features while obeying project adapter, official docs snapshots, business logic traceability, validation rules, tests, and advisory education artifacts. Use for implementation planning and coding.
---
# @delivery-os/managed version=2.9.0

# Delivery Implementation

Use this skill for `09_implementation_planning` and `10_implementation`.

Primary trace artifact:

- `docs/delivery/implementation/implementation-trace.yaml`
- schema: `packages/schemas/delivery-implementation-trace.schema.json`
- artifact roles:
  - `implementation_plan` for phase `09_implementation_planning`
  - `implementation_execution` for phase `10_implementation`

## Non-negotiables

- Treat `docs/delivery/progress.yaml` as canonical state.
- Run `delivery-os status` before phase work when available.
- Never directly mark approvals/statuses in `progress.yaml`; use `delivery-os approve`.
- After meaningful changes, run `delivery-os iteration-close` and `delivery-os validate`.

## Implementation rule

No implementation planning without:

- locked project adapter
- complete interview
- relevant standards snapshot
- approved journeys/features
- no unresolved upstream invalidations
- acceptance criteria and validation rules

Every implementation must map changed code to Journey/Feature scope.

Register implementation trace and execution evidence with explicit roles:

```bash
delivery-os evidence add \
  --path docs/delivery/implementation/implementation-trace.yaml \
  --type approval_file \
  --phase 10_implementation \
  --artifact-role implementation_execution
```

When planning only, use the same trace template with phase `09_implementation_planning` and `--artifact-role implementation_plan`.

## Shopify stack

When brief stack is `shopify`, run Theme Check before claiming implementation quality:

```bash
node .cursor/skills/delivery-implementation/scripts/run_theme_check.mjs --path <theme-directory>
```

Requires Shopify CLI (`shopify theme check`). Enable **user-shopify-dev-mcp** in Cursor Settings for theme dev workflows.

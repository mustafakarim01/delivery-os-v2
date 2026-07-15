---
name: delivery-app-surface-inventory
description: Scans the application codebase for routes, pages, and controllers, reconciles them with progress.yaml app_surfaces inventory, and blocks under-scoped journey mapping before future-state work. Use during discovery and before phase 03 approval.
---
# @delivery-os/managed version=2.9.0
# @delivery-os/managed version=2.7.0

# Delivery App Surface Inventory

Use this skill during `01_discovery_current_state` and before `03_future_state_journeys_features` approval.

## Non-negotiables

- Run a code-derived scan before trusting manual `app_surfaces` inventory.
- Every scanned route/page must appear in `progress.yaml` `app_surfaces.records` or have an explicit PO-approved `non_applicable` / `boundary_exception` disposition.
- Do not map an entire application to a single journey without registry expansion or a documented scope waiver.

## Workflow

1. Run `delivery-os app-surface scan` to write `docs/delivery/machine/app-surfaces-scan.yaml`.
2. Compare scan output to `progress.yaml` `app_surfaces.records`.
3. Add missing records with correct `disposition` and `journey_id` (or PO waiver fields).
4. Run `delivery-os app-surface validate` and `delivery-os validate --validation-mode ci`.
5. Register the scan artifact as evidence when required by the phase contract.

## Laravel adapter coverage

The first supported adapter scans:

- `routes/web.php` named routes
- `resources/js/pages/**/*.vue`
- `app/Http/Controllers/**/*.php`

Use controller/page evidence to inform journey boundaries during discovery, not as a substitute for registry entries.

---
name: delivery-customer-flow-auditor
description: Cross-walks critical journeys, registry.yaml, app surface inventory, visual-verification scripts, and legacy journey docs to produce a gap report before future-state approval. Use when journey scope may be under-registered.
---
# @delivery-os/managed version=2.9.0
# @delivery-os/managed version=2.7.0

# Delivery Customer Flow Auditor

Use this skill during `01_discovery_current_state` before approving the critical-journeys catalog or expanding the registry.

## Non-negotiables

- Compare **code surfaces**, **legacy journey docs**, **jrn-* capture scripts**, and **registry.yaml** — not just interview narrative.
- Open blocking issues must be closed or explicitly waived before phase 03.
- Registry journey count must be at least the number of `business_criticality: critical` entries in `critical-journeys.yaml`.

## Workflow

1. Run `delivery-os app-surface scan`.
2. Inventory legacy journey folders, visual-verification scripts, and implemented routes/pages.
3. Produce `docs/delivery/machine/evidence/customer-flow-gap-report.yaml` listing:
   - unregistered flows
   - orphan registry entries
   - surfaces mapped to the wrong journey
   - open issues blocking discovery
4. Update `registry.yaml`, `critical-journeys.yaml`, and `app_surfaces.records` until the gap report is empty.
5. Close related blocking issues (for example `ISSUE-001`) only after reconciliation is complete.
6. Run `delivery-os validate --validation-mode ci`.

## Output artifact

`customer-flow-gap-report.yaml` must reach `status: closed` with `gaps: []` before phase 03 can advance.

---
name: delivery-handoff
description: Prepares final client handoff, evidence package, unresolved issues, and launch readiness audit. Use for client handoff phase.
---
# @delivery-os/managed version=3.0.0

# Delivery Handoff

Use this skill for `13_client_handoff`.

Primary handoff artifact:

- `docs/delivery/handoff/client-handoff.yaml`
- schema: `packages/schemas/delivery-client-handoff.schema.json`
- artifact roles:
  - `client_handoff_package`
  - `client_handoff_signoff`

## Non-negotiables

- Handoff requires validated progress state and required evidence package.
- Include approvals, unresolved issues, technical debt, and support guidance.
- Run `delivery-os validate` before final handoff.

## Post-closure (phase 12 approved)

When all phases are approved and the lifecycle is closed:

| Path | When to choose |
| --- | --- |
| **Maintain current delivery cycle** (default) | Engineering backlog / TD items only; no new Delivery OS cycle until new journeys or features are registered |
| **Frame.io remediation** | Distinct production/handoff folders missing in Frame.io UI — re-upload with new version subfolder, update manifests, keep phase approvals |
| **Start a new major delivery cycle** | New scope: boundary journey media (Journey-006+), major features, or an explicit new-cycle charter |

Confirm production assets in Frame.io before starting a new major cycle. The router must not invent ad-hoc “which path next?” prompts without mapping to one of the rows above.

## Required handoff evidence semantics

- Handoff package evidence must include every non-waived registry journey, each with one unique stakeholder PDF and one unique walkthrough video artifact.
- Active boundary-only journeys with `fake_media_allowed: false` must be represented by their boundary exception evidence, not by fabricated PDFs/videos or Frame.io uploads.
- Stakeholder PDFs must be Danish client-facing briefs generated from `journey-client.da.md`, with current package version/date, semantically rendered Markdown tables, Danish diagram labels, and no raw Markdown/table artifacts in extracted text QA.
- If Frame.io is enabled, the linked manifest must be the canonical path under `docs/delivery/evidence/frameio-manifests/`.
- Reconciliation must show `reconciled: true`, thread-by-thread linkage for all review comment IDs, no unresolved comment IDs, explicit `review_closed: true`, and both client + product-owner signoff booleans before final handoff signoff.
- Zero observed Frame.io comments do not prove client signoff. Final handoff requires explicit closure/signoff evidence and true Frame.io review/asset/version IDs, not folder IDs standing in for review IDs.

Register package/signoff artifacts explicitly:

```bash
delivery-os evidence add \
  --path docs/delivery/handoff/client-handoff.yaml \
  --type approval_file \
  --phase 13_client_handoff \
  --artifact-role client_handoff_package
```

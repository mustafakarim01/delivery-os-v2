# Delivery Folder Map

> Audience: review

See [documentation-first-policy.md](documentation-first-policy.md) and [REVIEW-INDEX.md](REVIEW-INDEX.md).

## Phase map (start here)

| Path | Audience | Purpose |
|------|----------|---------|
| `phases/README.md` | review | Canonical 14-phase lifecycle index (00–13) at repository root |
| `phases/{phase_id}/README.md` | review | Complete phase guide: purpose, steps, gates, official doc basis |
| `phases/{phase_id}/product-owner-guide.md` | review | Plain-language phase guide for product owners |
| `phases/{phase_id}/interview-gate.yaml` | review | Questions you answer before that phase starts |
| `phases/{phase_id}/official-doc-manifest.yaml` | review | Research matrix: official docs vs Delivery OS policy |
| `phases/{phase_id}/ai-commands.md` | internal (AI/machine) | CLI commands the agent runs (not for humans) |
| `phases/OFFICIAL_DOC_RESEARCH_REVIEW.md` | review | Cross-phase official documentation audit |

## Layout modes

New projects use **split layout** by default (`layout.mode: split` in `delivery.config.yaml`). Older projects may use **legacy layout** with `review/` and `internal/` subfolders inside each journey or feature directory.

## Split layout (current default)

Review materials for stakeholders live under `docs/delivery/review/`. Machine specs and governance state live under `docs/delivery/machine/`.

| Path | Audience | Purpose |
|------|----------|---------|
| `review/REVIEW-INDEX.md` | review | Single index of all files you should review |
| `review/documentation-first-policy.md` | review | Documentation-first non-negotiables |
| `review/journeys/{id}/` | review | Stakeholder journey docs and PDFs |
| `review/features/{id}/` | review | Plain-language feature summaries |
| `review/approvals/` | review | Formal signoffs |
| `review/handoff/` | review | Client handoff package |
| `machine/journeys/{id}/` | internal (AI/machine) | Journey specs, visual flows, regeneration manifests |
| `machine/features/{id}/` | internal (AI/machine) | Feature specs and official doc refs |
| `machine/research/standards-snapshot.yaml` | review + machine | Official documentation authority |
| `machine/future-state/future-state-spec.yaml` | internal (AI/machine) | Structured journey/feature requirements |
| `machine/implementation/implementation-trace.yaml` | internal (AI/machine) | Code-to-journey/feature traceability |
| `machine/progress.yaml` | internal (AI/machine) | Canonical delivery state (CLI-managed) |
| `machine/registry.yaml` | review + machine | Journey/feature index |
| `machine/evidence/` | mixed | Screenshots, tests; walkthrough videos listed in REVIEW-INDEX |
| `machine/audit/` | internal (AI/machine) | Append-only governance log |
| `machine/reviews/visual-review-rubric.yaml` | internal (AI/machine) | Per-journey visual signoff checklist for phases 06 and 11 |

## Legacy layout

| Path | Audience | Purpose |
|------|----------|---------|
| `REVIEW-INDEX.md` | review | Single index of all files you should review |
| `documentation-first-policy.md` | review | Documentation-first non-negotiables |
| `journeys/{id}/review/` | review | Stakeholder journey docs and PDFs |
| `journeys/{id}/internal/` | internal (AI/machine) | Journey specs, visual flows, regeneration manifests |
| `features/{id}/review/` | review | Plain-language feature summaries |
| `features/{id}/internal/` | internal (AI/machine) | Feature specs and official doc refs |
| `research/standards-snapshot.yaml` | review + machine | Official documentation authority |
| `future-state/future-state-spec.yaml` | internal (AI/machine) | Structured journey/feature requirements |
| `implementation/implementation-trace.yaml` | internal (AI/machine) | Code-to-journey/feature traceability |
| `progress.yaml` | internal (AI/machine) | Canonical delivery state (CLI-managed) |
| `registry.yaml` | review + machine | Journey/feature index |
| `evidence/` | mixed | Screenshots, tests; walkthrough videos listed in REVIEW-INDEX |
| `approvals/` | review | Formal signoffs |
| `handoff/` | review | Client handoff package |
| `audit/` | internal (AI/machine) | Append-only governance log |

---
name: delivery-design-constitution
description: Runs the Product Design Constitution interview, screen specs, and red-team audit before prototype approval. Use when design_constitution domain is incomplete, screen specs are missing, or constitution gate blocks phases 06/07.
---
# @delivery-os/managed version=2.9.0

# Delivery Design Constitution

Use this skill after workflow interviews and before visual polish work in phases `07_prototype_visual_ux_review` and `08_prototype_approval`.

## Non-negotiables

- Workflow before screens — no screen work without confirmed primary purpose and primary action.
- One dominant action per region — duplicate CTAs are constitution failures, not polish notes.
- Evidence classification on every major decision — never document AI preference as requirement.
- Red-team before approval — most serious weakness first, no praise-first reviews.
- Hypothesis decisions require validation plans before production.

## Required inputs

- Confirmed `design_constitution` interview answers in `progress.yaml`
- Existing journey docs (`future-state-spec.yaml`, `design-rationale.yaml`)
- `visual-identity-spec.yaml` for visual system section

## Required outputs (sections A–F)

### A. Design understanding

Summarize confirmed PO answers from `progress.yaml` and link to journey IDs. No assumptions for blocking items.

### B. UX architecture

Per journey in `future-state-spec.yaml`, state primary user goal, handoffs, and critical screens. Boundary journeys (003/007) are document-only — no screen YAML.

### C. Design decisions

Write `docs/delivery/machine/research/design-constitution-decision.yaml`:

- `visual_direction.desired_qualities` (exactly 3, PO-written)
- `visual_direction.avoid_qualities` (exactly 3, PO-written)
- `information_density` enum
- `usability_test_tasks` with success thresholds
- `interview_answers` keyed by question id

### D. Interface specification

One YAML per critical screen in `docs/delivery/machine/design/screens/`:

| screen_id | implementation_path |
|-----------|---------------------|
| `lead_list` | `resources/js/pages/leads/Index.vue` |
| `lead_detail` | `resources/js/pages/leads/Show.vue` |
| `schedule_visit_modal` | `resources/js/components/leads/ScheduleLeadVisitModal.vue` |
| `technician_task_detail` | `resources/js/pages/technician/TaskShow.vue` |
| `awaiting_parts_flow` | field outcome + return visit sections |
| `offer_reference` | `resources/js/components/leads/LeadOfferReferenceSection.vue` |

Configure required screens in `delivery.config.yaml`:

```yaml
constitution:
  required_screen_ids:
    - primary_list
    - primary_detail
  min_constitution_score: 60
```

Leave `required_screen_ids: []` until screen inventory is defined. Empty list skips screen-spec gate enforcement.

Evidence classes: `requirement | standard | convention | research_finding | usability_principle | hypothesis | visual_preference`

### E. Visual system

Extend `visual-identity-spec.yaml` with desired/avoid qualities from PO interview. Typography must match `app.css` tokens (Instrument Sans via `font-sans`).

### F. Red-team review

Write `docs/delivery/machine/reviews/design-constitution-red-team.yaml`:

- Lead with `most_serious_weakness`
- Classify every finding with `evidence_class` and `constitution_section` (e.g. `§5`)
- Set `gate_decision: pass` only when blocking items are resolved or accepted with validation plan
- Score optional dimensions: `action_hierarchy`, `information_density`, `integration_noise`, `state_completeness`

## Interview loop

1. Run `delivery-os interview seed --domain design_constitution` if `design_constitution` questions are missing.
2. Ask max 5 blocking questions per session (constitution §3).
3. Record with `delivery-os question answer Q-xxx --state confirmed --answer "..." --actor product_owner`.
4. Complete all 18 `design_constitution` seed questions before writing artifacts.

## Remediation priority (never start with color)

1. Action hierarchy fixes (duplicate CTAs, wrong primary per status)
2. Section consolidation / progressive disclosure
3. Mobile task reorder (technician above-fold)
4. Typography token fix (Instrument Sans, not Inter override)
5. Visual polish only after 1–4 pass

## Validation loop

```bash
delivery-os validate --validation-mode ci
```

Constitution gate is active in phases 06 and 07. Fails when:

- `design_constitution` interview domain incomplete
- Missing decision, screen specs, or red-team artifacts
- Open blocking red-team findings
- Hypothesis decisions lack `validation_plan`

## References

- Constitution text: `references/product-design-constitution.md`
- Schemas: `packages/schemas/delivery-design-constitution-*.schema.json`, `delivery-screen-spec.schema.json`
- Interview domain: `packages/schemas/interview-domains.yaml` (`design_constitution`)

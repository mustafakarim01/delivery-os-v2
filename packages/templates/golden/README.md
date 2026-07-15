# Golden artifact library

Schema-valid reference artifacts for every major Delivery OS phase output. Copy into `docs/delivery/` when bootstrapping a new governed project.

| Phase | Golden file | Register as |
|-------|-------------|-------------|
| 01 research | `01_research/standards-snapshot.yaml` | approval_file |
| 03 future state | `03_future_state/future-state-spec.yaml` | approval_file |
| 04 prototype plan | `04_prototype/prototype-plan.yaml` | approval_file |
| 05 prototype build | `05_prototype/prototype-state-matrix.yaml` | approval_file |
| 06 visual UX | `06_visual_ux/visual-review-rubric.yaml` | prototype_visual_review |
| 06 accessibility | `06_visual_ux/accessibility-review.yaml` | accessibility_report |
| 07 approval | `07_approval/frameio-reconciliation.md` | feedback_reconciliation |
| 08 implementation plan | `08_implementation/implementation-trace.yaml` | implementation_plan |
| 12 handoff | `12_handoff/client-handoff.yaml` | approval_file |
| Journey bundle | `journeys/Journey-001/journey-spec.md` | journey_markdown |

Use `delivery-os evidence add` and `delivery-os journey artifact add` to register copies in `progress.yaml`.

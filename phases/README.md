# Delivery OS Phases (00–13)

> Audience: review

This is the canonical map of the Delivery OS lifecycle. Each numbered folder describes one phase completely: purpose, steps, interview gate, official documentation basis, and AI commands.

## Flow

```mermaid
flowchart TD
  p00[00_ProjectSetup] --> p01[01_ResearchAndStandards]
  p01 --> p02[02_DiscoveryCurrentState]
  p02 --> p03[03_FutureStateJourneysFeatures]
  p03 --> p04[04_WorkplaceJourneyValidation]
  p04 --> p05[05_PrototypePlanning]
  p05 --> p06[06_PrototypeBuild]
  p06 --> p07[07_PrototypeVisualUXReview]
  p07 --> p08[08_PrototypeApproval]
  p08 --> p09[09_ImplementationPlanning]
  p09 --> p10[10_Implementation]
  p10 --> p11[11_RefactorQualityReview]
  p11 --> p12[12_ProductionVisualUXReview]
  p12 --> p13[13_ClientHandoff]
```

Each phase has its own **interview gate**. You answer questions in chat before that phase starts; the agent records answers via CLI.

## Phase index

| Phase | Name | Specialist skill | Interview gate | Official doc manifest |
|-------|------|------------------|----------------|----------------------|
| [00_project_setup](./00_project_setup/README.md) | Project setup | `delivery-orchestrator` | [interview](./00_project_setup/interview-gate.yaml) | [manifest](./00_project_setup/official-doc-manifest.yaml) |
| [01_discovery_current_state](./01_discovery_current_state/README.md) | Discovery current state | `delivery-discovery` | [interview](./01_discovery_current_state/interview-gate.yaml) | [manifest](./01_discovery_current_state/official-doc-manifest.yaml) |
| [02_research_and_standards](./02_research_and_standards/README.md) | Research and standards | `delivery-research-standards` | [interview](./02_research_and_standards/interview-gate.yaml) | [manifest](./02_research_and_standards/official-doc-manifest.yaml) |
| [03_future_state_journeys_features](./03_future_state_journeys_features/README.md) | Future state journeys and features | `delivery-future-state` | [interview](./03_future_state_journeys_features/interview-gate.yaml) | [manifest](./03_future_state_journeys_features/official-doc-manifest.yaml) |
| [04_workplace_journey_validation](./04_workplace_journey_validation/README.md) | Workplace journey validation | `delivery-workplace-validation` | [interview](./04_workplace_journey_validation/interview-gate.yaml) | [manifest](./04_workplace_journey_validation/official-doc-manifest.yaml) |
| [05_prototype_planning](./05_prototype_planning/README.md) | Prototype planning | `delivery-prototype` | [interview](./05_prototype_planning/interview-gate.yaml) | [manifest](./05_prototype_planning/official-doc-manifest.yaml) |
| [06_prototype_build](./06_prototype_build/README.md) | Prototype build | `delivery-prototype` | [interview](./06_prototype_build/interview-gate.yaml) | [manifest](./06_prototype_build/official-doc-manifest.yaml) |
| [07_prototype_visual_ux_review](./07_prototype_visual_ux_review/README.md) | Prototype visual UX review | `delivery-ui-ux-review` | [interview](./07_prototype_visual_ux_review/interview-gate.yaml) | [manifest](./07_prototype_visual_ux_review/official-doc-manifest.yaml) |
| [08_prototype_approval](./08_prototype_approval/README.md) | Prototype approval | `delivery-approval` | [interview](./08_prototype_approval/interview-gate.yaml) | [manifest](./08_prototype_approval/official-doc-manifest.yaml) |
| [09_implementation_planning](./09_implementation_planning/README.md) | Implementation planning | `delivery-implementation` | [interview](./09_implementation_planning/interview-gate.yaml) | [manifest](./09_implementation_planning/official-doc-manifest.yaml) |
| [10_implementation](./10_implementation/README.md) | Implementation | `delivery-implementation` | [interview](./10_implementation/interview-gate.yaml) | [manifest](./10_implementation/official-doc-manifest.yaml) |
| [11_refactor_and_code_quality_review](./11_refactor_and_code_quality_review/README.md) | Refactor and code quality review | `delivery-refactor-quality` | [interview](./11_refactor_and_code_quality_review/interview-gate.yaml) | [manifest](./11_refactor_and_code_quality_review/official-doc-manifest.yaml) |
| [12_production_visual_ux_review](./12_production_visual_ux_review/README.md) | Production visual UX review | `delivery-ui-ux-review` | [interview](./12_production_visual_ux_review/interview-gate.yaml) | [manifest](./12_production_visual_ux_review/official-doc-manifest.yaml) |
| [13_client_handoff](./13_client_handoff/README.md) | Client handoff | `delivery-handoff` | [interview](./13_client_handoff/interview-gate.yaml) | [manifest](./13_client_handoff/official-doc-manifest.yaml) |

## Research review

See [OFFICIAL_DOC_RESEARCH_REVIEW.md](./OFFICIAL_DOC_RESEARCH_REVIEW.md) for the full official-documentation audit and decision checklist.

## Related entry points

- [DAY1.md](docs/DAY1.md) — quick start
- [DELIVERY_OS_BUSINESS_FLOW.md](docs/DELIVERY_OS_BUSINESS_FLOW.md) — stakeholder guide
- [documentation-first-policy.md](docs/delivery/documentation-first-policy.md) — doc-first non-negotiables

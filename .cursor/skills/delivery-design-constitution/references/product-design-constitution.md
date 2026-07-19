# @delivery-os/managed version=3.0.0
# Product Design Constitution

Delivery OS design governance reference. Every UI decision must trace to evidence — not model preference.

## 1. Decision hierarchy

1. Workflow and user goal
2. Screen purpose and primary action
3. Information architecture
4. Interaction patterns
5. Visual system
6. Polish

Never invert this order. Do not choose colors before primary actions are defined.

## 2. Evidence classification

| Class | Meaning |
|-------|---------|
| `requirement` | PO or contract mandate |
| `standard` | WCAG, stack docs, accessibility law |
| `convention` | Platform pattern (Nielsen, APG) |
| `research_finding` | Observed user behavior with data |
| `usability_principle` | Established UX law with citation |
| `hypothesis` | Needs validation before treated as fact |
| `visual_preference` | Aesthetic choice — never a requirement |

## 3. Interview discipline

- Product owner confirms blocking answers
- Max 5 questions per session
- No assumptions for blocking items
- Record in `progress.yaml` via CLI

## 4. Workflow before screens

Map journeys first. Each critical screen inherits journey goal. Screens without journey justification are out of scope.

## 5. Screen hierarchy

Each screen defines:

- `primary_purpose` — why the user is here
- `primary_action` — one dominant action per region
- `dangerous_action` — what must not happen accidentally
- Progressive disclosure for integration/troubleshooting metadata

## 6. Interaction model

- One primary CTA per region
- Secondary actions visually subordinate
- Destructive actions require confirmation
- Status-driven primary actions (not static labels)

## 7. Accessibility

WCAG 2.2 AA floor. Icon-only controls require accessible names. Focus order follows visual priority.

## 8. Copy and language

Danish stakeholder copy. Operational tone — not marketing dashboard voice.

## 9. Visual direction

PO names three qualities to embody and three to avoid. Typography and color from `visual-identity-spec.yaml` tokens — no ad-hoc font overrides.

## 10. Information density

PO chooses: dense operational tool, balanced, or airy dashboard. Card soup without purpose is a constitution failure.

## 11. Responsive behavior

Mobile primary task order may differ from desktop. Stats and decoration must not push work below the fold on mobile.

## 12. Domain awareness

Role-specific above-fold content:

- Office staff: next action on lead
- Technician: address, time window, scheduling notes / problem description

Integration health is troubleshooting — not default-visible chrome.

## 13. Required artifacts

A. Design understanding  
B. UX architecture  
C. Design decisions (`design-constitution-decision.yaml`)  
D. Interface specification (per-screen YAML)  
E. Visual system (extend `visual-identity-spec.yaml`)  
F. Red-team review (`design-constitution-red-team.yaml`)

## 14. Validation

Hypothesis decisions need task-based usability validation before production:

- Target user
- Realistic task (not "do you like it")
- Success threshold
- Failure signal
- Alternative if hypothesis fails

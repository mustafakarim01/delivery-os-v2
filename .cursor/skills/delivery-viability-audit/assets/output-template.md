# @delivery-os/managed version=3.0.0
# Delivery OS Viability Audit Report

## Executive verdict
- **Claimed phase:** …
- **Mechanical validate:** local ✅/❌ | ci ✅/❌ | router ✅/❌
- **Actual viability:** shippable | conditionally shippable | not viable
- **Top 3 existential risks:** …

## Findings table

| ID | Severity | Type | Phase/Skill | Claim vs Reality | Evidence | Remediation |
|----|----------|------|-------------|------------------|----------|-------------|
| F-001 | P0/P1/P2/P3 | false_pass / viability_gap / validator_gap / unknown | … | … | paths, CLI, runtime | CLI or skill step |

Severity guide:
- **P0** — Blocks honest approval or production use; governance lie or missing critical path
- **P1** — Major skill contract breach; fix before next phase gate
- **P2** — Quality/traceability debt; fix before handoff
- **P3** — Advisory improvement

## False-pass register
List every case where progress.yaml / validate says OK but skills say NOT OK.

## Coverage matrix

| Audit dimension | Status | Notes |
|-----------------|--------|-------|
| A. Governance integrity | pass / fail / unknown | |
| B. Interview & requirements truth | pass / fail / unknown | |
| C. Journey / feature documentation-first | pass / fail / unknown | |
| D. Workplace & discovery reality | pass / fail / unknown | |
| E. Client-facing media & review theater | pass / fail / unknown | |
| F. Implementation trace vs code | pass / fail / unknown / n/a | |
| G. Runtime / UX viability | pass / fail / unknown / n/a | |
| H. Handoff readiness | pass / fail / unknown / n/a | |

## Unknowns requiring human input
Questions you cannot answer from repo evidence alone.

## Suggested remediation phases (DO NOT EXECUTE YET)
Ordered groups: invalidate upstream → doc fixes → artifact regen → code → re-validate

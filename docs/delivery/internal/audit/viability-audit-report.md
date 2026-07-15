> Audience: internal (AI/machine)

# Delivery OS Viability Audit Report — delivery-os-v2 (toolkit repo)

**Audit date:** 2026-07-13  
**Auditor:** delivery-viability-audit skill + `delivery-os audit viability --run-baseline --json`  
**Scope:** `@delivery-os/toolkit` repository (self-hosting Delivery OS governance)

## Executive verdict

- **Claimed phase:** `00_project_setup` (effective: blocked)
- **Mechanical validate:** local ❌ | ci ❌ | router ❌
- **Actual viability:** **not viable** as a governed Delivery OS *client project*; **conditionally viable** as the toolkit source repo (expected pre-setup state)
- **Top 3 existential risks:**
  1. No `delivery.config.yaml` — adapter, Frame.io, and stack contracts undefined
  2. Setup wizard incomplete (`scaffold_config`, `adapter_lock`, `interview_seed`)
  3. All 13 interview domains empty — no requirements capture possible until seeded

## Findings table

| ID | Severity | Type | Phase/Skill | Claim vs Reality | Evidence | Remediation |
|----|----------|------|-------------|------------------|----------|-------------|
| F-001 | P0 | viability_gap | 00 / delivery-orchestrator | progress.yaml exists but project cannot validate | `validate --validation-mode router` stderr: missing delivery.config.yaml | `delivery-os setup --mode standard` |
| F-002 | P0 | viability_gap | 00 / delivery-orchestrator | Phase in_progress but setup incomplete | brief.setup.missing_steps: scaffold_config, adapter_lock, interview_seed | Complete setup wizard steps |
| F-003 | P0 | viability_gap | 00 / delivery-interview | Interview not_started; 13 domains incomplete | validate: required interview domains incomplete | `delivery-os interview seed` after setup |
| F-004 | P1 | viability_gap | 00 / delivery-orchestrator | Adapter not locked | validate: project adapter is not locked | `delivery-os adapter lock --actor product_owner` after config |
| F-005 | P2 | unknown | n/a | No registry journeys/features | registry absent or empty; scope journey_count: 0 | Expected until phase 03 — not a false pass at phase 00 |
| F-006 | P3 | advisory | delivery-viability-audit | New skill not yet in plugin manifest until install-plugin | Skill exists in packages/ + .cursor/skills | `delivery-os install-plugin` on consumer projects |

## False-pass register

No false passes detected for this repo at phase 00. Validate **correctly fails closed** on missing config, unlocked adapter, and incomplete interview domains. Nothing claims approved status without evidence.

Patterns not applicable yet (no Frame.io, no media, no implementation trace, no handoff).

## Coverage matrix

| Audit dimension | Status | Notes |
|-----------------|--------|-------|
| A. Governance integrity | pass | No spurious approvals; validate fails as expected |
| B. Interview & requirements truth | fail | Domains incomplete; interview not seeded |
| C. Journey / feature documentation-first | n/a | Pre-discovery |
| D. Workplace & discovery reality | n/a | Phase 02+ |
| E. Client-facing media & review theater | n/a | Phase 07+ |
| F. Implementation trace vs code | n/a | Phase 09+ |
| G. Runtime / UX viability | n/a | No Herd domain; toolkit CLI repo |
| H. Handoff readiness | n/a | Phase 12+ |

## Unknowns requiring human input

1. Should this toolkit repo run full `delivery-os setup` with a real `delivery.config.yaml`, or remain a meta-repo without client-project governance?
2. Is the golden project (`app.byenshvidevareservice`) the intended target for a full viability audit instead?

## Suggested remediation phases (DO NOT EXECUTE YET)

1. Decide toolkit vs golden-project audit target
2. If governing this repo: `delivery-os setup` → `adapter lock` → `interview seed`
3. Re-run `delivery-os audit viability --run-baseline --json`
4. Only then proceed to discovery/future-state work

## Baseline command evidence

| Command | Exit | Summary |
|---------|------|---------|
| brief --json | 0 | setup_complete: false; next: Run setup wizard |
| status | 0 | current_phase: 00_project_setup; interview: not_started |
| validate local/ci/router | 1 | config missing, adapter unlocked, domains incomplete |
| wcag_aa | 1 | No accessibility evidence (expected at phase 00) |

Machine-readable skeleton: run `delivery-os audit viability --json` from repo root.

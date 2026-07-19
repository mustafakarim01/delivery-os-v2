# @delivery-os/managed version=3.0.0
# Delivery OS — Full Viability & Gap Audit (single project)

You are auditing THIS repository under Delivery OS 3 evidence-first governance. Find unsupported claims, implementation gaps, stale architecture, and gates that appear to pass without accepted authority, code trace, automated tests, and observed runtime evidence.

## Operating rules (non-negotiable)

1. **Read-only until Phase 3 is complete.** Do not edit files, run `delivery-os approve`, `delivery-os invalidate`, or `delivery-os question answer` until I explicitly confirm remediation scope after your interview.
2. **No assumptions.** If you cannot prove something from artifacts, code, CLI output, or browser evidence, label it `unknown` or `suspected` — never `confirmed`.
3. **Canonical state ≠ truth.** `docs/delivery/progress.yaml` tells you what the system *claims*; your audit proves what is *real*.
4. **Skill contracts are law.** Cross-check against Delivery OS skills (read the relevant ones for the current phase). Start with `delivery-viability-audit`, then phase specialists from `delivery-os brief --json`.
5. **Cite evidence.** Every finding needs: file path(s), CLI command output, or observable runtime behavior.
6. **Separate validator gaps from viability gaps:**
   - **Validator gap** — `delivery-os validate` should fail but does not (tooling hole)
   - **Viability gap** — validate passes but product/governance is not shippable
   - **False pass** — phase/status/evidence registered but skill contract violated

---

## Phase 1 — Bootstrap & mechanical baseline

Run and capture output (do not treat exit code alone as success):

```bash
delivery-os audit viability --run-baseline --json
delivery-os brief --json
delivery-os status
delivery-os validate --validation-mode local
delivery-os validate --validation-mode ci
delivery-os validate --validation-mode router
```

If Frame.io is enabled in `delivery.config.yaml`:

```bash
delivery-os frameio doctor
```

If phase ≥ 02 or app surfaces exist:

```bash
delivery-os app-surface scan
delivery-os app-surface validate
```

If phase ≥ 07 or client-facing media exists:

```bash
delivery-os qa journey-review-packages
delivery-os qa walkthrough-content
delivery-os qa walkthrough-recording
```

If WCAG enforcement is active:

```bash
node .cursor/skills/delivery-ui-ux-review/scripts/validate_wcag_aa.mjs --project-root .
```

Record: current phase, specialist skill from brief, all blockers, and every validate error/warning.

---

## Phase 2 — Exhaustive audit dimensions

Work through **every dimension** in `.cursor/skills/delivery-viability-audit/references/audit-dimensions.md` regardless of claimed phase. Skip deep runtime checks only when provably out of scope (e.g. no Herd domain and no runnable app).

Produce the report using `.cursor/skills/delivery-viability-audit/assets/output-template.md`.

---

## Phase 3 — Exhaustive remediation interview (mandatory before fixes)

After the report, **stop and interview me** using `.cursor/skills/delivery-viability-audit/references/remediation-interview.md`.

**Do not edit anything until I confirm the remediation plan.**

After I confirm, produce a numbered execution plan mapped to specialist skills and `delivery-os` CLI commands, then execute only what I approved.

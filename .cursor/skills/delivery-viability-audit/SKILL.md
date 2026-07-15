---
name: delivery-viability-audit
description: Runs a read-only evidence-first viability audit across all Delivery OS phases, finds false passes and governance gaps, produces a structured gap report, then interviews exhaustively before any remediation. Use when validate passes but the project feels wrong, before handoff, or after migration.
---
# @delivery-os/managed version=2.9.0
# @delivery-os/managed version=2.7.2

# Delivery Viability Audit

Use this skill when you need to prove whether a Delivery OS project is **actually shippable**, not merely **mechanically valid**.

## When to invoke

- Before claiming a phase is done
- After `delivery-os validate` passes but the product feels wrong
- Before client handoff (phase `13_client_handoff`)
- After migration or bulk artifact generation
- When an agent may have auto-approved or skipped skill steps

## Non-negotiables

1. **Read-only until Phase 3 interview is complete.** Do not edit files, run `delivery-os approve`, `delivery-os invalidate`, or `delivery-os question answer` until the user confirms remediation scope.
2. **No assumptions.** Label `unknown` or `suspected` when evidence is missing — never `confirmed`.
3. **Canonical state ≠ truth.** `docs/delivery/progress.yaml` is state, not proof.
4. **Skill contracts are law.** Every finding maps to a Delivery OS skill non-negotiable or phase contract.
5. **Cite evidence.** Every finding needs file paths, CLI output, or observable runtime behavior.
6. **Separate finding types:** `validator_gap`, `viability_gap`, `false_pass`, `unknown`.

## Bootstrap

```bash
delivery-os audit viability --json
delivery-os audit viability --run-baseline --json
```

Then read the paste prompt and output template:

- `assets/paste-prompt.md` — full prompt to run the three-phase audit
- `assets/output-template.md` — required Phase 2 report shape
- `references/audit-dimensions.md` — exhaustive dimension checklist
- `references/remediation-interview.md` — mandatory Phase 3 questions

## Three phases

### Phase 1 — Mechanical baseline

Run (capture all output; do not treat exit code alone as success):

```bash
delivery-os brief --json
delivery-os status
delivery-os validate --validation-mode local
delivery-os validate --validation-mode ci
delivery-os validate --validation-mode router
```

Conditional commands are listed in `delivery-os audit viability --json` under `conditional_commands`.

### Phase 2 — Exhaustive audit

Work through **every** dimension in `references/audit-dimensions.md` regardless of claimed phase. Produce the report from `assets/output-template.md`.

Cross-check specialist skills for the current phase plus upstream dependencies:

- `delivery-orchestrator`, `delivery-interview`, `delivery-discovery`
- `delivery-customer-flow-auditor`, `delivery-app-surface-inventory`
- `delivery-future-state`, `delivery-feature-artifacts`, `delivery-journey-artifacts`
- `delivery-workplace-validation`, `delivery-design-constitution`
- `delivery-prototype`, `delivery-ui-ux-review`, `delivery-approval`
- `delivery-implementation`, `delivery-refactor-quality`, `delivery-handoff`
- `docs/delivery/documentation-first-policy.md`

### Phase 3 — Remediation interview

After the report, **stop**. Run the questions in `references/remediation-interview.md`. Do not edit anything until the user confirms the remediation plan.

## False-pass patterns to hunt

- Frame.io: zero comments ≠ signoff; `review_closed: true` without explicit PO confirmation in chat/audit
- Media: placeholder PDFs/videos that pass byte/hash checks
- Approvals: missing audit events for `delivery-os approve` records
- Implementation: `implementation-trace.yaml` complete but code is stub or TODO-only
- UI rubric: score passes but “bad but functional” violates `delivery-ui-ux-review`
- Terminal phase approved while setup incomplete (`validate --validation-mode router`)
- Workplace phase approved without completed meeting record
- Interview `confirmed` answers contradicted by discovery docs or code

## Validation loop (after approved remediation only)

```bash
delivery-os iteration-close
delivery-os validate --validation-mode local
delivery-os validate --validation-mode ci
delivery-os validate --validation-mode router
```

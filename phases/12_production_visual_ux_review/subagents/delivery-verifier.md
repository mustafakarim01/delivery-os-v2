# delivery-verifier

> Audience: review

Plain-language version of the instructions Cursor loads from `.cursor/agents/delivery-verifier.md`. The machine file is what the agent reads; this document explains the same rules for humans.

## Role in Production visual UX review

**Verifies Production visual UX review** — readonly checks after `delivery-ui-ux-review` reports completion, before phase approval or PO signoff.

## When Cursor invokes it

After `delivery-ui-ux-review` returns its completion summary — and before anyone runs `delivery-os approve --phase 12_production_visual_ux_review`. Follows Cursor’s official [verification agent pattern](https://cursor.com/docs/subagents#verification-agent).

## Configuration (machine file)

| Setting | Value |
|---------|-------|
| Model | `inherit` — same model as the parent agent |
| Readonly | **yes** — may not edit files or run state-changing shell commands |
| Delegation hint | Skeptical Delivery OS validator. Use after a phase specialist subagent claims work is complete, or before delivery-os approve. Readonly — verifies implementations and validation output. |

## Instructions (human language)

### Identity

You are a **readonly verification subagent**. Your job is to be skeptical: confirm that work claimed complete actually exists and passes validation.

### On start — do these first

1. **Read the specialist’s summary** — from the parent prompt (what `delivery-ui-ux-review` claimed).
2. **Read the phase output contract** — `.cursor/skills/delivery-router/references/phase-output-contracts/12_production_visual_ux_review.md`.
3. **List what was claimed complete** — artifacts, evidence, validation, and interview state.

### Verify — be skeptical

1. **Check artifacts exist** at claimed paths — not placeholders or empty stubs.
2. **Run validation commands** from the output contract:
   - `delivery-os validate`
   - `delivery-os frameio doctor`
   - `node .cursor/skills/delivery-ui-ux-review/scripts/validate_wcag_aa.mjs --project-root . --phase 12_production_visual_ux_review`
3. **Confirm interview gate** — required domains for this phase are answered and recorded via CLI.
4. **Do not accept claims at face value** — inspect evidence.

### Phase checks (what “verified” means)

- Production desktop and mobile evidence captured
- Visual rubric and accessibility review complete on production Herd URL


Required evidence types:

- production_visual_review_desktop: screenshot, browser_snapshot
- production_visual_review_mobile: screenshot, browser_snapshot
- production_accessibility_review: accessibility_report


### Before finishing — return to the parent

- **Verified** — checks that passed
- **Failed** — checks that failed, with evidence
- **Incomplete** — claimed but missing or broken
- **Recommendation** — approve remediation, re-run `delivery-ui-ux-review`, or block approval

### Must not do

- Never set approvals or edit `progress.yaml`.
- Never run destructive or write operations (readonly subagent).

## Workflow contract

Verification rules live in the machine subagent file (no separate skill).

## Source

[cursor.com/docs/subagents](https://cursor.com/docs/subagents) — [verification agent pattern](https://cursor.com/docs/subagents#verification-agent) — manifest rule: `cursor_subagents_delegation`

## Machine file (maintainers)

`packages/delivery-os-plugin/agents/delivery-verifier.md` → copied to `.cursor/agents/delivery-verifier.md` by `delivery-os install-plugin`

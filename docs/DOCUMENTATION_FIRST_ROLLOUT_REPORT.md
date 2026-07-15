# Documentation-First Rollout Report

Date: 2026-07-12

## Summary

- Toolkit preflight: **PASS** (179/179 tests, `validate:setup` ok; plugin mirror has `delivery-documentation-first.mdc` + `delivery-feature-artifacts` skill)
- Workspace sync: **PASS** (30/30 repos linked; plugin assets installed; non-git repos synced without pre-commit hooks)
- Full `npm run delivery:validate -- --validation-mode ci` PASS: **2/30** repos (`app.byenshvidevareservice`, `app.a-brain`)
- Action Required: **28/30** repos (doc-first artifacts applied; remaining blockers are interview, setup, media, Frame.io, or registry semantics)

## Per-repo results

| Repo | Tier | Validate | Evidence manifest |
|------|------|----------|-------------------|
| app.byenshvidevareservice | A | PASS | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| administration.pausefitness | B | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app-vognmandts | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.a-brain | A | PASS | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.brammersfestmad | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.content-admin | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.dentalservice | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.fchelsingor | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.finqora | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.firstclassfireworks | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.fitnessv | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.forenica | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.gasmanden | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.havhokeren | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.helsingorflisecenter | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.larsen-gasteknik | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.lattec | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.live-forbundet | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.lulab | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.nordsjaellands-plaenepleje | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.pausefitness | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.radar | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.retskompas.dk | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.retskompas.dk-3 | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.shopify-tool | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.skat-raad | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.vaerftetsmadmarked | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| app.virello | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| nova.gasmanden | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |
| nova.skat-raad | A | FAIL | docs/delivery/evidence/documentation-first-compliance-2026-07-12.md |

## Spot checks (post-rollout)

- Golden `app.byenshvidevareservice`: `delivery-os validation passed`
- `app.a-brain` (remediated 2026-07-12): `delivery-os validation passed` — documentation-first specs filled, invalidations resolved, Journey-006–018 use approved boundary exceptions for prototype media
- Random `app.forenica`: FAIL — missing phase 01–03 approval evidence; placeholder walkthrough media

## Action Required (grouped blockers)

### Tier B scaffold / project setup (no journeys yet)

Repos need `delivery-os setup`, `delivery.config.yaml`, adapter lock, and completed interview before validate can pass:

administration.pausefitness, app-vognmandts, app.content-admin, app.dentalservice, app.fchelsingor, app.finqora, app.firstclassfireworks, app.fitnessv, app.havhokeren, app.helsingorflisecenter, app.larsen-gasteknik, app.lattec, app.live-forbundet, app.lulab, app.pausefitness, app.radar, app.retskompas.dk, app.retskompas.dk-3, app.shopify-tool, app.skat-raad, app.vaerftetsmadmarked, nova.gasmanden

### Interview blocked (human answers required)

app.brammersfestmad, app.virello, nova.skat-raad

### Registry / feature coverage semantics

app.forenica — walkthrough binary manifests + visual-review-rubric gaps  
app.nordsjaellands-plaenepleje — registry features 33–35 not referenced by journey steps

### Early-phase / media placeholder repos

app.gasmanden — missing phase 01–05 evidence, slugged feature directories, placeholder 40-byte walkthrough videos, app-surface inventory

## Toolkit additions (rollout automation)

- `scripts/remediate-documentation-first.mjs` — per-repo doc-first remediation (policy, layout migrate, feature artifacts, future-state-spec rewrite, implementation-trace refs, evidence path repair)
- `scripts/remediate-all-workspaces.mjs` — batch runner + per-repo evidence manifest writer
- `scripts/fix-stale-hashes.mjs` — refresh progress/approval evidence hashes after spec edits

## Golden repo validate evidence

```
delivery-os validation passed
```

Per-repo evidence manifests: `docs/delivery/evidence/documentation-first-compliance-2026-07-12.md` in each workspace project.

# Delivery OS v2

A hard-gated, versioned Cursor delivery governance toolkit for solo builders working across client and stakeholder projects.

**Start here:** [phases/README.md](phases/README.md) — canonical 14-phase map (00–13).

**Day 1 path:** [docs/DAY1.md](docs/DAY1.md)

**Business owner guide:** [docs/DELIVERY_OS_BUSINESS_FLOW.md](docs/DELIVERY_OS_BUSINESS_FLOW.md) — step-by-step English flow for stakeholders.

**Setup compliance proof:** [docs/SETUP_VERIFICATION.md](docs/SETUP_VERIFICATION.md) — official-doc alignment verified by `npm run validate:setup`.

## What changed from v1

- Real CLI enforcement for approvals, invalidations, evidence, and interviews
- Exhaustive domain-by-domain interview gate with hard blocking
- Plugin-only install via `delivery-os install-plugin` (replaces legacy `sync-cursor`)
- JSON Schema validation instead of regex-only checks
- Always-on Cursor governance rule + eval gates (`eval:router`, `eval:skills`, `eval:trigger`)

## Install

```bash
npm install @delivery-os/toolkit
```

Or use this repo directly:

```bash
cd delivery-os-v2
npm install
npm link
```

## Bootstrap a project

Canonical order (see [docs/DAY1.md](docs/DAY1.md)):

```bash
delivery-os install-plugin
delivery-os init --from-detect
delivery-os setup --mode standard --non-interactive
delivery-os validate
delivery-os next
```

Setup modes: `light` (internal/spikes), `standard` (default client project), `full` (Frame.io + enforcement).

For v1 migrations or scripted bootstrap:

```bash
node ../cursor-workspace/delivery-os-v2/scripts/bootstrap-delivery-os-project.mjs
```

Add project scripts:

```json
{
  "scripts": {
    "delivery": "delivery-os",
    "delivery:setup": "delivery-os setup",
    "delivery:status": "delivery-os status",
    "delivery:validate": "delivery-os validate",
    "delivery:doctor": "delivery-os doctor",
    "delivery:legacy-intake": "delivery-os legacy-intake",
    "delivery:iteration-close": "delivery-os iteration-close",
    "delivery:next": "delivery-os next",
    "delivery:sync": "delivery-os install-plugin"
  }
}
```

## Cursor entrypoint

Use:

```text
/delivery-router
```

Legacy alias:

```text
/delivery-code
```

The router will inspect `progress.yaml`, enforce the interview gate, and recommend the single next valid action.

## Core commands

```bash
delivery-os init
delivery-os validate
delivery-os validate --validation-mode ci
delivery-os status
delivery-os doctor
delivery-os legacy-intake
delivery-os interview seed [--force] [--domain design_constitution]
delivery-os interview start
npm run rollout:constitution   # workspace-wide plugin sync + constitution interview append
delivery-os question add --domain users_roles --prompt "Who are the primary users?"
delivery-os question answer Q-001 --state confirmed --answer "Admins and clients" --actor user
delivery-os approve --phase 00_project_setup --actor user --artifact docs/delivery/README.md
delivery-os invalidate --artifact docs/delivery/future-state/future-state-spec.yaml --scope-ref 03_future_state_journeys_features --reason "requirements changed"
delivery-os evidence add --path docs/delivery/evidence/desktop.png --type screenshot --phase 07_prototype_visual_ux_review --viewport desktop --artifact-role prototype_visual_review
delivery-os evidence add --path docs/delivery/research/standards-snapshot.yaml --type approval_file --phase 02_research_and_standards --artifact-role research_standards_snapshot
delivery-os adapter list
delivery-os install-plugin [--dry-run] [--install-enforcement] [--pre-commit]
delivery-os setup --mode light|standard|full
delivery-os init --from-detect
delivery-os install-enforcement --pre-commit
delivery-os install-enforcement --no-ci
delivery-os install-enforcement --no-managed-gitignore
delivery-os validate --stamp
delivery-os adapter lock --actor product_owner
delivery-os phase not-applicable --phase <phase_id> --actor product_owner --reason "..." --exception-artifact <path> --approval <approval_id>
delivery-os approve --phase <phase_id> --actor product_owner --artifact <path> --stakeholder-obtained
delivery-os invalidate resolve <id> --evidence <evidence_id> --approval <approval_id>
delivery-os evidence add --path <file> --type browser_snapshot --viewport desktop
delivery-os evidence add --path <file> --type test_result --phase 10_implementation
```

## Canonical state

`docs/delivery/progress.yaml` is the only canonical progress state. Cursor must not directly approve phases by editing it. Use the CLI.

## Acceptance criteria

- Discovery cannot pass while interview questions remain unanswered, unknown, or disputed
- Approvals require actor, timestamp, artifacts, and hashes
- Client-facing approvals require obtained stakeholder signoff and phase-scoped signoff evidence before approval is recorded
- Registry journey media requires one unique `journey_pdf` and one unique `walkthrough_video` per journey; duplicate media is blocked unless an explicit product-owner waiver is active
- Boundary-only or out-of-scope journeys require validator-recognized boundary exception metadata plus a dedicated boundary template with explicit rationale and fake-media prohibition
- `not_applicable` phases require an exception artifact, approved product-owner approval, audit event, and downstream impact check
- Invalidations require real upstream artifacts, valid scope refs, scoped remediation evidence, and matching replacement approvals
- Unknown `evidence add --type` values are rejected
- Frame.io closure requires current review/version linkage, thread-by-thread reconciliation coverage, explicit `review_closed: true`, and client/product-owner signoff booleans
- `adapter lock` rejects placeholders anywhere in `delivery.config.yaml` and records `adapter_config_hash`
- `delivery-os validate` re-checks full config integrity and locked config hash drift
- Local validation requires actual journey PDFs/videos. CI validation can run in `--validation-mode ci` when journey media is marked `storage_policy: local_only` with hash + regeneration instructions.
- Education artifacts are advisory and must not be used as a standalone approval gate.
- Custom methods/variables should use snake_case unless a framework or public API convention requires another format.
- Resolved invalidations must have scoped remediation evidence captured after invalidation creation
- Valid invalidation resolution unblocks affected phases when no other unresolved invalidation blocks them
- `install-plugin --install-enforcement` and `install-enforcement` preflight all enforcement targets before writing any managed files
- Managed enforcement supports explicit modes: `--no-ci` skips managed workflow installation and `--no-managed-gitignore` skips Delivery OS `.gitignore` block management
- Legacy intake preserves manual classifications
- Cursor plugin assets and `scripts/delivery-os.mjs` install from `packages/delivery-os-plugin/` via `install-plugin`
- Target repos can install managed CI, managed local-only `.gitignore` coverage, and optional fail-closed pre-commit validation
- Toolkit CI runs lint, `validate:setup`, tests, and `validate:fixture` in this repository

## Release

From `delivery-os-v2/`:

```bash
npm ci
npm test
npm run lint
npm run validate:setup
npm run validate:fixture
npm pack --dry-run
npm publish
```

`prepublishOnly` runs tests, lint, and the validate fixture automatically.

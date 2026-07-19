# Historical v1-to-v2 Migration Map

> Audience: internal (AI/machine)
> Status: quarantined compatibility evidence; not active Delivery OS 3 guidance.
> Current runbook: `docs/delivery/architecture/v3/MIGRATION-RUNBOOK.md`.

This document maps the legacy archive to Delivery OS v2.

## Keep

| Legacy asset | v2 destination | Notes |
|---|---|---|
| 13-phase lifecycle | `src/lib/governance/phases.mjs` | Preserved |
| Evidence-first legacy classification | `packages/templates/docs/delivery/legacy-source-map.yaml` | Preserved and improved |
| UI/UX review rubric | `packages/delivery-os-plugin/skills/delivery-ui-ux-review/SKILL.md` | Preserved |
| Journey/feature registry model | `packages/schemas/registry.schema.json` | Upgraded to version 2 |
| Specialist skill split | `packages/delivery-os-plugin/skills/*` | Canonical plugin bundle (mirrored to `packages/cursor-skills/` via `npm run skills:sync`) |
| `doctor` stack detection | `src/cli/delivery-os.mjs` | Preserved |
| Setup guide flow | `SETUP_GUIDE.md` | Rewritten for v2 commands |

## Replace

| Legacy issue | v2 replacement |
|---|---|
| Duplicate `.cursor/*` and `packages/*` copies | Single source under `packages/delivery-os-plugin/` plus `delivery-os install-plugin` |
| Missing `approve` / `invalidate` commands | Implemented in `src/cli/delivery-os.mjs` |
| Regex-only `validate()` | JSON Schema validation in `src/lib/schema/validate.mjs` |
| Weak interview behavior | `delivery-interview` skill + `interview` entities in `progress.yaml` |
| `delivery-code` anti-question bias | `delivery-router` interview-first protocol |
| `delivery-core` naming confusion | Renamed to `delivery-orchestrator` |
| Destructive `legacy-intake` overwrite | Merge-preserving intake in CLI |
| Empty `packages/adapters` and `packages/evals` | Adapter contracts and docs added |
| `alwaysApply: false` only | Added `delivery-governance-gate.mdc` with `alwaysApply: true` |
| `npm run delivery init` arg forwarding bug | Documented and solved via `delivery-os` bin |

## Rename map

| v1 | v2 |
|---|---|
| `delivery-code` | `delivery-router` |
| `delivery-core` | `delivery-orchestrator` |
| `packages/cli/delivery-os.mjs` | `src/cli/delivery-os.mjs` |
| `progress.yaml` version 1 | `progress.yaml` version 2 with `interview`, `approvals`, `evidence` |

## Migration steps

1. Archive old `.cursor/skills/client-flow-*` and v1 delivery skills.
2. Install `@delivery-os/toolkit`.
3. Prefer `delivery-os setup` for migration orchestration (archive, migrate, sync, legacy intake, config scaffold, adapter lock, interview seed).
4. If running piecemeal, run `delivery-os install-plugin --install-enforcement` and optional mode flags (`--no-ci`, `--no-managed-gitignore`, `--pre-commit`). (`sync-cursor` remains a deprecated alias.)
5. Run `delivery-os init` only when the project has no `docs/delivery/progress.yaml`.
6. Migrate existing `progress.yaml` manually to version 2 or regenerate from templates and re-approve phases.
7. Run `delivery-os interview seed` before continuing discovery or design work.
8. Re-run `delivery-os validate`.

Backfilled v1 phase approvals are linked to `docs/delivery/approvals/v1-migration-approvals.md` so migrated approvals keep a real artifact path/hash instead of synthetic placeholder hashes.

## Manual progress migration checklist

Add these top-level fields to legacy `progress.yaml`:

- `interview`
- `approvals`
- `evidence`

Set:

```yaml
version: 2
```

Then seed the interview and re-approve phases through the CLI rather than editing statuses directly.

## Trace ID contiguity (Journey / CJ / Feature)

Delivery OS CI rejects **gaps** in trace ID sequences:

- Registry journeys must be exactly `Journey-001..Journey-N`
- Registry features must be exactly `Feature-001..Feature-N`
- Critical journeys catalog must be exactly `CJ-001..CJ-N`

When removing a journey or feature from the registry, **do not leave numeric holes**. Either:

1. Run `node scripts/compact-registry-trace-ids.mjs <repo_root>` to renumber remaining IDs contiguously (writes an audit manifest under `docs/delivery/machine/evidence/trace-id-compaction-YYYY-MM-DD.yaml`), or
2. Remove only from the tail of the sequence (no compaction needed).

Ordrestyring-only workflows belong in integration docs, not the journey registry. After compaction, refresh artifact hashes and re-run `delivery-os validate --validation-mode ci`.

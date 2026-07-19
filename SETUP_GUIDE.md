# Delivery OS 3 Setup Guide

## 1. Install the toolkit

```bash
npm install @delivery-os/toolkit
```

For local development from this repo:

```bash
npm install
npm link
```

## 2. Run the setup wizard

**Canonical architecture:** [docs/delivery/architecture/v3/README.md](docs/delivery/architecture/v3/README.md) (`install-plugin` → `init --from-detect` → `setup` → `validate` → `/delivery-router`).

Preferred path for new repos, v1 migrations, and incomplete installations:

```bash
delivery-os setup
delivery-os setup --mode light --non-interactive
delivery-os setup --mode standard --non-interactive
delivery-os setup --mode full --non-interactive
```

Setup modes:

| Mode | Frame.io | Interview | Enforcement | Adapter lock |
|------|----------|-----------|-------------|--------------|
| `light` | off | minimal (3 domains) | off | optional |
| `standard` | optional | full | on | yes |
| `full` | on | full | on + pre-commit | yes |

See [docs/DAY1.md](docs/DAY1.md) for the complete Day 1 onboarding path.

Non-interactive example:

```bash
delivery-os setup --non-interactive --frameio-enabled --pre-commit
```

Dry-run preview:

```bash
delivery-os setup --dry-run --non-interactive
```

The wizard is idempotent and resumes from the first incomplete step. It orchestrates:

- managed Cursor asset sync
- managed enforcement install (CI workflow, optional pre-commit hook, optional managed `.gitignore` block)
- progress/registry initialization or v1 migration
- legacy intake
- `delivery.config.yaml` scaffolding from detected stack signals
- Frame.io adapter and `.frameio-upload.local.json` configuration
- adapter lock
- interview seeding

Setup readiness is separate from delivery readiness. A correctly configured repo may still be blocked by legacy classification or interview questions reported by `delivery-os next`.

## 3. Manual setup (advanced)

If you need granular control, the underlying commands still exist:

```bash
delivery-os init
delivery-os install-plugin --install-enforcement --pre-commit
delivery-os legacy-intake
delivery-os doctor
delivery-os adapter lock --actor product_owner
delivery-os interview seed
```

`delivery-os sync-cursor` remains as a **deprecated alias** that forwards to `install-plugin`.

## 4. Install the Delivery OS plugin into the project

```bash
delivery-os install-plugin --dry-run
delivery-os install-plugin
delivery-os install-plugin --prune
```

This installs:

- `.cursor/skills/*` from `packages/delivery-os-plugin/skills/` with managed-file headers
- `.cursor/rules/*` from the plugin bundle
- `.cursor/hooks/*` and `.cursor-plugin/plugin.json`
- rendered `.cursor/mcp.json` (Frame.io MCP URL + notes for native browser/Herd MCP)
- `scripts/delivery-os.mjs` npm-safe wrapper
- `.cursor/delivery-os-plugin-manifest.json`

Use `--prune` to remove stale managed plugin files. Plugin install replaces the project CLI wrapper even when a custom script existed previously.

Install repo-level validation with:

```bash
delivery-os install-enforcement
delivery-os install-enforcement --pre-commit
delivery-os install-enforcement --no-ci
delivery-os install-enforcement --no-managed-gitignore
# or during plugin install
delivery-os install-plugin --install-enforcement --pre-commit
delivery-os install-plugin --install-enforcement --no-ci --no-managed-gitignore
```

Enforcement installs managed workflow/hook files, updates a managed `.gitignore` block from `packages/templates/gitignore.delivery-os.append`, refuses unmanaged overwrites, and fails closed when Delivery OS is unavailable.

## 5. Classify legacy docs

```bash
delivery-os legacy-intake
```

Review `docs/delivery/legacy-source-map.yaml` and classify each source before reuse.

Re-running `legacy-intake` preserves existing classifications and only updates hashes.

## 6. Lock the project adapter

```bash
delivery-os doctor
```

Create `delivery.config.yaml` from `packages/templates/delivery.config.yaml`, replace all `replace-me` placeholders with real values, then lock it with:

```bash
delivery-os adapter lock --actor product_owner
```

Adapter lock validates every enabled adapter contract and rejects placeholder values. It also stores `project.adapter_config_hash` so `delivery-os validate` can fail if `delivery.config.yaml` changes after lock.

Do not set `adapter_locked` or `adapter_config_hash` manually in `progress.yaml`.

## 7. Run the exhaustive interview

```bash
delivery-os interview seed
delivery-os interview start
```

In Cursor Plan Mode, invoke:

```text
/delivery-router
```

The agent must ask blocking questions domain-by-domain and record confirmed answers with `delivery-os question answer`.

## 8. Run lifecycle skills

Use the router to move through:

- research and standards
- discovery
- future state
- prototype
- UI/UX review
- approval
- implementation
- refactor/quality
- production UI/UX review
- handoff

## 9. Close each iteration

```bash
delivery-os iteration-close
delivery-os validate
delivery-os validate --validation-mode ci
delivery-os validate --stamp
```

## 10. Approvals and invalidations

Approve phases only through:

```bash
delivery-os approve --phase <phase_id> --actor <actor> --artifact <path> [--stakeholder-obtained]
```

Client-facing phases require `--stakeholder-obtained` plus `approval_file` or `external_feedback` evidence for that phase.

Mark a phase not applicable only with an auditable exception. The exception approval must have `actor_role: product_owner`. Stale approval metadata is removed from the skipped phase, and `current_phase` advances when the skipped phase was active.

```bash
delivery-os phase not-applicable --phase <phase_id> --actor product_owner --reason "..." --exception-artifact <path> --approval <approval_id>
```

Invalidate upstream artifacts with supported scope types only (`phase`, `journey`, `feature`):

```bash
delivery-os invalidate --artifact <path> --scope-ref <phase_or_scope> --reason "..."
delivery-os invalidate resolve <id> --evidence <evidence_id> --approval <approval_id>
```

Remediation evidence must match the affected scope, exist on disk with a current hash, and be captured after the invalidation was created. Valid resolution unblocks affected phases unless another unresolved invalidation still blocks them.

## 11. Evidence and adapters

Register browser, approval, GitHub, or external feedback evidence with:

```bash
delivery-os evidence add --path docs/delivery/research/standards-snapshot.yaml --type approval_file --phase 02_research_and_standards --artifact-role research_standards_snapshot
delivery-os evidence add --path docs/delivery/evidence/prototype-desktop.png --type screenshot --phase 07_prototype_visual_ux_review --viewport desktop --artifact-role prototype_visual_review
delivery-os evidence add --path docs/delivery/evidence/prototype-mobile.png --type screenshot --phase 07_prototype_visual_ux_review --viewport mobile --artifact-role prototype_visual_review
```

Evidence registration is strict:

- use `--path` (not `--file`)
- supply the phase-appropriate `--artifact-role` so phase gates can match required evidence
- file extension/signature/content quality must match evidence type (for example image signature for screenshots, `%PDF-` for `journey_pdf`, video container signatures for recordings/walkthroughs)

Adapter contracts live under `packages/adapters/`.

Frame.io is **enabled by default** in `delivery.config.yaml` with the shared org account and project. Each repo must confirm its upload hierarchy via the Frame.io location interview:

```bash
delivery-os frameio interview
```

The interview lists client names in the shared a-round project, lets you pick or create the client folder, ensures `5. Programmering` exists, and prompts for the application name. Uploads target the leaf application folder (`Client name / 5. Programmering / Application name`).

Non-interactive setup requires a prior confirmed interview cache. Reconfigure anytime with:

```bash
delivery-os frameio interview --force
node scripts/configure-frameio-location.mjs
```

That writes `.frameio-upload.local.json` with `folder_hierarchy`, `upload_folder_id`, and `parent_folder_id` (alias). Delivery OS governance reads `delivery.config.yaml`; upload scripts read the local cache.

Run `delivery-os frameio doctor` to verify the hierarchy before client-facing uploads.

To disable Frame.io for a greenfield repo (e.g. internal-only), set `adapters.frameio.enabled: false` and re-run `delivery-os adapter lock`.

Client-facing phases require `frameio_review`, reconciled `feedback_reconciliation`, thread-by-thread reconciliation linkage, explicit `review_closed: true`, and both client/product-owner signoff booleans before approval. Upload new Frame.io versions and reconcile comments until the stakeholder/client confirms no further review rounds are needed.

Journey media policy:

- one unique stakeholder PDF and one unique walkthrough video per registry journey
- duplicate media is a hard failure unless an explicit product-owner waiver exists (journeys, reason, reviewer, expiry/revalidation condition, audit trail)
- local validation requires actual media files; CI can run with `--validation-mode ci` when journey media is marked `storage_policy: local_only` and includes regeneration instructions
- boundary-only/out-of-scope journeys require a dedicated boundary exception template and journey exception metadata (no fake screenshots/videos)

Education artifacts remain advisory support and are not standalone approval gates.

Custom methods/variables should use snake_case unless a framework or public API convention requires another naming style.

## 12. Delivery OS v3 — workspace registry and plugin install

The toolkit maintains a workspace registry at `~/.delivery-os/workspaces.yaml` with the toolkit path, golden project, and auto-discovered GitHub repos that contain `docs/delivery/progress.yaml`.

### Golden project loop (dogfood first)

```bash
# From the toolkit repo
npm run skills:sync
npm run eval:router

# Discover repos (golden pre-registered; others inactive until rollout)
delivery-os workspace discover

# Link golden project to local toolkit via file: dependency
delivery-os workspace link app.byenshvidevareservice

# Install Cursor plugin (skills, rules, MCP template, hooks) into the project
delivery-os workspace sync app.byenshvidevareservice
# or from inside the project:
delivery-os install-plugin
```

In Cursor on the golden project, run `/delivery-router`. The router runs `delivery-os brief --json`, loads the phase output contract, invokes the specialist skill, and returns a scoped work plan with MCP actions.

Key commands:

```bash
delivery-os brief [--json] [--quiet]
delivery-os frameio doctor
delivery-os workspace status
```

`delivery-os brief --json` output is validated against [packages/schemas/brief.schema.json](packages/schemas/brief.schema.json). Router evals:

- `npm run eval:router` — fast brief-proxy baseline (every PR)
- `npm run eval:router:sdk` — live SDK with/without-skill runs when `CURSOR_API_KEY` is set
- `npm run eval:skills` — specialist skill structural evals

See [evals/README.md](packages/delivery-os-plugin/skills/delivery-router/evals/README.md).

Set `CURSOR_API_KEY` in CI secrets for main-branch SDK evals. Local runs skip SDK evals when the key is absent unless `EVAL_REQUIRE_SDK=1`.

MCP: project `.cursor/mcp.json` ships Frame.io official MCP URL. Use **cursor-ide-browser** and **user-herd** from Cursor Settings (not npx duplicates). Shopify projects get Theme Check notes and `run_theme_check.mjs` when `stack: shopify` in registry.

### Rollout to all progress.yaml repos (after golden eval pass)

```bash
npm run eval:router   # must pass 4/4 on golden project

delivery-os workspace discover --activate-all
delivery-os workspace link-all
delivery-os install-plugin --all
delivery-os doctor --all
```

`install-plugin` is the **canonical** install path. It installs:

- `.cursor-plugin/plugin.json`
- `.cursor/skills/*`, `.cursor/rules/*`, `.cursor/hooks/*`
- `.cursor/mcp.json` (Herd domain interpolated from registry when available)
- `scripts/delivery-os.mjs` CLI wrapper

`sync-cursor` remains as a **deprecated alias** that forwards to `install-plugin`.

Per-project stakeholder doc language: set `project.doc_language: da | en` in `delivery.config.yaml`.

## 13. Release checklist

When publishing `@delivery-os/toolkit`:

```bash
npm ci
npm test
npm run lint
npm run validate:fixture
npm pack --dry-run
npm publish
```

Sync and enforcement installers preflight all targets before writing managed files. Standalone `install-enforcement` uses the same preflight path as `install-plugin --install-enforcement`.

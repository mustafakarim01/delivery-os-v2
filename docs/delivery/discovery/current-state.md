> Audience: review

# Delivery OS 2.x current-state baseline

Delivery OS 2.9.0 is the migration baseline for the contract-first major redesign.
Its CLI governance and validators are substantive, but its product contract is
distributed across code, generated phase documents, installed Cursor assets,
legacy mirrors, and stale verification reports.

## Scope and authority

This captures the current toolkit operation, not a future-state specification.
Confirmed facts come from phase 01 answers Q-011 through Q-024, repository code,
the locked adapter, classified legacy evidence, and command captures made on
2026-07-15. Recommendations are labeled separately.

Official basis:

- `packages/official-docs/sources/iso/iso-29148-requirements.md`
- `packages/official-docs/sources/iso/iso-15288-current-system.md`
- `packages/official-docs/sources/iso/iso-9241-210-context-of-use.md`
- `packages/official-docs/sources/cursor/cursor-subagents.md`

## Confirmed users and roles

- The primary operator is a solo developer using Cursor to deliver Laravel
  projects.
- The business owner or product owner confirms requirements, risks, waivers,
  and approvals.
- A client or stakeholder participates only when external review applies.
- The router selects scoped work; specialist agents execute it; an independent
  verifier checks claims; capability adapters connect optional tools.
- The developer needs one trustworthy router action and deterministic recovery.
  The business owner needs plain-language outcomes, decisions, evidence, risks,
  citations, and explicit approval meaning.

There is no dedicated administration or client portal in the confirmed initial
scope. Guided chat is the business-owner interface. Conditional adapters such as
Frame.io provide external review surfaces when enabled.

## Current operational triggers and flows

The catalog in `critical-journeys.yaml` separates eight real operational flows:

1. Onboard or migrate a governed project.
2. Route and discover the next phase-scoped decision.
3. Execute specialist work and independently verify evidence.
4. Enforce governance and quality contracts.
5. Generate and synchronize toolkit behavior.
6. Evaluate regression and contract consistency.
7. Release and migrate a toolkit major version.
8. Recover, operate, and improve governed delivery.

Confirmed workflow triggers are project onboarding, an approved customer-flow
change, release preparation, incident recovery, or an improvement cycle.

## Current happy path

1. The developer initializes or resumes repository governance.
2. Setup detects files, synchronizes Cursor assets, classifies legacy sources,
   scaffolds and locks configuration, and seeds interviews.
3. `delivery-os next` or `brief` inspects canonical state and chooses a phase.
4. The business owner answers phase questions in guided chat.
5. The router delegates a scoped plan to a specialist.
6. The specialist creates evidence and runs iteration-close and validation.
7. The verifier independently checks the completion claim.
8. The product owner records approval through the CLI.
9. Repository checks and CI enforce contracts.
10. Toolkit changes are generated, synchronized, evaluated, packaged, released,
    migrated, and monitored through separate scripts and commands.

The code implements substantial parts of this flow. It does not implement it
from one product contract.

## Systems and sources of truth

`existing-systems-map.yaml` records the system inventory. The key authorities in
2.x are:

- `docs/delivery/progress.yaml`: canonical project state.
- `src/lib/governance/phases.mjs`: toolkit version, phase order, and labels.
- `delivery.config.yaml`: locked project stack, layout, quality settings, and
  adapters.
- `src/cli/delivery-os.mjs` and `src/lib/governance/`: executable governance.
- `packages/delivery-os-plugin/`: intended Cursor distribution source.
- `packages/official-docs/sources/`: cached official authority.

The repository is both the npm toolkit and a project governed by that toolkit.
Its locked adapter correctly describes the current repository as a Node toolkit,
not as a Laravel application. Laravel-only is a confirmed new-major target, not
a claim about the current repository runtime.

## Data and handoffs

Current data includes phase state, interview answers, evidence hashes and scope,
approvals, invalidations, issues, adapter configuration, generated assets,
schemas, test fixtures, and eval reports. Repository files are the main exchange
format.

Handoffs occur between:

- business owner and developer for decisions and approvals;
- router and specialist for scoped work;
- specialist and verifier for independent checking;
- repository and CI for enforcement;
- delivery team and client for conditional external review;
- release tooling and operations for deployment, rollback, and recovery.

The same phase and version facts are manually repeated across source, generated
phase documents, `.cursor` assets, package skill trees, plugin assets, templates,
legacy mirrors, setup reports, and eval fixtures.

## Permissions, credentials, and privacy

The business owner controls requirements, waivers, risks, and approvals. The
developer operates the workflow. Specialists are scoped executors and cannot
self-approve; the verifier checks independently.

Repository, CI, hosting, Laravel service, and optional adapter credentials need
explicit authorization. Secrets and unnecessary personal data are prohibited
from evidence and committed configuration. Sensitive evidence must be
classified and redacted. Production checks are read-only unless an approved
runbook authorizes mutation and rollback.

## Validation and recovery behavior

Current validation includes schema checks, phase gates, evidence contracts,
adapter locking, official-documentation rules, journey and feature traceability,
media QA, tests, and release checks. Git, CI, and pre-commit can execute these
checks, but 2.x exposes setup and sync flags that make enforcement or pre-commit
optional.

Recovery is currently distributed:

- setup resumes from detected files;
- migration commands handle selected schema, phase, and layout changes;
- invalidations reopen downstream claims;
- unmanaged enforcement files are refused rather than overwritten;
- optional adapters can be skipped or diagnosed;
- failures are surfaced through CLI output and audit records.

There is no single versioned recovery contract spanning setup, routing,
specialists, verification, release, monitoring, rollback, and incident response.

## Evidence-backed conflict findings

1. **Duplicated behavior.** Phase behavior exists in `phases.mjs`, generators,
   generated phase docs, multiple skill trees, plugin assets, templates, and
   legacy mirrors. Managed headers in active files include 2.9.0, 2.8.0, and
   2.6.0 markers.
2. **Routing disagreement.** On 2026-07-15, `status` reported the global
   interview as blocked by questions from later phases while
   `phase_interview_status.01_discovery_current_state` was complete.
   `brief --json` reported phase `effective_status: blocked` but its next action
   was to continue phase 01; `delivery-os next` also said to continue phase 01.
3. **Validation false confidence.** Before phase 01 evidence existed,
   `validate --validation-mode ci` returned `delivery-os validation passed`,
   while `brief --json` listed all three required phase 01 evidence records as
   missing.
4. **Setup/layout false success.** The completed setup audit exposed a
   split-layout case that could report setup success while setup detection still
   used fixed legacy paths. Current `create_setup_context` hard-codes
   `docs/delivery` paths, while other routing and validation code resolves layout
   dynamically.
5. **Local eval coupling.** Router and skill eval configuration and captured
   reports contain absolute developer-local golden-project paths, including
   `app.byenshvidevareservice`, `app.gasmanden`, and
   `app.brammersfestmad`.
6. **No toolkit app-surface adapter.** `delivery-os app-surface scan` failed with
   `no supported app-surface adapter detected for this repository`. This is a
   Node CLI toolkit, so its commands, agents, hooks, and generated assets are not
   represented by the current Laravel/browser surface scanner. The separate
   `app-surface validate` command nevertheless passed with no `app_surfaces`
   records in canonical progress.

## Manual workarounds

- Maintainers run generators and synchronization scripts to copy repeated
  contract text across distributions.
- Developers reconcile `status`, `brief`, `next`, and validation output when
  they disagree.
- Eval maintainers provide local golden-project directories or environment
  overrides.
- Enforcement must be explicitly installed with the correct flags.
- Migration commands bridge selected version and layout changes.
- Business context is re-entered into phase docs, interview state, review
  artifacts, and eval fixtures.

## Confirmed new-major constraints, not current-state claims

The product owner confirmed a contract-first new major with migration. Its target
is Laravel-only, router-first, business-owner guided chat, one maximum quality
floor, mandatory CI plus fail-closed pre-commit, structured product and phase
contracts, customer-flow traceability, and an explicit release and operations
lifecycle. Optional systems become detected or configured capability adapters.

These decisions constrain future-state design. They do not authorize invention
of data rules, permissions, validation, edge cases, or implementation behavior
that belongs to later phase interviews.

## Open mappings and blockers

- `current-state-journey-coverage.yaml` documents all eight `CJ-NNN` flows
  without inventing future-state `Journey-NNN` records.
- `docs/delivery/registry.yaml` has no future-state journeys yet. The eight
  critical journeys therefore intentionally have no `maps_to_journey_id`.
  Phase 03 must register and map them before approval.
- `docs/delivery/machine/app-surfaces-scan.yaml` inventories all twelve toolkit
  operational surface groups. The bidirectional crosswalk in
  `docs/delivery/machine/evidence/customer-flow-gap-report.yaml` reports no
  unregistered current-state flows.
- The current app-surface scanner cannot inventory a Node CLI toolkit. A
  contract-first surface inventory must cover commands, agent entry points,
  hooks, generated distributions, CI, releases, and operational recovery.
- Later-phase questions remain unanswered by design. They block their own
  phases and must not be silently promoted into phase 01 requirements.

## Viability-audit test defect

`node --test tests/unit/viability_audit.test.mjs` has one genuine failure. The
production function reads `project.current_phase` from canonical progress and
correctly returns `01_discovery_current_state`; the test hard-codes
`00_project_setup` because it executes against this mutable repository instead
of an isolated fixture.

The correct implementation remediation is to make the test fixture-controlled
or assert against fixture state. That code/test change is not performed in
phase 01: documentation-first policy prohibits implementation changes before
approved journey, feature, acceptance-criteria, official-reference, and trace
artifacts exist. The failure remains explicit evidence, not a waived pass.

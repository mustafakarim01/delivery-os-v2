# Journey-001: Onboard or migrate a Laravel project

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.3`
- Revision: 3
- Status: supersedes `3.0.0-draft.2`
- Previous artifact hash: `sha256:3ca1d40f78964f41916f906c0efe84d757dc5ef71cb8b737d9df0a429eaaa350`
- Compatibility: stable IDs retained; behavior and acceptance detail are intentionally breaking draft corrections.

## Actor, goal, and trigger

- Actor: Builder onboarding a Laravel repository with product-owner decisions
- Role IDs: `role_builder`, `role_product_owner`
- Goal: Establish an exact, risk-classified project baseline and migration path without mutating application code.
- Trigger: The builder selects a new or 2.x-governed repository for Delivery OS.
- Current-flow source: `CJ-001`

## Preconditions

- role_builder has read access to the repository and permission to create governance files.
- The repository contains composer.json; Laravel status is determined from composer.lock rather than assumed.
- Existing 2.x state, if present, remains readable and no migration apply has started.

## Happy path

1. **Journey-001-S01:** Builder selects the repository and starts read-only baseline capture. — `Feature-001`
1. **Journey-001-S02:** Detector reads lockfiles, local runtimes, CI/hosting facts, and classifies Laravel/PHP support risk. — `Feature-002`
1. **Journey-001-S03:** Builder presents detected facts and unsupported/security-only decisions to role_product_owner. — `Feature-002`, `Feature-003`
1. **Journey-001-S04:** Product owner confirms English locale, jurisdiction, data sensitivity, client constraints, and competent approvers. — `Feature-003`
1. **Journey-001-S05:** System stores a versioned onboarding snapshot and returns the next scoped discovery or migration action. — `Feature-001`, `Feature-002`

## Alternate, error, and degraded paths

### Journey-001-ALT-01: laravel/framework is absent from composer.lock.

1. **Journey-001-A01-S01:** Detector reports not_detected with the exact missing authority and performs no governance migration. — `Feature-002`
1. **Journey-001-A01-S02:** Builder either selects another repository or records that Laravel installation must occur outside Delivery OS. — `Feature-002`

### Journey-001-ALT-02: Laravel or PHP is unsupported, security-only, mismatched, or lockfiles are invalid.

1. **Journey-001-A02-S01:** Detector blocks implementation/release scope and produces an upgrade or explicit risk-decision brief. — `Feature-002`
1. **Journey-001-A02-S02:** Product owner accepts only business risk while technical unsupported status remains explicit; builder reruns detection after remediation. — `Feature-002`, `Feature-003`

### Journey-001-ALT-03: 2.x baseline contains secrets, stale evidence, unmanaged conflicts, or capture is interrupted.

1. **Journey-001-A03-S01:** Capture rejects/redacts unsafe content, preserves the repository, and records the exact incomplete state. — `Feature-001`
1. **Journey-001-A03-S02:** Builder resolves the named conflict and reruns idempotent capture from the unchanged source. — `Feature-001`

## Validation rules

- Exact framework/runtime/package facts resolve from authoritative project sources or remain explicit unknowns.
- No onboarding step executes project code, package scripts, migrations, or deployment actions.
- Locale, jurisdiction, privacy class, and support risk are recorded before project-specific authority selection.

## Permissions

- role_builder captures facts and applies later approved governance migration.
- role_product_owner confirms business context and security-only risk; cannot declare unsupported software supported.
- role_independent_verifier may inspect onboarding evidence but cannot mutate or approve.

## Recovery outcomes

- not_detected returns without writes.
- unsupported or mismatch blocks dependent scope until upgrade/re-detection.
- interrupted baseline discards temporary output and safely resumes.

## Meaningful states

- `detecting`
- `not_detected`
- `decision_required`
- `unsupported_blocked`
- `partial_detection`
- `baseline_ready`

## Acceptance criteria

- Journey-001-AC-01 — Given the listed preconditions, when the happy path executes, then every actor action completes in order with step-to-feature evidence and no unauthorized role mutation.
- Journey-001-AC-02 — Given each listed alternate condition, when it occurs, then the unique blocked/degraded/failure state and recovery outcome are observable without claiming success.
- Journey-001-AC-03 — Given owner review, when the journey is presented, then consequence, tradeoff, cost, example, role permissions, and applicable authority are understandable in English.

## Directly applicable authority

- [std-iso-12207-2026-public-scope: Flexible software lifecycle process application](https://www.iso.org/standard/90219.html) — Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.
- [std-versioned-snapshot-drift: Versioned authority snapshots and drift handling](docs/delivery/research/standards-snapshot.yaml) — Run drift checks before implementation planning and client handoff across composer.json, composer.lock, PHP runtimes/extensions, frontend manifests/lockfiles, CI/hosting configuration, official-source versions/retrieval dates, jurisdictions, and client constraints. Retain unchanged snapshots with check evidence, refresh non-material changes with a recorded diff, invalidate affected downstream artifacts on material change, and block touched scope when authority is stale or unavailable.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.
- [std-project-authority-detection: Exact project and platform authority detection](docs/delivery/research/standards-snapshot.yaml) — For every Laravel project, detect the exact Laravel framework version from composer.lock; CLI, test, and hosting PHP versions; Composer runtime, constraints, and locked packages; frontend manager, manifests, lockfiles, architecture, build tool, first- and third-party packages; and CI/hosting platforms. Do not assume Blade, Livewire, Inertia, Vite, Tailwind, a JavaScript framework, component library, package, or provider merely because Laravel can use it. Block unsupported Laravel majors and unresolved runtime/platform mismatches; require an explicit risk and upgrade decision for security-only majors.
- [std-laravel-release-support: Laravel release compatibility and support risk](https://laravel.com/docs/13.x/releases) — Detect the exact installed laravel/framework version from composer.lock. Laravel 13 released 2026-03-17 and requires PHP >=8.3; Laravel 12 receives security fixes until 2027-02-24. Block unsupported majors, and risk-gate security-only majors with an explicit upgrade decision.
- [std-php-support-lifecycle: PHP runtime support](https://www.php.net/supported-versions.php) — Detect CLI, test, and hosting PHP versions. Classify each as active, security-only, or end-of-life; block end-of-life production targets and surface runtime parity differences.
- [std-composer-lock: Exact PHP dependency detection](https://getcomposer.org/doc/01-basic-usage.md) — Treat composer.json as declared constraints and a valid composer.lock as exact installed dependency authority. Record the Composer runtime version separately.
- [std-composer-platform: PHP and extension platform requirements](https://getcomposer.org/doc/articles/composer-platform-dependencies.md) — Detect PHP and ext-*/lib-* requirements and run composer check-platform-reqs against deployment reality. Never infer hosting compatibility only from local dependency resolution or a configured fake platform.
- [std-frontend-lockfile: Exact frontend dependency detection](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/) — Detect the frontend package manager from committed lockfiles and package metadata. Use the matching lockfile for exact versions; do not assume npm, Vite, Tailwind, Inertia, React, Vue, Svelte, Livewire, or a component library unless detected.
- [std-authority-precedence: Universal, toolkit-global, and project-specific authority selection](docs/delivery/research/standards-snapshot.yaml) — Use W3C, WHATWG, IETF, WCAG 2.2, and OWASP as universal web authorities; PHP, Composer, evidence privacy, traceability, and production safety as toolkit-global authorities; and exact Laravel/package/frontend/hosting/integration/brand/jurisdiction/client sources as project-specific authorities. GOV.UK is never universal and may be selected only when project context makes it applicable. Applicable public standards take precedence for their scope, then detected first-party project/platform docs, then a transparently labeled engineering decision.
- [std-wcag-22-aa: Complete WCAG 2.2 Level AA conformance floor](https://www.w3.org/TR/WCAG22/) — Treat WCAG 2.2 Level AA as the universal floor for web projects. A six-item subset is only a smoke check and cannot support a conformance claim; evaluate every applicable A and AA criterion and add stricter jurisdictional duties when detected.
- [std-w3c-accessibility-lifecycle: Iterative accessibility practice](https://www.w3.org/WAI/planning/involving-users/) — Address accessibility from planning onward, involve people with disabilities where proportionate and feasible, test iteratively, and monitor after change. These activities may overlap and do not imply a mandatory sequential lifecycle.

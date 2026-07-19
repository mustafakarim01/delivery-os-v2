# Decision brief: Onboard or migrate a Laravel project

> Audience: review

**Decision requested:** confirm that this operational journey is ready for workplace validation, request changes, or request more evidence. This is not approval.

## Operational outcome

Establish an exact, risk-classified project baseline and migration path without mutating application code.

## What happens

1. Builder selects the repository and starts read-only baseline capture.
1. Detector reads lockfiles, local runtimes, CI/hosting facts, and classifies Laravel/PHP support risk.
1. Builder presents detected facts and unsupported/security-only decisions to role_product_owner.
1. Product owner confirms English locale, jurisdiction, data sensitivity, client constraints, and competent approvers.
1. System stores a versioned onboarding snapshot and returns the next scoped discovery or migration action.

## Decisions and consequences

### Versioned 2.x baseline and migration input

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** Migration can explain exactly what will be retained, transformed, archived, or rejected before any write occurs.
- **Tradeoff:** Baseline hashing and classification add onboarding time, but remove silent migration ambiguity.
- **Cost/effort:** Storage for one minimized metadata snapshot and operator time to resolve unclassified legacy records.
- **Example:** A 2.9 project with stale evidence is reported as migration input with stale hashes; it is not silently marked valid.
- **Authority:** [`std-iso-12207-2026-public-scope` — Flexible software lifecycle process application](https://www.iso.org/standard/90219.html), [`std-versioned-snapshot-drift` — Versioned authority snapshots and drift handling](docs/delivery/research/standards-snapshot.yaml), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml).

### Adaptive Laravel and runtime detection

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** The project receives authorities and gates matching what is installed rather than a guessed Laravel stack.
- **Tradeoff:** Projects with missing lockfiles or unsupported versions stop earlier instead of proceeding with optimistic defaults.
- **Cost/effort:** Local manifest/runtime inspection plus owner time for upgrade or risk decisions.
- **Example:** Laravel 12 in security-only support produces an explicit upgrade-or-risk decision; Laravel 10 cannot proceed as supported.
- **Authority:** [`std-project-authority-detection` — Exact project and platform authority detection](docs/delivery/research/standards-snapshot.yaml), [`std-laravel-release-support` — Laravel release compatibility and support risk](https://laravel.com/docs/13.x/releases), [`std-php-support-lifecycle` — PHP runtime support](https://www.php.net/supported-versions.php), [`std-composer-lock` — Exact PHP dependency detection](https://getcomposer.org/doc/01-basic-usage.md), [`std-composer-platform` — PHP and extension platform requirements](https://getcomposer.org/doc/articles/composer-platform-dependencies.md), [`std-frontend-lockfile` — Exact frontend dependency detection](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml).

### Localized owner context and jurisdiction discovery

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** Owner decisions are understandable and applicable legal/client authorities can be researched instead of assumed.
- **Tradeoff:** The owner must answer context questions before downstream design or implementation can rely on defaults.
- **Cost/effort:** A short adaptive interview and follow-up research for detected jurisdictions or contracts.
- **Example:** A UK client with a supplied brand guide activates UK and brand research; a Danish-only default is not imposed.
- **Authority:** [`std-authority-precedence` — Universal, toolkit-global, and project-specific authority selection](docs/delivery/research/standards-snapshot.yaml), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml), [`std-wcag-22-aa` — Complete WCAG 2.2 Level AA conformance floor](https://www.w3.org/TR/WCAG22/), [`std-w3c-accessibility-lifecycle` — Iterative accessibility practice](https://www.w3.org/WAI/planning/involving-users/).

## Failure and recovery choices

- **If laravel/framework is absent from composer.lock.** Detector reports not_detected with the exact missing authority and performs no governance migration. Builder either selects another repository or records that Laravel installation must occur outside Delivery OS.
- **If Laravel or PHP is unsupported, security-only, mismatched, or lockfiles are invalid.** Detector blocks implementation/release scope and produces an upgrade or explicit risk-decision brief. Product owner accepts only business risk while technical unsupported status remains explicit; builder reruns detection after remediation.
- **If 2.x baseline contains secrets, stale evidence, unmanaged conflicts, or capture is interrupted.** Capture rejects/redacts unsafe content, preserves the repository, and records the exact incomplete state. Builder resolves the named conflict and reruns idempotent capture from the unchanged source.

## Role boundary

- role_builder captures facts and applies later approved governance migration.
- role_product_owner confirms business context and security-only risk; cannot declare unsupported software supported.
- role_independent_verifier may inspect onboarding evidence but cannot mutate or approve.

## Contract lineage

This is `3.0.0-draft.2`, revision 2, superseding `3.0.0-draft.1` at `sha256:c4bc8e6f6d94665255cbde3563c76a57d0e2ee12d43ae14d8aae16d13d2e2a8a`. Stable journey/feature IDs are retained; generic draft behavior is not.

# Feature-019: Release readiness and distribution gate

> Audience: internal (AI/machine)

## Contract lineage

- Contract version: `3.0.0-draft.2`
- Revision: 2
- Supersedes: `3.0.0-draft.1`
- Previous artifact hash: `sha256:ce48c07495348b4198031aaeda79d3b55bf023cacc4fb2198580795a23426f74`
- Compatibility: stable feature ID retained; generic draft criteria and padded citations are superseded.

## Outcome and authority

- Journey: `Journey-007`
- Current customer flow: `CJ-007`
- Outcome: Block release until generation, tests, lint, fixtures, package contents, versions, migration notes, evidence, and authorized release decision are current.
- Requirement authority: `role_product_owner` for business outcome/risk.
- Technical authority: only the directly applicable refs below and detected first-party capability/project docs.

## Business-owner impact

- Consequence: Published versions have reproducible contents and an explicit decision trail.
- Tradeoff: A late packaging, evidence, or lineage defect stops publication even if code tests pass.
- Cost: Release candidate build, verification time, package inspection, and owner decision.
- Example: A package with mismatched managed headers fails before publish despite passing unit tests.

## Acceptance criteria by dimension

- Feature-019-AC-01 — [authorization] Given a release candidate, when readiness passes, then role_toolkit_maintainer may prepare/publish only after role_product_owner records release authorization and role_independent_verifier confirms evidence; role_automated_enforcement cannot approve.
- Feature-019-AC-02 — [input_validation] Given release inputs, when gated, then version/lineage, clean generated state, tests, lint, fixtures, package manifest, migration guide, changelog, licenses, evidence hashes, and target registry are complete.
- Feature-019-AC-03 — [browser_state] Given an owner release brief is viewed, when candidate is preparing, blocked, ready, publishing, failed, or released, then consequence, tradeoff, artifact version, and rollback action are visible.
- Feature-019-AC-04 — [accessibility] Given release review is browser-visible, when used, then semantic structure, keyboard operation, focus, status announcements, non-color state, contrast, reflow, and link purpose satisfy applicable WCAG 2.2 A/AA.
- Feature-019-AC-05 — [privacy] Given package/log/evidence contents, when prepublish scans run, then secrets, personal data, local paths, and restricted evidence are excluded or publication blocks.
- Feature-019-AC-06 — [security] Given registry credential misuse, package tampering, dependency-script abuse, or hash mismatch, when release runs, then publication stops and credentials are never logged.
- Feature-019-AC-07 — [performance] Given cached dependencies and portable fixtures, when release readiness runs, then target P95 is 20 minutes; longer suites require an explicit release-plan budget and must remain visible rather than silently skipped.
- Feature-019-AC-08 — [resilience] Given registry outage after local readiness, when publish fails, then the candidate remains immutable/unreleased and retry reuses the same verified artifact hash.
- Feature-019-AC-09 — [failure_recovery] Given partial publication or wrong metadata, when detected, then incident/withdrawal guidance and a new corrective version are required; mutable replacement is not claimed as the same artifact.
- Feature-019-AC-10 — [operations] Given release completion, when recorded, then package digest, registry version, source revision, contract compatibility, approval, test report, migration guide, and release UTC time are linked.

## Directly applicable authority

- [std-source-verification-evidence: Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml) — Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [std-iso-12207-2026-public-scope: Flexible software lifecycle process application](https://www.iso.org/standard/90219.html) — Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.
- [std-evidence-privacy: Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml) — Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

## Evidence inputs

`CJ-007`, Q-025–Q-036. Evidence must link role, state, criterion, environment, result, source hash, privacy class, and UTC time.

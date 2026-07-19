# Decision summary: Feature-019 — Release readiness and distribution gate

> Audience: review

**Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.

## Operational decision

Block release until generation, tests, lint, fixtures, package contents, versions, migration notes, evidence, and authorized release decision are current.

- **Consequence:** Published versions have reproducible contents and an explicit decision trail.
- **Tradeoff:** A late packaging, evidence, or lineage defect stops publication even if code tests pass.
- **Cost/effort:** Release candidate build, verification time, package inspection, and owner decision.
- **Example:** A package with mismatched managed headers fails before publish despite passing unit tests.

## Measurable acceptance

- **Feature-019-AC-01:** [authorization] Given a release candidate, when readiness passes, then role_toolkit_maintainer may prepare/publish only after role_product_owner records release authorization and role_independent_verifier confirms evidence; role_automated_enforcement cannot approve.
- **Feature-019-AC-02:** [input_validation] Given release inputs, when gated, then version/lineage, clean generated state, tests, lint, fixtures, package manifest, migration guide, changelog, licenses, evidence hashes, and target registry are complete.
- **Feature-019-AC-03:** [browser_state] Given an owner release brief is viewed, when candidate is preparing, blocked, ready, publishing, failed, or released, then consequence, tradeoff, artifact version, and rollback action are visible.
- **Feature-019-AC-04:** [accessibility] Given release review is browser-visible, when used, then semantic structure, keyboard operation, focus, status announcements, non-color state, contrast, reflow, and link purpose satisfy applicable WCAG 2.2 A/AA.
- **Feature-019-AC-05:** [privacy] Given package/log/evidence contents, when prepublish scans run, then secrets, personal data, local paths, and restricted evidence are excluded or publication blocks.
- **Feature-019-AC-06:** [security] Given registry credential misuse, package tampering, dependency-script abuse, or hash mismatch, when release runs, then publication stops and credentials are never logged.
- **Feature-019-AC-07:** [performance] Given cached dependencies and portable fixtures, when release readiness runs, then target P95 is 20 minutes; longer suites require an explicit release-plan budget and must remain visible rather than silently skipped.
- **Feature-019-AC-08:** [resilience] Given registry outage after local readiness, when publish fails, then the candidate remains immutable/unreleased and retry reuses the same verified artifact hash.
- **Feature-019-AC-09:** [failure_recovery] Given partial publication or wrong metadata, when detected, then incident/withdrawal guidance and a new corrective version are required; mutable replacement is not claimed as the same artifact.
- **Feature-019-AC-10:** [operations] Given release completion, when recorded, then package digest, registry version, source revision, contract compatibility, approval, test report, migration guide, and release UTC time are linked.

## Why these authorities apply

- [`std-source-verification-evidence` — Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml): Base research claims on fetched cache content, recorded cache/evidence hashes, and documented direct source checks. Treat online availability, HEAD, or secondary verification warnings as fail-open diagnostics: they may trigger review but are not live validator proof of content, currency, or authority. Never report an online warning-only check as successful live verification.
- [`std-iso-12207-2026-public-scope` — Flexible software lifecycle process application](https://www.iso.org/standard/90219.html): Allow processes to operate concurrently, iteratively, recursively, and incrementally. Delivery OS gates evidence and decisions but must not claim ISO mandates its phase order. Do not cite or paraphrase inaccessible paid clauses.
- [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml): Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

No provider-specific adapter is implied unless detection enables it and records current first-party provider documentation, permissions, timeout, privacy, and recovery terms.

## Contract lineage

`3.0.0-draft.2`, revision 2, supersedes `3.0.0-draft.1` at `sha256:ce48c07495348b4198031aaeda79d3b55bf023cacc4fb2198580795a23426f74`. Stable feature ID retained; prior generic criteria are superseded.

## Why this design makes sense

This design makes sense because:

- **Official documentation:** Honest source-cache and online verification claims — Honest source-cache and online verification claims directly governs the feature behavior described above. (std-source-verification-evidence)
- **User and role:** Toolkit maintainer — Published versions have reproducible contents and an explicit decision trail.
- **Visual identity:** Project-specific visual authority — Any visible state uses the approved project design authority and complete applicable accessibility behavior.

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative standards and source links.


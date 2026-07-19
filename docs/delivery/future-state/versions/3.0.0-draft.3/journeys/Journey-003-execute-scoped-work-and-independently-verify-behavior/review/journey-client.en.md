# Decision brief: Execute scoped work and independently verify behavior

> Audience: review

**Decision requested:** confirm that this operational journey is ready for workplace validation, request changes, or request more evidence. This is not approval.

## Operational outcome

Produce the delegated phase outcome and reconcile every claim against current behavior evidence.

## What happens

1. Parent delegates the signed scope and specialist validates inputs before mutation.
1. Specialist executes only allowed work and captures mapped evidence for each meaningful state.
1. Specialist returns changed paths, commands, criteria results, evidence IDs, and blockers without approval claims.
1. Independent verifier recomputes hashes, reruns checks, and classifies every claim.
1. Parent receives confirmed/contradicted/blocked results and either accepts remediation work or prepares owner review.

## Decisions and consequences

### Specialist execution contracts

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** Specialists cannot silently widen work or treat their own output as approval.
- **Tradeoff:** Delegation payloads are larger and must be regenerated when contract versions change.
- **Cost/effort:** Contract serialization and verification overhead for each delegated work item.
- **Example:** A future-state specialist may edit phase-03 docs but cannot change approval status or implementation code.
- **Authority:** [`std-iso-12207-2026-public-scope` — Flexible software lifecycle process application](https://www.iso.org/standard/90219.html), [`std-authority-separation` — Business and technical authority boundaries](docs/delivery/research/standards-snapshot.yaml), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml).

### Behavior-based state evidence

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** A file or screenshot existing is no longer enough to prove the product behaves correctly.
- **Tradeoff:** Evidence capture and retention increase test time and storage, especially for browser-visible states.
- **Cost/effort:** Mapped automated checks, privacy-safe fixtures, screenshots/recordings where applicable, and evidence lifecycle management.
- **Example:** A permission-denied screen is proven by an unauthorized-role browser test and accessible screenshot, not inferred from controller code.
- **Authority:** [`std-laravel-testing` — Layered Laravel testing](https://laravel.com/docs/13.x/testing), [`std-laravel-http-tests` — Laravel HTTP behavior tests](https://laravel.com/docs/13.x/http-tests), [`std-laravel-browser-tests` — Browser-visible Laravel behavior](https://laravel.com/docs/13.x/dusk), [`std-wcag-22-aa` — Complete WCAG 2.2 Level AA conformance floor](https://www.w3.org/TR/WCAG22/), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml).

### Independent verification and claim reconciliation

- **Decision:** retain, change, or request evidence for this capability.
- **Operational consequence:** Approval decisions receive an adversarial evidence check rather than the worker’s self-assessment.
- **Tradeoff:** A second pass adds elapsed time and can reopen work the specialist considered complete.
- **Cost/effort:** Verifier runtime and remediation effort for contradicted or unsupported claims.
- **Example:** The verifier rejects “all tests pass” when the full suite has one state-sensitive failure, while separately confirming focused phase tests.
- **Authority:** [`std-source-verification-evidence` — Honest source-cache and online verification claims](phases/02_research_and_standards/official-doc-manifest.yaml), [`std-authority-separation` — Business and technical authority boundaries](docs/delivery/research/standards-snapshot.yaml), [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml).

## Failure and recovery choices

- **If Required input is missing or specialist encounters out-of-scope work.** Specialist stops before unauthorized mutation and returns the exact blocker. Router repairs scope/input or issues a new contract version before retry.
- **If Verifier contradicts a claim or evidence is stale/incomplete.** Verifier records the failed claim, method, current hash, and missing behavior evidence. Builder remediates; verifier reruns the exact check while prior finding remains auditable.
- **If Specialist, asynchronous test, or external evidence capture times out.** Parent records pending/failed status without claiming completion and preserves safe diagnostics. Work resumes from canonical artifacts or is re-delegated with an explicit capability timeout.

## Role boundary

- Specialist mutates only delegated scope.
- role_independent_verifier is read-only and cannot approve.
- role_product_owner decides approval only after verifier handoff.

## Contract lineage

This is `3.0.0-draft.2`, revision 2, superseding `3.0.0-draft.1` at `sha256:af7f7accc5e42fa27838fb7edc02b48710158adf79e96765984b8bc9e86ba3ee`. Stable journey/feature IDs are retained; generic draft behavior is not.

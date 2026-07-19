# Phase 10 — Implementation (for product owners)

> Audience: review

## Research basis

Every step in this phase maps to a row in [official-doc-manifest.yaml](./official-doc-manifest.yaml). Cross-phase audit: [OFFICIAL_DOC_RESEARCH_REVIEW.md](../OFFICIAL_DOC_RESEARCH_REVIEW.md).

External authority toolkit caches under `packages/official-docs/sources/` are **HTTP-fetched** (not hand-written summaries). Each verified cache contains:

1. **Fetched public source** — verbatim excerpt from the official URL
2. **Delivery OS interpretation** — how we map the source to phase artifacts

ISO clause references are verified at `npm run validate:verified-sources`; EVS preview text is not stored in the repo.

Authority types follow [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md):

- **Official documentation** — vendor sources cited in the manifest
- **Industry standards** — ISO, W3C, and similar bodies cited in the manifest
- **Delivery OS policy** — explicit internal governance; not presented as an external mandate.

## In one sentence

Implement production code per trace rows with tests and CI checks. Phase completes when: Code merged, test_result and github_check evidence registered.

## What happens (summary)

**1. Interview — answer phase questions**

Answer the questions in [interview-gate.yaml](./interview-gate.yaml) (Implementation assumptions). Each question in the guide below includes why we ask it and its documentation basis. The agent records answers via `delivery-os question answer`.

**2. Execute — via `delivery-implementation` subagent**

`/delivery-router` delegates phase work to [`delivery-implementation`](./subagents/delivery-implementation.md).

**3. Verify — via `delivery-verifier`**

Readonly checks after the specialist completes — see [delivery-verifier](./subagents/delivery-verifier.md). You may approve once the checklist below is confirmed.

Details for each part — including official doc sources — are below.

---

## What happens in this phase (and why)

### stack official docs

**What we do:** Implement per project standards-snapshot and stack docs during Implementation.

**Why (official documentation):** The fetched source states: export const InlineNewsletterForm = ({id}) => <div className="newsletter-card-container"> <div className="newsletter-card-content"> <h1 className="font-medium text-2xl sm:text-3xl text-gray-800 dark:text-white">Laravel Herd Quick Wins</h1> <div className="text-lg text-gray-800 dark:text-white mb-4">Make the most of Herd in your first week — even if

**Source:** [https://herd.laravel.com/docs/macos/getting-started/installation](https://herd.laravel.com/docs/macos/getting-started/installation) — toolkit cache: [`packages/official-docs/sources/laravel/herd-installation.md`](../../packages/official-docs/sources/laravel/herd-installation.md) — manifest rule: `stack_official_docs`

---

### shopify theme check

**What we do:** Shopify Theme Check when stack is Shopify during Implementation.

**Why (official documentation):** The fetched source states: title: Theme Check description: Check your theme's Liquid and JSON to identify errors and apply best practices.

**Source:** [https://shopify.dev/docs/storefronts/themes/tools/theme-check/index](https://shopify.dev/docs/storefronts/themes/tools/theme-check/index) — toolkit cache: [`packages/official-docs/sources/shopify/shopify-theme-check.md`](../../packages/official-docs/sources/shopify/shopify-theme-check.md) — manifest rule: `shopify_theme_check`

---

### test and ci evidence

**What we do:** test_result and github_check evidence required during Implementation.

**Why (Delivery OS policy):** test_result and github_check evidence required. This is an explicit product governance decision — not an external mandate.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — manifest rule: `test_and_ci_evidence`

---

### cursor subagents delegation

**What we do:** Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents during Implementation.

**Why (official documentation):** The fetched source states: Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent.

**Source:** [https://cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — manifest rule: `cursor_subagents_delegation`

---
## Subagent delegation

**What we do:** `/delivery-router` delegates execution to [`delivery-implementation`](./subagents/delivery-implementation.md), then [`delivery-verifier`](./subagents/delivery-verifier.md) before approval.

**Why (official documentation):** The fetched source states: Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent.

**Source:** [cursor.com/docs/subagents](https://cursor.com/docs/subagents) — toolkit cache: [`packages/official-docs/sources/cursor/cursor-subagents.md`](../../packages/official-docs/sources/cursor/cursor-subagents.md) — manifest rule: `cursor_subagents_delegation` — human instructions: [subagents/](./subagents/README.md)

---

## Interview gate

**What we do:** Before phase work proceeds, you answer interview questions in chat. The agent records confirmed answers via CLI. Each question below includes why we ask it and the documentation basis.

**Why (Delivery OS policy):** Delivery OS does not proceed on assumptions — interview answers become canonical requirements input recorded in `progress.yaml`.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — [interview-gate.yaml](./interview-gate.yaml) — canonical question catalog: `packages/schemas/interview-domains.yaml`

#### Implementation assumptions (`implementation_assumptions`)

**Why (Delivery OS policy):** Implementation slice assumptions must be confirmed so tests and integrations match PO expectations for phase 10 approval.

**Source:** [documentation-first-policy.md](../../docs/delivery/documentation-first-policy.md) — [interview-gate.yaml](./interview-gate.yaml)

- **Which integrations must be live vs stubbed in the first implementation slice?**
  - **Why we ask:** Prevents shipping stubs when PO expects production integrations in the first slice.
- **What test coverage is required before phase approval?**
  - **Why we ask:** Sets the quality bar for github_check and test_result evidence registration.
- **Are there environment or deployment constraints for this implementation slice?**
  - **Why we ask:** Captures Herd/staging/production constraints before handoff to production UX review.

---

## What “done” means for you

Phase 10 is complete when all manifest-backed outcomes and output-contract criteria are true:

| Outcome | Reference |
|---------|-----------|
| Implement per project standards-snapshot and stack docs | `stack_official_docs` |
| Shopify Theme Check when stack is Shopify | `shopify_theme_check` |
| test_result and github_check evidence required | `test_and_ci_evidence` |
| Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | `cursor_subagents_delegation` |
| Implementation evidence registered (tests, github checks) | (output contract) |
| Journey coverage matches approved future state | (output contract) |
| Verified external source caches pass `npm run validate:verified-sources` | (fetch verification) |

You may approve this phase once the delivery team confirms the checklist above and interview answers are recorded.

---

## Common blockers (and what to ask the team)

| Situation | What to ask |
|-----------|-------------|
| Phase seems stuck | “Has `/delivery-router` delegated to `delivery-implementation`? What blockers remain in `progress.yaml`?” |
| Team runs work inline instead of delegating | “Are we using the `delivery-implementation` subagent, or skipping subagent delegation?” |
| Validation fails | “What did `delivery-os validate` report? Which manifest rule or output-contract item failed?” |
| Verifier skipped | “Did `delivery-verifier` run before approval?” |
| External source cache stale or missing | “Did the team run `npm run docs:build:verified-sources` and `npm run validate:verified-sources`?” |
| Interview incomplete | “Which interview domains in interview-gate.yaml are still unanswered?” |

---

## Further reading (this phase only)

- [Subagents used in this phase](./subagents/README.md) — `delivery-implementation` and `delivery-verifier`.
- [Phase technical guide](./README.md) — full phase spec for the delivery team and agents.
- [Official doc manifest](./official-doc-manifest.yaml) — research matrix for this phase.
- [Phase index](../README.md) — find other phases’ guides when you reach them.

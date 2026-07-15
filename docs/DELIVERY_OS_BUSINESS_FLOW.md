# Delivery OS v2 — Business Owner Flow Guide

**Audience:** Business owners, product owners, and stakeholders who need to understand how a software project moves from idea to handoff — without reading technical documentation.

**Version:** Delivery OS v2.6.0

---

## Who this guide is for

If you own or approve a software project, Delivery OS answers four questions at every stage:

1. **What are we building?**
2. **Who has formally approved it?**
3. **What proof do we have that it works and looks right?**
4. **What is the next safe step — and what is blocking progress?**

Delivery OS is a governance system for AI-assisted software delivery. Your delivery team uses Cursor to build; Delivery OS makes sure they build the right thing, in the right order, with documented decisions and evidence you can review.

This guide walks through the full delivery flow step by step.

---

## The big idea

Most software projects fail predictably: building starts before requirements are clear, approvals happen in chat and are hard to prove later, screenshots and test results are scattered, and when requirements change nobody officially retires the old plan.

Delivery OS replaces informal progress with a **controlled 14-step pipeline** (phases 00–13). Each step has a clear purpose, required proof, and a formal approval before the project advances. AI can work fast; the system slows down at the moments where business risk is highest.

See the canonical map: [phases/README.md](../phases/README.md).

Delivery OS is **not** a project management app, a design tool, or a replacement for your judgment. It is the operating manual that keeps delivery honest, auditable, and ready for client handoff.

---

## How a project moves

Every project follows the same sequence. You cannot skip ahead: if a gate is not satisfied, the project stays blocked until the gap is fixed or you explicitly resolve a change.

```mermaid
flowchart TD
  start[ProjectStarts] --> p00[00_ProjectSetup]
  p00 --> p01[01_ResearchAndStandards]
  p01 --> p02[02_DiscoveryCurrentState]
  p02 --> p03[03_FutureStateJourneysFeatures]
  p03 --> p04[04_WorkplaceJourneyValidation]
  p04 --> p05[05_PrototypePlanning]
  p05 --> p06[06_PrototypeBuild]
  p06 --> p07[07_PrototypeVisualUXReview]
  p07 --> p08[08_PrototypeApproval]
  p08 --> p09[09_ImplementationPlanning]
  p09 --> p10[10_Implementation]
  p10 --> p11[11_RefactorQualityReview]
  p11 --> p12[12_ProductionVisualUXReview]
  p12 --> p13[13_ClientHandoff]
```

Each phase has its own **interview gate** — key questions must be answered before that phase begins. See `phases/{phase_id}/interview-gate.yaml`.

At any point, your delivery team can run a validation check. If something required is missing — unanswered questions, unsigned approvals, placeholder screenshots — the project fails closed until it is fixed. That protects you from silent drift.

---

## Step-by-step: all 14 phases

Each phase has a complete guide under `phases/{phase_id}/README.md`.

Each phase below uses the same structure: what happens, your role, what must be true to move on, and typical blockers.

---

### Step 0 — Project setup

**What happens**

The delivery team creates the project’s governance structure: configuration, folder layout, official status tracking, and Cursor rules that guide AI work. The project’s “rules of engagement” (technology stack, quality expectations, review tools) are recorded in a single configuration file and locked once agreed.

**Your role**

Confirm the project scope and **setup mode**. You do not need to run setup yourself — but you should know that this step exists so later approvals have a proper foundation.

| Mode | Use when | What it means for you |
|------|----------|----------------------|
| **light** | Internal tools, spikes, repos without client signoff | Lighter interview, no Frame.io, fewer formal signoff requirements |
| **standard** | Default client and stakeholder projects | Full governance with enforcement; Frame.io optional |
| **full** | Client projects with Frame.io and CI enforcement | Strictest signoff path — external review tools and automated quality gates enabled |

**What must be true to move on**

- Delivery structure is initialized.
- Project configuration is valid and, when ready, locked so rules cannot drift silently.
- Cursor governance plugin is installed so AI assistants follow the same process.

**Typical blockers**

- Missing or placeholder configuration.
- Adapter not locked while the team tries to approve later phases (required in `standard` and `full` modes).

---

### Step 1 — Research and standards

**What happens**

Before designing or building, the team identifies **authoritative sources**: official framework documentation, accessibility standards, and quality rules that will govern every later decision. These are captured in a standards snapshot that becomes the reference for journeys, features, and implementation.

**Your role**

Validate that the standards match your expectations (for example, accessibility level, supported platforms, integration boundaries). This is where “we follow official best practice” becomes a documented fact, not an assumption.

**What must be true to move on**

- A research and standards snapshot is recorded and approved for this phase.

**Typical blockers**

- Standards snapshot missing or not approved.
- Interview questions still unanswered (see rules below).

---

### Step 2 — Discovery: current state

**What happens**

The team documents **what exists today**: current workflows, systems, pain points, and constraints. This includes an **existing systems map** and a **critical journeys catalog** that lists every business-critical flow the future product must cover. Legacy notes and old screenshots are classified — still valid, outdated, or background only — rather than assumed to be truth.

**Your role**

Review the current-state narrative for accuracy. Correct anything that does not match how the business actually works today. Discovery is only useful if it is honest.

**What must be true to move on**

- Current-state capture evidence is registered (for example, structured notes plus supporting captures of the live or legacy system).
- Existing systems map and critical journeys catalog are registered and approved.

**Typical blockers**

- **Legacy intake incomplete** — on migrated or existing projects, old documentation must be formally classified before it can be trusted (see rules below).
- Interview incomplete — discovery cannot proceed while core business questions are still open.
- Current-state documentation contradicts approved interview answers.

---

### Step 3 — Future state: journeys and features

**What happens**

This is the core design step. The team defines:

- **Journeys** — complete business flows (for example, “customer inquiry to visit completion”).
- **Features** — specific buildable capabilities that support those flows.
- **Documentation-first mapping** — every step in every journey must link to at least one feature, and every feature must cite authoritative standards.

Documents are split for your convenience:

- **Review folder** — plain-language summaries and stakeholder packages you should read and approve.
- **Internal folder** — detailed machine specs and official documentation references used by the delivery team and AI.

A master review index lists every file that needs your attention.

**Your role**

Read journey summaries and feature summaries. Confirm they describe what you want the product to do. Challenge anything vague, missing, or misaligned with how your business operates. Approve this phase when future-state drafts are complete and internally consistent — stakeholder confirmation against real workplace flow happens in the next step.

**What must be true to move on**

- Future-state specification approved (draft complete).
- Each journey has a written specification registered.
- Each feature has a full spec and official documentation references registered.
- Every journey step references features that are fully documented.

**Typical blockers**

- Journey steps without linked features.
- Features documented but never referenced by any journey step.
- Missing citations to approved standards.
- Review index not listing real review paths.

---

### Step 4 — Workplace journey validation

**What happens**

After future-state journeys are drafted, you conduct a **mandatory on-site meeting at the client workplace**. You walk the real business flow and physical workplace flow (where people move, where data is captured, handoff points) and confirm every critical journey from discovery is covered by the proposed future-state journeys.

**Your role**

Schedule and attend the workplace meeting. Bring the critical journeys catalog and future-state journey drafts. Confirm or challenge each journey against what you observe on site. Record gaps explicitly before prototype work begins.

**What must be true to move on**

- On-site workplace meeting completed and recorded.
- Every registry journey validated for business flow and physical flow coverage.
- Every critical journey from discovery mapped to a future-state journey.

**Typical blockers**

- Meeting not scheduled or not marked complete.
- Critical journey with no mapped future-state journey.
- Journey validation row missing business or physical flow confirmation.

---

### Step 5 — Prototype planning

**What happens**

The team decides **what the prototype must prove** before full build: which journeys to preview, which screens matter, and what “good enough to review” means. This keeps prototype work focused and cheaper than building the full product.

**Your role**

Agree on prototype scope. Decide which flows are critical to see and approve visually before committing to full implementation.

**What must be true to move on**

- Prototype plan document approved for this phase.

**Typical blockers**

- Plan missing or not approved.
- Prototype scope unclear — trying to preview everything at once.

---

### Step 6 — Prototype build

**What happens**

The delivery team builds a **working preview** of the agreed flows — not the final product, but something you can click through and react to. Visual flow diagrams are updated to match.

**Your role**

Understand that this is a review vehicle, not production-ready software. You will formally review it in the next steps.

**What must be true to move on**

- Prototype build capture evidence registered (screenshots, recordings, or structured browser captures).
- Journey visual flows registered for in-scope journeys.

**Typical blockers**

- Placeholder or empty capture files.
- Visual flows missing for journeys in scope.

---

### Step 7 — Prototype visual and UX review

**What happens**

The prototype is reviewed for **how it looks and behaves** on desktop and mobile, plus accessibility against agreed standards. This is a client-facing checkpoint: the product should look and feel right before you sign off on direction.

**Your role**

Review screenshots and walkthroughs. Note anything wrong with layout, wording, flow, or mobile experience. Accessibility findings should be visible and actionable. This is your last major “look and feel” gate before formal prototype approval.

**What must be true to move on**

- Desktop visual review evidence.
- Mobile visual review evidence.
- Accessibility review evidence.
- When Frame.io is enabled, review comments are reconciled and all threads are closed before this phase can advance.

**When review finds issues**

If visual or accessibility review surfaces problems, the phase moves to **changes required** status. The team fixes the issues, captures updated evidence, and you re-review before formal approval can proceed. This rework loop prevents signing off on known defects.

**Typical blockers**

- Missing mobile screenshots.
- Duplicate or placeholder images.
- Accessibility report missing or not tied to this phase.
- Open Frame.io review threads not reconciled (when Frame.io is enabled).

---

### Step 8 — Prototype approval

**What happens**

You give **formal signoff** on the prototype direction. When Frame.io or similar review tools are enabled, stakeholder comments are collected, reconciled thread by thread, and closed before approval is recorded.

**Your role**

This is an explicit business decision: “Yes, build the real product along these lines.” Signoff is recorded with who approved, when, and a fingerprint of the approved materials — not just a verbal OK.

**What must be true to move on**

- Client or product-owner review evidence registered.
- External feedback reconciled when review tools are in use.
- Formal approval recorded for this phase.

**Typical blockers**

- Open review threads not reconciled.
- Stakeholder signoff not documented.
- Approved files changed after signoff without a new approval cycle.

---

### Step 9 — Implementation planning

**What happens**

The team produces a **build plan** that ties every piece of work to journeys, features, acceptance criteria, and official documentation references. You see what will be built, how it maps to what you approved, and how completion will be tested.

**Your role**

Confirm the plan covers what you approved in the prototype. Ensure nothing important was dropped or added without discussion.

**What must be true to move on**

- Implementation plan document approved.
- Trace rows link features to acceptance criteria and authoritative refs (documentation-first rule).

**Typical blockers**

- Plan approved while prototype approval is still incomplete.
- Implementation trace missing official documentation references.

---

### Step 10 — Implementation

**What happens**

The delivery team **builds the approved product**. Work is tracked against the plan; automated tests and continuous integration checks provide objective proof that code behaves as expected.

**Your role**

Stay available for clarified requirements, but resist scope changes without an invalidation process (see rules below). Expect evidence of tests passing and automated checks succeeding.

**What must be true to move on**

- Test result evidence registered.
- GitHub or CI check evidence registered.

**Typical blockers**

- Failing tests presented as complete.
- Work not traceable to approved features and journeys.

---

### Step 11 — Refactor and code quality review

**What happens**

After initial build, the team **reviews and cleans up** technical quality: structure, maintainability, and consistency. This protects long-term cost of ownership even when features “work” on the surface.

**Your role**

You typically do not review code directly. You should expect this gate to complete before production visual review — it prevents handing over fragile work.

**What must be true to move on**

- Test evidence refreshed for this phase.
- CI or quality check evidence refreshed.

**Typical blockers**

- Skipping cleanup because deadlines are tight.
- Quality checks failing.

---

### Step 12 — Production visual and UX review

**What happens**

The **live or staging product** is reviewed the same way the prototype was: desktop, mobile, and accessibility. This confirms what customers will actually see matches what was agreed.

**Your role**

Same as prototype visual review, but on the real product. Treat this as the final UX checkpoint before handoff.

**What must be true to move on**

- Production desktop visual review evidence.
- Production mobile visual review evidence.
- Production accessibility review evidence.
- When Frame.io is enabled, review comments are reconciled and all threads are closed before this phase can advance.

**When review finds issues**

Same as prototype visual review: if problems are found, the phase enters **changes required** status. The team fixes the issues, captures updated evidence, and you re-review before the phase can be approved.

**Typical blockers**

- Staging environment not representative of production.
- Mobile or accessibility evidence missing.
- Open Frame.io review threads not reconciled (when Frame.io is enabled).

---

### Step 13 — Client handoff

**What happens**

The project is **packaged for ownership**: final status, decisions, known issues, technical debt, evidence manifests, journey PDFs, and walkthrough materials. Handoff is not “the code is done” — it is “here is everything you need to own and operate this.”

**Your role**

Review the handoff package. Confirm you understand what was delivered, what was deferred, and what evidence supports signoff. Provide final handoff signoff when satisfied.

**What must be true to move on**

- Client handoff package approved.
- Handoff signoff evidence registered.
- Journey client PDFs and walkthrough videos in place for all in-scope journeys.
- When Frame.io is enabled, review comments are reconciled and all threads are closed before this phase can advance.

**Typical blockers**

- Missing walkthrough or PDF artifacts.
- Open issues not documented.
- Handoff signoff without supporting evidence.
- Open Frame.io review threads not reconciled (when Frame.io is enabled).

---

## Rules that apply throughout

These rules are not separate phases — they protect every step above.

### Interview gate

Before discovery, future-state design, or implementation can be treated as final, the project must answer structured questions about users, workflows, data, permissions, validation, edge cases, integrations, approvals, client constraints, and recovery. Unanswered, unknown, or disputed answers **block progress**. For you, this means more questions early — and far less expensive rework later.

### Legacy intake gate

On migrated or existing projects, the team runs **legacy intake** before discovery can be treated as final. Old documentation, screenshots, and notes are classified as still valid, outdated, or background only — they are evidence, not truth, until formally classified. This gate is enabled by default in `standard` and `full` setup modes. For you, it means the team will not silently treat old materials as current requirements.

### Documentation-first

No journey, feature, or implementation work is considered complete without authoritative documentation:

- Every journey and feature cites approved standards from the research phase.
- Every journey step maps to at least one documented feature.
- Every implementation item links back to journeys, features, acceptance criteria, and official references.

If documentation and code disagree, documentation wins until you explicitly change requirements.

Each feature has its own markdown spec (`feature-spec.md` for the team, `feature-summary.md` for you). The `future-state-spec.yaml` file is a machine-readable index that links journey steps to feature IDs for automated validation — it does not replace the per-feature documents you read for approval.

### Review vs internal documents

You should focus on **review** materials: journey client narratives, feature summaries, PDFs, and the review index. **Internal** (machine) materials are detailed specs for the delivery team and AI — accurate, but not meant for line-by-line owner reading unless you choose to.

**Where files live:** New projects use a **split layout** by default. Stakeholder materials live under `docs/delivery/review/`; machine specs and governance state live under `docs/delivery/machine/`. The review vs internal concept is unchanged — only the folder roots differ.

| What you review | Split layout path (current default) |
|-----------------|-------------------------------------|
| Journey client narratives and PDFs | `docs/delivery/review/journeys/{id}/` |
| Feature summaries | `docs/delivery/review/features/{id}/` |
| Review index | `docs/delivery/review/REVIEW-INDEX.md` |
| Handoff package | `docs/delivery/review/handoff/` |

Older projects may use a **legacy layout** with `review/` and `internal/` subfolders inside each journey or feature directory (for example, `docs/delivery/journeys/{id}/review/`). Ask your delivery team which layout your project uses.

When **Frame.io** is enabled, client-facing phases (prototype visual review, prototype approval, production visual review, and handoff) require external review comments to be reconciled and closed before the phase can advance.

### Journeys and features

- A **journey** is an end-to-end business story.
- A **feature** is a buildable unit that supports one or more journey steps.

Each journey should eventually include a written spec, a visual flow diagram, a client-facing PDF, and a walkthrough video or script — so you can approve flows from a business perspective, not only a technical one.

### Evidence

Evidence is proof that work was done and checked: screenshots, test results, approval files, accessibility reports, external feedback. Each item is registered with type, phase, timestamp, and a file fingerprint. If someone changes a file after approval, the system can detect the mismatch.

### Approvals

Approvals are formal records: who decided, when, and exactly what was approved. Informal agreement in email or chat is not sufficient for gated phases. Client-facing phases have stricter approval requirements.

### Invalidations

When requirements change, old journeys, features, or approvals are **explicitly marked invalid** rather than quietly overwritten. The team must then produce new evidence and new approvals. For you, this creates a clear audit trail of scope change instead of hidden drift.

### Phase exceptions

A phase can be formally marked **not applicable** when it genuinely does not apply to your project (for example, skipping prototype work on a documentation-only engagement). This requires a documented exception artifact and your formal product-owner approval — it is not an informal skip. Downstream phases cannot advance until the exception is properly recorded.

---

## What you should expect

Using Delivery OS will feel more structured than an informal build:

- More questions at the start.
- More written decisions and visible checkpoints.
- More formal signoffs at prototype and handoff.
- More documentation tied to milestones.

In return, you get less ambiguity, less surprise rework, clearer accountability, and a handoff package you can actually use after development ends.

---

## Short glossary

**Journey** — A complete business flow from trigger to outcome (for example, lead inquiry to visit completion).

**Feature** — A specific capability that supports one or more journey steps (for example, automated inquiry intake).

**Evidence** — Registered proof that work was completed or reviewed (screenshot, test result, approval file, etc.).

**Approval** — A formal recorded signoff tying a decision to a person, timestamp, and approved artifact.

**Validation** — An automated check that required rules, evidence, and approvals are satisfied before the project advances.

**Adapter lock** — The project’s delivery rules (stack, quality bar, review tools) are fixed in configuration so they cannot drift mid-project without explicit change.

**Invalidation** — A controlled mark that prior work is outdated after a requirement change; triggers re-approval.

**Not applicable** — A formal phase waiver recorded with a documented exception and product-owner approval when a lifecycle phase genuinely does not apply to the project.

**Changes required** — A phase status indicating visual or UX review found issues that must be fixed and re-reviewed before approval can proceed.

**Review index** — A single entry point listing every document that needs human review and approval.

---

## The shortest mental model

**Cursor helps build software. Delivery OS makes sure the right software is built — in order, with proof, and with your signoff at the moments that matter.**

For questions about a specific project’s status, ask your delivery team for the current phase, open blockers, and the review index. For technical setup, they use the Day 1 checklist in the toolkit; this guide is the business map of where that process leads.

---

*Delivery OS v2 — Business Owner Flow Guide*

---
name: delivery-interview
description: Runs per-phase interview gates before phase work proceeds. Use when phase interview questions are unanswered, unknown, disputed, or when the user must confirm requirements with no assumptions.
---
# @delivery-os/managed version=2.9.0
# @delivery-os/managed version=2.8.0

# Delivery Interview (per-phase gates)

Use this skill when a phase interview gate blocks progress. Each phase has its own questions in `phases/{phase_id}/interview-gate.yaml`.

## Non-negotiables

- Interview before phase work when that phase's gate is incomplete.
- Ask until answered. Do not create assumptions.
- Record only user-confirmed answers via `delivery-os question answer`.
- Keep interviewing while any question for the **current phase** remains `unanswered`, `unknown`, or `disputed`.

## Workflow

1. Identify the target phase from `progress.project.current_phase` or `delivery-os next`.
2. Read `phases/{phase_id}/interview-gate.yaml` and `README.md`.
3. Run `delivery-os interview seed --phase {phase_id}` if phase questions are missing.
4. Run `delivery-os interview start --phase {phase_id}` to fetch the next blocking question.
5. Ask the user in plain language.
6. Confirm the answer back to the user.
7. Record with `delivery-os question answer <id> --state confirmed --answer "..." --actor user`.
8. Repeat until `interview_complete_for_phase` for that phase.
9. Only then proceed to the phase specialist skill.

## Domain catalog

Domains are scoped by `phase_id` in `packages/schemas/interview-domains.yaml`. Each domain and question includes `domain_why`, per-question `why`, authority type, manifest rule linkage, and official source URLs. Product-owner guides render this as **Why we ask** with documentation citations — do not paraphrase without those catalog entries.

## Answer states

- `confirmed`: user explicitly confirmed the answer
- `disputed`: conflicting sources or unresolved disagreement
- `unknown`: user does not know yet; remains blocking
- `not_applicable`: user confirmed the domain/question does not apply
- `unanswered`: not asked or not recorded yet

## Output

Maintain interview state in `docs/delivery/progress.yaml` under `interview`. Each question includes `phase_id` when seeded from the domain catalog.

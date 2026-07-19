---
name: delivery-interview
description: Runs per-phase interview gates before phase work proceeds. Use when phase interview questions are unanswered, unknown, disputed, or when the user must confirm requirements with no assumptions.
---
# @delivery-os/managed version=3.0.0

# Delivery Interview (per-phase gates)

Use this skill when a phase interview gate blocks progress. Each phase has its own questions in `phases/{phase_id}/interview-gate.yaml`.

**DEC-011:** The parent Agent owns structured question collection. This specialist may prepare or verify envelopes, but its identity never authorizes recording. The deterministic CLI contract controls state mutation. Never invent a CLI questionnaire.

Trust boundary: a resumed-answer envelope is a local operator assertion, not a cryptographic Cursor identity attestation. `confirmed` means the repository operator supplied a schema-valid confirmation. Claims that require independently verified stakeholder authority remain blocked until separate authority evidence is registered.

## Modes

### A. Record-only (happy path)

Parent already collected answers via Ask questions (or ACP). Validate `QUESTION_REQUEST_JSON` + `RESUMED_ANSWER_ENVELOPE_JSON`, then record through the deterministic `structured_bridge` CLI contract.

### B. Schema-export (fallback)

Return machine-readable `question_request` so the parent can Ask questions — used when mid-specialist clarification is needed or parent requests schema only. Do **not** claim to ask the user. Do **not** treat this as the default discovery path (parent should load prompts from brief/interview-gate first).

## Non-negotiables

- Interview before phase work when that phase's gate is incomplete.
- Record only user-confirmed answers via `delivery-os question answer` after bridge authorization.
- Keep interviewing while any question for the **current phase** remains `unanswered`, `unknown`, or `disputed`.
- Never record an answer without an explicit, schema-valid confirmation envelope from the parent HITL result.
- Never ask the user directly from the specialist.
- Never accept prose answers or Delivery OS CLI questionnaire substitutes.
- `interview_ready` is not a gate.
- `fallback_reason` is required only for blocked UI statuses; never invent inventory false negatives.

## Workflow (record-only)

1. Identify target phase from `progress.project.current_phase` or brief.
2. Confirm prompt includes `RESUMED_ANSWER_ENVELOPE_JSON` and `QUESTION_REQUEST_JSON` with matching `contract_hash`.
3. Validate with `question_bridge.mjs` → `authorize_question_recording`. Prompts, hooks, leases, and subagent identity are not authorization.
4. Only validation output `confirmed_ready_to_record` permits:
   `delivery-os question answer <id> --state confirmed --recording-mode structured_bridge --question-request <path> --resumed-answer <path> --contract-hash <active_hash> --actor <user_actor>`.
5. If more phase questions remain, return status so parent Ask questions for the next id; do not ask from this specialist.
6. When `interview_complete_for_phase`, return completion.

## Workflow (schema-export fallback)

1. Seed/start phase interview if needed: `delivery-os interview seed|start --phase {phase_id}`.
2. Return `question_request` with `question_id`, `domain_id`, `prompt`, `context`, `options`, `allow_multiple`, `free_text_policy`, `recording_instruction`, `fallback_reason_required: true`, `contract_hash`.
3. Stop. Parent Ask questions, creates the confirmed envelope, and records through the CLI contract; it may invoke this specialist again for verification.

## Envelope shapes

Resumed answer (parent / ACP harness → specialist):

```json
{"question_id":"Q-XXX","domain_id":"domain_id","contract_hash":"sha256:<active_hash>","selected_option_ids":["option_id"],"free_text":null,"confirmation_state":"confirmed","user_actor":"product_owner","recording_owner":"delivery-interview","interaction_mode":"ask_question","structured_ui_status":"available_representable","fallback_reason":null}
```

ACP `selectedOptionIds` → `selected_option_ids` via `map_acp_ask_question_response` / `build_resumed_answer_envelope`. Reject `selected_options`. `confirmed_ready_to_record` is authorization output only.

## Question request rules

- Options from catalog/context; never invent choices.
- Empty `options` only when `free_text_policy` is `required`.
- `recording_owner` must be `delivery-interview`.
- Blocked UI statuses do not authorize recording.
- `legacy_non_bridge` is legacy import/migration only.

## Answer states

- `confirmed` / `disputed` / `unknown` / `not_applicable` / `unanswered`

## Output

Maintain interview state in `docs/delivery/progress.yaml` under `interview`.

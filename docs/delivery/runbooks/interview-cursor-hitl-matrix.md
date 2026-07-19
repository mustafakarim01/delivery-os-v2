> Audience: review

# Operator runbook: interview gates via Cursor-native HITL (DEC-011)

Parent Agent owns **Ask questions**. Specialist owns **recording**. Hooks never certify HITL.

## Authority

Canonical split: [cursor-runtime-authority-map.md](../research/cursor-runtime-authority-map.md) / DEC-011. Refresh: `delivery-os docs fetch --cursor`.

| Source | Authority |
|--------|-----------|
| Agent overview (`std-cursor-agent-ask-questions`) | **Ask questions** is a parent Agent tool. No model denylist. |
| Plan mode (`std-cursor-plan-mode-questions`) | Clarifying questions for planning — not a certifier. |
| ACP (`std-cursor-acp-ask-question`) | Blocking `cursor/ask_question` for custom clients / harness. |
| Hooks (`std-cursor-hooks-fail-closed`) | `Shell\|Read\|Write\|Grep\|Delete\|Task\|MCP:*` — **no AskQuestion**. |
| Model pages (`std-cursor-model-tool-claims`) | “All agent tools” ≠ injection SLA. |

**Forbidden:** capability-bus `interview_ready`; hook-certified HITL; “docs ban Grok”; prose recording; specialist-first ask as happy path.

## Authority matrix

| Runtime | Collection | Recording mode | If surface missing |
|---------|------------|----------------|--------------------|
| Desktop Agent | Parent Ask questions UI | `ask_question` / `desktop_interactive` | `cursor_hitl_surface_unspecified` |
| Desktop Plan | Parent interactive multi-choice only | same | CreatePlan prose is not representable |
| ACP / harness | `cursor/ask_question` | `acp_ask_question` | Implement / run ACP harness |
| Cursor SDK | May filter Ask questions | N/A on Desktop event | Use IDE/CLI HITL or ACP |

## Operator steps (happy path)

1. Plugin current: `delivery-os install-plugin --install-enforcement`.
2. `/delivery-router` in **Agent mode parent**.
3. Brief shows open interview questions → **parent** loads prompts/options from brief or interview-gate catalog and invokes Cursor **Ask questions** in the parent session. Do **not** Task `delivery-interview` only to discover question text.
4. After PO answers in the Desktop UI, invoke the scoped `delivery-interview` recording workflow with `QUESTION_REQUEST_JSON` and a matching `RESUMED_ANSWER_ENVELOPE_JSON`.
5. Map ACP `selectedOptionIds` → `selected_option_ids` when using ACP. `confirmation_state: confirmed`.
6. The workflow calls `authorize_question_recording`, then records through `delivery-os question answer --recording-mode structured_bridge`; the CLI validates state and emits a receipt.
7. Repeat parent Ask questions → deterministic recording until the phase interview gate is complete; then invoke scoped specialist and verifier workflows where useful.

### Fallback: mid-specialist `question_request`

If a phase specialist needs clarification mid-work, it may return `question_request` (schema export). Parent then Ask questions and resumes a **record** Task — same bridge. This is not the default interview discovery path.

## When HITL is missing after a real parent attempt

Fail-closed: `cursor_hitl_surface_unspecified` + Request ID.

1. Confirm Agent parent and a real Ask questions invoke attempt.
2. Composer Agent: Plan mode or another frontier model is a **workaround** (staff forum), not product law.
3. Persistent frontier injection failure → Cursor runtime bug; do not invent prose answers.
4. ACP harness: `node packages/acp-interview-harness/bin/acp-interview.mjs` (durable path).

## Fail-closed rules

| Situation | Correct action |
|-----------|----------------|
| Tool missing from MCP / Task / Shell inventories | Not proof of HITL absence |
| No interactive HITL after real parent attempt | `cursor_hitl_surface_unspecified` |
| Options cannot fit UI | `unrepresentable` |
| `delivery-os interview ask` | Reject |
| Prose chat answer | Reject |
| Missing or invalid confirmation envelope | Block recording and return the schema/state error |
| `--session-attested --ask-question` | Diagnostic only — never readiness |
| `subagentStart` observation | Task/hooks only — never HITL |
| Specialist Task with different model | Not a substitute for parent Ask questions |

## Authorization boundary

- Cursor prompts, subagent identity, and hook observations do not authorize mutation.
- The deterministic CLI enforces schema, state preconditions, actor policy, idempotency, atomic writes, and hashed receipts.
- A resumed-answer envelope is a local operator assertion, not cryptographic stakeholder identity proof.

## Smoke checklist

- [ ] Parent Agent: Ask questions one multi-choice (2 options) — UI yes/no + Request ID  
- [ ] Parent ask → deterministic interview recording → question confirmed in `progress.yaml`  
- [ ] Scoped phase specialist → verifier where material  
- [ ] ACP harness path (optional automation)  

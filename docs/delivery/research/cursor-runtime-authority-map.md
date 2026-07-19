> Audience: review

# Cursor runtime authority map (Delivery OS)

**Verdict:** Use Cursor as Cursor documents it. Parent Agent owns Ask questions. Subagents provide scoped workflow assistance. Hooks provide observation. Deterministic Delivery OS CLI contracts authorize state transitions. ACP owns durable custom-client HITL.

Corpus refreshed 2026-07-19. Machine detail: `cursor-runtime-authority-map.yaml`. Active policy: **DEC-011**; the machine map is retained as superseded historical evidence.

## Cursor product mapping

| Cursor surface | Delivery OS job |
|----------------|-----------------|
| Parent Agent **Ask questions** | Interview collection (parent-asks-first) |
| Task / subagents | Phase specialists, interview **recording**, verifier |
| Hooks | Optional observation; never identity or mutation authorization |
| Plan Mode | Planning phases — clarifying questions + plan, not HITL certification |
| Skills (`/delivery-router`) | Explicit entry procedures |
| ACP `cursor/ask_question` | Durable non-Desktop interview path |
| Browser | UI/UX evidence |

## Happy path (DEC-011)

1. `/delivery-router` → brief  
2. Open interview questions → **parent** Ask questions UI (or ACP)  
3. `delivery-interview` validates the resumed-answer contract and records through the deterministic CLI  
4. Scoped specialist work → independent verification where material  

`question_request` is a **fallback** schema export for mid-specialist clarification — not the default way to discover question text.

## What hooks cannot do

Official matchers: `Shell|Read|Write|Grep|Delete|Task|MCP:<tool_name>`. **AskQuestion is not listed.** Therefore hooks + `--session-attested --ask-question` cannot set interview readiness. `interview_ready` is not a gate.

## Anti-patterns (stop)

1. Hook-certifying AskQuestion / HITL  
2. `--session-attested --ask-question` as readiness  
3. “Official docs ban Grok / require GPT”  
4. Recording chat prose as interview answers  
5. Inferring HITL absence from MCP/Task/Shell inventories  
6. Specialist-first ask as the happy path  

## Operator path

See [interview-cursor-hitl-matrix.md](../runbooks/interview-cursor-hitl-matrix.md). Refresh caches: `delivery-os docs fetch --cursor`.

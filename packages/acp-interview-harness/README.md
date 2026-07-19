> Audience: review

# ACP interview harness (DEC-011)

Durable custom-client path for Cursor **ACP** `cursor/ask_question`. Desktop `/delivery-router` remains the primary human path.

## What it does

1. Accepts a Delivery OS `question_request` JSON (or catalog fields).
2. Emits a Cursor ACP `cursor/ask_question` request body (or reads a fixture response).
3. Maps the ACP answered outcome → `RESUMED_ANSWER_ENVELOPE_JSON` via `question_bridge.mjs`.
4. Writes files ready for the scoped `delivery-interview` `structured_bridge` recording workflow.

## Offline / fixture (no live agent)

```bash
node packages/acp-interview-harness/bin/acp-interview.mjs \
  --question-request path/to/question-request.json \
  --acp-response path/to/acp-answered.json \
  --out-dir docs/delivery/machine/audit
```

## Live ACP (operator)

1. Authenticate Cursor CLI; from the project root run `agent acp` (see `packages/official-docs/sources/cursor/cursor-acp.md`).
2. Point your ACP client at this harness’s request builder (`--emit-acp-request`).
3. When the client returns an answered outcome, pass it with `--acp-response` to emit the resumed envelope.
4. Parent/automation then invokes the scoped `delivery-interview` recording workflow with those files; the deterministic CLI authorizes any mutation.

Authority: `std-cursor-acp-ask-question`, DEC-011.

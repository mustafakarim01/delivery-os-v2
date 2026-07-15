# @delivery-os/managed version=2.9.0
# delivery-router eval methodology

Per [agentskills-evaluating.md](../../../official-docs/sources/agentskills/agentskills-evaluating.md), skill quality should be compared **with skill vs without skill**.

## CI gates

| Command | When | Purpose |
|---------|------|---------|
| `npm run eval:router` | Every PR | Fast deterministic brief-proxy with/without baseline |
| `npm run eval:router:sdk` | Main push (when `CURSOR_API_KEY` set) | Live Cursor SDK agent with/without project skills |
| `npm run eval:skills` | Every PR | Structural compliance for specialist skills |

## Brief-proxy eval (`eval:router`)

[scripts/run-router-evals.mjs](../../../../scripts/run-router-evals.mjs):

1. **With skill (proxy):** `delivery-os brief --json` on the golden project — deterministic output the router skill mandates via `scripts/run_brief.mjs`.
2. **Without skill (baseline):** synthetic brief built from generic next action text (no scoped work plan, no MCP actions, no approval gaps).
3. **Frame.io structural checks:** plugin fetch script exists, brief workflow includes push step, no `pending_manual_reconciliation` placeholder.

Shared scoring lives in [src/lib/eval/score_router_output.mjs](../../../../src/lib/eval/score_router_output.mjs).

## SDK agent eval (`eval:router:sdk`)

[scripts/run-router-sdk-evals.mjs](../../../../scripts/run-router-sdk-evals.mjs) uses `@cursor/sdk` `Agent.prompt()` against [sdk-config.json](./sdk-config.json):

- **With skill:** `local.settingSources: ["project"]` loads `.cursor/skills/delivery-router` from the golden project
- **Without skill:** `local.settingSources: []` disables ambient project skills

Gracefully skips when `CURSOR_API_KEY` is unset (local dev). Set `EVAL_REQUIRE_SDK=1` to fail closed.

Output: `evals/sdk/with_skill/`, `evals/sdk/without_skill/`, `evals/sdk/report.json`

## Pass criteria

- All assertions pass on **with_skill** output.
- **with_skill** assertion pass count must exceed **without_skill** for each eval case (skill beats baseline).

## Output artifacts (brief-proxy)

- `evals/with_skill/output.json` — scored brief
- `evals/without_skill/output.json` — baseline brief
- `evals/report.json` — full comparison

## Manual IDE eval

For ad-hoc checks, run each prompt in Cursor twice:

1. With `/delivery-router` (skill loaded)
2. Without the skill (new chat, no delivery-router)

Compare outputs against assertions in [evals.json](./evals.json).

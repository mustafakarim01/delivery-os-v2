# @delivery-os/managed version=3.0.0
# Delivery Router Plan Mode Prompt

Use in Cursor Plan or Agent mode (HITL is model/mode dependent):

```text
/delivery-router
```

Expected behavior:

1. Run `delivery-os brief --json` and read `brief.delegation`
2. Treat `attempt_required` as dispatchable; agent-file existence and historical capability records are diagnostics, not current-session authorization
3. When isolated specialist context materially improves the work, invoke `brief.delegation.specialist.id` through Cursor's custom-subagent surface and retain the returned result as runtime evidence. Hooks and prompts never authorize mutations.
4. The parent may perform governed work directly through deterministic CLI/state contracts. After material work, use readonly `delivery-verifier` for independent verification.
5. For interview `question_request`, collect via an **observed** Cursor HITL surface (Desktop interactive multi-choice UI under any injection name, or ACP `cursor/ask_question`); never invent unavailability from MCP/tool inventories; never invent a Delivery OS CLI questionnaire; resume with `interaction_mode` `ask_question` | `acp_ask_question` | `desktop_interactive` and `structured_ui_status: available_representable`; if no HITL surface appears, stop with `cursor_hitl_surface_unspecified` and switch model/mode/ACP client — not forever-retry for a literal `AskQuestion` tool name
6. Record only through `question answer --recording-mode structured_bridge` after contract validation. The envelope is a local operator assertion, not identity proof.
7. Record delegation proof with `delivery-os delegation audit` when both subagents ran
8. Return scoped work plan with Delegation status — not generic `delivery-os next` output alone

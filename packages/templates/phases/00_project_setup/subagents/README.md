# Phase 00 — Subagents used

> Audience: review

These are the subagents **invoked during Project setup** via `/delivery-router` delegation. Each linked file is a **human-language mirror** of the instructions in `.cursor/agents/<name>.md` — so you can read what the agent is told to do without reading machine prompts.

Bootstrap (`delivery-os install-plugin`) copies many more specialists into `.cursor/agents/` for later phases — those are not documented here.

| Subagent | Role in this phase | Instructions |
|----------|-------------------|--------------|
| [delivery-orchestrator](./delivery-orchestrator.md) | Executes phase work | [Human instructions](./delivery-orchestrator.md#instructions-human-language) |
| [delivery-verifier](./delivery-verifier.md) | Verifies completion | [Human instructions](./delivery-verifier.md#instructions-human-language) |

## Related

- [Product owner guide](../product-owner-guide.md) — phase flow for stakeholders
- [Phase technical guide](../README.md) — full phase spec
- [Official doc manifest](../official-doc-manifest.yaml) — `cursor_subagents_delegation`

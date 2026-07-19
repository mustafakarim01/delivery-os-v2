# Delivery OS 3 architecture

> Audience: review

Delivery OS 3 separates Cursor platform capabilities from Delivery OS authorization. Cursor rules, skills, custom subagents, hooks, Ask questions, ACP, MCP, browser, SDK, Cloud, Automations, Bugbot, Security Review, Canvas, and statusline are used only within their accepted official documentation and observed runtime behavior.

## Behavioral source

- Canonical project state is mutated through deterministic CLI contracts.
- State writes are atomic and emit append-only, hash-chained receipts.
- The capability catalog inventories every implementation and distribution surface.
- The authority registry preserves full-fidelity, hash-addressed official sources.
- The proof registry links claims to authority, code, automated tests, and observed runtime evidence.
- Unsupported, stale, conflicting, or unobserved claims remain blocked.

## Trust boundaries

Cursor guidance is not authorization. A custom subagent can isolate context and tools, but its prompt does not prove identity. A hook can observe or block documented events, but missing events cannot be invented. Official documentation establishes an external contract; it does not prove Delivery OS code or a live runtime.

The accepted architecture decisions are:

- `DEC-010`: retires lease-based identity enforcement.
- `DEC-011`: establishes the evidence-first Cursor-native model.

## Canonical and generated trees

`packages/delivery-os-plugin/` is the canonical Cursor plugin source. `.cursor/`, `.cursor-plugin/plugin.json`, and `packages/cursor-skills/` are generated views and must pass parity checks. Generated runtime/eval output is excluded from package distribution.

## Release meaning

`verified` means verified within the declared evidence boundary. It does not mean universal certainty. A release is blocked by any required failed or unavailable matrix cell, stale authority, broken hash, distribution drift, incomplete migration proof, or unverified active claim.

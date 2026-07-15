# AI commands — Project setup

> Audience: internal (AI/machine)

You do not need to run these commands. The Cursor agent runs them on your behalf during this phase.

## Commands

- `delivery-os install-plugin`
- `delivery-os init --from-detect`
- `delivery-os setup --mode full --non-interactive`
- `delivery-os adapter lock --actor product_owner`
- `delivery-os validate`

## Notes

- `delivery-os install-plugin` copies skills, rules, hooks, and subagents to `.cursor/` (manifest rule `cursor_subagents_delegation`).
- After plugin install, confirm `.cursor/agents/` contains phase specialist subagents and `delivery-verifier`.
- Toolkit maintainers: `npm run subagents:generate` refreshes plugin agent definitions before `skills:sync`.

- Answer interview questions in chat; the agent records them with `delivery-os question answer`.
- Run `delivery-os validate` after meaningful changes.
- Use `delivery-os approve --phase 00_project_setup` only after evidence and interview gate are satisfied.

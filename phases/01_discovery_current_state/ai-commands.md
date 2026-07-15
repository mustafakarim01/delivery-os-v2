# AI commands — Discovery current state

> Audience: internal (AI/machine)

You do not need to run these commands. The Cursor agent runs them on your behalf during this phase.

## Commands

- `delivery-os legacy-intake`
- `delivery-os interview seed --phase 01_discovery_current_state`
- `delivery-os interview start --phase 01_discovery_current_state`
- `delivery-os evidence add --phase 01_discovery_current_state`
- `delivery-os validate`
- `delivery-os approve --phase 01_discovery_current_state`

## Notes

- Answer interview questions in chat; the agent records them with `delivery-os question answer`.
- Run `delivery-os validate` after meaningful changes.
- Use `delivery-os approve --phase 01_discovery_current_state` only after evidence and interview gate are satisfied.

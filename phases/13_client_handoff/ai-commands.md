# AI commands — Client handoff

> Audience: internal (AI/machine)

You do not need to run these commands. The Cursor agent runs them on your behalf during this phase.

## Commands

- `delivery-os interview seed --phase 13_client_handoff`
- `delivery-os qa walkthrough-content`
- `delivery-os qa walkthrough-recording`
- `delivery-os validate`
- `delivery-os approve --phase 13_client_handoff`

## Notes

- Answer interview questions in chat; the agent records them with `delivery-os question answer`.
- Run `delivery-os validate` after meaningful changes.
- Use `delivery-os approve --phase 13_client_handoff` only after evidence and interview gate are satisfied.

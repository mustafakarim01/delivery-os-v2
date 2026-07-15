# AI commands — Prototype build

> Audience: internal (AI/machine)

You do not need to run these commands. The Cursor agent runs them on your behalf during this phase.

## Commands

- `delivery-os interview seed --phase 06_prototype_build`
- `delivery-os journey artifact add --type journey_visual_flow`
- `delivery-os evidence add --phase 06_prototype_build`
- `delivery-os validate`

## Notes

- Answer interview questions in chat; the agent records them with `delivery-os question answer`.
- Run `delivery-os validate` after meaningful changes.
- Use `delivery-os approve --phase 06_prototype_build` only after evidence and interview gate are satisfied.

# AI commands — Prototype approval

> Audience: internal (AI/machine)

You do not need to run these commands. The Cursor agent runs them on your behalf during this phase.

## Commands

- `delivery-os interview seed --phase 08_prototype_approval`
- `delivery-os frameio pre-upload-check`
- `delivery-os evidence add --phase 08_prototype_approval`
- `delivery-os approve --phase 08_prototype_approval`

## Notes

- Answer interview questions in chat; the agent records them with `delivery-os question answer`.
- Run `delivery-os validate` after meaningful changes.
- Use `delivery-os approve --phase 08_prototype_approval` only after evidence and interview gate are satisfied.

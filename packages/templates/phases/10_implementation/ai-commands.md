# AI commands — Implementation

> Audience: internal (AI/machine)

You do not need to run these commands. The Cursor agent runs them on your behalf during this phase.

## Commands

- `delivery-os interview seed --phase 10_implementation`
- `delivery-os validate --validation-mode ci`
- `delivery-os evidence add --phase 10_implementation`
- `delivery-os approve --phase 10_implementation`

## Notes

- Answer interview questions in chat; the agent records them with `delivery-os question answer`.
- Run `delivery-os validate` after meaningful changes.
- Use `delivery-os approve --phase 10_implementation` only after evidence and interview gate are satisfied.

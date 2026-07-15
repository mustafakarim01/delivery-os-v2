# AI commands — Research and standards

> Audience: internal (AI/machine)

You do not need to run these commands. The Cursor agent runs them on your behalf during this phase.

## Commands

- `delivery-os interview seed --phase 02_research_and_standards`
- `delivery-os interview start --phase 02_research_and_standards`
- `delivery-os evidence add --path docs/delivery/research/standards-snapshot.yaml --type approval_file --phase 02_research_and_standards`
- `delivery-os validate`
- `delivery-os approve --phase 02_research_and_standards --actor product_owner --artifact docs/delivery/research/standards-snapshot.yaml`

## Notes

- Answer interview questions in chat; the agent records them with `delivery-os question answer`.
- Run `delivery-os validate` after meaningful changes.
- Use `delivery-os approve --phase 02_research_and_standards` only after evidence and interview gate are satisfied.

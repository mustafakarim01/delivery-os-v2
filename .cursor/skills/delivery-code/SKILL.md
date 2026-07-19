---
name: delivery-code
description: Deprecated alias for delivery-router. Use when the user runs /delivery-code in Cursor Plan Mode. Routes to the same interview-first Delivery OS entrypoint and deterministic CLI/state contracts as delivery-router.
---
# @delivery-os/managed version=3.0.0

# Delivery Code

This skill is a legacy alias for `delivery-router`.

Use `/delivery-code` or `/delivery-router` interchangeably.

Follow the `delivery-router` skill exactly:

- inspect canonical delivery state via `delivery-os brief --json`
- honor `brief.delegation` as scoped workflow guidance; invoke a specialist when isolated context materially improves the work
- after material work, use `delivery-verifier` (readonly) for independent verification
- enforce interview gate before design or implementation
- record confirmed answers with `delivery-os question answer`

Do not ask only one approval question and stop when interview blockers remain.
The parent may perform governed work directly through deterministic CLI/state contracts. Never claim a specialist ran without an observed result.

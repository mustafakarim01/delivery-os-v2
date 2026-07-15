---
name: delivery-code
description: Legacy alias for delivery-router. Use when the user runs /delivery-code in Cursor Plan Mode. Routes to the same interview-first Delivery OS entrypoint as delivery-router.
---
# @delivery-os/managed version=2.9.0

# Delivery Code

This skill is a legacy alias for `delivery-router`.

Use `/delivery-code` or `/delivery-router` interchangeably.

Follow the `delivery-router` skill exactly:

- inspect canonical delivery state
- enforce interview gate before design or implementation
- run `delivery-os next`
- ask blocking questions until answered
- record confirmed answers with `delivery-os question answer`

Do not ask only one approval question and stop when interview blockers remain.

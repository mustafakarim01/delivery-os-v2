> Audience: internal (AI/machine)

# Feature-001 Markdown Spec

Policy: [documentation-first-policy.md](../../documentation-first-policy.md)

## Feature

- **ID:** Feature-001
- **Journey:** Journey-001
- **Title:** Checkout submit workflow

## Business rules

- Order write is transactional with stock decrement.
- Confirmation email enqueues only after successful commit.

## Acceptance criteria

- AC-001 Customer sees order number after successful submit.
- AC-002 Failed payment keeps user on checkout with field-level errors.

## Evidence refs

- interview:Q-014
- legacy:docs/orders.md

## Official doc refs

See `official-doc-refs.yaml` in this directory.

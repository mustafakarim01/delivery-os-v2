> Audience: review

# Feature-001: Checkout submit workflow

## Summary

Transactional checkout submit that validates payment and stock, persists the order, and shows confirmation.

## Business rules (plain language)

- Order write is transactional with stock decrement.
- Confirmation email enqueues only after successful commit.

## Acceptance criteria

- AC-001 Customer sees order number after successful submit.
- AC-002 Failed payment keeps user on checkout with field-level errors.

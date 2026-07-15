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

## Hvorfor dette design giver mening

Dette design giver mening fordi:

- **Officiel dokumentation:** WCAG 2.2 Level AA — Kontrast og tastaturnavigation følger WCAG 2.2 AA. (std-wcag-22-aa)
- **Bruger og rolle:** Primær bruger — Brugeren skal se handlingsbare fejl uden at miste indtastet data.
- **Visuel identitet:** Brand color tokens — Primær handling-knap bruger brand.primary.

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative citations and source links.

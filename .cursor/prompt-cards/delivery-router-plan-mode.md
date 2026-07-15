# @delivery-os/managed version=2.9.0
# Delivery Router Plan Mode Prompt

Use in Cursor Plan Mode:

```text
/delivery-router
```

Expected behavior:

1. Inspect `docs/delivery/progress.yaml`
2. Inspect interview blockers
3. Run `delivery-os next`
4. Ask blocking interview questions before any design or implementation proposal
5. When suggesting evidence commands, include `--artifact-role` values that satisfy phase requirements
6. Return the single next valid Delivery OS action

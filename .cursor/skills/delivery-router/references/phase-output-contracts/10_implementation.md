# @delivery-os/managed version=3.0.0
# Phase implementation — Implementation output contract

Canonical human guide: `phases/10_implementation/README.md`

## Done looks like

- Implementation evidence registered (tests, github checks)
- Journey coverage matches approved future state

## Required evidence types
- implementation_test_result: test_result
- implementation_github_check: github_check

## Validation loop

```bash
node scripts/delivery-os.mjs validate
```

Only proceed when validation passes or blockers are explicitly remediated.

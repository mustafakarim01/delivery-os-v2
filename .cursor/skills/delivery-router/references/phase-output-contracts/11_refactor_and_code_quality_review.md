# @delivery-os/managed version=2.9.0
# Phase refactor and code quality review — Refactor and code quality review output contract

Canonical human guide: `phases/11_refactor_and_code_quality_review/README.md`

## Done looks like

- Refactor review artifacts and quality gates documented
- No unresolved blocking issues for production review

## Required evidence types
- refactor_quality_test_result: test_result
- refactor_quality_github_check: github_check

## Validation loop

```bash
node scripts/delivery-os.mjs validate
```

Only proceed when validation passes or blockers are explicitly remediated.

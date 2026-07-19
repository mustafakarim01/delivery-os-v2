# @delivery-os/managed version=3.0.0
# Phase project setup — Project setup output contract

Canonical human guide: `phases/00_project_setup/README.md`

## Done looks like

- delivery.config.yaml scaffolded and validated
- progress.yaml and registry.yaml initialized
- Cursor plugin installed via delivery-os install-plugin
- Adapter locked after setup wizard completes

## Validation loop

```bash
node scripts/delivery-os.mjs validate
node scripts/delivery-os.mjs doctor
```

Only proceed when validation passes or blockers are explicitly remediated.

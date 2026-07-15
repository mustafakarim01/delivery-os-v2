# Day 1 — Start any project with Delivery OS

This is the single onboarding path from zero to a documented, governed project.

**Canonical phase map:** [phases/README.md](../phases/README.md) — read this first to understand all 14 phases.

## Choose your setup mode

| Mode | Use when | Command |
|------|----------|---------|
| **light** | Internal tools, spikes, repos without client signoff | `delivery-os setup --mode light --non-interactive` |
| **standard** | Default client/stakeholder projects | `delivery-os setup --mode standard --non-interactive` |
| **full** | Client projects with Frame.io + CI enforcement | `delivery-os setup --mode full --non-interactive --frameio-parent-folder-id <id>` |

## Day 1 checklist (under 5 minutes)

### 1. Install the toolkit in the target repo

```bash
npm install @delivery-os/toolkit
# or from this monorepo: npm link
delivery-os install-plugin
```

### 2. Initialize delivery docs + detect stack

```bash
delivery-os init --from-detect
delivery-os setup --mode standard --non-interactive --skip-frameio
```

For a quick internal repo:

```bash
delivery-os setup --mode light --non-interactive
```

### 3. Register your first journey

Copy golden examples from [packages/templates/golden/README.md](packages/templates/golden/README.md) into `docs/delivery/`, then:

```bash
delivery-os journey artifact add --journey Journey-001 --type journey_markdown --path docs/delivery/journeys/Journey-001/journey-spec.md
```

### 4. Add first evidence + validate

```bash
delivery-os evidence add --path docs/delivery/evidence/accessibility-review.yaml --type accessibility_report --phase 07_prototype_visual_ux_review
delivery-os validate
```

### 5. Work in Cursor

Open the project in Cursor and run `/delivery-router`. The router loads `delivery-os brief --json`, the phase contract, and the specialist skill.

## Quality gates (toolkit repo)

```bash
npm run validate:setup
npm run eval:router
npm run eval:skills
npm run eval:trigger
# Live agent evals when CURSOR_API_KEY is set:
npm run eval:router:sdk
npm run eval:skills:sdk
```

## Next steps

- Complete the phase 00 interview gate: `delivery-os interview seed --phase 00_project_setup` then `delivery-os interview start --phase 00_project_setup`
- Lock adapter when config is final: `delivery-os adapter lock --actor product_owner`
- See [SETUP_GUIDE.md](SETUP_GUIDE.md) for workspace registry, rollout, and Frame.io configuration
- See [SETUP_VERIFICATION.md](SETUP_VERIFICATION.md) for official-doc compliance proof

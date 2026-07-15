# Review Index

> Audience: review

Open this file first. It lists every human-review artifact under `docs/delivery/`.

## Policy

Read [documentation-first-policy.md](documentation-first-policy.md) before reviewing or approving delivery work.

## Journeys

| Journey | Review files |
|---------|--------------|
| _Add rows as journeys are created_ | `journeys/{Journey-XXX-slug}/review/` |

Typical review files per journey:

- `journeys/{dir}/review/journey-client.da.md` — stakeholder narrative (Danish)
- `journeys/{dir}/review/client-brief.pdf` — client PDF package
- `docs/delivery/evidence/{dir}/walkthrough.mp4` — walkthrough video (may be local-only)

## Features

| Feature | Review files |
|---------|--------------|
| _Add rows as features are created_ | `features/{Feature-XXX-slug}/review/` |

Typical review file per feature:

- `features/{dir}/review/feature-summary.md` — plain-language feature summary

## Approvals and handoff

- `approvals/` — formal signoff documents
- `handoff/` — client handoff package

## Not for review (AI / machine only)

Do not review these directly unless debugging governance:

- `progress.yaml`, `registry.yaml`, `audit/events.jsonl`
- `journeys/*/internal/`, `features/*/internal/`
- `future-state/future-state-spec.yaml`, `implementation/implementation-trace.yaml`
- `.cursor/skills/`, `.cursor/rules/`

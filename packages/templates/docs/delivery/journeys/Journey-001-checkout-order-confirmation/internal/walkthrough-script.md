# Walkthrough Video Script

> Audience: internal (AI/machine)

## Journey
Journey-001

## Capture standard

Record this as a continuous Playwright screencast, not as stitched screenshots.

- Start with `page.screencast.start({ path, size })`.
- Enable visible actions with `page.screencast.showActions({ cursor: 'pointer' })`.
- Move the mouse to each target before clicking and use human-paced typing.
- Use `page.screencast.showChapter()` at scene boundaries.
- Save a matching `walkthrough-source.yaml` with `capture_method: playwright_screencast`.

## Scenes

1. Intro and actor context - show the journey name, actor, and business outcome.
2. Trigger and happy path - perform the main action flow at a stakeholder-friendly pace.
3. Edge case demonstration - show the meaningful alternate state or validation path.
4. Recovery or failure handling - demonstrate how the user can correct or recover.
5. Approval-ready summary - pause on the final state and state why the journey is ready.

## Pacing notes

- Hold each chapter card for about 2 seconds.
- Keep the final outcome visible for at least 2 seconds.
- Use typing delays around 40-80 ms per character.
- Avoid abrupt viewport changes inside a single recording; record desktop and mobile as separate deliberate scenes when both are needed.

Save recording to:

`docs/delivery/evidence/Journey-001-checkout-order-confirmation/walkthrough.mp4`

Register with:

```bash
delivery-os journey artifact add --journey Journey-001 --type walkthrough_video --path docs/delivery/evidence/Journey-001-checkout-order-confirmation/walkthrough.mp4 --binary-source-manifest-path docs/delivery/journeys/Journey-001-checkout-order-confirmation/internal/walkthrough-source.yaml --storage-policy local_only --regeneration-instructions "npm run delivery:record-walkthrough -- --journey=Journey-001 && npm run delivery:sync-walkthroughs -- --journeys=Journey-001"
```

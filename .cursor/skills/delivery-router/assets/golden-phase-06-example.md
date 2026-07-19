# @delivery-os/managed version=3.0.0
# Golden project example — phase 06 response shape

Use this as the quality bar for `/delivery-router` output on `app.byenshvidevareservice`.

## Delivery OS brief

Continue prototype visual UX review for all registry journeys with desktop/mobile evidence (where applicable), boundary exception review for waived journeys, and Frame.io PO review completion.

## Phase

`07_prototype_visual_ux_review` — Prototype visual UX review (in_progress)

## Specialist skill

`delivery-ui-ux-review`

## Delegation capability

- Confirm Task/subagent invocation from the current runtime; installed agent files alone are not proof.
- If unavailable, state the runtime reason and use the contract compatibility fallback without claiming specialist invocation.
- For an interview `question_request`, use AskQuestion when representable, resume the same specialist with the schema-backed envelope, and let only `delivery-interview` record through `question answer --recording-mode structured_bridge --question-request <path> --resumed-answer <path> --contract-hash <active_hash>` after authorization.

## Scope

- Journeys: Journey-001 through Journey-007 (all registry journeys)
- Boundary journeys (media waived): Journey-003, Journey-007 — review via boundary exception + docs
- Media journeys: Journey-001, Journey-002, Journey-004, Journey-005, Journey-006 — desktop/mobile + Frame.io
- Herd domain: `https://app.byenshvidevareservice.test`
- Doc language: per `delivery.config.yaml`

## Work plan

1. Run `node scripts/run_brief.mjs --json`
2. Open Herd prototype routes in browser MCP for media journeys
3. Capture desktop + mobile screenshots for each media journey
4. Record boundary_review entries for Journey-003 and Journey-007 in visual-review-rubric.yaml
5. Update visual review rubric and accessibility report for every registry journey
6. Push Frame.io package, ask user to review, wait for done, fetch comments, draft reconciliation
7. Run `delivery-os validate` and `delivery-os frameio doctor`

## Blockers to surface explicitly

- Phase 06 not approved yet
- Frame.io reconciliation not closed (`review_closed: false`)
- Any missing journey evidence from validate output
- visual-review-rubric.yaml missing any registry journey_id

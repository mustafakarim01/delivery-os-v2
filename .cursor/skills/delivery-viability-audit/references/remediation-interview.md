# @delivery-os/managed version=2.9.0
# Phase 3 — Remediation interview

Ask domain-by-domain until remediation scope is explicit. Do not edit until the user confirms.

1. **Verdict acceptance** — Do you agree with the P0/P1 list? Dispute any finding?
2. **Risk appetite** — Fix all P0+P1, or only P0? Accept any debt formally?
3. **Invalidation scope** — Which phases/journeys/features must be invalidated upstream?
4. **Evidence regeneration** — Which PDFs/videos/screenshots must be redone vs waived?
5. **Frame.io** — Re-review required? New version bump? PO re-confirmation protocol?
6. **Interview gaps** — Which blocking questions must be answered before design/build continues?
7. **Implementation scope** — Which trace rows / features are in vs out of remediation?
8. **Runtime verification** — Which journeys must be browser-walked after fixes?
9. **Sign-off model** — Who approves each remediation group (you vs PO vs client)?
10. **Definition of done** — Which validate modes + QA commands must pass before closing?

After confirmation, produce a numbered execution plan mapped to specialist skills and `delivery-os` CLI commands. Execute only approved items.

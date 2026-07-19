# Cursor progress audit contract

> Audience: review

## What this proves

Delivery OS records every Cursor event exposed by the active runtime's documented
hook contract. Each project keeps its own local, append-only session ledgers.
Records are sequence-numbered, hash-chained, redacted, and correlated with tool,
shell, MCP, file-edit, subagent, verifier, transcript, and governed audit
evidence where those surfaces are available. Historical 2.x lease correlation is
retained only as quarantined compatibility evidence and never authorizes 3.x work.

The workspace index under `~/.delivery-os/cursor-audit/` contains metadata and
project pointers only. It does not centralize prompts, code, thoughts, tool
output, transcripts, or other raw evidence.

## Truthful assurance boundary

The system reports:

- `observable_coverage_percent`: how much of the active runtime contract was
  observed and reconciled;
- `observable_complete`: whether expected lifecycle events, operation pairs,
  chain verification, and file reconciliation passed;
- `known_blind_spots`: platform behavior Cursor does not expose to hooks.

It never equates observable completeness with omniscience. A local hash chain
and local Ed25519 migration signature are tamper-evident, not tamper-proof,
because an attacker controlling the same machine may control both evidence and
keys.

## Known Cursor blind spots

- Transcripts may be disabled or unavailable.
- Cloud Agents can perform early read-only work before hooks load.
- Cloud Agents do not expose `sessionStart`, `sessionEnd`, MCP-specific, Tab, or
  workspace lifecycle hooks.
- Desktop AskQuestion/HITL does not have a separately documented audit hook.
- Cursor Enterprise audit logs do not include complete agent responses or
  generated code; project hooks provide the local development activity record.

## Privacy and retention

Raw evidence is local-only under
`docs/delivery/machine/runtime/cursor-audit/` for split layouts, or the
equivalent `docs/delivery/runtime/cursor-audit/` legacy path. It is excluded
from Git. Secret-bearing keys and values, authorization headers, cookies,
private keys, environment-style assignments, and configured custom patterns
are redacted before persistence. Oversized evidence is gzip-compressed into
content-addressed blobs with owner-only permissions.

Operators explicitly remove expired local evidence with:

```text
delivery-os cursor-audit purge --before <date>
```

Purging raw evidence does not rewrite governed audit anchors or pretend that
the deleted payload remains verifiable.

## Operator checks

```text
delivery-os cursor-audit status
delivery-os cursor-audit timeline --session <conversation_id>
delivery-os cursor-audit verify
delivery-os cursor-audit workspace
```

## Authority

- Cursor Hooks: `packages/official-docs/sources/cursor/cursor-hooks.md`
- Cursor Compliance and Monitoring:
  `packages/official-docs/sources/cursor/cursor-compliance-and-monitoring.md`
- Cursor ACP: `packages/official-docs/sources/cursor/cursor-acp.md`
- Evidence privacy: `std-evidence-privacy` in
  `docs/delivery/research/standards-snapshot.yaml`
- Audit controls: `std-nist-sp-800-53-ac-au` in
  `docs/delivery/research/standards-snapshot.yaml`

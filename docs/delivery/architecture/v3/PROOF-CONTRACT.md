# Delivery OS 3 proof contract

> Audience: review

## Four required cells

Every falsifiable release claim requires:

1. Accepted authority appropriate to the claim type.
2. Exact implementation paths, symbols, and content hashes.
3. Automated test command, timestamp, result artifact, exit code, and result hash.
4. Runtime procedure, environment version, expected and observed behavior, evidence artifact, timestamp, status, and hash.

Technical claims require vendor documentation or an applicable industry standard. Business claims require confirmed stakeholder, user-research, or explicit product-owner authority. Internal policy can define Delivery OS behavior but cannot prove a vendor fact or business requirement.

Cursor question envelopes and CLI `--actor` values are local operator assertions, not cryptographic identity attestations. They may drive deterministic local state transitions, but they cannot independently satisfy stakeholder-authority or compliance evidence cells. Those claims remain blocked until a separately retained, hash-valid authority artifact is registered.

Cursor audit hooks are observation-only and intentionally do not fail-close tool execution. Any collector error or missing event is an evidence gap that blocks the affected completeness claim; hook presence must never be represented as guaranteed audit coverage.

## Fail-closed states

A claim remains `blocked` when:

- authority is proposed, stale, superseded, conflicting, summary-only, missing, or hash-invalid;
- code traces are missing or changed;
- a test failed, was not executed, or has no retained result;
- a required runtime is unavailable, unsupported, failed, or unobserved;
- an evidence artifact is missing, sensitive without an approved retention policy, or hash-invalid.

No validator may silently downgrade a required cell to optional. Conditional integrations are required only when the project contract activates them.

## Registries

- `capability-catalog.yaml`: every repository surface and lifecycle disposition.
- `authority-sources.json`: accepted local source snapshots.
- `proof-registry.json`: claims, sources, runtime environments, and receipts.
- `authority-collision-quarantine.json`: removed duplicate cache paths and recovery location.

Schemas live under `packages/schemas/`. The verifier recalculates all referenced hashes from repository files.

## Freshness

Each source records a refresh trigger. A vendor release, documentation change, detected stack change, product decision, or conflicting runtime observation invalidates affected claims until the source and evidence cells are refreshed.

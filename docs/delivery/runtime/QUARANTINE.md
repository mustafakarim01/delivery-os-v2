> Audience: internal (AI/machine)

# Delivery OS 2.x Runtime Quarantine

Owner: delivery_os_maintainer  
Version: 3.0.0  
Freshness trigger: compatibility-window expiry or migration-reader change

The lease reservations, active-lease snapshots, and execution-lease ledgers in this directory are historical 2.x migration evidence. They are read-only compatibility inputs, not active Delivery OS 3 authorization state.

Delivery OS 3 mutations are controlled by deterministic CLI inputs, schema and state validation, actor policy, atomic writes, and append-only receipts. Prompts, hooks, task IDs, and subagent identity do not authorize a mutation.

Compatibility readers remain available through at least 3.2.0 and 2026-10-17. Permanent deletion requires separate product-owner confirmation after migration and rollback evidence passes.

# Delivery OS 2.x to 3.x migration

> Audience: review

## Compatibility

Delivery OS 3 supports migration from 2.x for two 3.x minor releases and at least 90 days, whichever is longer. The removal release and calendar date must be published before compatibility ends.

## Stages

```bash
delivery-os migrate --to 3.0.0 --stage inspect
delivery-os migrate --to 3.0.0 --stage plan
delivery-os migrate --to 3.0.0 --stage dry_run
delivery-os migrate --to 3.0.0 --stage apply
delivery-os migrate --to 3.0.0 --stage verify
delivery-os migrate --to 3.0.0 --stage resume
delivery-os migrate --to 3.0.0 --stage rollback
```

`apply` refuses a dirty repository by default. `--allow-dirty` is reserved for an explicitly preserved baseline, as used for this reset. The migrator rejects managed symlinks and repository path escapes, records before/after hashes, writes backups before mutation, and appends a journal under `.delivery-os/migrations/`.

## Changed contracts

- Removes `standards.agent_mutation_enforcement`.
- Removes active delegation-gate hook registration.
- Updates package, config, and plugin versions.
- Keeps custom subagents as workflow helpers without identity claims.
- Moves mutation authorization into deterministic CLI state contracts.

## Rollback

Rollback restores only files backed up by the migrator and records each restore in the same append-only journal. It does not reverse npm publication, external API writes, overwritten immutable evidence, or unrelated application changes.

Permanent deletion of quarantined 2.x implementation requires separate product-owner confirmation after representative consumer migrations and rollback tests pass. Package publication requires another separate confirmation.

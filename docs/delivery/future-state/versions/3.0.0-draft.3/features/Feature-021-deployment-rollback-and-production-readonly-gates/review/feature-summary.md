# Decision summary: Feature-021 — Deployment, rollback, and production-readonly gates

> Audience: review

**Decision requested:** retain this capability, request a specific change, or request more evidence. This summary does not record approval.

## Operational decision

Require detected-provider build/deploy/process/health/migration/rollback runbooks and keep production verification read-only unless a separately approved mutation plan exists.

- **Consequence:** Release success is tied to safe deployment and tested recovery, not package publication alone.
- **Tradeoff:** Deployment cannot proceed until provider-specific commands, rollback criteria, and environment parity are known.
- **Cost/effort:** Runbook preparation, staging rehearsal, backups, monitoring, and rollback testing.
- **Example:** A health-check regression after deploy triggers the pre-agreed rollback without a production data write from the smoke test.

## Measurable acceptance

- **Feature-021-AC-01:** [authorization] Given a deployment candidate, when execution begins, then role_builder may run the approved provider runbook, role_product_owner authorizes release/rollback decisions, role_independent_verifier performs read-only checks, and role_capability_adapter has least privilege.
- **Feature-021-AC-02:** [input_validation] Given a deployment plan, when gated, then detected provider docs, build/runtime parity, backups, migration topology/locks, long-running process reload, health checks, observability, rollback commands, thresholds, and owners are complete.
- **Feature-021-AC-03:** [browser_state] Given release/production status is reviewed, when pending, deploying, healthy, degraded, failed, rolling-back, rolled-back, or blocked, then version, environment, evidence time, and action owner are explicit.
- **Feature-021-AC-04:** [accessibility] Given production smoke covers browser-visible flows, when verified, then critical states and all applicable WCAG 2.2 A/AA behaviors remain evidenced after deployment.
- **Feature-021-AC-05:** [privacy] Given production-readonly checks, when executed/captured, then minimum data is read, personal/sensitive fields are redacted, access is audited, and evidence retention/deletion is enforced.
- **Feature-021-AC-06:** [security] Given a request for unauthorized production mutation, secret output, destructive command, privilege escalation, or unapproved migration, when the gate evaluates, then execution stops and escalation is recorded.
- **Feature-021-AC-07:** [performance] Given benchmark BF-021 (provider-staging-deployment) on BE-PROVIDER-001: detected provider staging clone matching production topology and first-party runbook with one immutable release, representative database, workers, health checks, and rollback rehearsal, when 1 warm-up runs and 10 measured runs execute in provider_bound state using nearest-rank p95 with a 1800000 ms hard timeout, then nearest-rank p95; each measured stage must meet the approved provider-specific budget and hard timeout; no universal provider latency is asserted; raw durations, median, p95, environment versions, and failures are retained.
- **Feature-021-AC-08:** [resilience] Given multi-node migration or process topology, when deploying, then isolation/lock support, backward compatibility, health thresholds, and rollback/forward-fix boundaries are rehearsed in a representative environment.
- **Feature-021-AC-09:** [failure_recovery] Given health, migration, or process reload failure, when a rollback threshold is crossed, then the authorized rollback executes, health is rechecked, incident evidence is opened, and no success claim remains.
- **Feature-021-AC-10:** [operations] Given deployment completes, when handoff occurs, then release digest, deployed version, migration result, process reload, health evidence, read-only smoke results, rollback readiness, and owner acceptance are linked.

## Why these authorities apply

- [`std-laravel-deployment` — Laravel deployment and process lifecycle](https://laravel.com/docs/13.x/deployment): Use Laravel optimize and health facilities where applicable, reload long-running Laravel services after release, and obtain exact build, release, rollback, and process commands from the detected hosting platform's first-party docs.
- [`std-laravel-isolated-migrations` — Multi-server migration concurrency](https://laravel.com/docs/13.x/migrations): When deployment nodes can race, run migrations with isolation only after verifying the shared cache driver supports atomic locks; pair schema changes with an approved deployment and rollback strategy.
- [`std-php-support-lifecycle` — PHP runtime support](https://www.php.net/supported-versions.php): Detect CLI, test, and hosting PHP versions. Classify each as active, security-only, or end-of-life; block end-of-life production targets and surface runtime parity differences.
- [`std-composer-platform` — PHP and extension platform requirements](https://getcomposer.org/doc/articles/composer-platform-dependencies.md): Detect PHP and ext-*/lib-* requirements and run composer check-platform-reqs against deployment reality. Never infer hosting compatibility only from local dependency resolution or a configured fake platform.
- [`std-evidence-privacy` — Privacy-safe delivery evidence](docs/delivery/research/standards-snapshot.yaml): Minimize collected data; classify, redact, control access to, retain, and delete evidence throughout delivery. Detect and cite applicable legal/client authority per project instead of treating one jurisdiction's guidance as universal.

No provider-specific adapter is implied unless detection enables it and records current first-party provider documentation, permissions, timeout, privacy, and recovery terms.

## Contract lineage

`3.0.0-draft.3`, revision 3, supersedes `3.0.0-draft.2` at `sha256:7185b9d09f3a24f569c61c83e3ede345b54a321b84805dd08e4891a5f86fe9de`. Stable feature ID retained; prior generic criteria are superseded.

## Why this design makes sense

This design makes sense because:

- **Official documentation:** Laravel deployment and process lifecycle — Laravel deployment and process lifecycle directly governs the feature behavior described above. (std-laravel-deployment)
- **User and role:** Toolkit maintainer — Release success is tied to safe deployment and tested recovery, not package publication alone.
- **Visual identity:** Project-specific visual authority — Any visible state uses the approved project design authority and complete applicable accessibility behavior.

## Official documentation

See [official-doc-refs.md](./official-doc-refs.md) for authoritative standards and source links.


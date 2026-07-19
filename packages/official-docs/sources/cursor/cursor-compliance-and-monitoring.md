---
source_url: "https://cursor.com/docs/enterprise/compliance-and-monitoring"
fetched_at: 2026-07-16T09:24:00Z
---

# Compliance and Monitoring

Compliance requires visibility into who did what, when, and why. Cursor's
Enterprise audit logs provide a record of security events and administrative
actions, including authentication, user management, API key management, team
settings, repository management, Cloud Agent environments, directory groups,
privacy settings, team rules, and team commands.

Cursor states:

> We do not log agent responses or generated code content.
>
> Instead, we recommend using hooks to log prompts and code.

Enterprise audit logs are available to administrators and may be streamed to
SIEM systems, webhook endpoints, S3, and log aggregators. Their JSON format
includes event metadata, team ID, IP address, user email, and event-specific
fields.

## Using hooks for compliance logging

Cursor distinguishes administrative audit logs from development-activity
logging. Some compliance requirements need hooks that observe submitted prompts
and generated-file edits.

Cursor warns:

> Be careful logging actual code or prompts. They may contain sensitive
> information. Log metadata (who, when, what file) rather than content when
> possible.

Hook implementation details and supported event payloads are defined in:

- `packages/official-docs/sources/cursor/cursor-hooks.md`

This snapshot preserves the factual boundary used by Delivery OS: Enterprise
audit logs do not provide complete agent-loop content, and hook-based local
logging requires explicit privacy controls.

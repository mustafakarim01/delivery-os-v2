---
source_id: cursor-subagents
source_url: "https://cursor.com/docs/subagents"
fetched_at: 2026-07-15T12:05:09.404Z
fetch_method: http
relevance: "Subagent delegation, context isolation, orchestrator pattern"
---

## Fetched public source

# Subagents

Subagents are specialized AI assistants that Cursor's agent can delegate tasks to. Each subagent operates in its own context window, handles specific types of work, and returns its result to the parent agent. Use subagents to break down complex tasks, do work in parallel, and preserve context in the main conversation.

You can use subagents in the editor, CLI, and [Cloud Agents](https://cursor.com/docs/cloud-agent.md).

### Context isolation

Each subagent has its own context window. Long research or exploration tasks don't consume space in your main conversation.

### Parallel execution

Launch multiple subagents simultaneously. Work on different parts of your codebase without waiting for sequential completion.

### Specialized expertise

Configure subagents with custom prompts, tool access, and models for domain-specific tasks.

### Reusability

Define custom subagents and use them across projects.

## Delivery OS interpretation

All phases 01–13 include `cursor_subagents_delegation`: specialists run as Cursor subagents with isolated context.

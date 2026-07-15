---
source_id: cursor-plugins-ref
source_url: "https://cursor.com/docs/reference/plugins"
fetched_at: 2026-07-15T12:05:09.232Z
fetch_method: http
relevance: ".cursor-plugin/plugin.json distribution model"
---

## Fetched public source

# Plugins reference

Reference documentation for building, structuring, and submitting Cursor plugins. Plugins package rules, skills, agents, commands, MCP servers, and hooks into distributable bundles that work in the Cursor IDE.

If you're starting from scratch, use the [plugin template repository](https://github.com/cursor/plugin-template).

## Plugin structure

A plugin is a directory with a manifest file and your plugin assets:

my-plugin/

├── .cursor-plugin/

│   └── plugin.json        # Required: plugin manifest

## Delivery OS interpretation

Phase 00 `cursor_plugin_install` uses Cursor plugin packaging via `delivery-os install-plugin`.

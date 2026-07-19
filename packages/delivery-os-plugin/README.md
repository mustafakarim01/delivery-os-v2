# Delivery OS Cursor Plugin

Official Cursor plugin bundle for Delivery OS v3.

## Install

For repository-local enforcement, install the toolkit dependency and flatten the
plugin into the project:

```bash
npm install --save-dev @delivery-os/toolkit
delivery-os install-plugin
```

Or via workspace registry:

```bash
delivery-os workspace sync app.byenshvidevareservice
```

## Contents

- `skills/` — Agent Skills with scripts, references, and assets
- `rules/` — Cursor rules (`.mdc`)
- `mcp.json` — Browser and Frame.io MCP servers
- `hooks/hooks.json` — Optional session briefing hook

The packaged `hooks/hooks.json` uses plugin-relative commands for native Cursor
plugin loading. `delivery-os install-plugin` rewrites those commands to
project-relative `.cursor/hooks/*` paths and writes a matching flattened
`.cursor-plugin/plugin.json`. Hooks observe or block only documented Cursor
events. Deterministic Delivery OS CLI contracts—not hook-inferred agent
identity—authorize canonical state mutations.

## MCP

Project install writes `.cursor/mcp.json` with the official Frame.io MCP URL. Browser and Herd use **cursor-ide-browser** and **user-herd** from Cursor Settings (not bundled npx servers). Shopify projects receive Theme Check guidance when registry `stack` is `shopify`.

## Official docs

See `packages/official-docs/` in the toolkit repo.

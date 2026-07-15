# Delivery OS Cursor Plugin

Official Cursor plugin bundle for Delivery OS v3.

## Install

From a Delivery OS project:

```bash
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

## MCP

Project install writes `.cursor/mcp.json` with the official Frame.io MCP URL. Browser and Herd use **cursor-ide-browser** and **user-herd** from Cursor Settings (not bundled npx servers). Shopify projects receive Theme Check guidance when registry `stack` is `shopify`.

## Official docs

See `packages/official-docs/` in the toolkit repo.

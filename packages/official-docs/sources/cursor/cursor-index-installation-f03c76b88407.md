---
source_id: cursor-index-installation-f03c76b88407
source_url: "https://cursor.com/docs/cli/installation.md"
fetched_at: 2026-07-19T12:45:29.994Z
fidelity: full
relevance: "Canonical Cursor documentation sitemap for timestamped toolkit cache"
title: "installation"
---
## Fetched public source

# Installation

## Installation

### macOS, Linux and Windows (WSL)

Install Cursor CLI with a single command:

```bash
curl https://cursor.com/install -fsS | bash
```

### Windows (native)

Install Cursor CLI on Windows using PowerShell:

```powershell
irm 'https://cursor.com/install?win32=true' | iex
```

### Verification

After installation, verify that Cursor CLI is working correctly:

```bash
agent --version
```

## Post-installation setup

1. **Add \~/.local/bin to your PATH:**

   For bash:

   ```bash
   echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
   source ~/.bashrc
   ```

   For zsh:

   ```bash
   echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

2. **Start using Cursor Agent:**
   ```bash
   agent
   ```

## Updates

Cursor CLI will try to auto-update by default to ensure you always have the latest version.

To manually update Cursor CLI to the latest version:

```bash
agent update
```


---

## Sitemap

[Overview of all docs pages](/llms.txt)

## Delivery OS interpretation

Canonical Cursor documentation sitemap for timestamped toolkit cache

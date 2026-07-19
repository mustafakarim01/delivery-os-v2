---
source_id: shopify-theme-check-commands
source_url: "https://shopify.dev/docs/storefronts/themes/tools/theme-check/commands"
fetched_at: 2026-07-19T12:25:19.614Z
fidelity: full
relevance: "CI integration with --fail-level"
title: "shopify-theme-check-commands"
---
## Fetched public source

---
title: Theme Check commands
description: >-
  Read the complete reference of commands that you can use with Theme Check in
  the command line.
source_url:
  html: 'https://shopify.dev/docs/storefronts/themes/tools/theme-check/commands'
  md: 'https://shopify.dev/docs/storefronts/themes/tools/theme-check/commands.md'
---

# Theme Check commands

If you run Theme Check through the command line, then you can use the [Shopify CLI](https://shopify.dev/docs/storefronts/themes/tools/cli/cli-2/commands) commands and flags described in this guide to call and run Theme Check. Learn more about [the checks that Theme Check runs](https://shopify.dev/docs/storefronts/themes/tools/theme-check/checks).

***

## Requirements

To run Theme Check commands, you need to install the [`@shopify/cli`](https://www.npmjs.com/package/@shopify/cli) and [`@shopify/theme`](https://www.npmjs.com/package/@shopify/theme) packages using Homebrew on macOS, or install the packages globally on Windows or Linux. For more information, refer to [Install Shopify CLI](https://shopify.dev/docs/api/shopify-cli).

***

## Usage

Lints theme code.

```sh
shopify theme check [flags]
```

### Flags

| Flag | Alias | Description | Environment variable |
| - | - | - | - |
| `--config <PATH>` | `-C <PATH>` | The path to your custom [Theme Check config](https://shopify.dev/docs/storefronts/themes/tools/theme-check/configuration). This config overrides `.theme-check.yml`, if it is present in the directory being analyzed. | `SHOPIFY_FLAG_CONFIG` |
| `--fail-level <LEVEL>` | | The [severity level](https://shopify.dev/docs/storefronts/themes/tools/theme-check/configuration#check-severity) that causes a run of theme check to fail (exit code 1). Options include `error`, `suggestion`, and `style`. | `SHOPIFY_FLAG_FAIL_LEVEL` |
| `--auto-correct` | `-a` | Automatically fixes correctable offenses. | `SHOPIFY_FLAG_AUTO_CORRECT` |
| `--init` | | Generates a new [Theme Check config file](https://shopify.dev/docs/storefronts/themes/tools/theme-check/configuration). | `SHOPIFY_FLAG_INIT` |
| `--output` | `-o` | Outputs the results of the check to a file. Options include `json` and `text` (default). | `SHOPIFY_FLAG_OUTPUT` |
| `--print` | | Outputs the active config to STDOUT. | `SHOPIFY_FLAG_PRINT` |
| `--list` | `-l` | Lists the active checks. | `SHOPIFY_FLAG_LIST` |
| `--environment <ENV_NAME>` | `-e <ENV_NAME>` | The [environment](https://shopify.dev/docs/storefronts/themes/tools/cli/environments) that you want to use. | `SHOPIFY_FLAG_ENVIRONMENT` |
| `--version` | `-v` | Prints the version of Theme Check being used. | `SHOPIFY_FLAG_VERSION` |
| `--path <path>` | | The path to your theme directory. | `SHOPIFY_FLAG_PATH` |
| `--verbose` | | Provides more detailed output in the logs. | `SHOPIFY_FLAG_VERBOSE` |

***

## Delivery OS interpretation

CI integration with --fail-level

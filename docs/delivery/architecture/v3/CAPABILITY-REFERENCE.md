# Delivery OS 3 Capability Reference

> Audience: review

This file is generated from the machine-readable capability catalog. It inventories implementation surfaces; it does not independently prove support.

- Catalog ID: `delivery-os-v3`
- Total surfaces: 1528
- cli: 1
- distribution: 4
- documentation: 126
- hook: 6
- integration: 32
- prompt_card: 2
- rule: 12
- schema: 46
- script: 58
- skill: 323
- source: 612
- subagent: 26
- template: 178
- test: 101
- workflow: 1

A surface is release-supported only when its linked claims pass accepted authority, code trace, automated test, and runtime acceptance checks.

## Surface register

### SURFACE-CURSOR_PLUGIN_PLUGIN_JSON

- Kind: `distribution`
- Source: `.cursor-plugin/plugin.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-CURSOR_PLUGIN_PLUGIN_JSON`

### SURFACE-CURSOR_AGENTS_DELIVERY_APPROVAL_MD

- Kind: `subagent`
- Source: `.cursor/agents/delivery-approval.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_AGENTS_DELIVERY_APPROVAL_MD`

### SURFACE-CURSOR_AGENTS_DELIVERY_DISCOVERY_MD

- Kind: `subagent`
- Source: `.cursor/agents/delivery-discovery.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_AGENTS_DELIVERY_DISCOVERY_MD`

### SURFACE-CURSOR_AGENTS_DELIVERY_FUTURE_STATE_MD

- Kind: `subagent`
- Source: `.cursor/agents/delivery-future-state.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_AGENTS_DELIVERY_FUTURE_STATE_MD`

### SURFACE-CURSOR_AGENTS_DELIVERY_HANDOFF_MD

- Kind: `subagent`
- Source: `.cursor/agents/delivery-handoff.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_AGENTS_DELIVERY_HANDOFF_MD`

### SURFACE-CURSOR_AGENTS_DELIVERY_IMPLEMENTATION_MD

- Kind: `subagent`
- Source: `.cursor/agents/delivery-implementation.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_AGENTS_DELIVERY_IMPLEMENTATION_MD`

### SURFACE-CURSOR_AGENTS_DELIVERY_INTERVIEW_MD

- Kind: `subagent`
- Source: `.cursor/agents/delivery-interview.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_AGENTS_DELIVERY_INTERVIEW_MD`

### SURFACE-CURSOR_AGENTS_DELIVERY_ORCHESTRATOR_MD

- Kind: `subagent`
- Source: `.cursor/agents/delivery-orchestrator.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_AGENTS_DELIVERY_ORCHESTRATOR_MD`

### SURFACE-CURSOR_AGENTS_DELIVERY_PROTOTYPE_MD

- Kind: `subagent`
- Source: `.cursor/agents/delivery-prototype.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_AGENTS_DELIVERY_PROTOTYPE_MD`

### SURFACE-CURSOR_AGENTS_DELIVERY_REFACTOR_QUALITY_MD

- Kind: `subagent`
- Source: `.cursor/agents/delivery-refactor-quality.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_AGENTS_DELIVERY_REFACTOR_QUALITY_MD`

### SURFACE-CURSOR_AGENTS_DELIVERY_RESEARCH_STANDARDS_MD

- Kind: `subagent`
- Source: `.cursor/agents/delivery-research-standards.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_AGENTS_DELIVERY_RESEARCH_STANDARDS_MD`

### SURFACE-CURSOR_AGENTS_DELIVERY_UI_UX_REVIEW_MD

- Kind: `subagent`
- Source: `.cursor/agents/delivery-ui-ux-review.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_AGENTS_DELIVERY_UI_UX_REVIEW_MD`

### SURFACE-CURSOR_AGENTS_DELIVERY_VERIFIER_MD

- Kind: `subagent`
- Source: `.cursor/agents/delivery-verifier.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_AGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-CURSOR_AGENTS_DELIVERY_WORKPLACE_VALIDATION_MD

- Kind: `subagent`
- Source: `.cursor/agents/delivery-workplace-validation.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_AGENTS_DELIVERY_WORKPLACE_VALIDATION_MD`

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_14T07_13_09_033Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-14T07-13-09.033Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_14T07_42_47_966Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-14T07-42-47.966Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_15T07_41_19_745Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_GITIGNORE

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-15T07-41-19.745Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__.gitignore`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_15T07_41_19_745Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-15T07-41-19.745Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_15T07_42_24_216Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_GIT_HOOKS_PRE_COMMIT

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-15T07-42-24.216Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__.git__hooks__pre-commit`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_15T07_42_24_216Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_GITHUB_WORKFLOWS_DELIVERY_OS_VALIDATE_YML

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-15T07-42-24.216Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__.github__workflows__delivery-os-validate.yml`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_15T07_42_24_216Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-15T07-42-24.216Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_15T11_57_03_439Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-15T11-57-03.439Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_15T17_57_51_883Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-15T17-57-51.883Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_15T17_57_51_884Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_GITHUB_WORKFLOWS_DELIVERY_OS_VALIDATE_YML

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-15T17-57-51.884Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__.github__workflows__delivery-os-validate.yml`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_15T18_40_06_458Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-15T18-40-06.458Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_15T20_32_03_636Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-15T20-32-03.636Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_15T20_32_03_637Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_GITHUB_WORKFLOWS_DELIVERY_OS_VALIDATE_YML

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-15T20-32-03.637Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__.github__workflows__delivery-os-validate.yml`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_15T20_58_58_811Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_GITHUB_WORKFLOWS_DELIVERY_OS_VALIDATE_YML

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-15T20-58-58.811Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__.github__workflows__delivery-os-validate.yml`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_15T20_58_58_811Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-15T20-58-58.811Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T07_12_34_440Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T07-12-34.440Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T07_13_05_577Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T07-13-05.577Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T07_16_35_169Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T07-16-35.169Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T07_49_29_059Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T07-49-29.059Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T08_29_50_761Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_GITHUB_WORKFLOWS_DELIVERY_OS_VALIDATE_YML

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T08-29-50.761Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__.github__workflows__delivery-os-validate.yml`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T08_29_50_761Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T08-29-50.761Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T08_30_18_581Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_GITHUB_WORKFLOWS_DELIVERY_OS_VALIDATE_YML

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T08-30-18.581Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__.github__workflows__delivery-os-validate.yml`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T08_30_18_581Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T08-30-18.581Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T08_30_46_414Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_GITHUB_WORKFLOWS_DELIVERY_OS_VALIDATE_YML

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T08-30-46.414Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__.github__workflows__delivery-os-validate.yml`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T08_30_46_414Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T08-30-46.414Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T08_30_46_571Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_GITHUB_WORKFLOWS_DELIVERY_OS_VALIDATE_YML

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T08-30-46.571Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__.github__workflows__delivery-os-validate.yml`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T08_30_46_571Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T08-30-46.571Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T08_30_54_041Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T08-30-54.041Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T08_30_54_042Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_GITHUB_WORKFLOWS_DELIVERY_OS_VALIDATE_YML

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T08-30-54.042Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__.github__workflows__delivery-os-validate.yml`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T08_44_00_712Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T08-44-00.712Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T08_44_00_713Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_GITHUB_WORKFLOWS_DELIVERY_OS_VALIDATE_YML

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T08-44-00.713Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__.github__workflows__delivery-os-validate.yml`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T10_12_41_963Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T10-12-41.963Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T10_16_38_566Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T10-16-38.566Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T10_16_56_210Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T10-16-56.210Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T10_17_38_209Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T10-17-38.209Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T10_19_37_311Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T10-19-37.311Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T10_56_03_238Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T10-56-03.238Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T10_56_03_358Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_GITHUB_WORKFLOWS_DELIVERY_OS_VALIDATE_YML

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T10-56-03.358Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__.github__workflows__delivery-os-validate.yml`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_16T10_56_03_358Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-16T10-56-03.358Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T12_16_54_223Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T12-16-54.223Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T12_17_11_024Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T12-17-11.024Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T12_18_56_287Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T12-18-56.287Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T12_19_15_592Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T12-19-15.592Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T12_38_44_381Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T12-38-44.381Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T12_39_10_267Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T12-39-10.267Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T12_54_52_545Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T12-54-52.545Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T13_01_37_041Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T13-01-37.041Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T13_05_09_418Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T13-05-09.418Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T13_17_37_443Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T13-17-37.443Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T13_40_26_162Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T13-40-26.162Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T13_42_54_486Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T13-42-54.486Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T13_45_11_156Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T13-45-11.156Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T13_45_23_454Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T13-45-23.454Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T13_49_20_419Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T13-49-20.419Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T14_00_33_017Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T14-00-33.017Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T14_05_34_262Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T14-05-34.262Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T14_15_12_075Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T14-15-12.075Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T14_26_44_377Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_GITHUB_WORKFLOWS_DELIVERY_OS_VALIDATE_YML

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T14-26-44.377Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__.github__workflows__delivery-os-validate.yml`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T14_26_44_377Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T14-26-44.377Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T14_36_22_619Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T14-36-22.619Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T14_36_22_620Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_GITHUB_WORKFLOWS_DELIVERY_OS_VALIDATE_YML

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T14-36-22.620Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__.github__workflows__delivery-os-validate.yml`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T14_43_25_535Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_GITHUB_WORKFLOWS_DELIVERY_OS_VALIDATE_YML

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T14-43-25.535Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__.github__workflows__delivery-os-validate.yml`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T14_43_25_535Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_SCRIPTS_DELIVERY_OS_MJS

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T14-43-25.535Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__scripts__delivery-os.mjs`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_BACKUP_2026_07_19T14_59_22_281Z_USERS_MUSTAFAKARIM_DOCUMENTS_GITHUB_CURSOR_WORKSPACE_DELIVERY_OS_V2_GIT_HOOKS_PRE_COMMIT

- Kind: `source`
- Source: `.cursor/delivery-os-backup/2026-07-19T14-59-22.281Z/__Users__mustafakarim__Documents__GitHub__cursor-workspace__delivery-os-v2__.git__hooks__pre-commit`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_DELIVERY_OS_MANIFEST_JSON

- Kind: `source`
- Source: `.cursor/delivery-os-manifest.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_DELIVERY_OS_MANIFEST_JSON`

### SURFACE-CURSOR_DELIVERY_OS_PLUGIN_MANIFEST_JSON

- Kind: `source`
- Source: `.cursor/delivery-os-plugin-manifest.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_DELIVERY_OS_PLUGIN_MANIFEST_JSON`

### SURFACE-CURSOR_HOOKS_JSON

- Kind: `source`
- Source: `.cursor/hooks.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_HOOKS_JSON`

### SURFACE-CURSOR_HOOKS_CURSOR_AUDIT_MJS

- Kind: `hook`
- Source: `.cursor/hooks/cursor-audit.mjs`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_HOOKS_CURSOR_AUDIT_MJS`

### SURFACE-CURSOR_HOOKS_SESSION_BRIEF_MJS

- Kind: `hook`
- Source: `.cursor/hooks/session-brief.mjs`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_HOOKS_SESSION_BRIEF_MJS`

### SURFACE-CURSOR_MCP_JSON

- Kind: `source`
- Source: `.cursor/mcp.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_MCP_JSON`

### SURFACE-CURSOR_PROMPT_CARDS_DELIVERY_ROUTER_PLAN_MODE_MD

- Kind: `prompt_card`
- Source: `.cursor/prompt-cards/delivery-router-plan-mode.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_PROMPT_CARDS_DELIVERY_ROUTER_PLAN_MODE_MD`

### SURFACE-CURSOR_RULES_DELIVERY_DOCS_MDC

- Kind: `rule`
- Source: `.cursor/rules/delivery-docs.mdc`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_RULES_DELIVERY_DOCS_MDC`

### SURFACE-CURSOR_RULES_DELIVERY_DOCUMENTATION_FIRST_MDC

- Kind: `rule`
- Source: `.cursor/rules/delivery-documentation-first.mdc`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_RULES_DELIVERY_DOCUMENTATION_FIRST_MDC`

### SURFACE-CURSOR_RULES_DELIVERY_EVIDENCE_FIRST_MDC

- Kind: `rule`
- Source: `.cursor/rules/delivery-evidence-first.mdc`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_RULES_DELIVERY_EVIDENCE_FIRST_MDC`

### SURFACE-CURSOR_RULES_DELIVERY_GOVERNANCE_GATE_MDC

- Kind: `rule`
- Source: `.cursor/rules/delivery-governance-gate.mdc`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_RULES_DELIVERY_GOVERNANCE_GATE_MDC`

### SURFACE-CURSOR_RULES_IMPLEMENTATION_QUALITY_MDC

- Kind: `rule`
- Source: `.cursor/rules/implementation-quality.mdc`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_RULES_IMPLEMENTATION_QUALITY_MDC`

### SURFACE-CURSOR_RULES_UI_REVIEW_MDC

- Kind: `rule`
- Source: `.cursor/rules/ui-review.mdc`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_RULES_UI_REVIEW_MDC`

### SURFACE-CURSOR_SKILLS_DELIVERY_APP_SURFACE_INVENTORY_SKILL_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-app-surface-inventory/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_APP_SURFACE_INVENTORY_SKILL_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_APP_SURFACE_INVENTORY_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-app-surface-inventory/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_APP_SURFACE_INVENTORY_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_APP_SURFACE_INVENTORY_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-app-surface-inventory/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_APP_SURFACE_INVENTORY_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_APPROVAL_SKILL_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-approval/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_APPROVAL_SKILL_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_APPROVAL_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-approval/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_APPROVAL_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_APPROVAL_EVALS_EVALS_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-approval/evals/evals.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_APPROVAL_EVALS_EVALS_JSON`

### SURFACE-CURSOR_SKILLS_DELIVERY_APPROVAL_EVALS_REPORT_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-approval/evals/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_APPROVAL_EVALS_SDK_EVALS_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-approval/evals/sdk-evals.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_APPROVAL_EVALS_SDK_EVALS_JSON`

### SURFACE-CURSOR_SKILLS_DELIVERY_APPROVAL_EVALS_SDK_PROGRESS_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-approval/evals/sdk/progress.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_APPROVAL_EVALS_SDK_REPORT_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-approval/evals/sdk/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_APPROVAL_EVALS_SDK_WITH_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-approval/evals/sdk/with_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_APPROVAL_EVALS_SDK_WITHOUT_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-approval/evals/sdk/without_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_APPROVAL_EVALS_TRIGGER_QUERIES_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-approval/evals/trigger-queries.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_APPROVAL_EVALS_TRIGGER_QUERIES_JSON`

### SURFACE-CURSOR_SKILLS_DELIVERY_APPROVAL_EVALS_TRIGGER_REPORT_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-approval/evals/trigger-report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_APPROVAL_REFERENCES_FRAMEIO_WORKFLOW_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-approval/references/frameio-workflow.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_APPROVAL_REFERENCES_FRAMEIO_WORKFLOW_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_APPROVAL_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-approval/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_APPROVAL_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_APPROVAL_SCRIPTS_FETCH_FRAMEIO_COMMENTS_MJS

- Kind: `skill`
- Source: `.cursor/skills/delivery-approval/scripts/fetch_frameio_comments.mjs`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_APPROVAL_SCRIPTS_FETCH_FRAMEIO_COMMENTS_MJS`

### SURFACE-CURSOR_SKILLS_DELIVERY_APPROVAL_SCRIPTS_PUSH_FRAMEIO_PACKAGE_MJS

- Kind: `skill`
- Source: `.cursor/skills/delivery-approval/scripts/push_frameio_package.mjs`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_APPROVAL_SCRIPTS_PUSH_FRAMEIO_PACKAGE_MJS`

### SURFACE-CURSOR_SKILLS_DELIVERY_CODE_SKILL_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-code/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_CODE_SKILL_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_CODE_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-code/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_CODE_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_CODE_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-code/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_CODE_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_CUSTOMER_FLOW_AUDITOR_SKILL_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-customer-flow-auditor/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_CUSTOMER_FLOW_AUDITOR_SKILL_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_CUSTOMER_FLOW_AUDITOR_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-customer-flow-auditor/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_CUSTOMER_FLOW_AUDITOR_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_CUSTOMER_FLOW_AUDITOR_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-customer-flow-auditor/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_CUSTOMER_FLOW_AUDITOR_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_DESIGN_CONSTITUTION_SKILL_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-design-constitution/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_DESIGN_CONSTITUTION_SKILL_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_DESIGN_CONSTITUTION_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-design-constitution/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_DESIGN_CONSTITUTION_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_DESIGN_CONSTITUTION_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-design-constitution/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_DESIGN_CONSTITUTION_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_DESIGN_CONSTITUTION_REFERENCES_PRODUCT_DESIGN_CONSTITUTION_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-design-constitution/references/product-design-constitution.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_DESIGN_CONSTITUTION_REFERENCES_PRODUCT_DESIGN_CONSTITUTION_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_DISCOVERY_SKILL_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-discovery/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_DISCOVERY_SKILL_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_DISCOVERY_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-discovery/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_DISCOVERY_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_DISCOVERY_ASSETS_STAKEHOLDER_NARRATIVE_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-discovery/assets/stakeholder-narrative-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_DISCOVERY_ASSETS_STAKEHOLDER_NARRATIVE_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_DISCOVERY_EVALS_SDK_EVALS_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-discovery/evals/sdk-evals.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_DISCOVERY_EVALS_SDK_EVALS_JSON`

### SURFACE-CURSOR_SKILLS_DELIVERY_DISCOVERY_EVALS_SDK_PROGRESS_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-discovery/evals/sdk/progress.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_DISCOVERY_EVALS_SDK_REPORT_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-discovery/evals/sdk/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_DISCOVERY_EVALS_SDK_WITH_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-discovery/evals/sdk/with_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_DISCOVERY_EVALS_SDK_WITHOUT_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-discovery/evals/sdk/without_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_DISCOVERY_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-discovery/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_DISCOVERY_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_EDUCATION_SKILL_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-education/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_EDUCATION_SKILL_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_EDUCATION_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-education/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_EDUCATION_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_EDUCATION_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-education/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_EDUCATION_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_FEATURE_ARTIFACTS_SKILL_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-feature-artifacts/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_FEATURE_ARTIFACTS_SKILL_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_FEATURE_ARTIFACTS_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-feature-artifacts/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_FEATURE_ARTIFACTS_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_FEATURE_ARTIFACTS_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-feature-artifacts/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_FEATURE_ARTIFACTS_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_FUTURE_STATE_SKILL_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-future-state/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_FUTURE_STATE_SKILL_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_FUTURE_STATE_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-future-state/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_FUTURE_STATE_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_FUTURE_STATE_ASSETS_STAKEHOLDER_NARRATIVE_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-future-state/assets/stakeholder-narrative-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_FUTURE_STATE_ASSETS_STAKEHOLDER_NARRATIVE_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_FUTURE_STATE_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-future-state/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_FUTURE_STATE_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_HANDOFF_SKILL_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-handoff/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_HANDOFF_SKILL_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_HANDOFF_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-handoff/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_HANDOFF_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_HANDOFF_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-handoff/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_HANDOFF_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_SKILL_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-implementation/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_SKILL_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-implementation/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_EVALS_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-implementation/evals/evals.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_EVALS_JSON`

### SURFACE-CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_REPORT_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-implementation/evals/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_SDK_EVALS_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-implementation/evals/sdk-evals.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_SDK_EVALS_JSON`

### SURFACE-CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_SDK_PROGRESS_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-implementation/evals/sdk/progress.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_SDK_REPORT_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-implementation/evals/sdk/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_SDK_WITH_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-implementation/evals/sdk/with_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_SDK_WITHOUT_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-implementation/evals/sdk/without_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_TRIGGER_QUERIES_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-implementation/evals/trigger-queries.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_TRIGGER_QUERIES_JSON`

### SURFACE-CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_TRIGGER_REPORT_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-implementation/evals/trigger-report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-implementation/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_SCRIPTS_RUN_THEME_CHECK_MJS

- Kind: `skill`
- Source: `.cursor/skills/delivery-implementation/scripts/run_theme_check.mjs`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_SCRIPTS_RUN_THEME_CHECK_MJS`

### SURFACE-CURSOR_SKILLS_DELIVERY_INTERVIEW_SKILL_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-interview/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_INTERVIEW_SKILL_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_INTERVIEW_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-interview/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_INTERVIEW_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_INTERVIEW_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-interview/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_INTERVIEW_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_SKILL_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-journey-artifacts/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_SKILL_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_ASSETS_JOURNEY_CLIENT_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-journey-artifacts/assets/journey-client-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_ASSETS_JOURNEY_CLIENT_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-journey-artifacts/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_EVALS_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-journey-artifacts/evals/evals.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_EVALS_JSON`

### SURFACE-CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_REPORT_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-journey-artifacts/evals/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_SDK_EVALS_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-journey-artifacts/evals/sdk-evals.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_SDK_EVALS_JSON`

### SURFACE-CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_SDK_PROGRESS_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-journey-artifacts/evals/sdk/progress.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_SDK_REPORT_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-journey-artifacts/evals/sdk/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_SDK_WITH_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-journey-artifacts/evals/sdk/with_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_SDK_WITHOUT_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-journey-artifacts/evals/sdk/without_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_TRIGGER_QUERIES_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-journey-artifacts/evals/trigger-queries.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_TRIGGER_QUERIES_JSON`

### SURFACE-CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_TRIGGER_REPORT_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-journey-artifacts/evals/trigger-report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-journey-artifacts/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_SCRIPTS_VALIDATE_PDF_SEMANTICS_MJS

- Kind: `skill`
- Source: `.cursor/skills/delivery-journey-artifacts/scripts/validate_pdf_semantics.mjs`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_SCRIPTS_VALIDATE_PDF_SEMANTICS_MJS`

### SURFACE-CURSOR_SKILLS_DELIVERY_ORCHESTRATOR_SKILL_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-orchestrator/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ORCHESTRATOR_SKILL_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_ORCHESTRATOR_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-orchestrator/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ORCHESTRATOR_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_ORCHESTRATOR_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-orchestrator/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ORCHESTRATOR_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_PROTOTYPE_SKILL_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-prototype/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_PROTOTYPE_SKILL_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_PROTOTYPE_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-prototype/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_PROTOTYPE_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_PROTOTYPE_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-prototype/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_PROTOTYPE_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_REFACTOR_QUALITY_SKILL_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-refactor-quality/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_REFACTOR_QUALITY_SKILL_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_REFACTOR_QUALITY_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-refactor-quality/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_REFACTOR_QUALITY_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_REFACTOR_QUALITY_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-refactor-quality/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_REFACTOR_QUALITY_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_RESEARCH_STANDARDS_SKILL_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-research-standards/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_RESEARCH_STANDARDS_SKILL_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_RESEARCH_STANDARDS_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-research-standards/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_RESEARCH_STANDARDS_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_RESEARCH_STANDARDS_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-research-standards/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_RESEARCH_STANDARDS_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_SKILL_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_SKILL_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_ASSETS_GOLDEN_PHASE_06_EXAMPLE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/assets/golden-phase-06-example.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_ASSETS_GOLDEN_PHASE_06_EXAMPLE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_README_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/evals/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_README_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_EVALS_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/evals/evals.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_EVALS_JSON`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_01_DISCOVERY_CURRENT_STATE_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/evals/phase-packs/01_discovery_current_state.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_01_DISCOVERY_CURRENT_STATE_JSON`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_03_FUTURE_STATE_JOURNEYS_FEATURES_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/evals/phase-packs/03_future_state_journeys_features.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_03_FUTURE_STATE_JOURNEYS_FEATURES_JSON`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_04_WORKPLACE_JOURNEY_VALIDATION_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/evals/phase-packs/04_workplace_journey_validation.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_04_WORKPLACE_JOURNEY_VALIDATION_JSON`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_06_PROTOTYPE_VISUAL_UX_REVIEW_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/evals/phase-packs/06_prototype_visual_ux_review.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_06_PROTOTYPE_VISUAL_UX_REVIEW_JSON`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_REPORT_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/evals/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_SDK_CONFIG_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/evals/sdk-config.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_SDK_CONFIG_JSON`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_SDK_PROGRESS_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/evals/sdk/progress.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_SDK_REPORT_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/evals/sdk/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_SDK_WITH_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/evals/sdk/with_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_SDK_WITH_SKILL_CASE_2_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/evals/sdk/with_skill/case-2.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_SDK_WITH_SKILL_CASE_3_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/evals/sdk/with_skill/case-3.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_SDK_WITH_SKILL_CASE_4_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/evals/sdk/with_skill/case-4.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_SDK_WITHOUT_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/evals/sdk/without_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_SDK_WITHOUT_SKILL_CASE_2_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/evals/sdk/without_skill/case-2.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_SDK_WITHOUT_SKILL_CASE_3_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/evals/sdk/without_skill/case-3.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_SDK_WITHOUT_SKILL_CASE_4_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/evals/sdk/without_skill/case-4.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_TRIGGER_QUERIES_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/evals/trigger-queries.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_TRIGGER_QUERIES_JSON`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_TRIGGER_REPORT_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/evals/trigger-report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_WITH_SKILL_OUTPUT_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/evals/with_skill/output.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_WITHOUT_SKILL_OUTPUT_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/evals/without_skill/output.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_00_PROJECT_SETUP_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/references/phase-output-contracts/00_project_setup.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_00_PROJECT_SETUP_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_01_DISCOVERY_CURRENT_STATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/references/phase-output-contracts/01_discovery_current_state.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_01_DISCOVERY_CURRENT_STATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_02_RESEARCH_AND_STANDARDS_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/references/phase-output-contracts/02_research_and_standards.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_02_RESEARCH_AND_STANDARDS_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_03_FUTURE_STATE_JOURNEYS_FEATURES_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/references/phase-output-contracts/03_future_state_journeys_features.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_03_FUTURE_STATE_JOURNEYS_FEATURES_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_04_WORKPLACE_JOURNEY_VALIDATION_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/references/phase-output-contracts/04_workplace_journey_validation.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_04_WORKPLACE_JOURNEY_VALIDATION_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_05_PROTOTYPE_PLANNING_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/references/phase-output-contracts/05_prototype_planning.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_05_PROTOTYPE_PLANNING_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_06_PROTOTYPE_BUILD_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/references/phase-output-contracts/06_prototype_build.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_06_PROTOTYPE_BUILD_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_07_PROTOTYPE_VISUAL_UX_REVIEW_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/references/phase-output-contracts/07_prototype_visual_ux_review.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_07_PROTOTYPE_VISUAL_UX_REVIEW_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_08_PROTOTYPE_APPROVAL_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/references/phase-output-contracts/08_prototype_approval.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_08_PROTOTYPE_APPROVAL_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_09_IMPLEMENTATION_PLANNING_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/references/phase-output-contracts/09_implementation_planning.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_09_IMPLEMENTATION_PLANNING_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_10_IMPLEMENTATION_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/references/phase-output-contracts/10_implementation.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_10_IMPLEMENTATION_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_11_REFACTOR_AND_CODE_QUALITY_REVIEW_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/references/phase-output-contracts/11_refactor_and_code_quality_review.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_11_REFACTOR_AND_CODE_QUALITY_REVIEW_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_12_PRODUCTION_VISUAL_UX_REVIEW_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/references/phase-output-contracts/12_production_visual_ux_review.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_12_PRODUCTION_VISUAL_UX_REVIEW_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_13_CLIENT_HANDOFF_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/references/phase-output-contracts/13_client_handoff.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_13_CLIENT_HANDOFF_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_SCRIPTS_RUN_BRIEF_MJS

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/scripts/run_brief.mjs`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_SCRIPTS_RUN_BRIEF_MJS`

### SURFACE-CURSOR_SKILLS_DELIVERY_ROUTER_SCRIPTS_RUN_BRIEF_ALL_MJS

- Kind: `skill`
- Source: `.cursor/skills/delivery-router/scripts/run_brief_all.mjs`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_ROUTER_SCRIPTS_RUN_BRIEF_ALL_MJS`

### SURFACE-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_SKILL_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-ui-ux-review/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_SKILL_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-ui-ux-review/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_EVALS_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-ui-ux-review/evals/evals.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_EVALS_JSON`

### SURFACE-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_REPORT_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-ui-ux-review/evals/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_SDK_EVALS_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-ui-ux-review/evals/sdk-evals.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_SDK_EVALS_JSON`

### SURFACE-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_SDK_PROGRESS_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-ui-ux-review/evals/sdk/progress.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_SDK_REPORT_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-ui-ux-review/evals/sdk/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_SDK_WITH_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-ui-ux-review/evals/sdk/with_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_SDK_WITHOUT_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-ui-ux-review/evals/sdk/without_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_TRIGGER_QUERIES_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-ui-ux-review/evals/trigger-queries.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_TRIGGER_QUERIES_JSON`

### SURFACE-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_TRIGGER_REPORT_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-ui-ux-review/evals/trigger-report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-ui-ux-review/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_REFERENCES_WCAG_AA_CHECKLIST_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-ui-ux-review/references/wcag-aa-checklist.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_REFERENCES_WCAG_AA_CHECKLIST_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_SCRIPTS_CAPTURE_BROWSER_EVIDENCE_SH

- Kind: `skill`
- Source: `.cursor/skills/delivery-ui-ux-review/scripts/capture_browser_evidence.sh`
- Disposition: `rewrite`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_SCRIPTS_CAPTURE_BROWSER_EVIDENCE_SH`

### SURFACE-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_SCRIPTS_VALIDATE_WCAG_AA_MJS

- Kind: `skill`
- Source: `.cursor/skills/delivery-ui-ux-review/scripts/validate_wcag_aa.mjs`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_SCRIPTS_VALIDATE_WCAG_AA_MJS`

### SURFACE-CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_SKILL_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-viability-audit/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_SKILL_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-viability-audit/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_ASSETS_PASTE_PROMPT_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-viability-audit/assets/paste-prompt.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_ASSETS_PASTE_PROMPT_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_EVALS_EVALS_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-viability-audit/evals/evals.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_EVALS_EVALS_JSON`

### SURFACE-CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_EVALS_REPORT_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-viability-audit/evals/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: none; support claim remains unverified

### SURFACE-CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_EVALS_TRIGGER_QUERIES_JSON

- Kind: `skill`
- Source: `.cursor/skills/delivery-viability-audit/evals/trigger-queries.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_EVALS_TRIGGER_QUERIES_JSON`

### SURFACE-CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_REFERENCES_AUDIT_DIMENSIONS_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-viability-audit/references/audit-dimensions.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_REFERENCES_AUDIT_DIMENSIONS_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-viability-audit/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_REFERENCES_REMEDIATION_INTERVIEW_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-viability-audit/references/remediation-interview.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_REFERENCES_REMEDIATION_INTERVIEW_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_WORKPLACE_VALIDATION_SKILL_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-workplace-validation/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_WORKPLACE_VALIDATION_SKILL_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_WORKPLACE_VALIDATION_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-workplace-validation/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_WORKPLACE_VALIDATION_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-CURSOR_SKILLS_DELIVERY_WORKPLACE_VALIDATION_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `.cursor/skills/delivery-workplace-validation/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/`
- Claims: `CLAIM-CURSOR_SKILLS_DELIVERY_WORKPLACE_VALIDATION_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-DELIVERY_OS_MIGRATIONS_V3_EVIDENCE_RESET_BACKUPS_CURSOR_PLUGIN_PLUGIN_JSON

- Kind: `distribution`
- Source: `.delivery-os/migrations/v3-evidence-reset/backups/.cursor-plugin/plugin.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-DELIVERY_OS_MIGRATIONS_V3_EVIDENCE_RESET_BACKUPS_CURSOR_HOOKS_JSON

- Kind: `source`
- Source: `.delivery-os/migrations/v3-evidence-reset/backups/.cursor/hooks.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-DELIVERY_OS_MIGRATIONS_V3_EVIDENCE_RESET_BACKUPS_DELIVERY_CONFIG_YAML

- Kind: `source`
- Source: `.delivery-os/migrations/v3-evidence-reset/backups/delivery.config.yaml`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-DELIVERY_OS_MIGRATIONS_V3_EVIDENCE_RESET_BACKUPS_DOCS_DELIVERY_PROGRESS_YAML

- Kind: `source`
- Source: `.delivery-os/migrations/v3-evidence-reset/backups/docs/delivery/progress.yaml`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-DELIVERY_OS_MIGRATIONS_V3_EVIDENCE_RESET_BACKUPS_PACKAGE_JSON

- Kind: `source`
- Source: `.delivery-os/migrations/v3-evidence-reset/backups/package.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-DELIVERY_OS_MIGRATIONS_V3_EVIDENCE_RESET_BACKUPS_PACKAGES_DELIVERY_OS_PLUGIN_CURSOR_PLUGIN_PLUGIN_JSON

- Kind: `distribution`
- Source: `.delivery-os/migrations/v3-evidence-reset/backups/packages/delivery-os-plugin/.cursor-plugin/plugin.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-DELIVERY_OS_MIGRATIONS_V3_EVIDENCE_RESET_BACKUPS_PACKAGES_DELIVERY_OS_PLUGIN_HOOKS_HOOKS_JSON

- Kind: `hook`
- Source: `.delivery-os/migrations/v3-evidence-reset/backups/packages/delivery-os-plugin/hooks/hooks.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-DELIVERY_OS_MIGRATIONS_V3_EVIDENCE_RESET_JOURNAL_JSONL

- Kind: `source`
- Source: `.delivery-os/migrations/v3-evidence-reset/journal.jsonl`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-GITHUB_WORKFLOWS_DELIVERY_OS_VALIDATE_YML

- Kind: `workflow`
- Source: `.github/workflows/delivery-os-validate.yml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-GITHUB_WORKFLOWS_DELIVERY_OS_VALIDATE_YML`

### SURFACE-GITIGNORE

- Kind: `source`
- Source: `.gitignore`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-GITIGNORE`

### SURFACE-NPMIGNORE

- Kind: `source`
- Source: `.npmignore`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-NPMIGNORE`

### SURFACE-CHANGELOG_MD

- Kind: `source`
- Source: `CHANGELOG.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-CHANGELOG_MD`

### SURFACE-LICENSE

- Kind: `source`
- Source: `LICENSE`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-LICENSE`

### SURFACE-MIGRATION_MD

- Kind: `source`
- Source: `MIGRATION.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-MIGRATION_MD`

### SURFACE-README_MD

- Kind: `source`
- Source: `README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-README_MD`

### SURFACE-SETUP_GUIDE_MD

- Kind: `source`
- Source: `SETUP_GUIDE.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SETUP_GUIDE_MD`

### SURFACE-DELIVERY_CONFIG_YAML

- Kind: `source`
- Source: `delivery.config.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-DELIVERY_CONFIG_YAML`

### SURFACE-DOCS_DELIVERY_ARCHITECTURE_V3_CAPABILITY_REFERENCE_MD

- Kind: `documentation`
- Source: `docs/delivery/architecture/v3/CAPABILITY-REFERENCE.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PROOF_REGISTRY_GENERATION`

### SURFACE-DOCS_DELIVERY_ARCHITECTURE_V3_MIGRATION_RUNBOOK_MD

- Kind: `documentation`
- Source: `docs/delivery/architecture/v3/MIGRATION-RUNBOOK.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-DOCS_DELIVERY_ARCHITECTURE_V3_MIGRATION_RUNBOOK_MD`

### SURFACE-DOCS_DELIVERY_ARCHITECTURE_V3_PROOF_CONTRACT_MD

- Kind: `documentation`
- Source: `docs/delivery/architecture/v3/PROOF-CONTRACT.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-DOCS_DELIVERY_ARCHITECTURE_V3_PROOF_CONTRACT_MD`

### SURFACE-DOCS_DELIVERY_ARCHITECTURE_V3_README_MD

- Kind: `documentation`
- Source: `docs/delivery/architecture/v3/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-DOCS_DELIVERY_ARCHITECTURE_V3_README_MD`

### SURFACE-DOCS_DELIVERY_ARCHITECTURE_V3_AUTHORITY_COLLISION_QUARANTINE_JSON

- Kind: `documentation`
- Source: `docs/delivery/architecture/v3/authority-collision-quarantine.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-DOCS_DELIVERY_ARCHITECTURE_V3_AUTHORITY_COLLISION_QUARANTINE_JSON`

### SURFACE-DOCS_DELIVERY_ARCHITECTURE_V3_AUTHORITY_SOURCES_JSON

- Kind: `documentation`
- Source: `docs/delivery/architecture/v3/authority-sources.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PROOF_REGISTRY_GENERATION`

### SURFACE-DOCS_DELIVERY_ARCHITECTURE_V3_CAPABILITY_CATALOG_YAML

- Kind: `documentation`
- Source: `docs/delivery/architecture/v3/capability-catalog.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PROOF_REGISTRY_GENERATION`

### SURFACE-DOCS_DELIVERY_ARCHITECTURE_V3_NATIVE_ARCHITECTURE_AUTHORITY_REFS_YAML

- Kind: `documentation`
- Source: `docs/delivery/architecture/v3/native-architecture-authority-refs.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-DOCS_DELIVERY_ARCHITECTURE_V3_NATIVE_ARCHITECTURE_AUTHORITY_REFS_YAML`

### SURFACE-DOCS_DELIVERY_ARCHITECTURE_V3_PROOF_REGISTRY_JSON

- Kind: `documentation`
- Source: `docs/delivery/architecture/v3/proof-registry.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PROOF_REGISTRY_GENERATION`

### SURFACE-DOCS_DELIVERY_ARCHITECTURE_V3_RUNTIME_ACCEPTANCE_EVIDENCE_YAML

- Kind: `documentation`
- Source: `docs/delivery/architecture/v3/runtime-acceptance-evidence.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-DOCS_DELIVERY_ARCHITECTURE_V3_RUNTIME_ACCEPTANCE_EVIDENCE_YAML`

### SURFACE-DOCS_DELIVERY_ARCHITECTURE_V3_RUNTIME_ACCEPTANCE_MATRIX_YAML

- Kind: `documentation`
- Source: `docs/delivery/architecture/v3/runtime-acceptance-matrix.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-DOCS_DELIVERY_ARCHITECTURE_V3_RUNTIME_ACCEPTANCE_MATRIX_YAML`

### SURFACE-DOCS_DELIVERY_DOCUMENTATION_FIRST_POLICY_MD

- Kind: `documentation`
- Source: `docs/delivery/documentation-first-policy.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-DOCS_DELIVERY_DOCUMENTATION_FIRST_POLICY_MD`

### SURFACE-PACKAGE_LOCK_JSON

- Kind: `source`
- Source: `package-lock.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGE_LOCK_JSON`

### SURFACE-PACKAGE_JSON

- Kind: `source`
- Source: `package.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGE_JSON`

### SURFACE-PACKAGES_ACP_INTERVIEW_HARNESS_README_MD

- Kind: `source`
- Source: `packages/acp-interview-harness/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_ACP_INTERVIEW_HARNESS_README_MD`

### SURFACE-PACKAGES_ACP_INTERVIEW_HARNESS_BIN_ACP_INTERVIEW_MJS

- Kind: `source`
- Source: `packages/acp-interview-harness/bin/acp-interview.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_ACP_INTERVIEW_HARNESS_BIN_ACP_INTERVIEW_MJS`

### SURFACE-PACKAGES_ADAPTERS_APPROVAL_FILES_README_MD

- Kind: `integration`
- Source: `packages/adapters/approval-files/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_ADAPTERS_APPROVAL_FILES_README_MD`

### SURFACE-PACKAGES_ADAPTERS_BROWSER_EVIDENCE_README_MD

- Kind: `integration`
- Source: `packages/adapters/browser-evidence/README.md`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_ADAPTERS_BROWSER_EVIDENCE_README_MD`

### SURFACE-PACKAGES_ADAPTERS_EXTERNAL_FEEDBACK_README_MD

- Kind: `integration`
- Source: `packages/adapters/external-feedback/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_ADAPTERS_EXTERNAL_FEEDBACK_README_MD`

### SURFACE-PACKAGES_ADAPTERS_FRAMEIO_README_MD

- Kind: `integration`
- Source: `packages/adapters/frameio/README.md`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_ADAPTERS_FRAMEIO_README_MD`

### SURFACE-PACKAGES_ADAPTERS_GITHUB_README_MD

- Kind: `integration`
- Source: `packages/adapters/github/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_ADAPTERS_GITHUB_README_MD`

### SURFACE-PACKAGES_CURSOR_RULES_DELIVERY_DOCS_MDC

- Kind: `source`
- Source: `packages/cursor-rules/delivery-docs.mdc`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_CURSOR_RULES_DELIVERY_DOCS_MDC`

### SURFACE-PACKAGES_CURSOR_RULES_DELIVERY_DOCUMENTATION_FIRST_MDC

- Kind: `source`
- Source: `packages/cursor-rules/delivery-documentation-first.mdc`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_CURSOR_RULES_DELIVERY_DOCUMENTATION_FIRST_MDC`

### SURFACE-PACKAGES_CURSOR_RULES_DELIVERY_EVIDENCE_FIRST_MDC

- Kind: `source`
- Source: `packages/cursor-rules/delivery-evidence-first.mdc`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_CURSOR_RULES_DELIVERY_EVIDENCE_FIRST_MDC`

### SURFACE-PACKAGES_CURSOR_RULES_DELIVERY_GOVERNANCE_GATE_MDC

- Kind: `source`
- Source: `packages/cursor-rules/delivery-governance-gate.mdc`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_CURSOR_RULES_DELIVERY_GOVERNANCE_GATE_MDC`

### SURFACE-PACKAGES_CURSOR_RULES_IMPLEMENTATION_QUALITY_MDC

- Kind: `source`
- Source: `packages/cursor-rules/implementation-quality.mdc`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_CURSOR_RULES_IMPLEMENTATION_QUALITY_MDC`

### SURFACE-PACKAGES_CURSOR_RULES_UI_REVIEW_MDC

- Kind: `source`
- Source: `packages/cursor-rules/ui-review.mdc`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_CURSOR_RULES_UI_REVIEW_MDC`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_APP_SURFACE_INVENTORY_SKILL_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-app-surface-inventory/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_APP_SURFACE_INVENTORY_SKILL_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_APP_SURFACE_INVENTORY_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-app-surface-inventory/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_APP_SURFACE_INVENTORY_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_APP_SURFACE_INVENTORY_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-app-surface-inventory/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_APP_SURFACE_INVENTORY_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_APPROVAL_SKILL_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-approval/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_APPROVAL_SKILL_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_APPROVAL_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-approval/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_APPROVAL_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_APPROVAL_EVALS_EVALS_JSON

- Kind: `source`
- Source: `packages/cursor-skills/delivery-approval/evals/evals.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_APPROVAL_EVALS_EVALS_JSON`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_APPROVAL_EVALS_SDK_EVALS_JSON

- Kind: `source`
- Source: `packages/cursor-skills/delivery-approval/evals/sdk-evals.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_APPROVAL_EVALS_SDK_EVALS_JSON`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_APPROVAL_EVALS_TRIGGER_QUERIES_JSON

- Kind: `source`
- Source: `packages/cursor-skills/delivery-approval/evals/trigger-queries.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_APPROVAL_EVALS_TRIGGER_QUERIES_JSON`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_APPROVAL_REFERENCES_FRAMEIO_WORKFLOW_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-approval/references/frameio-workflow.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_APPROVAL_REFERENCES_FRAMEIO_WORKFLOW_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_APPROVAL_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-approval/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_APPROVAL_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_APPROVAL_SCRIPTS_FETCH_FRAMEIO_COMMENTS_MJS

- Kind: `source`
- Source: `packages/cursor-skills/delivery-approval/scripts/fetch_frameio_comments.mjs`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_APPROVAL_SCRIPTS_FETCH_FRAMEIO_COMMENTS_MJS`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_APPROVAL_SCRIPTS_PUSH_FRAMEIO_PACKAGE_MJS

- Kind: `source`
- Source: `packages/cursor-skills/delivery-approval/scripts/push_frameio_package.mjs`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_APPROVAL_SCRIPTS_PUSH_FRAMEIO_PACKAGE_MJS`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_CODE_SKILL_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-code/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_CODE_SKILL_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_CODE_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-code/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_CODE_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_CODE_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-code/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_CODE_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_CUSTOMER_FLOW_AUDITOR_SKILL_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-customer-flow-auditor/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_CUSTOMER_FLOW_AUDITOR_SKILL_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_CUSTOMER_FLOW_AUDITOR_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-customer-flow-auditor/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_CUSTOMER_FLOW_AUDITOR_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_CUSTOMER_FLOW_AUDITOR_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-customer-flow-auditor/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_CUSTOMER_FLOW_AUDITOR_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_DESIGN_CONSTITUTION_SKILL_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-design-constitution/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_DESIGN_CONSTITUTION_SKILL_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_DESIGN_CONSTITUTION_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-design-constitution/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_DESIGN_CONSTITUTION_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_DESIGN_CONSTITUTION_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-design-constitution/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_DESIGN_CONSTITUTION_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_DESIGN_CONSTITUTION_REFERENCES_PRODUCT_DESIGN_CONSTITUTION_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-design-constitution/references/product-design-constitution.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_DESIGN_CONSTITUTION_REFERENCES_PRODUCT_DESIGN_CONSTITUTION_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_DISCOVERY_SKILL_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-discovery/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_DISCOVERY_SKILL_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_DISCOVERY_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-discovery/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_DISCOVERY_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_DISCOVERY_ASSETS_STAKEHOLDER_NARRATIVE_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-discovery/assets/stakeholder-narrative-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_DISCOVERY_ASSETS_STAKEHOLDER_NARRATIVE_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_DISCOVERY_EVALS_SDK_EVALS_JSON

- Kind: `source`
- Source: `packages/cursor-skills/delivery-discovery/evals/sdk-evals.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_DISCOVERY_EVALS_SDK_EVALS_JSON`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_DISCOVERY_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-discovery/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_DISCOVERY_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_EDUCATION_SKILL_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-education/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_EDUCATION_SKILL_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_EDUCATION_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-education/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_EDUCATION_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_EDUCATION_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-education/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_EDUCATION_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_FEATURE_ARTIFACTS_SKILL_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-feature-artifacts/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_FEATURE_ARTIFACTS_SKILL_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_FEATURE_ARTIFACTS_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-feature-artifacts/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_FEATURE_ARTIFACTS_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_FEATURE_ARTIFACTS_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-feature-artifacts/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_FEATURE_ARTIFACTS_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_FUTURE_STATE_SKILL_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-future-state/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_FUTURE_STATE_SKILL_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_FUTURE_STATE_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-future-state/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_FUTURE_STATE_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_FUTURE_STATE_ASSETS_STAKEHOLDER_NARRATIVE_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-future-state/assets/stakeholder-narrative-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_FUTURE_STATE_ASSETS_STAKEHOLDER_NARRATIVE_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_FUTURE_STATE_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-future-state/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_FUTURE_STATE_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_HANDOFF_SKILL_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-handoff/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_HANDOFF_SKILL_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_HANDOFF_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-handoff/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_HANDOFF_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_HANDOFF_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-handoff/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_HANDOFF_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_SKILL_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-implementation/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_SKILL_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-implementation/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_EVALS_JSON

- Kind: `source`
- Source: `packages/cursor-skills/delivery-implementation/evals/evals.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_EVALS_JSON`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_SDK_EVALS_JSON

- Kind: `source`
- Source: `packages/cursor-skills/delivery-implementation/evals/sdk-evals.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_SDK_EVALS_JSON`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_TRIGGER_QUERIES_JSON

- Kind: `source`
- Source: `packages/cursor-skills/delivery-implementation/evals/trigger-queries.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_TRIGGER_QUERIES_JSON`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-implementation/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_SCRIPTS_RUN_THEME_CHECK_MJS

- Kind: `source`
- Source: `packages/cursor-skills/delivery-implementation/scripts/run_theme_check.mjs`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_IMPLEMENTATION_SCRIPTS_RUN_THEME_CHECK_MJS`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_INTERVIEW_SKILL_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-interview/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_INTERVIEW_SKILL_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_INTERVIEW_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-interview/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_INTERVIEW_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_INTERVIEW_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-interview/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_INTERVIEW_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_SKILL_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-journey-artifacts/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_SKILL_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_ASSETS_JOURNEY_CLIENT_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-journey-artifacts/assets/journey-client-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_ASSETS_JOURNEY_CLIENT_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-journey-artifacts/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_EVALS_JSON

- Kind: `source`
- Source: `packages/cursor-skills/delivery-journey-artifacts/evals/evals.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_EVALS_JSON`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_SDK_EVALS_JSON

- Kind: `source`
- Source: `packages/cursor-skills/delivery-journey-artifacts/evals/sdk-evals.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_SDK_EVALS_JSON`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_TRIGGER_QUERIES_JSON

- Kind: `source`
- Source: `packages/cursor-skills/delivery-journey-artifacts/evals/trigger-queries.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_TRIGGER_QUERIES_JSON`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-journey-artifacts/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_SCRIPTS_VALIDATE_PDF_SEMANTICS_MJS

- Kind: `source`
- Source: `packages/cursor-skills/delivery-journey-artifacts/scripts/validate_pdf_semantics.mjs`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_SCRIPTS_VALIDATE_PDF_SEMANTICS_MJS`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ORCHESTRATOR_SKILL_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-orchestrator/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ORCHESTRATOR_SKILL_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ORCHESTRATOR_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-orchestrator/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ORCHESTRATOR_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ORCHESTRATOR_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-orchestrator/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ORCHESTRATOR_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_PROTOTYPE_SKILL_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-prototype/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_PROTOTYPE_SKILL_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_PROTOTYPE_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-prototype/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_PROTOTYPE_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_PROTOTYPE_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-prototype/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_PROTOTYPE_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_REFACTOR_QUALITY_SKILL_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-refactor-quality/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_REFACTOR_QUALITY_SKILL_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_REFACTOR_QUALITY_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-refactor-quality/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_REFACTOR_QUALITY_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_REFACTOR_QUALITY_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-refactor-quality/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_REFACTOR_QUALITY_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_RESEARCH_STANDARDS_SKILL_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-research-standards/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_RESEARCH_STANDARDS_SKILL_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_RESEARCH_STANDARDS_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-research-standards/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_RESEARCH_STANDARDS_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_RESEARCH_STANDARDS_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-research-standards/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_RESEARCH_STANDARDS_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_SKILL_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_SKILL_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_ASSETS_GOLDEN_PHASE_06_EXAMPLE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/assets/golden-phase-06-example.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_ASSETS_GOLDEN_PHASE_06_EXAMPLE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_README_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/evals/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_README_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_EVALS_JSON

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/evals/evals.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_EVALS_JSON`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_01_DISCOVERY_CURRENT_STATE_JSON

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/evals/phase-packs/01_discovery_current_state.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_01_DISCOVERY_CURRENT_STATE_JSON`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_03_FUTURE_STATE_JOURNEYS_FEATURES_JSON

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/evals/phase-packs/03_future_state_journeys_features.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_03_FUTURE_STATE_JOURNEYS_FEATURES_JSON`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_04_WORKPLACE_JOURNEY_VALIDATION_JSON

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/evals/phase-packs/04_workplace_journey_validation.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_04_WORKPLACE_JOURNEY_VALIDATION_JSON`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_06_PROTOTYPE_VISUAL_UX_REVIEW_JSON

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/evals/phase-packs/06_prototype_visual_ux_review.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_06_PROTOTYPE_VISUAL_UX_REVIEW_JSON`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_SDK_CONFIG_JSON

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/evals/sdk-config.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_SDK_CONFIG_JSON`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_TRIGGER_QUERIES_JSON

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/evals/trigger-queries.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_EVALS_TRIGGER_QUERIES_JSON`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_00_PROJECT_SETUP_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/references/phase-output-contracts/00_project_setup.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_00_PROJECT_SETUP_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_01_DISCOVERY_CURRENT_STATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/references/phase-output-contracts/01_discovery_current_state.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_01_DISCOVERY_CURRENT_STATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_02_RESEARCH_AND_STANDARDS_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/references/phase-output-contracts/02_research_and_standards.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_02_RESEARCH_AND_STANDARDS_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_03_FUTURE_STATE_JOURNEYS_FEATURES_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/references/phase-output-contracts/03_future_state_journeys_features.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_03_FUTURE_STATE_JOURNEYS_FEATURES_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_04_WORKPLACE_JOURNEY_VALIDATION_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/references/phase-output-contracts/04_workplace_journey_validation.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_04_WORKPLACE_JOURNEY_VALIDATION_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_05_PROTOTYPE_PLANNING_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/references/phase-output-contracts/05_prototype_planning.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_05_PROTOTYPE_PLANNING_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_06_PROTOTYPE_BUILD_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/references/phase-output-contracts/06_prototype_build.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_06_PROTOTYPE_BUILD_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_07_PROTOTYPE_VISUAL_UX_REVIEW_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/references/phase-output-contracts/07_prototype_visual_ux_review.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_07_PROTOTYPE_VISUAL_UX_REVIEW_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_08_PROTOTYPE_APPROVAL_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/references/phase-output-contracts/08_prototype_approval.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_08_PROTOTYPE_APPROVAL_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_09_IMPLEMENTATION_PLANNING_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/references/phase-output-contracts/09_implementation_planning.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_09_IMPLEMENTATION_PLANNING_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_10_IMPLEMENTATION_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/references/phase-output-contracts/10_implementation.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_10_IMPLEMENTATION_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_11_REFACTOR_AND_CODE_QUALITY_REVIEW_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/references/phase-output-contracts/11_refactor_and_code_quality_review.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_11_REFACTOR_AND_CODE_QUALITY_REVIEW_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_12_PRODUCTION_VISUAL_UX_REVIEW_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/references/phase-output-contracts/12_production_visual_ux_review.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_12_PRODUCTION_VISUAL_UX_REVIEW_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_13_CLIENT_HANDOFF_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/references/phase-output-contracts/13_client_handoff.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_13_CLIENT_HANDOFF_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_SCRIPTS_RUN_BRIEF_MJS

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/scripts/run_brief.mjs`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_SCRIPTS_RUN_BRIEF_MJS`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_SCRIPTS_RUN_BRIEF_ALL_MJS

- Kind: `source`
- Source: `packages/cursor-skills/delivery-router/scripts/run_brief_all.mjs`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_ROUTER_SCRIPTS_RUN_BRIEF_ALL_MJS`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_SKILL_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-ui-ux-review/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_SKILL_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-ui-ux-review/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_EVALS_JSON

- Kind: `source`
- Source: `packages/cursor-skills/delivery-ui-ux-review/evals/evals.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_EVALS_JSON`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_SDK_EVALS_JSON

- Kind: `source`
- Source: `packages/cursor-skills/delivery-ui-ux-review/evals/sdk-evals.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_SDK_EVALS_JSON`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_TRIGGER_QUERIES_JSON

- Kind: `source`
- Source: `packages/cursor-skills/delivery-ui-ux-review/evals/trigger-queries.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_TRIGGER_QUERIES_JSON`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-ui-ux-review/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_REFERENCES_WCAG_AA_CHECKLIST_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-ui-ux-review/references/wcag-aa-checklist.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_REFERENCES_WCAG_AA_CHECKLIST_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_SCRIPTS_CAPTURE_BROWSER_EVIDENCE_SH

- Kind: `source`
- Source: `packages/cursor-skills/delivery-ui-ux-review/scripts/capture_browser_evidence.sh`
- Disposition: `rewrite`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_SCRIPTS_CAPTURE_BROWSER_EVIDENCE_SH`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_SCRIPTS_VALIDATE_WCAG_AA_MJS

- Kind: `source`
- Source: `packages/cursor-skills/delivery-ui-ux-review/scripts/validate_wcag_aa.mjs`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_UI_UX_REVIEW_SCRIPTS_VALIDATE_WCAG_AA_MJS`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_SKILL_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-viability-audit/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_SKILL_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-viability-audit/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_ASSETS_PASTE_PROMPT_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-viability-audit/assets/paste-prompt.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_ASSETS_PASTE_PROMPT_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_EVALS_EVALS_JSON

- Kind: `source`
- Source: `packages/cursor-skills/delivery-viability-audit/evals/evals.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_EVALS_EVALS_JSON`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_EVALS_TRIGGER_QUERIES_JSON

- Kind: `source`
- Source: `packages/cursor-skills/delivery-viability-audit/evals/trigger-queries.json`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_EVALS_TRIGGER_QUERIES_JSON`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_REFERENCES_AUDIT_DIMENSIONS_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-viability-audit/references/audit-dimensions.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_REFERENCES_AUDIT_DIMENSIONS_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-viability-audit/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_REFERENCES_REMEDIATION_INTERVIEW_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-viability-audit/references/remediation-interview.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_VIABILITY_AUDIT_REFERENCES_REMEDIATION_INTERVIEW_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_WORKPLACE_VALIDATION_SKILL_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-workplace-validation/SKILL.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_WORKPLACE_VALIDATION_SKILL_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_WORKPLACE_VALIDATION_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-workplace-validation/assets/output-template.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_WORKPLACE_VALIDATION_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_CURSOR_SKILLS_DELIVERY_WORKPLACE_VALIDATION_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `source`
- Source: `packages/cursor-skills/delivery-workplace-validation/references/official-doc-index.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/delivery-os-plugin/skills/`
- Claims: `CLAIM-PACKAGES_CURSOR_SKILLS_DELIVERY_WORKPLACE_VALIDATION_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_CURSOR_PLUGIN_PLUGIN_JSON

- Kind: `distribution`
- Source: `packages/delivery-os-plugin/.cursor-plugin/plugin.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_CURSOR_PLUGIN_PLUGIN_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_README_MD

- Kind: `source`
- Source: `packages/delivery-os-plugin/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_README_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_APPROVAL_MD

- Kind: `subagent`
- Source: `packages/delivery-os-plugin/agents/delivery-approval.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_APPROVAL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_DISCOVERY_MD

- Kind: `subagent`
- Source: `packages/delivery-os-plugin/agents/delivery-discovery.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_DISCOVERY_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_FUTURE_STATE_MD

- Kind: `subagent`
- Source: `packages/delivery-os-plugin/agents/delivery-future-state.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_FUTURE_STATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_HANDOFF_MD

- Kind: `subagent`
- Source: `packages/delivery-os-plugin/agents/delivery-handoff.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_HANDOFF_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_IMPLEMENTATION_MD

- Kind: `subagent`
- Source: `packages/delivery-os-plugin/agents/delivery-implementation.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_IMPLEMENTATION_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_INTERVIEW_MD

- Kind: `subagent`
- Source: `packages/delivery-os-plugin/agents/delivery-interview.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_INTERVIEW_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_ORCHESTRATOR_MD

- Kind: `subagent`
- Source: `packages/delivery-os-plugin/agents/delivery-orchestrator.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_ORCHESTRATOR_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_PROTOTYPE_MD

- Kind: `subagent`
- Source: `packages/delivery-os-plugin/agents/delivery-prototype.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_PROTOTYPE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_REFACTOR_QUALITY_MD

- Kind: `subagent`
- Source: `packages/delivery-os-plugin/agents/delivery-refactor-quality.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_REFACTOR_QUALITY_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_RESEARCH_STANDARDS_MD

- Kind: `subagent`
- Source: `packages/delivery-os-plugin/agents/delivery-research-standards.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_RESEARCH_STANDARDS_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_UI_UX_REVIEW_MD

- Kind: `subagent`
- Source: `packages/delivery-os-plugin/agents/delivery-ui-ux-review.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_UI_UX_REVIEW_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_VERIFIER_MD

- Kind: `subagent`
- Source: `packages/delivery-os-plugin/agents/delivery-verifier.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_WORKPLACE_VALIDATION_MD

- Kind: `subagent`
- Source: `packages/delivery-os-plugin/agents/delivery-workplace-validation.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_AGENTS_DELIVERY_WORKPLACE_VALIDATION_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_HOOKS_CURSOR_AUDIT_MJS

- Kind: `hook`
- Source: `packages/delivery-os-plugin/hooks/cursor-audit.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_HOOKS_CURSOR_AUDIT_MJS`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_HOOKS_HOOKS_JSON

- Kind: `hook`
- Source: `packages/delivery-os-plugin/hooks/hooks.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_HOOKS_HOOKS_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_HOOKS_SESSION_BRIEF_MJS

- Kind: `hook`
- Source: `packages/delivery-os-plugin/hooks/session-brief.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_HOOKS_SESSION_BRIEF_MJS`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_MCP_JSON

- Kind: `source`
- Source: `packages/delivery-os-plugin/mcp.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_MCP_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_RULES_DELIVERY_DOCS_MDC

- Kind: `rule`
- Source: `packages/delivery-os-plugin/rules/delivery-docs.mdc`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_RULES_DELIVERY_DOCS_MDC`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_RULES_DELIVERY_DOCUMENTATION_FIRST_MDC

- Kind: `rule`
- Source: `packages/delivery-os-plugin/rules/delivery-documentation-first.mdc`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_RULES_DELIVERY_DOCUMENTATION_FIRST_MDC`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_RULES_DELIVERY_EVIDENCE_FIRST_MDC

- Kind: `rule`
- Source: `packages/delivery-os-plugin/rules/delivery-evidence-first.mdc`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_RULES_DELIVERY_EVIDENCE_FIRST_MDC`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_RULES_DELIVERY_GOVERNANCE_GATE_MDC

- Kind: `rule`
- Source: `packages/delivery-os-plugin/rules/delivery-governance-gate.mdc`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_RULES_DELIVERY_GOVERNANCE_GATE_MDC`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_RULES_IMPLEMENTATION_QUALITY_MDC

- Kind: `rule`
- Source: `packages/delivery-os-plugin/rules/implementation-quality.mdc`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_RULES_IMPLEMENTATION_QUALITY_MDC`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_RULES_UI_REVIEW_MDC

- Kind: `rule`
- Source: `packages/delivery-os-plugin/rules/ui-review.mdc`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_RULES_UI_REVIEW_MDC`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APP_SURFACE_INVENTORY_SKILL_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-app-surface-inventory/SKILL.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APP_SURFACE_INVENTORY_SKILL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APP_SURFACE_INVENTORY_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-app-surface-inventory/assets/output-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APP_SURFACE_INVENTORY_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APP_SURFACE_INVENTORY_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-app-surface-inventory/references/official-doc-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APP_SURFACE_INVENTORY_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_SKILL_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-approval/SKILL.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_SKILL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-approval/assets/output-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_EVALS_EVALS_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-approval/evals/evals.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_EVALS_EVALS_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_EVALS_REPORT_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-approval/evals/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_EVALS_SDK_EVALS_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-approval/evals/sdk-evals.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_EVALS_SDK_EVALS_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_EVALS_SDK_PROGRESS_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-approval/evals/sdk/progress.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_EVALS_SDK_REPORT_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-approval/evals/sdk/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_EVALS_SDK_WITH_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-approval/evals/sdk/with_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_EVALS_SDK_WITHOUT_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-approval/evals/sdk/without_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_EVALS_TRIGGER_QUERIES_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-approval/evals/trigger-queries.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_EVALS_TRIGGER_QUERIES_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_EVALS_TRIGGER_REPORT_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-approval/evals/trigger-report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_REFERENCES_FRAMEIO_WORKFLOW_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-approval/references/frameio-workflow.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_REFERENCES_FRAMEIO_WORKFLOW_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-approval/references/official-doc-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_SCRIPTS_FETCH_FRAMEIO_COMMENTS_MJS

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-approval/scripts/fetch_frameio_comments.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_SCRIPTS_FETCH_FRAMEIO_COMMENTS_MJS`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_SCRIPTS_PUSH_FRAMEIO_PACKAGE_MJS

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-approval/scripts/push_frameio_package.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_APPROVAL_SCRIPTS_PUSH_FRAMEIO_PACKAGE_MJS`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_CODE_SKILL_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-code/SKILL.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_CODE_SKILL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_CODE_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-code/assets/output-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_CODE_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_CODE_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-code/references/official-doc-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_CODE_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_CUSTOMER_FLOW_AUDITOR_SKILL_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-customer-flow-auditor/SKILL.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_CUSTOMER_FLOW_AUDITOR_SKILL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_CUSTOMER_FLOW_AUDITOR_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-customer-flow-auditor/assets/output-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_CUSTOMER_FLOW_AUDITOR_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_CUSTOMER_FLOW_AUDITOR_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-customer-flow-auditor/references/official-doc-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_CUSTOMER_FLOW_AUDITOR_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_DESIGN_CONSTITUTION_SKILL_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-design-constitution/SKILL.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_DESIGN_CONSTITUTION_SKILL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_DESIGN_CONSTITUTION_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-design-constitution/assets/output-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_DESIGN_CONSTITUTION_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_DESIGN_CONSTITUTION_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-design-constitution/references/official-doc-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_DESIGN_CONSTITUTION_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_DESIGN_CONSTITUTION_REFERENCES_PRODUCT_DESIGN_CONSTITUTION_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-design-constitution/references/product-design-constitution.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_DESIGN_CONSTITUTION_REFERENCES_PRODUCT_DESIGN_CONSTITUTION_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_DISCOVERY_SKILL_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-discovery/SKILL.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_DISCOVERY_SKILL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_DISCOVERY_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-discovery/assets/output-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_DISCOVERY_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_DISCOVERY_ASSETS_STAKEHOLDER_NARRATIVE_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-discovery/assets/stakeholder-narrative-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_DISCOVERY_ASSETS_STAKEHOLDER_NARRATIVE_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_DISCOVERY_EVALS_SDK_EVALS_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-discovery/evals/sdk-evals.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_DISCOVERY_EVALS_SDK_EVALS_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_DISCOVERY_EVALS_SDK_PROGRESS_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-discovery/evals/sdk/progress.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_DISCOVERY_EVALS_SDK_REPORT_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-discovery/evals/sdk/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_DISCOVERY_EVALS_SDK_WITH_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-discovery/evals/sdk/with_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_DISCOVERY_EVALS_SDK_WITHOUT_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-discovery/evals/sdk/without_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_DISCOVERY_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-discovery/references/official-doc-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_DISCOVERY_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_EDUCATION_SKILL_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-education/SKILL.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_EDUCATION_SKILL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_EDUCATION_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-education/assets/output-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_EDUCATION_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_EDUCATION_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-education/references/official-doc-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_EDUCATION_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_FEATURE_ARTIFACTS_SKILL_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-feature-artifacts/SKILL.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_FEATURE_ARTIFACTS_SKILL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_FEATURE_ARTIFACTS_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-feature-artifacts/assets/output-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_FEATURE_ARTIFACTS_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_FEATURE_ARTIFACTS_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-feature-artifacts/references/official-doc-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_FEATURE_ARTIFACTS_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_FUTURE_STATE_SKILL_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-future-state/SKILL.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_FUTURE_STATE_SKILL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_FUTURE_STATE_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-future-state/assets/output-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_FUTURE_STATE_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_FUTURE_STATE_ASSETS_STAKEHOLDER_NARRATIVE_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-future-state/assets/stakeholder-narrative-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_FUTURE_STATE_ASSETS_STAKEHOLDER_NARRATIVE_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_FUTURE_STATE_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-future-state/references/official-doc-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_FUTURE_STATE_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_HANDOFF_SKILL_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-handoff/SKILL.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_HANDOFF_SKILL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_HANDOFF_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-handoff/assets/output-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_HANDOFF_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_HANDOFF_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-handoff/references/official-doc-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_HANDOFF_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_IMPLEMENTATION_SKILL_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-implementation/SKILL.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_IMPLEMENTATION_SKILL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_IMPLEMENTATION_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-implementation/assets/output-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_IMPLEMENTATION_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_EVALS_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-implementation/evals/evals.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_EVALS_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_REPORT_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-implementation/evals/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_SDK_EVALS_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-implementation/evals/sdk-evals.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_SDK_EVALS_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_SDK_PROGRESS_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-implementation/evals/sdk/progress.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_SDK_REPORT_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-implementation/evals/sdk/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_SDK_WITH_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-implementation/evals/sdk/with_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_SDK_WITHOUT_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-implementation/evals/sdk/without_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_TRIGGER_QUERIES_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-implementation/evals/trigger-queries.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_TRIGGER_QUERIES_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_IMPLEMENTATION_EVALS_TRIGGER_REPORT_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-implementation/evals/trigger-report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_IMPLEMENTATION_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-implementation/references/official-doc-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_IMPLEMENTATION_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_IMPLEMENTATION_SCRIPTS_RUN_THEME_CHECK_MJS

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-implementation/scripts/run_theme_check.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_IMPLEMENTATION_SCRIPTS_RUN_THEME_CHECK_MJS`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_INTERVIEW_SKILL_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-interview/SKILL.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_INTERVIEW_SKILL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_INTERVIEW_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-interview/assets/output-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_INTERVIEW_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_INTERVIEW_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-interview/references/official-doc-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_INTERVIEW_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_SKILL_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-journey-artifacts/SKILL.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_SKILL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_ASSETS_JOURNEY_CLIENT_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-journey-artifacts/assets/journey-client-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_ASSETS_JOURNEY_CLIENT_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-journey-artifacts/assets/output-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_EVALS_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-journey-artifacts/evals/evals.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_EVALS_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_REPORT_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-journey-artifacts/evals/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_SDK_EVALS_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-journey-artifacts/evals/sdk-evals.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_SDK_EVALS_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_SDK_PROGRESS_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-journey-artifacts/evals/sdk/progress.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_SDK_REPORT_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-journey-artifacts/evals/sdk/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_SDK_WITH_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-journey-artifacts/evals/sdk/with_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_SDK_WITHOUT_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-journey-artifacts/evals/sdk/without_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_TRIGGER_QUERIES_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-journey-artifacts/evals/trigger-queries.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_TRIGGER_QUERIES_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_EVALS_TRIGGER_REPORT_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-journey-artifacts/evals/trigger-report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-journey-artifacts/references/official-doc-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_SCRIPTS_VALIDATE_PDF_SEMANTICS_MJS

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-journey-artifacts/scripts/validate_pdf_semantics.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_JOURNEY_ARTIFACTS_SCRIPTS_VALIDATE_PDF_SEMANTICS_MJS`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ORCHESTRATOR_SKILL_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-orchestrator/SKILL.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ORCHESTRATOR_SKILL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ORCHESTRATOR_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-orchestrator/assets/output-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ORCHESTRATOR_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ORCHESTRATOR_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-orchestrator/references/official-doc-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ORCHESTRATOR_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_PROTOTYPE_SKILL_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-prototype/SKILL.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_PROTOTYPE_SKILL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_PROTOTYPE_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-prototype/assets/output-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_PROTOTYPE_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_PROTOTYPE_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-prototype/references/official-doc-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_PROTOTYPE_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_REFACTOR_QUALITY_SKILL_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-refactor-quality/SKILL.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_REFACTOR_QUALITY_SKILL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_REFACTOR_QUALITY_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-refactor-quality/assets/output-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_REFACTOR_QUALITY_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_REFACTOR_QUALITY_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-refactor-quality/references/official-doc-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_REFACTOR_QUALITY_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_RESEARCH_STANDARDS_SKILL_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-research-standards/SKILL.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_RESEARCH_STANDARDS_SKILL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_RESEARCH_STANDARDS_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-research-standards/assets/output-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_RESEARCH_STANDARDS_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_RESEARCH_STANDARDS_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-research-standards/references/official-doc-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_RESEARCH_STANDARDS_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_SKILL_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/SKILL.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_SKILL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_ASSETS_GOLDEN_PHASE_06_EXAMPLE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/assets/golden-phase-06-example.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_ASSETS_GOLDEN_PHASE_06_EXAMPLE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/assets/output-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_README_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/evals/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_README_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_EVALS_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/evals/evals.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_EVALS_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_01_DISCOVERY_CURRENT_STATE_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/evals/phase-packs/01_discovery_current_state.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_01_DISCOVERY_CURRENT_STATE_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_03_FUTURE_STATE_JOURNEYS_FEATURES_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/evals/phase-packs/03_future_state_journeys_features.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_03_FUTURE_STATE_JOURNEYS_FEATURES_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_04_WORKPLACE_JOURNEY_VALIDATION_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/evals/phase-packs/04_workplace_journey_validation.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_04_WORKPLACE_JOURNEY_VALIDATION_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_06_PROTOTYPE_VISUAL_UX_REVIEW_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/evals/phase-packs/06_prototype_visual_ux_review.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_PHASE_PACKS_06_PROTOTYPE_VISUAL_UX_REVIEW_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_REPORT_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/evals/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_SDK_CONFIG_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/evals/sdk-config.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_SDK_CONFIG_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_SDK_PROGRESS_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/evals/sdk/progress.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_SDK_REPORT_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/evals/sdk/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_SDK_WITH_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/evals/sdk/with_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_SDK_WITH_SKILL_CASE_2_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/evals/sdk/with_skill/case-2.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_SDK_WITH_SKILL_CASE_3_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/evals/sdk/with_skill/case-3.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_SDK_WITH_SKILL_CASE_4_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/evals/sdk/with_skill/case-4.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_SDK_WITHOUT_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/evals/sdk/without_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_SDK_WITHOUT_SKILL_CASE_2_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/evals/sdk/without_skill/case-2.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_SDK_WITHOUT_SKILL_CASE_3_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/evals/sdk/without_skill/case-3.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_SDK_WITHOUT_SKILL_CASE_4_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/evals/sdk/without_skill/case-4.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_TRIGGER_QUERIES_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/evals/trigger-queries.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_TRIGGER_QUERIES_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_TRIGGER_REPORT_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/evals/trigger-report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_WITH_SKILL_OUTPUT_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/evals/with_skill/output.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_EVALS_WITHOUT_SKILL_OUTPUT_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/evals/without_skill/output.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/references/official-doc-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_00_PROJECT_SETUP_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/references/phase-output-contracts/00_project_setup.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_00_PROJECT_SETUP_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_01_DISCOVERY_CURRENT_STATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/references/phase-output-contracts/01_discovery_current_state.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_01_DISCOVERY_CURRENT_STATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_02_RESEARCH_AND_STANDARDS_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/references/phase-output-contracts/02_research_and_standards.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_02_RESEARCH_AND_STANDARDS_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_03_FUTURE_STATE_JOURNEYS_FEATURES_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/references/phase-output-contracts/03_future_state_journeys_features.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_03_FUTURE_STATE_JOURNEYS_FEATURES_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_04_WORKPLACE_JOURNEY_VALIDATION_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/references/phase-output-contracts/04_workplace_journey_validation.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_04_WORKPLACE_JOURNEY_VALIDATION_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_05_PROTOTYPE_PLANNING_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/references/phase-output-contracts/05_prototype_planning.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_05_PROTOTYPE_PLANNING_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_06_PROTOTYPE_BUILD_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/references/phase-output-contracts/06_prototype_build.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_06_PROTOTYPE_BUILD_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_07_PROTOTYPE_VISUAL_UX_REVIEW_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/references/phase-output-contracts/07_prototype_visual_ux_review.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_07_PROTOTYPE_VISUAL_UX_REVIEW_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_08_PROTOTYPE_APPROVAL_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/references/phase-output-contracts/08_prototype_approval.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_08_PROTOTYPE_APPROVAL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_09_IMPLEMENTATION_PLANNING_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/references/phase-output-contracts/09_implementation_planning.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_09_IMPLEMENTATION_PLANNING_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_10_IMPLEMENTATION_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/references/phase-output-contracts/10_implementation.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_10_IMPLEMENTATION_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_11_REFACTOR_AND_CODE_QUALITY_REVIEW_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/references/phase-output-contracts/11_refactor_and_code_quality_review.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_11_REFACTOR_AND_CODE_QUALITY_REVIEW_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_12_PRODUCTION_VISUAL_UX_REVIEW_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/references/phase-output-contracts/12_production_visual_ux_review.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_12_PRODUCTION_VISUAL_UX_REVIEW_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_13_CLIENT_HANDOFF_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/references/phase-output-contracts/13_client_handoff.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_REFERENCES_PHASE_OUTPUT_CONTRACTS_13_CLIENT_HANDOFF_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_SCRIPTS_RUN_BRIEF_MJS

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/scripts/run_brief.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_SCRIPTS_RUN_BRIEF_MJS`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_SCRIPTS_RUN_BRIEF_ALL_MJS

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-router/scripts/run_brief_all.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_ROUTER_SCRIPTS_RUN_BRIEF_ALL_MJS`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_SKILL_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-ui-ux-review/SKILL.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_SKILL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-ui-ux-review/assets/output-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_EVALS_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-ui-ux-review/evals/evals.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_EVALS_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_REPORT_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-ui-ux-review/evals/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_SDK_EVALS_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-ui-ux-review/evals/sdk-evals.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_SDK_EVALS_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_SDK_PROGRESS_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-ui-ux-review/evals/sdk/progress.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_SDK_REPORT_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-ui-ux-review/evals/sdk/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_SDK_WITH_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-ui-ux-review/evals/sdk/with_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_SDK_WITHOUT_SKILL_CASE_1_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-ui-ux-review/evals/sdk/without_skill/case-1.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_TRIGGER_QUERIES_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-ui-ux-review/evals/trigger-queries.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_TRIGGER_QUERIES_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_EVALS_TRIGGER_REPORT_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-ui-ux-review/evals/trigger-report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-ui-ux-review/references/official-doc-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_REFERENCES_WCAG_AA_CHECKLIST_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-ui-ux-review/references/wcag-aa-checklist.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_REFERENCES_WCAG_AA_CHECKLIST_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_SCRIPTS_CAPTURE_BROWSER_EVIDENCE_SH

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-ui-ux-review/scripts/capture_browser_evidence.sh`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_SCRIPTS_CAPTURE_BROWSER_EVIDENCE_SH`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_SCRIPTS_VALIDATE_WCAG_AA_MJS

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-ui-ux-review/scripts/validate_wcag_aa.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_UI_UX_REVIEW_SCRIPTS_VALIDATE_WCAG_AA_MJS`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_VIABILITY_AUDIT_SKILL_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-viability-audit/SKILL.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_VIABILITY_AUDIT_SKILL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_VIABILITY_AUDIT_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-viability-audit/assets/output-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_VIABILITY_AUDIT_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_VIABILITY_AUDIT_ASSETS_PASTE_PROMPT_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-viability-audit/assets/paste-prompt.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_VIABILITY_AUDIT_ASSETS_PASTE_PROMPT_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_VIABILITY_AUDIT_EVALS_EVALS_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-viability-audit/evals/evals.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_VIABILITY_AUDIT_EVALS_EVALS_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_VIABILITY_AUDIT_EVALS_REPORT_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-viability-audit/evals/report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_VIABILITY_AUDIT_EVALS_TRIGGER_QUERIES_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-viability-audit/evals/trigger-queries.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_VIABILITY_AUDIT_EVALS_TRIGGER_QUERIES_JSON`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_VIABILITY_AUDIT_EVALS_TRIGGER_REPORT_JSON

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-viability-audit/evals/trigger-report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_VIABILITY_AUDIT_REFERENCES_AUDIT_DIMENSIONS_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-viability-audit/references/audit-dimensions.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_VIABILITY_AUDIT_REFERENCES_AUDIT_DIMENSIONS_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_VIABILITY_AUDIT_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-viability-audit/references/official-doc-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_VIABILITY_AUDIT_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_VIABILITY_AUDIT_REFERENCES_REMEDIATION_INTERVIEW_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-viability-audit/references/remediation-interview.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_VIABILITY_AUDIT_REFERENCES_REMEDIATION_INTERVIEW_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_WORKPLACE_VALIDATION_SKILL_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-workplace-validation/SKILL.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_WORKPLACE_VALIDATION_SKILL_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_WORKPLACE_VALIDATION_ASSETS_OUTPUT_TEMPLATE_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-workplace-validation/assets/output-template.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_WORKPLACE_VALIDATION_ASSETS_OUTPUT_TEMPLATE_MD`

### SURFACE-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_WORKPLACE_VALIDATION_REFERENCES_OFFICIAL_DOC_INDEX_MD

- Kind: `skill`
- Source: `packages/delivery-os-plugin/skills/delivery-workplace-validation/references/official-doc-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_DELIVERY_OS_PLUGIN_SKILLS_DELIVERY_WORKPLACE_VALIDATION_REFERENCES_OFFICIAL_DOC_INDEX_MD`

### SURFACE-PACKAGES_EVALS_README_MD

- Kind: `source`
- Source: `packages/evals/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_EVALS_README_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_INDEX_MD

- Kind: `source`
- Source: `packages/official-docs/INDEX.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_INDEX_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_MANIFEST_YAML

- Kind: `source`
- Source: `packages/official-docs/MANIFEST.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_MANIFEST_YAML`

### SURFACE-PACKAGES_OFFICIAL_DOCS_COMPLIANCE_REPORT_JSON

- Kind: `source`
- Source: `packages/official-docs/compliance-report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_OFFICIAL_DOCS_FETCH_REPORT_CURATED_JSON

- Kind: `source`
- Source: `packages/official-docs/fetch-report-curated.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_OFFICIAL_DOCS_FETCH_REPORT_CURSOR_JSON

- Kind: `source`
- Source: `packages/official-docs/fetch-report-cursor.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_OFFICIAL_DOCS_FETCH_REPORT_EXPAND_LATER_JSON

- Kind: `source`
- Source: `packages/official-docs/fetch-report-expand_later.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_OFFICIAL_DOCS_FETCH_REPORT_JSON

- Kind: `source`
- Source: `packages/official-docs/fetch-report.json`
- Disposition: `archive`
- Support: `historical`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_OFFICIAL_DOCS_GAP_ANALYSIS_MD

- Kind: `source`
- Source: `packages/official-docs/gap-analysis.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_GAP_ANALYSIS_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SCRIPTS_FETCH_OFFICIAL_DOCS_MJS

- Kind: `source`
- Source: `packages/official-docs/scripts/fetch-official-docs.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SCRIPTS_FETCH_OFFICIAL_DOCS_MJS`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_AGENTSKILLS_AGENTSKILLS_INDEX_AGENT_SKILLS_OVERVIEW_81CE1C1A2E18_MD

- Kind: `source`
- Source: `packages/official-docs/sources/agentskills/agentskills-index-agent-skills-overview-81ce1c1a2e18.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_AGENTSKILLS_AGENTSKILLS_INDEX_AGENT_SKILLS_OVERVIEW_81CE1C1A2E18_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_AGENTSKILLS_AGENTSKILLS_INDEX_BEST_PRACTICES_FOR_SKILL_CREATORS_CBD99B2C87E8_MD

- Kind: `source`
- Source: `packages/official-docs/sources/agentskills/agentskills-index-best-practices-for-skill-creators-cbd99b2c87e8.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_AGENTSKILLS_AGENTSKILLS_INDEX_BEST_PRACTICES_FOR_SKILL_CREATORS_CBD99B2C87E8_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_AGENTSKILLS_AGENTSKILLS_INDEX_CLIENT_SHOWCASE_4F5805B3611D_MD

- Kind: `source`
- Source: `packages/official-docs/sources/agentskills/agentskills-index-client-showcase-4f5805b3611d.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_AGENTSKILLS_AGENTSKILLS_INDEX_CLIENT_SHOWCASE_4F5805B3611D_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_AGENTSKILLS_AGENTSKILLS_INDEX_EVALUATING_SKILL_OUTPUT_QUALITY_94C6F5CCB444_MD

- Kind: `source`
- Source: `packages/official-docs/sources/agentskills/agentskills-index-evaluating-skill-output-quality-94c6f5ccb444.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_AGENTSKILLS_AGENTSKILLS_INDEX_EVALUATING_SKILL_OUTPUT_QUALITY_94C6F5CCB444_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_AGENTSKILLS_AGENTSKILLS_INDEX_HOW_TO_ADD_SKILLS_SUPPORT_TO_YOUR_AGENT_7F5D88B31753_MD

- Kind: `source`
- Source: `packages/official-docs/sources/agentskills/agentskills-index-how-to-add-skills-support-to-your-agent-7f5d88b31753.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_AGENTSKILLS_AGENTSKILLS_INDEX_HOW_TO_ADD_SKILLS_SUPPORT_TO_YOUR_AGENT_7F5D88B31753_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_AGENTSKILLS_AGENTSKILLS_INDEX_INDEX_MD

- Kind: `source`
- Source: `packages/official-docs/sources/agentskills/agentskills-index-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_AGENTSKILLS_AGENTSKILLS_INDEX_INDEX_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_AGENTSKILLS_AGENTSKILLS_INDEX_OPTIMIZING_SKILL_DESCRIPTIONS_E65FFB50802D_MD

- Kind: `source`
- Source: `packages/official-docs/sources/agentskills/agentskills-index-optimizing-skill-descriptions-e65ffb50802d.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_AGENTSKILLS_AGENTSKILLS_INDEX_OPTIMIZING_SKILL_DESCRIPTIONS_E65FFB50802D_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_AGENTSKILLS_AGENTSKILLS_INDEX_QUICKSTART_F8ED2F7DC0B0_MD

- Kind: `source`
- Source: `packages/official-docs/sources/agentskills/agentskills-index-quickstart-f8ed2f7dc0b0.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_AGENTSKILLS_AGENTSKILLS_INDEX_QUICKSTART_F8ED2F7DC0B0_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_AGENTSKILLS_AGENTSKILLS_INDEX_SPECIFICATION_C196AA51B13B_MD

- Kind: `source`
- Source: `packages/official-docs/sources/agentskills/agentskills-index-specification-c196aa51b13b.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_AGENTSKILLS_AGENTSKILLS_INDEX_SPECIFICATION_C196AA51B13B_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_AGENTSKILLS_AGENTSKILLS_INDEX_USING_SCRIPTS_IN_SKILLS_2D01AFEF73C4_MD

- Kind: `source`
- Source: `packages/official-docs/sources/agentskills/agentskills-index-using-scripts-in-skills-2d01afef73c4.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_AGENTSKILLS_AGENTSKILLS_INDEX_USING_SCRIPTS_IN_SKILLS_2D01AFEF73C4_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_COMPOSER_COMPOSER_BASIC_USAGE_MD

- Kind: `source`
- Source: `packages/official-docs/sources/composer/composer-basic-usage.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_COMPOSER_COMPOSER_BASIC_USAGE_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_COMPOSER_COMPOSER_PLATFORM_DEPENDENCIES_MD

- Kind: `source`
- Source: `packages/official-docs/sources/composer/composer-platform-dependencies.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_COMPOSER_COMPOSER_PLATFORM_DEPENDENCIES_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_ACP_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-acp.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_ACP_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_AGENT_OVERVIEW_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-agent-overview.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_AGENT_OVERVIEW_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_COMPLIANCE_AND_MONITORING_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-compliance-and-monitoring.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_COMPLIANCE_AND_MONITORING_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_CUSTOMIZE_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-customize.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_CUSTOMIZE_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_HOOKS_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-hooks.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_HOOKS_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_ACP_A3248B747617_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-acp-a3248b747617.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_ACP_A3248B747617_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_AGENT_A0461C189959_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-agent-a0461c189959.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_AGENT_A0461C189959_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_AGENT_ISSUES_352F83C9701B_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-agent-issues-352f83c9701b.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_AGENT_ISSUES_352F83C9701B_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_AGENT_REVIEW_D9D2622612D1_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-agent-review-d9d2622612d1.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_AGENT_REVIEW_D9D2622612D1_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_AGENTIC_CODING_08A395C66EA2_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-agentic-coding-08a395c66ea2.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_AGENTIC_CODING_08A395C66EA2_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_AGENTS_WINDOW_C48F21F3F0DF_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-agents-window-c48f21f3f0df.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_AGENTS_WINDOW_C48F21F3F0DF_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_AI_PAIR_PROGRAMMING_CBED4A0319FF_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-ai-pair-programming-cbed4a0319ff.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_AI_PAIR_PROGRAMMING_CBED4A0319FF_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_ANALYTICS_B6CE6E75E49F_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-analytics-b6ce6e75e49f.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_ANALYTICS_B6CE6E75E49F_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_API_KEYS_58BA3787335F_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-api-keys-58ba3787335f.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_API_KEYS_58BA3787335F_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_APPROVAL_AGENTS_4B808F52F004_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-approval-agents-4b808f52f004.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_APPROVAL_AGENTS_4B808F52F004_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_ASK_MODE_6B29A99A7C98_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-ask-mode-6b29a99a7c98.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_ASK_MODE_6B29A99A7C98_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_AUTHENTICATION_8C522A20B444_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-authentication-8c522a20b444.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_AUTHENTICATION_8C522A20B444_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_AUTOMATIONS_1A9986D4FDB8_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-automations-1a9986d4fdb8.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_AUTOMATIONS_1A9986D4FDB8_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_AUTOMATIONS_893810643758_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-automations-893810643758.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_AUTOMATIONS_893810643758_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_AVAILABLE_MODELS_C23F79B346E1_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-available-models-c23f79b346e1.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_AVAILABLE_MODELS_C23F79B346E1_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_AZURE_DEVOPS_13E8ABBCA191_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-azure-devops-13e8abbca191.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_AZURE_DEVOPS_13E8ABBCA191_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_BAA_4FA0CCE34A7B_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-baa-4fa0cce34a7b.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_BAA_4FA0CCE34A7B_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_BACKGROUND_AGENTS_1313CCDE82B9_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-background-agents-1313ccde82b9.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_BACKGROUND_AGENTS_1313CCDE82B9_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_BEST_PRACTICES_C448C88BC411_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-best-practices-c448c88bc411.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_BEST_PRACTICES_C448C88BC411_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_BILLING_GROUPS_0067AF215976_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-billing-groups-0067af215976.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_BILLING_GROUPS_0067AF215976_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_BITBUCKET_CBC5CDFCC024_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-bitbucket-cbc5cdfcc024.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_BITBUCKET_CBC5CDFCC024_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_BROWSER_6523D8DF9404_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-browser-6523d8df9404.md`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_BROWSER_6523D8DF9404_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_BROWSER_8368C107396D_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-browser-8368c107396d.md`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_BROWSER_8368C107396D_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_BUGBOT_B1DF41163FB4_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-bugbot-b1df41163fb4.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_BUGBOT_B1DF41163FB4_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_BUGBOT_D31460503C24_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-bugbot-d31460503c24.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_BUGBOT_D31460503C24_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CANVAS_879BD4354A3E_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-canvas-879bd4354a3e.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CANVAS_879BD4354A3E_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CAPABILITIES_EF2626DBA1D6_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-capabilities-ef2626dba1d6.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CAPABILITIES_EF2626DBA1D6_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CHANGELOG_00EBF7D8E540_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-changelog-00ebf7d8e540.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CHANGELOG_00EBF7D8E540_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CLAUDE_FABLE_5_6C10B3E24047_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-claude-fable-5-6c10b3e24047.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CLAUDE_FABLE_5_6C10B3E24047_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CLAUDE_OPUS_4_8_F7831F934F06_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-claude-opus-4-8-f7831f934f06.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CLAUDE_OPUS_4_8_F7831F934F06_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CLAUDE_SONNET_5_C079067B0FE6_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-claude-sonnet-5-c079067b0fe6.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CLAUDE_SONNET_5_C079067B0FE6_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CLOUD_AGENT_FC472F31C857_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-cloud-agent-fc472f31c857.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CLOUD_AGENT_FC472F31C857_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CLOUD_AGENTS_2647918029FB_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-cloud-agents-2647918029fb.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CLOUD_AGENTS_2647918029FB_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CODING_AGENTS_ECBDE2A692CA_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-coding-agents-ecbde2a692ca.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CODING_AGENTS_ECBDE2A692CA_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_COMPLIANCE_AND_MONITORING_EEDBB3BB1103_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-compliance-and-monitoring-eedbb3bb1103.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_COMPLIANCE_AND_MONITORING_EEDBB3BB1103_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CONFIGURATION_DD5CF7FFA9A8_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-configuration-dd5cf7ffa9a8.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CONFIGURATION_DD5CF7FFA9A8_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CONTEXT_BDA823540D5C_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-context-bda823540d5c.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CONTEXT_BDA823540D5C_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CONVERSATION_SEARCH_7A8CE482EE42_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-conversation-search-7a8ce482ee42.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CONVERSATION_SEARCH_7A8CE482EE42_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CURSOR_BLAME_C9B574FA1ABF_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-cursor-blame-c9b574fa1abf.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CURSOR_BLAME_C9B574FA1ABF_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CURSOR_COMPOSER_2_5_180A2F0FE7D6_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-cursor-composer-2-5-180a2f0fe7d6.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CURSOR_COMPOSER_2_5_180A2F0FE7D6_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CUSTOMIZE_CURSOR_C0503B838DC1_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-customize-cursor-c0503b838dc1.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CUSTOMIZE_CURSOR_C0503B838DC1_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CYBER_SAFEGUARDS_DCA0E30E0BC9_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-cyber-safeguards-dca0e30e0bc9.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_CYBER_SAFEGUARDS_DCA0E30E0BC9_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_DASHBOARD_B4DD5CB02739_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-dashboard-b4dd5cb02739.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_DASHBOARD_B4DD5CB02739_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_DEBUG_MODE_82BDA16A5599_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-debug-mode-82bda16a5599.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_DEBUG_MODE_82BDA16A5599_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_DEBUG_MODE_C9CBF67F9FC5_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-debug-mode-c9cbf67f9fc5.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_DEBUG_MODE_C9CBF67F9FC5_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_DEEPLINKS_671D18607A02_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-deeplinks-671d18607a02.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_DEEPLINKS_671D18607A02_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_DEPLOYMENT_PATTERNS_E8C5F078FD24_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-deployment-patterns-e8c5f078fd24.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_DEPLOYMENT_PATTERNS_E8C5F078FD24_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_DESIGN_MODE_594344E02467_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-design-mode-594344e02467.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_DESIGN_MODE_594344E02467_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_ENDPOINT_SECURITY_197DF2C153E6_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-endpoint-security-197df2c153e6.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_ENDPOINT_SECURITY_197DF2C153E6_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_ENDPOINTS_13C4B4E527B7_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-endpoints-13c4b4e527b7.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_ENDPOINTS_13C4B4E527B7_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_ENTERPRISE_78AF2D742BE4_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-enterprise-78af2d742be4.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_ENTERPRISE_78AF2D742BE4_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_EXTENSIONS_15B71EF7DF88_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-extensions-15b71ef7df88.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_EXTENSIONS_15B71EF7DF88_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_EXTENSIONS_35E6162F4A2F_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-extensions-35e6162f4a2f.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_EXTENSIONS_35E6162F4A2F_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_GEMINI_3_1_PRO_F775AD928ED7_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-gemini-3-1-pro-f775ad928ed7.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_GEMINI_3_1_PRO_F775AD928ED7_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_GEMINI_3_5_FLASH_1CDE66A0F61F_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-gemini-3-5-flash-1cde66a0f61f.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_GEMINI_3_5_FLASH_1CDE66A0F61F_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_GITHUB_49231EAA80D2_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-github-49231eaa80d2.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_GITHUB_49231EAA80D2_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_GITHUB_ACTIONS_3434B3951B05_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-github-actions-3434b3951b05.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_GITHUB_ACTIONS_3434B3951B05_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_GITLAB_2CA268339765_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-gitlab-2ca268339765.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_GITLAB_2CA268339765_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_GPT_5_6_LUNA_84EF6F227F3B_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-gpt-5-6-luna-84ef6f227f3b.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_GPT_5_6_LUNA_84EF6F227F3B_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_GPT_5_6_SOL_77B9BA3BDF15_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-gpt-5-6-sol-77b9ba3bdf15.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_GPT_5_6_SOL_77B9BA3BDF15_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_GPT_5_6_TERRA_3C0B90C7C867_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-gpt-5-6-terra-3c0b90c7c867.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_GPT_5_6_TERRA_3C0B90C7C867_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_GROK_4_5_3DDED3424DCB_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-grok-4-5-3dded3424dcb.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_GROK_4_5_3DDED3424DCB_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_GROK_4_5_EC329F9EFE3C_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-grok-4-5-ec329f9efe3c.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_GROK_4_5_EC329F9EFE3C_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_HEADLESS_BB677E4F83A7_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-headless-bb677e4f83a7.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_HEADLESS_BB677E4F83A7_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_HOOKS_5548098EE1D5_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-hooks-5548098ee1d5.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_HOOKS_5548098EE1D5_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_IDENTITY_AND_ACCESS_MANAGEMENT_1B7D43B0310C_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-identity-and-access-management-1b7d43b0310c.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_IDENTITY_AND_ACCESS_MANAGEMENT_1B7D43B0310C_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_IGNORE_FILES_278F55D8A997_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-ignore-files-278f55d8a997.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_IGNORE_FILES_278F55D8A997_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_INDEX_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_INDEX_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_INDEXING_CED32C693239_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-indexing-ced32c693239.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_INDEXING_CED32C693239_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_INLINE_EDIT_3CBF397EDB57_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-inline-edit-3cbf397edb57.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_INLINE_EDIT_3CBF397EDB57_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_INSTALL_ISSUES_7417E593CED1_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-install-issues-7417e593ced1.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_INSTALL_ISSUES_7417E593CED1_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_INSTALLATION_F03C76B88407_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-installation-f03c76b88407.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_INSTALLATION_F03C76B88407_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_JETBRAINS_12868FC12F17_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-jetbrains-12868fc12f17.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_JETBRAINS_12868FC12F17_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_JIRA_FDF22A3E6F04_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-jira-fdf22a3e6f04.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_JIRA_FDF22A3E6F04_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_KEYBOARD_SHORTCUTS_70BC5383475D_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-keyboard-shortcuts-70bc5383475d.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_KEYBOARD_SHORTCUTS_70BC5383475D_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_LINEAR_609A27E15E98_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-linear-609a27e15e98.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_LINEAR_609A27E15E98_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_LLM_SAFETY_AND_CONTROLS_F55747EB3237_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-llm-safety-and-controls-f55747eb3237.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_LLM_SAFETY_AND_CONTROLS_F55747EB3237_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_MAX_MODE_A2E05E707F5B_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-max-mode-a2e05e707f5b.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_MAX_MODE_A2E05E707F5B_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_MCP_36E99D398AE8_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-mcp-36e99d398ae8.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_MCP_36E99D398AE8_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_MCP_A3666BC1B985_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-mcp-a3666bc1b985.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_MCP_A3666BC1B985_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_MEMBERS_CC2AB488CDCA_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-members-cc2ab488cdca.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_MEMBERS_CC2AB488CDCA_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_MICROSOFT_TEAMS_785AE07AC92B_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-microsoft-teams-785ae07ac92b.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_MICROSOFT_TEAMS_785AE07AC92B_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_MOBILE_32A995508E02_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-mobile-32a995508e02.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_MOBILE_32A995508E02_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_MOBILE_APP_3855F3E55A42_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-mobile-app-3855f3e55a42.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_MOBILE_APP_3855F3E55A42_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_MODEL_AND_INTEGRATION_MANAGEMENT_FF53C13F2F4B_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-model-and-integration-management-ff53c13f2f4b.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_MODEL_AND_INTEGRATION_MANAGEMENT_FF53C13F2F4B_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_MODELS_AND_PRICING_2A084CD248EE_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-models-and-pricing-2a084cd248ee.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_MODELS_AND_PRICING_2A084CD248EE_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_MULTI_AGENT_134B5251A94B_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-multi-agent-134b5251a94b.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_MULTI_AGENT_134B5251A94B_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_NETWORK_4B9F2D64534C_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-network-4b9f2d64534c.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_NETWORK_4B9F2D64534C_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_NETWORK_CONFIGURATION_4F0438A1CB1B_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-network-configuration-4f0438a1cb1b.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_NETWORK_CONFIGURATION_4F0438A1CB1B_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_NOTION_1F9676DA067B_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-notion-1f9676da067b.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_NOTION_1F9676DA067B_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_ORGANIZATION_GROUPS_1BFD39049D19_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-organization-groups-1bfd39049d19.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_ORGANIZATION_GROUPS_1BFD39049D19_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_ORGANIZATIONS_6BCB889BC691_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-organizations-6bcb889bc691.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_ORGANIZATIONS_6BCB889BC691_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_OUTPUT_FORMAT_50C3F527031B_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-output-format-50c3f527031b.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_OUTPUT_FORMAT_50C3F527031B_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_OVERVIEW_F74BB9C176AF_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-overview-f74bb9c176af.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_OVERVIEW_F74BB9C176AF_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_OVERVIEW_F95234A2A231_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-overview-f95234a2a231.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_OVERVIEW_F95234A2A231_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PARAMETERS_88A2A9480436_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-parameters-88a2a9480436.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PARAMETERS_88A2A9480436_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PERFORMANCE_72215DB8D10C_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-performance-72215db8d10c.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PERFORMANCE_72215DB8D10C_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PERMISSIONS_D28B7F44F98B_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-permissions-d28b7f44f98b.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PERMISSIONS_D28B7F44F98B_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PLAN_MODE_978D3620D6EE_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-plan-mode-978d3620d6ee.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PLAN_MODE_978D3620D6EE_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PLAN_MODE_EFD2F75E37B3_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-plan-mode-efd2f75e37b3.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PLAN_MODE_EFD2F75E37B3_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PLUGINS_A2AEC05535C6_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-plugins-a2aec05535c6.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PLUGINS_A2AEC05535C6_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PLUGINS_B62871D07D1E_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-plugins-b62871d07d1e.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PLUGINS_B62871D07D1E_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_POOLED_USAGE_F7538530736A_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-pooled-usage-f7538530736a.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_POOLED_USAGE_F7538530736A_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PRICING_D1D7740DFA44_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-pricing-d1d7740dfa44.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PRICING_D1D7740DFA44_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PRIVACY_AND_DATA_GOVERNANCE_512FB9086EE1_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-privacy-and-data-governance-512fb9086ee1.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PRIVACY_AND_DATA_GOVERNANCE_512FB9086EE1_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PRIVATE_CONNECTIVITY_C0941D463576_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-private-connectivity-c0941d463576.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PRIVATE_CONNECTIVITY_C0941D463576_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PROMPTING_A9FE6818831E_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-prompting-a9fe6818831e.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PROMPTING_A9FE6818831E_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PYTHON_7E70E1B64965_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-python-7e70e1b64965.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_PYTHON_7E70E1B64965_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_QUICKSTART_A8F26EA33051_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-quickstart-a8f26ea33051.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_QUICKSTART_A8F26EA33051_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_REPORTING_BUGS_53ECCF40BF50_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-reporting-bugs-53eccf40bf50.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_REPORTING_BUGS_53ECCF40BF50_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_RULES_4524A03E99D4_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-rules-4524a03e99d4.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_RULES_4524A03E99D4_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_RULES_A8DCEA1D6D93_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-rules-a8dcea1d6d93.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_RULES_A8DCEA1D6D93_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_RUN_MODES_0A2F33423609_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-run-modes-0a2f33423609.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_RUN_MODES_0A2F33423609_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SCIM_094C4E90C0E4_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-scim-094c4e90c0e4.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SCIM_094C4E90C0E4_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SEARCH_E3AD4C3D9D9A_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-search-e3ad4c3d9d9a.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SEARCH_E3AD4C3D9D9A_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SECURITY_32D9935E34B8_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-security-32d9935e34b8.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SECURITY_32D9935E34B8_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SECURITY_AGENTS_989A5B2824BB_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-security-agents-989a5b2824bb.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SECURITY_AGENTS_989A5B2824BB_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SECURITY_HARDENING_CEFCB0ADA998_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-security-hardening-cefcb0ada998.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SECURITY_HARDENING_CEFCB0ADA998_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SECURITY_NETWORK_A10AB6200251_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-security-network-a10ab6200251.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SECURITY_NETWORK_A10AB6200251_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SERVICE_ACCOUNTS_F6DA1F792EBF_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-service-accounts-f6da1f792ebf.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SERVICE_ACCOUNTS_F6DA1F792EBF_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SETTINGS_193FEE567FB8_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-settings-193fee567fb8.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SETTINGS_193FEE567FB8_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SETUP_818BF48576E3_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-setup-818bf48576e3.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SETUP_818BF48576E3_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SETUP_D9ADF1B81254_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-setup-d9adf1b81254.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SETUP_D9ADF1B81254_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SHARED_TRANSCRIPTS_8F12832454BE_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-shared-transcripts-8f12832454be.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SHARED_TRANSCRIPTS_8F12832454BE_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SHELL_MODE_0F90C6519E97_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-shell-mode-0f90c6519e97.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SHELL_MODE_0F90C6519E97_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SIDE_CHATS_165DD6D339FF_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-side-chats-165dd6d339ff.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SIDE_CHATS_165DD6D339FF_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SKILLS_1F92896496F8_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-skills-1f92896496f8.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SKILLS_1F92896496F8_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SKILLS_2ADD612443F0_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-skills-2add612443f0.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SKILLS_2ADD612443F0_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SLACK_D70F2622B876_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-slack-d70f2622b876.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SLACK_D70F2622B876_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SLASH_COMMANDS_7FF028740AA6_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-slash-commands-7ff028740aa6.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SLASH_COMMANDS_7FF028740AA6_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SSO_95F7126AC50A_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-sso-95f7126ac50a.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SSO_95F7126AC50A_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SUBAGENTS_0D0C22E6DDAA_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-subagents-0d0c22e6ddaa.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_SUBAGENTS_0D0C22E6DDAA_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_TAB_ED5BB10B74BC_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-tab-ed5bb10b74bc.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_TAB_ED5BB10B74BC_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_TAB_ISSUES_736581E2BC9D_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-tab-issues-736581e2bc9d.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_TAB_ISSUES_736581E2BC9D_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_TERMINAL_C5CF4666B6B9_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-terminal-c5cf4666b6b9.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_TERMINAL_C5CF4666B6B9_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_TERMINAL_C5F4BF3FD901_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-terminal-c5f4bf3fd901.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_TERMINAL_C5F4BF3FD901_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_TERMINAL_SETUP_287B235F1176_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-terminal-setup-287b235f1176.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_TERMINAL_SETUP_287B235F1176_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_THEMES_E0DD390F8ACF_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-themes-e0dd390f8acf.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_THEMES_E0DD390F8ACF_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_TOKEN_RATE_96D2FD9E3B07_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-token-rate-96d2fd9e3b07.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_TOKEN_RATE_96D2FD9E3B07_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_TYPESCRIPT_0B1FF79BFE02_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-typescript-0b1ff79bfe02.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_TYPESCRIPT_0B1FF79BFE02_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_USAGE_LIMITS_A7EAE2B19939_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-usage-limits-a7eae2b19939.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_USAGE_LIMITS_A7EAE2B19939_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_USING_73732BC0919C_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-using-73732bc0919c.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_USING_73732BC0919C_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_VIBE_CODING_95BDDBA76166_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-vibe-coding-95bddba76166.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_VIBE_CODING_95BDDBA76166_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_WORKTREES_AD7DAAA8B700_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-worktrees-ad7daaa8b700.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_WORKTREES_AD7DAAA8B700_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_XCODE_1E6A0348978E_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-index-xcode-1e6a0348978e.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_INDEX_XCODE_1E6A0348978E_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_MCP_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-mcp.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_MCP_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_MODEL_COMPOSER_2_5_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-model-composer-2-5.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_MODEL_COMPOSER_2_5_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_MODEL_GPT_5_6_SOL_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-model-gpt-5-6-sol.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_MODEL_GPT_5_6_SOL_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_MODEL_GROK_4_5_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-model-grok-4-5.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_MODEL_GROK_4_5_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_MODELS_AND_PRICING_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-models-and-pricing.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_MODELS_AND_PRICING_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_PLAN_MODE_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-plan-mode.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_PLAN_MODE_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_PLUGINS_REF_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-plugins-ref.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_PLUGINS_REF_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_RULES_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-rules.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_RULES_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_SKILLS_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-skills.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_SKILLS_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_SUBAGENTS_MD

- Kind: `source`
- Source: `packages/official-docs/sources/cursor/cursor-subagents.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_CURSOR_CURSOR_SUBAGENTS_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_DESIGN_TOKENS_W3C_DTCG_FORMAT_2025_10_MD

- Kind: `source`
- Source: `packages/official-docs/sources/design_tokens/w3c-dtcg-format-2025.10.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_DESIGN_TOKENS_W3C_DTCG_FORMAT_2025_10_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_COMMENTS_CREATE_MDX

- Kind: `integration`
- Source: `packages/official-docs/sources/frameio/frameio-comments-create.mdx`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_COMMENTS_CREATE_MDX`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_COMMENTS_LIST_MDX

- Kind: `integration`
- Source: `packages/official-docs/sources/frameio/frameio-comments-list.mdx`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_COMMENTS_LIST_MDX`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_BECOME_A_C2C_CERTIFIED_CONNECTION_FB066DC9CF7D_MD

- Kind: `integration`
- Source: `packages/official-docs/sources/frameio/frameio-index-become-a-c2c-certified-connection-fb066dc9cf7d.md`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_BECOME_A_C2C_CERTIFIED_CONNECTION_FB066DC9CF7D_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_CAMERA_TO_CLOUD_B2FC1819C8CA_MD

- Kind: `integration`
- Source: `packages/official-docs/sources/frameio/frameio-index-camera-to-cloud-b2fc1819c8ca.md`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_CAMERA_TO_CLOUD_B2FC1819C8CA_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_CONCEPTS_AND_FUNDAMENTALS_9BCD412BC63B_MD

- Kind: `integration`
- Source: `packages/official-docs/sources/frameio/frameio-index-concepts-and-fundamentals-9bcd412bc63b.md`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_CONCEPTS_AND_FUNDAMENTALS_9BCD412BC63B_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_GETTING_STARTED_3DFA49616EA6_MD

- Kind: `integration`
- Source: `packages/official-docs/sources/frameio/frameio-index-getting-started-3dfa49616ea6.md`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_GETTING_STARTED_3DFA49616EA6_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_INDEX_MD

- Kind: `integration`
- Source: `packages/official-docs/sources/frameio/frameio-index-index.md`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_INDEX_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_INTEGRATION_ARCHITECTURE_97B34B7BDE04_MD

- Kind: `integration`
- Source: `packages/official-docs/sources/frameio/frameio-index-integration-architecture-97b34b7bde04.md`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_INTEGRATION_ARCHITECTURE_97B34B7BDE04_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_OVERVIEW_78FE336B397D_MD

- Kind: `integration`
- Source: `packages/official-docs/sources/frameio/frameio-index-overview-78fe336b397d.md`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_OVERVIEW_78FE336B397D_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_OVERVIEW_986B9FE4C554_MD

- Kind: `integration`
- Source: `packages/official-docs/sources/frameio/frameio-index-overview-986b9fe4c554.md`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_OVERVIEW_986B9FE4C554_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_PLATFORM_8CE069F0AABF_MD

- Kind: `integration`
- Source: `packages/official-docs/sources/frameio/frameio-index-platform-8ce069f0aabf.md`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_PLATFORM_8CE069F0AABF_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_QUICK_START_F0A3A5D7ABDD_MD

- Kind: `integration`
- Source: `packages/official-docs/sources/frameio/frameio-index-quick-start-f0a3a5d7abdd.md`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_QUICK_START_F0A3A5D7ABDD_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_THE_ZEN_OF_CAMERA_TO_CLOUD_697D97916AA8_MD

- Kind: `integration`
- Source: `packages/official-docs/sources/frameio/frameio-index-the-zen-of-camera-to-cloud-697d97916aa8.md`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_THE_ZEN_OF_CAMERA_TO_CLOUD_697D97916AA8_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_WELCOME_A6124623DE49_MD

- Kind: `integration`
- Source: `packages/official-docs/sources/frameio/frameio-index-welcome-a6124623de49.md`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_WELCOME_A6124623DE49_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_WELCOME_DBE3168D23AB_MD

- Kind: `integration`
- Source: `packages/official-docs/sources/frameio/frameio-index-welcome-dbe3168d23ab.md`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_INDEX_WELCOME_DBE3168D23AB_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_OVERVIEW_MD

- Kind: `integration`
- Source: `packages/official-docs/sources/frameio/frameio-overview.md`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_FRAMEIO_FRAMEIO_OVERVIEW_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_GITHUB_GITHUB_ACTIONS_OIDC_MD

- Kind: `source`
- Source: `packages/official-docs/sources/github/github-actions-oidc.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_GITHUB_GITHUB_ACTIONS_OIDC_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_GITHUB_GITHUB_WORKFLOW_PERMISSIONS_MD

- Kind: `source`
- Source: `packages/official-docs/sources/github/github-workflow-permissions.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_GITHUB_GITHUB_WORKFLOW_PERMISSIONS_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_IETF_RFC_2104_HMAC_MD

- Kind: `source`
- Source: `packages/official-docs/sources/ietf/rfc-2104-hmac.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_IETF_RFC_2104_HMAC_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_IETF_RFC_9110_HTTP_SEMANTICS_MD

- Kind: `source`
- Source: `packages/official-docs/sources/ietf/rfc-9110-http-semantics.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_IETF_RFC_9110_HTTP_SEMANTICS_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_INERTIA_INERTIA_FORMS_MD

- Kind: `source`
- Source: `packages/official-docs/sources/inertia/inertia-forms.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_INERTIA_INERTIA_FORMS_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_ISO_ISO_12207_2026_PUBLIC_SCOPE_MD

- Kind: `source`
- Source: `packages/official-docs/sources/iso/iso-12207-2026-public-scope.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_ISO_ISO_12207_2026_PUBLIC_SCOPE_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_ISO_ISO_15288_CURRENT_SYSTEM_MD

- Kind: `source`
- Source: `packages/official-docs/sources/iso/iso-15288-current-system.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_ISO_ISO_15288_CURRENT_SYSTEM_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_ISO_ISO_29148_REQUIREMENTS_MD

- Kind: `source`
- Source: `packages/official-docs/sources/iso/iso-29148-requirements.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_ISO_ISO_29148_REQUIREMENTS_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_ISO_ISO_9241_11_CONTEXT_OF_USE_MD

- Kind: `source`
- Source: `packages/official-docs/sources/iso/iso-9241-11-context-of-use.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_ISO_ISO_9241_11_CONTEXT_OF_USE_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_ISO_ISO_9241_210_CONTEXT_OF_USE_MD

- Kind: `source`
- Source: `packages/official-docs/sources/iso/iso-9241-210-context-of-use.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_ISO_ISO_9241_210_CONTEXT_OF_USE_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_JSON_SCHEMA_JSON_SCHEMA_2020_12_VALIDATION_MD

- Kind: `source`
- Source: `packages/official-docs/sources/json-schema/json-schema-2020-12-validation.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_JSON_SCHEMA_JSON_SCHEMA_2020_12_VALIDATION_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_AI_INTEGRATIONS_C04C95A5656E_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-index-ai-integrations-c04c95a5656e.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_AI_INTEGRATIONS_C04C95A5656E_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_CHANGELOG_BF1F22BF7D10_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-index-changelog-bf1f22bf7d10.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_CHANGELOG_BF1F22BF7D10_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_COMMAND_LINE_F4DFAEC192A5_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-index-command-line-f4dfaec192a5.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_COMMAND_LINE_F4DFAEC192A5_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_CUSTOM_DRIVERS_018F35208D0E_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-index-custom-drivers-018f35208d0e.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_CUSTOM_DRIVERS_018F35208D0E_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_DATABASES_17D73A8AE59B_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-index-databases-17d73a8ae59b.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_DATABASES_17D73A8AE59B_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_DIRECTORIES_AND_FILES_709CA539AF78_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-index-directories-and-files-709ca539af78.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_DIRECTORIES_AND_FILES_709CA539AF78_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_DUMPS_7D561D7A2237_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-index-dumps-7d561d7a2237.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_DUMPS_7D561D7A2237_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_INDEX_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-index-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_INDEX_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_INSTALLATION_E0A33A7C4421_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-index-installation-e0a33a7c4421.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_INSTALLATION_E0A33A7C4421_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_LARAVEL_5EF9EE19576A_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-index-laravel-5ef9ee19576a.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_LARAVEL_5EF9EE19576A_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_LOG_VIEWER_F05824B1F00F_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-index-log-viewer-f05824b1f00f.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_LOG_VIEWER_F05824B1F00F_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_PROFILER_4FF180DF36E5_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-index-profiler-4ff180df36e5.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_PROFILER_4FF180DF36E5_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_SHORTCUTS_303A17FF6E1A_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-index-shortcuts-303a17ff6e1a.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_SHORTCUTS_303A17FF6E1A_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_SITES_FBF17879B957_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-index-sites-fbf17879b957.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_SITES_FBF17879B957_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_SOCIAL_AUTHENTICATION_EA561A91E2C3_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-index-social-authentication-ea561a91e2c3.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_SOCIAL_AUTHENTICATION_EA561A91E2C3_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_SUPPORTED_FRAMEWORKS_3023D1FADA28_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-index-supported-frameworks-3023d1fada28.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_SUPPORTED_FRAMEWORKS_3023D1FADA28_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_TINKER_06EA792D2BDE_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-index-tinker-06ea792d2bde.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_TINKER_06EA792D2BDE_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_UPDATES_2EB65EBE2E5C_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-index-updates-2eb65ebe2e5c.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_UPDATES_2EB65EBE2E5C_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_WORDPRESS_D27CE5FF379D_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-index-wordpress-d27ce5ff379d.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_WORDPRESS_D27CE5FF379D_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_XDEBUG_0CD5367EA719_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-index-xdebug-0cd5367ea719.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_XDEBUG_0CD5367EA719_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_XDEBUG_DETECTION_76613E5D0937_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-index-xdebug-detection-76613e5d0937.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INDEX_XDEBUG_DETECTION_76613E5D0937_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INSTALLATION_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-installation.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_INSTALLATION_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_SERVICES_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/herd-services.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_HERD_SERVICES_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_LARAVEL_13_DATABASE_TESTING_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/laravel-13-database-testing.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_LARAVEL_13_DATABASE_TESTING_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_LARAVEL_13_DEPLOYMENT_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/laravel-13-deployment.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_LARAVEL_13_DEPLOYMENT_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_LARAVEL_13_DOCUMENTATION_INDEX_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/laravel-13-documentation-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_LARAVEL_13_DOCUMENTATION_INDEX_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_LARAVEL_13_DUSK_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/laravel-13-dusk.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_LARAVEL_13_DUSK_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_LARAVEL_13_HTTP_TESTS_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/laravel-13-http-tests.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_LARAVEL_13_HTTP_TESTS_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_LARAVEL_13_MIGRATIONS_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/laravel-13-migrations.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_LARAVEL_13_MIGRATIONS_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_LARAVEL_13_QUEUES_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/laravel-13-queues.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_LARAVEL_13_QUEUES_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_LARAVEL_13_RELEASES_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/laravel-13-releases.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_LARAVEL_13_RELEASES_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_LARAVEL_13_TESTING_MD

- Kind: `source`
- Source: `packages/official-docs/sources/laravel/laravel-13-testing.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_LARAVEL_LARAVEL_13_TESTING_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_BUILD_SERVER_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-build-server.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_BUILD_SERVER_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_CLIENT_BEST_PRACTICES_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-client-best-practices.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_CLIENT_BEST_PRACTICES_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_ANTITRUST_POLICY_8A629300226F_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-antitrust-policy-8a629300226f.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_ANTITRUST_POLICY_8A629300226F_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_AUTHORIZATION_CHARTER_15EFACF5020A_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-authorization-charter-15efacf5020a.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_AUTHORIZATION_CHARTER_15EFACF5020A_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_CONTRIBUTING_TO_MCP_B4F0524163EE_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-contributing-to-mcp-b4f0524163ee.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_CONTRIBUTING_TO_MCP_B4F0524163EE_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_CONTRIBUTOR_COMMUNICATION_32BE9B01FD6C_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-contributor-communication-32be9b01fd6c.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_CONTRIBUTOR_COMMUNICATION_32BE9B01FD6C_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_CONTRIBUTOR_LADDER_3FB5B2583D62_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-contributor-ladder-3fb5b2583d62.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_CONTRIBUTOR_LADDER_3FB5B2583D62_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_DESIGN_PRINCIPLES_9D4A571DE1C1_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-design-principles-9d4a571de1c1.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_DESIGN_PRINCIPLES_9D4A571DE1C1_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_ENTERPRISE_MANAGED_AUTHORIZATION_CHARTER_D6E08C5697FF_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-enterprise-managed-authorization-charter-d6e08c5697ff.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_ENTERPRISE_MANAGED_AUTHORIZATION_CHARTER_D6E08C5697FF_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_FEATURE_LIFECYCLE_AND_DEPRECATION_POLICY_0D6493A6FB41_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-feature-lifecycle-and-deprecation-policy-0d6493a6fb41.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_FEATURE_LIFECYCLE_AND_DEPRECATION_POLICY_0D6493A6FB41_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_FILE_UPLOADS_CHARTER_5AF1D72D80D6_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-file-uploads-charter-5af1d72d80d6.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_FILE_UPLOADS_CHARTER_5AF1D72D80D6_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_FINANCIAL_SERVICES_CHARTER_EB0104A3E9C5_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-financial-services-charter-eb0104a3e9c5.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_FINANCIAL_SERVICES_CHARTER_EB0104A3E9C5_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_GOVERNANCE_AND_STEWARDSHIP_0C31987CC703_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-governance-and-stewardship-0c31987cc703.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_GOVERNANCE_AND_STEWARDSHIP_0C31987CC703_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_GROUP_CHARTER_TEMPLATE_A477C7DB40A7_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-group-charter-template-a477c7db40a7.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_GROUP_CHARTER_TEMPLATE_A477C7DB40A7_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_INDEX_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-index.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_INDEX_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_INSPECTOR_V2_WORKING_GROUP_CHARTER_637998BC3BEA_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-inspector-v2-working-group-charter-637998bc3bea.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_INSPECTOR_V2_WORKING_GROUP_CHARTER_637998BC3BEA_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_INTERCEPTORS_CHARTER_081A70558842_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-interceptors-charter-081a70558842.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_INTERCEPTORS_CHARTER_081A70558842_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_PRIMITIVE_GROUPING_CHARTER_76C2E7FC03D3_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-primitive-grouping-charter-76c2e7fc03d3.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_PRIMITIVE_GROUPING_CHARTER_76C2E7FC03D3_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_REGISTRY_CHARTER_0FD8B78D9B00_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-registry-charter-0fd8b78d9b00.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_REGISTRY_CHARTER_0FD8B78D9B00_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_SDK_TIERING_SYSTEM_8871EFE552AF_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-sdk-tiering-system-8871efe552af.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_SDK_TIERING_SYSTEM_8871EFE552AF_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_SDK_WORKING_GROUP_CHARTER_96B06E5EA37D_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-sdk-working-group-charter-96b06e5ea37d.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_SDK_WORKING_GROUP_CHARTER_96B06E5EA37D_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_SECURITY_CHARTER_08E36BC99DCF_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-security-charter-08e36bc99dcf.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_SECURITY_CHARTER_08E36BC99DCF_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_SECURITY_POLICY_7C547E02C8FE_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-security-policy-7c547e02c8fe.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_SECURITY_POLICY_7C547E02C8FE_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_SEP_GUIDELINES_4D8BD4757298_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-sep-guidelines-4d8bd4757298.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_SEP_GUIDELINES_4D8BD4757298_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_SERVER_CARD_CHARTER_F31927F874B4_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-server-card-charter-f31927f874b4.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_SERVER_CARD_CHARTER_F31927F874B4_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_SKILLS_OVER_MCP_CHARTER_2D591C4B335D_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-skills-over-mcp-charter-2d591c4b335d.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_SKILLS_OVER_MCP_CHARTER_2D591C4B335D_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_TOOL_ANNOTATIONS_CHARTER_975A5DC40CE1_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-tool-annotations-charter-975a5dc40ce1.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_TOOL_ANNOTATIONS_CHARTER_975A5DC40CE1_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_TRIGGERS_AND_EVENTS_CHARTER_93371E294115_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-index-triggers-and-events-charter-93371e294115.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INDEX_TRIGGERS_AND_EVENTS_CHARTER_93371E294115_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INTRO_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-intro.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_INTRO_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_SECURITY_MD

- Kind: `source`
- Source: `packages/official-docs/sources/mcp/mcp-security.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_MCP_MCP_SECURITY_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_NIST_NIST_FIPS_180_4_SHA2_MD

- Kind: `source`
- Source: `packages/official-docs/sources/nist/nist-fips-180-4-sha2.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_NIST_NIST_FIPS_180_4_SHA2_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_NIST_NIST_SP_800_53_R5_PUBLIC_SCOPE_MD

- Kind: `source`
- Source: `packages/official-docs/sources/nist/nist-sp-800-53-r5-public-scope.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_NIST_NIST_SP_800_53_R5_PUBLIC_SCOPE_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_NODEJS_NODEJS_CRYPTO_MD

- Kind: `source`
- Source: `packages/official-docs/sources/nodejs/nodejs-crypto.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_NODEJS_NODEJS_CRYPTO_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_NPM_NPM_PACKAGE_JSON_MD

- Kind: `source`
- Source: `packages/official-docs/sources/npm/npm-package-json.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_NPM_NPM_PACKAGE_JSON_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_NPM_NPM_PACKAGE_LOCK_MD

- Kind: `source`
- Source: `packages/official-docs/sources/npm/npm-package-lock.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_NPM_NPM_PACKAGE_LOCK_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_NPM_NPM_PUBLISH_MD

- Kind: `source`
- Source: `packages/official-docs/sources/npm/npm-publish.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_NPM_NPM_PUBLISH_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_NPM_NPM_SEMANTIC_VERSIONING_MD

- Kind: `source`
- Source: `packages/official-docs/sources/npm/npm-semantic-versioning.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_NPM_NPM_SEMANTIC_VERSIONING_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_NPM_NPM_UNPUBLISH_MD

- Kind: `source`
- Source: `packages/official-docs/sources/npm/npm-unpublish.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_NPM_NPM_UNPUBLISH_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_OWASP_OWASP_AUTHORIZATION_CHEAT_SHEET_MD

- Kind: `source`
- Source: `packages/official-docs/sources/owasp/owasp-authorization-cheat-sheet.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_OWASP_OWASP_AUTHORIZATION_CHEAT_SHEET_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_OWASP_OWASP_SAMM_ABOUT_MD

- Kind: `source`
- Source: `packages/official-docs/sources/owasp/owasp-samm-about.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_OWASP_OWASP_SAMM_ABOUT_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_PHP_PHP_SUPPORTED_VERSIONS_MD

- Kind: `source`
- Source: `packages/official-docs/sources/php/php-supported-versions.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_PHP_PHP_SUPPORTED_VERSIONS_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_SHADCN_SHADCN_INTRODUCTION_MD

- Kind: `source`
- Source: `packages/official-docs/sources/shadcn/shadcn-introduction.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_SHADCN_SHADCN_INTRODUCTION_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_SHOPIFY_SHOPIFY_OS2_MD

- Kind: `source`
- Source: `packages/official-docs/sources/shopify/shopify-os2.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_SHOPIFY_SHOPIFY_OS2_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_SHOPIFY_SHOPIFY_THEME_CHECK_COMMANDS_MD

- Kind: `source`
- Source: `packages/official-docs/sources/shopify/shopify-theme-check-commands.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_SHOPIFY_SHOPIFY_THEME_CHECK_COMMANDS_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_SHOPIFY_SHOPIFY_THEME_CHECK_CONFIG_MD

- Kind: `source`
- Source: `packages/official-docs/sources/shopify/shopify-theme-check-config.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_SHOPIFY_SHOPIFY_THEME_CHECK_CONFIG_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_SHOPIFY_SHOPIFY_THEME_CHECK_MD

- Kind: `source`
- Source: `packages/official-docs/sources/shopify/shopify-theme-check.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_SHOPIFY_SHOPIFY_THEME_CHECK_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_TAILWIND_TAILWIND_RESPONSIVE_DESIGN_MD

- Kind: `source`
- Source: `packages/official-docs/sources/tailwind/tailwind-responsive-design.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_TAILWIND_TAILWIND_RESPONSIVE_DESIGN_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_TAILWIND_TAILWIND_THEME_MD

- Kind: `source`
- Source: `packages/official-docs/sources/tailwind/tailwind-theme.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_TAILWIND_TAILWIND_THEME_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_TAILWIND_TAILWIND_UTILITY_FIRST_MD

- Kind: `source`
- Source: `packages/official-docs/sources/tailwind/tailwind-utility-first.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_TAILWIND_TAILWIND_UTILITY_FIRST_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_WAI_WAI_ARIA_APG_MD

- Kind: `source`
- Source: `packages/official-docs/sources/wai/wai-aria-apg.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_WAI_WAI_ARIA_APG_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_WAI_WAI_INVOLVING_USERS_MD

- Kind: `source`
- Source: `packages/official-docs/sources/wai/wai-involving-users.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_WAI_WAI_INVOLVING_USERS_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_WCAG_WCAG_22_SPEC_MD

- Kind: `source`
- Source: `packages/official-docs/sources/wcag/wcag-22-spec.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_WCAG_WCAG_22_SPEC_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_WCAG_WCAG_NEW_IN_22_MD

- Kind: `source`
- Source: `packages/official-docs/sources/wcag/wcag-new-in-22.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_WCAG_WCAG_NEW_IN_22_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_WCAG_WCAG_OVERVIEW_MD

- Kind: `source`
- Source: `packages/official-docs/sources/wcag/wcag-overview.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_WCAG_WCAG_OVERVIEW_MD`

### SURFACE-PACKAGES_OFFICIAL_DOCS_SOURCES_WHATWG_HTML_LIVING_STANDARD_MD

- Kind: `source`
- Source: `packages/official-docs/sources/whatwg/html-living-standard.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_OFFICIAL_DOCS_SOURCES_WHATWG_HTML_LIVING_STANDARD_MD`

### SURFACE-PACKAGES_SCHEMAS_AUTHORITY_REF_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/authority-ref.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_AUTHORITY_REF_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_AUTHORITY_SOURCE_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/authority-source.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_AUTHORITY_SOURCE_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_BRIEF_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/brief.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_BRIEF_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_CAPABILITY_CATALOG_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/capability-catalog.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_CAPABILITY_CATALOG_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_CONFIG_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/config.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_CONFIG_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_CURSOR_AUDIT_EVENT_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/cursor-audit-event.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_CURSOR_AUDIT_EVENT_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_CURSOR_AUDIT_SESSION_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/cursor-audit-session.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_CURSOR_AUDIT_SESSION_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_BOUNDARY_JOURNEY_EXCEPTION_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-boundary-journey-exception.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_BOUNDARY_JOURNEY_EXCEPTION_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_CLIENT_HANDOFF_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-client-handoff.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_CLIENT_HANDOFF_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_CRITICAL_JOURNEYS_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-critical-journeys.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_CRITICAL_JOURNEYS_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_DECISION_RECORD_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-decision-record.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_DECISION_RECORD_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_DECISION_REGISTRY_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-decision-registry.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_DECISION_REGISTRY_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_DESIGN_CONSTITUTION_DECISION_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-design-constitution-decision.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_DESIGN_CONSTITUTION_DECISION_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_DESIGN_CONSTITUTION_RED_TEAM_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-design-constitution-red-team.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_DESIGN_CONSTITUTION_RED_TEAM_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_DESIGN_RATIONALE_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-design-rationale.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_DESIGN_RATIONALE_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_DESIGN_STANDARDS_DECISION_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-design-standards-decision.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_DESIGN_STANDARDS_DECISION_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_EDUCATION_BRIEF_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-education-brief.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_EDUCATION_BRIEF_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_EXISTING_SYSTEMS_MAP_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-existing-systems-map.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_EXISTING_SYSTEMS_MAP_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_FEATURE_OFFICIAL_DOC_REFS_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-feature-official-doc-refs.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_FEATURE_OFFICIAL_DOC_REFS_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_FUTURE_STATE_SPEC_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-future-state-spec.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_FUTURE_STATE_SPEC_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_IMPLEMENTATION_TRACE_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-implementation-trace.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_IMPLEMENTATION_TRACE_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_LAYOUT_CAPTURE_REPORT_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-layout-capture-report.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_LAYOUT_CAPTURE_REPORT_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_PO_CHAT_AUDIT_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-po-chat-audit.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_PO_CHAT_AUDIT_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_POLICY_WAIVER_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-policy-waiver.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_POLICY_WAIVER_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_PROTOTYPE_PLAN_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-prototype-plan.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_PROTOTYPE_PLAN_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_PROTOTYPE_STATE_MATRIX_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-prototype-state-matrix.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_PROTOTYPE_STATE_MATRIX_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_REFACTOR_TECHNICAL_DEBT_REVIEW_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-refactor-technical-debt-review.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_REFACTOR_TECHNICAL_DEBT_REVIEW_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_RESEARCH_STANDARDS_SNAPSHOT_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-research-standards-snapshot.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_RESEARCH_STANDARDS_SNAPSHOT_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_ROLE_REGISTRY_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-role-registry.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_ROLE_REGISTRY_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_SCREEN_SPEC_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-screen-spec.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_SCREEN_SPEC_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_VIABILITY_AUDIT_REPORT_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-viability-audit-report.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_VIABILITY_AUDIT_REPORT_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_VISUAL_IDENTITY_SPEC_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-visual-identity-spec.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_VISUAL_IDENTITY_SPEC_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_VISUAL_REVIEW_RUBRIC_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-visual-review-rubric.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_VISUAL_REVIEW_RUBRIC_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_DELIVERY_WORKPLACE_VALIDATION_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/delivery-workplace-validation.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_DELIVERY_WORKPLACE_VALIDATION_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_EVIDENCE_RECEIPT_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/evidence-receipt.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_EVIDENCE_RECEIPT_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_EXECUTION_LEASE_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/execution-lease.schema.json`
- Disposition: `quarantine`
- Support: `deprecated`
- Owner: `delivery_os_maintainer`
- Lifecycle: 2.x compatibility window; remove after migration and rollback verification
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-PACKAGES_SCHEMAS_IMPLEMENTATION_CLAIM_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/implementation-claim.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_IMPLEMENTATION_CLAIM_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_INTERVIEW_DOMAINS_YAML

- Kind: `schema`
- Source: `packages/schemas/interview-domains.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_INTERVIEW_DOMAINS_YAML`

### SURFACE-PACKAGES_SCHEMAS_INTERVIEW_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/interview.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_INTERVIEW_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_OFFICIAL_DOC_REF_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/official-doc-ref.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_OFFICIAL_DOC_REF_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_PROGRESS_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/progress.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_PROGRESS_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_PROOF_REGISTRY_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/proof-registry.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_PROOF_REGISTRY_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_QUESTION_REQUEST_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/question-request.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_QUESTION_REQUEST_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_REGISTRY_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/registry.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_REGISTRY_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_RESUMED_ANSWER_ENVELOPE_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/resumed-answer-envelope.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_RESUMED_ANSWER_ENVELOPE_SCHEMA_JSON`

### SURFACE-PACKAGES_SCHEMAS_RUNTIME_ENVIRONMENT_SCHEMA_JSON

- Kind: `schema`
- Source: `packages/schemas/runtime-environment.schema.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_SCHEMAS_RUNTIME_ENVIRONMENT_SCHEMA_JSON`

### SURFACE-PACKAGES_TEMPLATES_DELIVERY_CONFIG_YAML

- Kind: `template`
- Source: `packages/templates/delivery.config.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DELIVERY_CONFIG_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_README_MD

- Kind: `template`
- Source: `packages/templates/docs/delivery/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_README_MD`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_REVIEW_INDEX_MD

- Kind: `template`
- Source: `packages/templates/docs/delivery/REVIEW-INDEX.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_REVIEW_INDEX_MD`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_APPROVALS_FRAMEIO_RECONCILIATION_MD

- Kind: `template`
- Source: `packages/templates/docs/delivery/approvals/frameio-reconciliation.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_APPROVALS_FRAMEIO_RECONCILIATION_MD`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_APPROVALS_POLICY_WAIVER_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/approvals/policy-waiver.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_APPROVALS_POLICY_WAIVER_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_DECISIONS_DEC_001_EXAMPLE_INTERNAL_DECISION_RECORD_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/decisions/DEC-001-example/internal/decision-record.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_DECISIONS_DEC_001_EXAMPLE_INTERNAL_DECISION_RECORD_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_DISCOVERY_CRITICAL_JOURNEYS_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/discovery/critical-journeys.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_DISCOVERY_CRITICAL_JOURNEYS_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_DISCOVERY_EXISTING_SYSTEMS_MAP_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/discovery/existing-systems-map.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_DISCOVERY_EXISTING_SYSTEMS_MAP_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_DISCOVERY_WORKPLACE_VALIDATION_MEETING_MD

- Kind: `template`
- Source: `packages/templates/docs/delivery/discovery/workplace-validation-meeting.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_DISCOVERY_WORKPLACE_VALIDATION_MEETING_MD`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_DISCOVERY_WORKPLACE_VALIDATION_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/discovery/workplace-validation.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_DISCOVERY_WORKPLACE_VALIDATION_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_DOCUMENTATION_FIRST_POLICY_MD

- Kind: `template`
- Source: `packages/templates/docs/delivery/documentation-first-policy.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_DOCUMENTATION_FIRST_POLICY_MD`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_EDUCATION_EDUCATION_BRIEF_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/education/education-brief.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_EDUCATION_EDUCATION_BRIEF_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_FEATURES_FEATURE_001_CHECKOUT_SUBMIT_INTERNAL_DESIGN_RATIONALE_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/features/Feature-001-checkout-submit/internal/design-rationale.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_FEATURES_FEATURE_001_CHECKOUT_SUBMIT_INTERNAL_DESIGN_RATIONALE_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_FEATURES_FEATURE_001_CHECKOUT_SUBMIT_INTERNAL_FEATURE_SPEC_MD

- Kind: `template`
- Source: `packages/templates/docs/delivery/features/Feature-001-checkout-submit/internal/feature-spec.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_FEATURES_FEATURE_001_CHECKOUT_SUBMIT_INTERNAL_FEATURE_SPEC_MD`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_FEATURES_FEATURE_001_CHECKOUT_SUBMIT_INTERNAL_OFFICIAL_DOC_REFS_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/features/Feature-001-checkout-submit/internal/official-doc-refs.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_FEATURES_FEATURE_001_CHECKOUT_SUBMIT_INTERNAL_OFFICIAL_DOC_REFS_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_FEATURES_FEATURE_001_CHECKOUT_SUBMIT_REVIEW_FEATURE_SUMMARY_MD

- Kind: `template`
- Source: `packages/templates/docs/delivery/features/Feature-001-checkout-submit/review/feature-summary.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_FEATURES_FEATURE_001_CHECKOUT_SUBMIT_REVIEW_FEATURE_SUMMARY_MD`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_FOLDER_MAP_MD

- Kind: `template`
- Source: `packages/templates/docs/delivery/folder-map.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_FOLDER_MAP_MD`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_FUTURE_STATE_FUTURE_STATE_SPEC_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/future-state/future-state-spec.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_FUTURE_STATE_FUTURE_STATE_SPEC_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_GUIDES_STAKEHOLDER_WALKTHROUGH_RECORDING_MD

- Kind: `template`
- Source: `packages/templates/docs/delivery/guides/stakeholder-walkthrough-recording.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_GUIDES_STAKEHOLDER_WALKTHROUGH_RECORDING_MD`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_HANDOFF_CLIENT_HANDOFF_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/handoff/client-handoff.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_HANDOFF_CLIENT_HANDOFF_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_IMPLEMENTATION_IMPLEMENTATION_TRACE_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/implementation/implementation-trace.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_IMPLEMENTATION_IMPLEMENTATION_TRACE_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_JOURNEYS_JOURNEY_001_CHECKOUT_ORDER_CONFIRMATION_BOUNDARY_JOURNEY_EXCEPTION_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/journeys/Journey-001-checkout-order-confirmation/boundary-journey-exception.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_JOURNEYS_JOURNEY_001_CHECKOUT_ORDER_CONFIRMATION_BOUNDARY_JOURNEY_EXCEPTION_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_JOURNEYS_JOURNEY_001_CHECKOUT_ORDER_CONFIRMATION_INTERNAL_CLIENT_PDF_MANIFEST_MD

- Kind: `template`
- Source: `packages/templates/docs/delivery/journeys/Journey-001-checkout-order-confirmation/internal/client-pdf-manifest.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_JOURNEYS_JOURNEY_001_CHECKOUT_ORDER_CONFIRMATION_INTERNAL_CLIENT_PDF_MANIFEST_MD`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_JOURNEYS_JOURNEY_001_CHECKOUT_ORDER_CONFIRMATION_INTERNAL_CLIENT_PDF_SOURCE_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/journeys/Journey-001-checkout-order-confirmation/internal/client-pdf-source.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_JOURNEYS_JOURNEY_001_CHECKOUT_ORDER_CONFIRMATION_INTERNAL_CLIENT_PDF_SOURCE_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_JOURNEYS_JOURNEY_001_CHECKOUT_ORDER_CONFIRMATION_INTERNAL_JOURNEY_SPEC_MD

- Kind: `template`
- Source: `packages/templates/docs/delivery/journeys/Journey-001-checkout-order-confirmation/internal/journey-spec.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_JOURNEYS_JOURNEY_001_CHECKOUT_ORDER_CONFIRMATION_INTERNAL_JOURNEY_SPEC_MD`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_JOURNEYS_JOURNEY_001_CHECKOUT_ORDER_CONFIRMATION_INTERNAL_VISUAL_FLOW_MMD

- Kind: `template`
- Source: `packages/templates/docs/delivery/journeys/Journey-001-checkout-order-confirmation/internal/visual-flow.mmd`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_JOURNEYS_JOURNEY_001_CHECKOUT_ORDER_CONFIRMATION_INTERNAL_VISUAL_FLOW_MMD`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_JOURNEYS_JOURNEY_001_CHECKOUT_ORDER_CONFIRMATION_INTERNAL_WALKTHROUGH_SCRIPT_MD

- Kind: `template`
- Source: `packages/templates/docs/delivery/journeys/Journey-001-checkout-order-confirmation/internal/walkthrough-script.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_JOURNEYS_JOURNEY_001_CHECKOUT_ORDER_CONFIRMATION_INTERNAL_WALKTHROUGH_SCRIPT_MD`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_JOURNEYS_JOURNEY_001_CHECKOUT_ORDER_CONFIRMATION_INTERNAL_WALKTHROUGH_SOURCE_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/journeys/Journey-001-checkout-order-confirmation/internal/walkthrough-source.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_JOURNEYS_JOURNEY_001_CHECKOUT_ORDER_CONFIRMATION_INTERNAL_WALKTHROUGH_SOURCE_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_JOURNEYS_JOURNEY_001_CHECKOUT_ORDER_CONFIRMATION_INTERNAL_WALKTHROUGH_TRANSCRIPT_MD

- Kind: `template`
- Source: `packages/templates/docs/delivery/journeys/Journey-001-checkout-order-confirmation/internal/walkthrough-transcript.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_JOURNEYS_JOURNEY_001_CHECKOUT_ORDER_CONFIRMATION_INTERNAL_WALKTHROUGH_TRANSCRIPT_MD`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_JOURNEYS_JOURNEY_001_CHECKOUT_ORDER_CONFIRMATION_REVIEW_JOURNEY_CLIENT_DA_MD

- Kind: `template`
- Source: `packages/templates/docs/delivery/journeys/Journey-001-checkout-order-confirmation/review/journey-client.da.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_JOURNEYS_JOURNEY_001_CHECKOUT_ORDER_CONFIRMATION_REVIEW_JOURNEY_CLIENT_DA_MD`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_JOURNEYS_JOURNEY_001_INVITE_ONLY_REGISTRATION_REVIEW_STAKEHOLDER_WALKTHROUGH_SIGNOFF_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/journeys/Journey-001-invite-only-registration/review/stakeholder-walkthrough-signoff.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_JOURNEYS_JOURNEY_001_INVITE_ONLY_REGISTRATION_REVIEW_STAKEHOLDER_WALKTHROUGH_SIGNOFF_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_JOURNEYS_JOURNEY_001_INTERNAL_DESIGN_RATIONALE_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/journeys/Journey-001/internal/design-rationale.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_JOURNEYS_JOURNEY_001_INTERNAL_DESIGN_RATIONALE_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_LEGACY_SOURCE_MAP_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/legacy-source-map.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_LEGACY_SOURCE_MAP_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_PROGRESS_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/progress.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_PROGRESS_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_PROTOTYPE_PROTOTYPE_PLAN_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/prototype/prototype-plan.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_PROTOTYPE_PROTOTYPE_PLAN_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_PROTOTYPE_PROTOTYPE_STATE_MATRIX_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/prototype/prototype-state-matrix.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_PROTOTYPE_PROTOTYPE_STATE_MATRIX_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_REGISTRY_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/registry.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_REGISTRY_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_RESEARCH_DESIGN_STANDARDS_DECISION_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/research/design-standards-decision.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_RESEARCH_DESIGN_STANDARDS_DECISION_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_RESEARCH_DESIGN_TOKENS_JSON

- Kind: `template`
- Source: `packages/templates/docs/delivery/research/design-tokens.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_RESEARCH_DESIGN_TOKENS_JSON`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_RESEARCH_ROLE_REGISTRY_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/research/role-registry.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_RESEARCH_ROLE_REGISTRY_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_RESEARCH_STANDARDS_SNAPSHOT_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/research/standards-snapshot.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_RESEARCH_STANDARDS_SNAPSHOT_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_RESEARCH_VISUAL_IDENTITY_SPEC_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/research/visual-identity-spec.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_RESEARCH_VISUAL_IDENTITY_SPEC_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_REVIEWS_REFACTOR_TECHNICAL_DEBT_REVIEW_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/reviews/refactor-technical-debt-review.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_REVIEWS_REFACTOR_TECHNICAL_DEBT_REVIEW_YAML`

### SURFACE-PACKAGES_TEMPLATES_DOCS_DELIVERY_REVIEWS_VISUAL_REVIEW_RUBRIC_YAML

- Kind: `template`
- Source: `packages/templates/docs/delivery/reviews/visual-review-rubric.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_DOCS_DELIVERY_REVIEWS_VISUAL_REVIEW_RUBRIC_YAML`

### SURFACE-PACKAGES_TEMPLATES_GITHUB_WORKFLOWS_DELIVERY_OS_VALIDATE_YML

- Kind: `template`
- Source: `packages/templates/github/workflows/delivery-os-validate.yml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_GITHUB_WORKFLOWS_DELIVERY_OS_VALIDATE_YML`

### SURFACE-PACKAGES_TEMPLATES_GITIGNORE_DELIVERY_OS_APPEND

- Kind: `template`
- Source: `packages/templates/gitignore.delivery-os.append`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_GITIGNORE_DELIVERY_OS_APPEND`

### SURFACE-PACKAGES_TEMPLATES_GOLDEN_02_RESEARCH_STANDARDS_SNAPSHOT_YAML

- Kind: `template`
- Source: `packages/templates/golden/02_research/standards-snapshot.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_GOLDEN_02_RESEARCH_STANDARDS_SNAPSHOT_YAML`

### SURFACE-PACKAGES_TEMPLATES_GOLDEN_03_FUTURE_STATE_FUTURE_STATE_SPEC_YAML

- Kind: `template`
- Source: `packages/templates/golden/03_future_state/future-state-spec.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_GOLDEN_03_FUTURE_STATE_FUTURE_STATE_SPEC_YAML`

### SURFACE-PACKAGES_TEMPLATES_GOLDEN_04_PROTOTYPE_PROTOTYPE_PLAN_YAML

- Kind: `template`
- Source: `packages/templates/golden/04_prototype/prototype-plan.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_GOLDEN_04_PROTOTYPE_PROTOTYPE_PLAN_YAML`

### SURFACE-PACKAGES_TEMPLATES_GOLDEN_05_PROTOTYPE_PROTOTYPE_STATE_MATRIX_YAML

- Kind: `template`
- Source: `packages/templates/golden/05_prototype/prototype-state-matrix.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_GOLDEN_05_PROTOTYPE_PROTOTYPE_STATE_MATRIX_YAML`

### SURFACE-PACKAGES_TEMPLATES_GOLDEN_06_VISUAL_UX_ACCESSIBILITY_REVIEW_YAML

- Kind: `template`
- Source: `packages/templates/golden/06_visual_ux/accessibility-review.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_GOLDEN_06_VISUAL_UX_ACCESSIBILITY_REVIEW_YAML`

### SURFACE-PACKAGES_TEMPLATES_GOLDEN_06_VISUAL_UX_VISUAL_REVIEW_RUBRIC_YAML

- Kind: `template`
- Source: `packages/templates/golden/06_visual_ux/visual-review-rubric.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_GOLDEN_06_VISUAL_UX_VISUAL_REVIEW_RUBRIC_YAML`

### SURFACE-PACKAGES_TEMPLATES_GOLDEN_07_APPROVAL_FRAMEIO_RECONCILIATION_MD

- Kind: `template`
- Source: `packages/templates/golden/07_approval/frameio-reconciliation.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_GOLDEN_07_APPROVAL_FRAMEIO_RECONCILIATION_MD`

### SURFACE-PACKAGES_TEMPLATES_GOLDEN_08_IMPLEMENTATION_IMPLEMENTATION_TRACE_YAML

- Kind: `template`
- Source: `packages/templates/golden/08_implementation/implementation-trace.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_GOLDEN_08_IMPLEMENTATION_IMPLEMENTATION_TRACE_YAML`

### SURFACE-PACKAGES_TEMPLATES_GOLDEN_12_HANDOFF_CLIENT_HANDOFF_YAML

- Kind: `template`
- Source: `packages/templates/golden/12_handoff/client-handoff.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_GOLDEN_12_HANDOFF_CLIENT_HANDOFF_YAML`

### SURFACE-PACKAGES_TEMPLATES_GOLDEN_README_MD

- Kind: `template`
- Source: `packages/templates/golden/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_GOLDEN_README_MD`

### SURFACE-PACKAGES_TEMPLATES_GOLDEN_FEATURES_FEATURE_001_INTERNAL_FEATURE_SPEC_MD

- Kind: `template`
- Source: `packages/templates/golden/features/Feature-001/internal/feature-spec.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_GOLDEN_FEATURES_FEATURE_001_INTERNAL_FEATURE_SPEC_MD`

### SURFACE-PACKAGES_TEMPLATES_GOLDEN_FEATURES_FEATURE_001_INTERNAL_OFFICIAL_DOC_REFS_YAML

- Kind: `template`
- Source: `packages/templates/golden/features/Feature-001/internal/official-doc-refs.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_GOLDEN_FEATURES_FEATURE_001_INTERNAL_OFFICIAL_DOC_REFS_YAML`

### SURFACE-PACKAGES_TEMPLATES_GOLDEN_FEATURES_FEATURE_001_REVIEW_FEATURE_SUMMARY_MD

- Kind: `template`
- Source: `packages/templates/golden/features/Feature-001/review/feature-summary.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_GOLDEN_FEATURES_FEATURE_001_REVIEW_FEATURE_SUMMARY_MD`

### SURFACE-PACKAGES_TEMPLATES_GOLDEN_JOURNEYS_JOURNEY_001_INTERNAL_JOURNEY_SPEC_MD

- Kind: `template`
- Source: `packages/templates/golden/journeys/Journey-001/internal/journey-spec.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_GOLDEN_JOURNEYS_JOURNEY_001_INTERNAL_JOURNEY_SPEC_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_00_PROJECT_SETUP_README_MD

- Kind: `template`
- Source: `packages/templates/phases/00_project_setup/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_00_PROJECT_SETUP_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_00_PROJECT_SETUP_AI_COMMANDS_MD

- Kind: `template`
- Source: `packages/templates/phases/00_project_setup/ai-commands.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_00_PROJECT_SETUP_AI_COMMANDS_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_00_PROJECT_SETUP_INTERVIEW_GATE_YAML

- Kind: `template`
- Source: `packages/templates/phases/00_project_setup/interview-gate.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_00_PROJECT_SETUP_INTERVIEW_GATE_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_00_PROJECT_SETUP_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `template`
- Source: `packages/templates/phases/00_project_setup/official-doc-manifest.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_00_PROJECT_SETUP_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_00_PROJECT_SETUP_PRODUCT_OWNER_GUIDE_MD

- Kind: `template`
- Source: `packages/templates/phases/00_project_setup/product-owner-guide.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_00_PROJECT_SETUP_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_00_PROJECT_SETUP_SUBAGENTS_README_MD

- Kind: `template`
- Source: `packages/templates/phases/00_project_setup/subagents/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_00_PROJECT_SETUP_SUBAGENTS_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_00_PROJECT_SETUP_SUBAGENTS_DELIVERY_ORCHESTRATOR_MD

- Kind: `template`
- Source: `packages/templates/phases/00_project_setup/subagents/delivery-orchestrator.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_00_PROJECT_SETUP_SUBAGENTS_DELIVERY_ORCHESTRATOR_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_00_PROJECT_SETUP_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `template`
- Source: `packages/templates/phases/00_project_setup/subagents/delivery-verifier.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_00_PROJECT_SETUP_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_01_DISCOVERY_CURRENT_STATE_README_MD

- Kind: `template`
- Source: `packages/templates/phases/01_discovery_current_state/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_01_DISCOVERY_CURRENT_STATE_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_01_DISCOVERY_CURRENT_STATE_AI_COMMANDS_MD

- Kind: `template`
- Source: `packages/templates/phases/01_discovery_current_state/ai-commands.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_01_DISCOVERY_CURRENT_STATE_AI_COMMANDS_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_01_DISCOVERY_CURRENT_STATE_INTERVIEW_GATE_YAML

- Kind: `template`
- Source: `packages/templates/phases/01_discovery_current_state/interview-gate.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_01_DISCOVERY_CURRENT_STATE_INTERVIEW_GATE_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_01_DISCOVERY_CURRENT_STATE_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `template`
- Source: `packages/templates/phases/01_discovery_current_state/official-doc-manifest.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_01_DISCOVERY_CURRENT_STATE_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_01_DISCOVERY_CURRENT_STATE_PRODUCT_OWNER_GUIDE_MD

- Kind: `template`
- Source: `packages/templates/phases/01_discovery_current_state/product-owner-guide.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_01_DISCOVERY_CURRENT_STATE_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_01_DISCOVERY_CURRENT_STATE_SUBAGENTS_README_MD

- Kind: `template`
- Source: `packages/templates/phases/01_discovery_current_state/subagents/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_01_DISCOVERY_CURRENT_STATE_SUBAGENTS_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_01_DISCOVERY_CURRENT_STATE_SUBAGENTS_DELIVERY_DISCOVERY_MD

- Kind: `template`
- Source: `packages/templates/phases/01_discovery_current_state/subagents/delivery-discovery.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_01_DISCOVERY_CURRENT_STATE_SUBAGENTS_DELIVERY_DISCOVERY_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_01_DISCOVERY_CURRENT_STATE_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `template`
- Source: `packages/templates/phases/01_discovery_current_state/subagents/delivery-verifier.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_01_DISCOVERY_CURRENT_STATE_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_02_RESEARCH_AND_STANDARDS_README_MD

- Kind: `template`
- Source: `packages/templates/phases/02_research_and_standards/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_02_RESEARCH_AND_STANDARDS_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_02_RESEARCH_AND_STANDARDS_AI_COMMANDS_MD

- Kind: `template`
- Source: `packages/templates/phases/02_research_and_standards/ai-commands.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_02_RESEARCH_AND_STANDARDS_AI_COMMANDS_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_02_RESEARCH_AND_STANDARDS_INTERVIEW_GATE_YAML

- Kind: `template`
- Source: `packages/templates/phases/02_research_and_standards/interview-gate.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_02_RESEARCH_AND_STANDARDS_INTERVIEW_GATE_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_02_RESEARCH_AND_STANDARDS_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `template`
- Source: `packages/templates/phases/02_research_and_standards/official-doc-manifest.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_02_RESEARCH_AND_STANDARDS_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_02_RESEARCH_AND_STANDARDS_PRODUCT_OWNER_GUIDE_MD

- Kind: `template`
- Source: `packages/templates/phases/02_research_and_standards/product-owner-guide.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_02_RESEARCH_AND_STANDARDS_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_02_RESEARCH_AND_STANDARDS_SUBAGENTS_README_MD

- Kind: `template`
- Source: `packages/templates/phases/02_research_and_standards/subagents/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_02_RESEARCH_AND_STANDARDS_SUBAGENTS_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_02_RESEARCH_AND_STANDARDS_SUBAGENTS_DELIVERY_RESEARCH_STANDARDS_MD

- Kind: `template`
- Source: `packages/templates/phases/02_research_and_standards/subagents/delivery-research-standards.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_02_RESEARCH_AND_STANDARDS_SUBAGENTS_DELIVERY_RESEARCH_STANDARDS_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_02_RESEARCH_AND_STANDARDS_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `template`
- Source: `packages/templates/phases/02_research_and_standards/subagents/delivery-verifier.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_02_RESEARCH_AND_STANDARDS_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_README_MD

- Kind: `template`
- Source: `packages/templates/phases/03_future_state_journeys_features/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_AI_COMMANDS_MD

- Kind: `template`
- Source: `packages/templates/phases/03_future_state_journeys_features/ai-commands.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_AI_COMMANDS_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_INTERVIEW_GATE_YAML

- Kind: `template`
- Source: `packages/templates/phases/03_future_state_journeys_features/interview-gate.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_INTERVIEW_GATE_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `template`
- Source: `packages/templates/phases/03_future_state_journeys_features/official-doc-manifest.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_PRODUCT_OWNER_GUIDE_MD

- Kind: `template`
- Source: `packages/templates/phases/03_future_state_journeys_features/product-owner-guide.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_SUBAGENTS_README_MD

- Kind: `template`
- Source: `packages/templates/phases/03_future_state_journeys_features/subagents/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_SUBAGENTS_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_SUBAGENTS_DELIVERY_FUTURE_STATE_MD

- Kind: `template`
- Source: `packages/templates/phases/03_future_state_journeys_features/subagents/delivery-future-state.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_SUBAGENTS_DELIVERY_FUTURE_STATE_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `template`
- Source: `packages/templates/phases/03_future_state_journeys_features/subagents/delivery-verifier.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_04_WORKPLACE_JOURNEY_VALIDATION_README_MD

- Kind: `template`
- Source: `packages/templates/phases/04_workplace_journey_validation/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_04_WORKPLACE_JOURNEY_VALIDATION_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_04_WORKPLACE_JOURNEY_VALIDATION_AI_COMMANDS_MD

- Kind: `template`
- Source: `packages/templates/phases/04_workplace_journey_validation/ai-commands.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_04_WORKPLACE_JOURNEY_VALIDATION_AI_COMMANDS_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_04_WORKPLACE_JOURNEY_VALIDATION_INTERVIEW_GATE_YAML

- Kind: `template`
- Source: `packages/templates/phases/04_workplace_journey_validation/interview-gate.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_04_WORKPLACE_JOURNEY_VALIDATION_INTERVIEW_GATE_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_04_WORKPLACE_JOURNEY_VALIDATION_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `template`
- Source: `packages/templates/phases/04_workplace_journey_validation/official-doc-manifest.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_04_WORKPLACE_JOURNEY_VALIDATION_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_04_WORKPLACE_JOURNEY_VALIDATION_PRODUCT_OWNER_GUIDE_MD

- Kind: `template`
- Source: `packages/templates/phases/04_workplace_journey_validation/product-owner-guide.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_04_WORKPLACE_JOURNEY_VALIDATION_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_04_WORKPLACE_JOURNEY_VALIDATION_SUBAGENTS_README_MD

- Kind: `template`
- Source: `packages/templates/phases/04_workplace_journey_validation/subagents/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_04_WORKPLACE_JOURNEY_VALIDATION_SUBAGENTS_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_04_WORKPLACE_JOURNEY_VALIDATION_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `template`
- Source: `packages/templates/phases/04_workplace_journey_validation/subagents/delivery-verifier.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_04_WORKPLACE_JOURNEY_VALIDATION_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_04_WORKPLACE_JOURNEY_VALIDATION_SUBAGENTS_DELIVERY_WORKPLACE_VALIDATION_MD

- Kind: `template`
- Source: `packages/templates/phases/04_workplace_journey_validation/subagents/delivery-workplace-validation.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_04_WORKPLACE_JOURNEY_VALIDATION_SUBAGENTS_DELIVERY_WORKPLACE_VALIDATION_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_05_PROTOTYPE_PLANNING_README_MD

- Kind: `template`
- Source: `packages/templates/phases/05_prototype_planning/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_05_PROTOTYPE_PLANNING_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_05_PROTOTYPE_PLANNING_AI_COMMANDS_MD

- Kind: `template`
- Source: `packages/templates/phases/05_prototype_planning/ai-commands.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_05_PROTOTYPE_PLANNING_AI_COMMANDS_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_05_PROTOTYPE_PLANNING_INTERVIEW_GATE_YAML

- Kind: `template`
- Source: `packages/templates/phases/05_prototype_planning/interview-gate.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_05_PROTOTYPE_PLANNING_INTERVIEW_GATE_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_05_PROTOTYPE_PLANNING_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `template`
- Source: `packages/templates/phases/05_prototype_planning/official-doc-manifest.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_05_PROTOTYPE_PLANNING_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_05_PROTOTYPE_PLANNING_PRODUCT_OWNER_GUIDE_MD

- Kind: `template`
- Source: `packages/templates/phases/05_prototype_planning/product-owner-guide.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_05_PROTOTYPE_PLANNING_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_05_PROTOTYPE_PLANNING_SUBAGENTS_README_MD

- Kind: `template`
- Source: `packages/templates/phases/05_prototype_planning/subagents/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_05_PROTOTYPE_PLANNING_SUBAGENTS_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_05_PROTOTYPE_PLANNING_SUBAGENTS_DELIVERY_PROTOTYPE_MD

- Kind: `template`
- Source: `packages/templates/phases/05_prototype_planning/subagents/delivery-prototype.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_05_PROTOTYPE_PLANNING_SUBAGENTS_DELIVERY_PROTOTYPE_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_05_PROTOTYPE_PLANNING_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `template`
- Source: `packages/templates/phases/05_prototype_planning/subagents/delivery-verifier.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_05_PROTOTYPE_PLANNING_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_06_PROTOTYPE_BUILD_README_MD

- Kind: `template`
- Source: `packages/templates/phases/06_prototype_build/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_06_PROTOTYPE_BUILD_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_06_PROTOTYPE_BUILD_AI_COMMANDS_MD

- Kind: `template`
- Source: `packages/templates/phases/06_prototype_build/ai-commands.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_06_PROTOTYPE_BUILD_AI_COMMANDS_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_06_PROTOTYPE_BUILD_INTERVIEW_GATE_YAML

- Kind: `template`
- Source: `packages/templates/phases/06_prototype_build/interview-gate.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_06_PROTOTYPE_BUILD_INTERVIEW_GATE_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_06_PROTOTYPE_BUILD_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `template`
- Source: `packages/templates/phases/06_prototype_build/official-doc-manifest.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_06_PROTOTYPE_BUILD_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_06_PROTOTYPE_BUILD_PRODUCT_OWNER_GUIDE_MD

- Kind: `template`
- Source: `packages/templates/phases/06_prototype_build/product-owner-guide.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_06_PROTOTYPE_BUILD_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_06_PROTOTYPE_BUILD_SUBAGENTS_README_MD

- Kind: `template`
- Source: `packages/templates/phases/06_prototype_build/subagents/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_06_PROTOTYPE_BUILD_SUBAGENTS_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_06_PROTOTYPE_BUILD_SUBAGENTS_DELIVERY_PROTOTYPE_MD

- Kind: `template`
- Source: `packages/templates/phases/06_prototype_build/subagents/delivery-prototype.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_06_PROTOTYPE_BUILD_SUBAGENTS_DELIVERY_PROTOTYPE_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_06_PROTOTYPE_BUILD_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `template`
- Source: `packages/templates/phases/06_prototype_build/subagents/delivery-verifier.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_06_PROTOTYPE_BUILD_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_README_MD

- Kind: `template`
- Source: `packages/templates/phases/07_prototype_visual_ux_review/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_AI_COMMANDS_MD

- Kind: `template`
- Source: `packages/templates/phases/07_prototype_visual_ux_review/ai-commands.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_AI_COMMANDS_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_INTERVIEW_GATE_YAML

- Kind: `template`
- Source: `packages/templates/phases/07_prototype_visual_ux_review/interview-gate.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_INTERVIEW_GATE_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `template`
- Source: `packages/templates/phases/07_prototype_visual_ux_review/official-doc-manifest.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_PRODUCT_OWNER_GUIDE_MD

- Kind: `template`
- Source: `packages/templates/phases/07_prototype_visual_ux_review/product-owner-guide.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_SUBAGENTS_README_MD

- Kind: `template`
- Source: `packages/templates/phases/07_prototype_visual_ux_review/subagents/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_SUBAGENTS_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_SUBAGENTS_DELIVERY_UI_UX_REVIEW_MD

- Kind: `template`
- Source: `packages/templates/phases/07_prototype_visual_ux_review/subagents/delivery-ui-ux-review.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_SUBAGENTS_DELIVERY_UI_UX_REVIEW_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `template`
- Source: `packages/templates/phases/07_prototype_visual_ux_review/subagents/delivery-verifier.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_08_PROTOTYPE_APPROVAL_README_MD

- Kind: `template`
- Source: `packages/templates/phases/08_prototype_approval/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_08_PROTOTYPE_APPROVAL_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_08_PROTOTYPE_APPROVAL_AI_COMMANDS_MD

- Kind: `template`
- Source: `packages/templates/phases/08_prototype_approval/ai-commands.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_08_PROTOTYPE_APPROVAL_AI_COMMANDS_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_08_PROTOTYPE_APPROVAL_INTERVIEW_GATE_YAML

- Kind: `template`
- Source: `packages/templates/phases/08_prototype_approval/interview-gate.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_08_PROTOTYPE_APPROVAL_INTERVIEW_GATE_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_08_PROTOTYPE_APPROVAL_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `template`
- Source: `packages/templates/phases/08_prototype_approval/official-doc-manifest.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_08_PROTOTYPE_APPROVAL_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_08_PROTOTYPE_APPROVAL_PRODUCT_OWNER_GUIDE_MD

- Kind: `template`
- Source: `packages/templates/phases/08_prototype_approval/product-owner-guide.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_08_PROTOTYPE_APPROVAL_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_08_PROTOTYPE_APPROVAL_SUBAGENTS_README_MD

- Kind: `template`
- Source: `packages/templates/phases/08_prototype_approval/subagents/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_08_PROTOTYPE_APPROVAL_SUBAGENTS_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_08_PROTOTYPE_APPROVAL_SUBAGENTS_DELIVERY_APPROVAL_MD

- Kind: `template`
- Source: `packages/templates/phases/08_prototype_approval/subagents/delivery-approval.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_08_PROTOTYPE_APPROVAL_SUBAGENTS_DELIVERY_APPROVAL_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_08_PROTOTYPE_APPROVAL_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `template`
- Source: `packages/templates/phases/08_prototype_approval/subagents/delivery-verifier.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_08_PROTOTYPE_APPROVAL_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_09_IMPLEMENTATION_PLANNING_README_MD

- Kind: `template`
- Source: `packages/templates/phases/09_implementation_planning/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_09_IMPLEMENTATION_PLANNING_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_09_IMPLEMENTATION_PLANNING_AI_COMMANDS_MD

- Kind: `template`
- Source: `packages/templates/phases/09_implementation_planning/ai-commands.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_09_IMPLEMENTATION_PLANNING_AI_COMMANDS_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_09_IMPLEMENTATION_PLANNING_INTERVIEW_GATE_YAML

- Kind: `template`
- Source: `packages/templates/phases/09_implementation_planning/interview-gate.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_09_IMPLEMENTATION_PLANNING_INTERVIEW_GATE_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_09_IMPLEMENTATION_PLANNING_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `template`
- Source: `packages/templates/phases/09_implementation_planning/official-doc-manifest.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_09_IMPLEMENTATION_PLANNING_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_09_IMPLEMENTATION_PLANNING_PRODUCT_OWNER_GUIDE_MD

- Kind: `template`
- Source: `packages/templates/phases/09_implementation_planning/product-owner-guide.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_09_IMPLEMENTATION_PLANNING_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_09_IMPLEMENTATION_PLANNING_SUBAGENTS_README_MD

- Kind: `template`
- Source: `packages/templates/phases/09_implementation_planning/subagents/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_09_IMPLEMENTATION_PLANNING_SUBAGENTS_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_09_IMPLEMENTATION_PLANNING_SUBAGENTS_DELIVERY_IMPLEMENTATION_MD

- Kind: `template`
- Source: `packages/templates/phases/09_implementation_planning/subagents/delivery-implementation.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_09_IMPLEMENTATION_PLANNING_SUBAGENTS_DELIVERY_IMPLEMENTATION_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_09_IMPLEMENTATION_PLANNING_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `template`
- Source: `packages/templates/phases/09_implementation_planning/subagents/delivery-verifier.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_09_IMPLEMENTATION_PLANNING_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_10_IMPLEMENTATION_README_MD

- Kind: `template`
- Source: `packages/templates/phases/10_implementation/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_10_IMPLEMENTATION_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_10_IMPLEMENTATION_AI_COMMANDS_MD

- Kind: `template`
- Source: `packages/templates/phases/10_implementation/ai-commands.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_10_IMPLEMENTATION_AI_COMMANDS_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_10_IMPLEMENTATION_INTERVIEW_GATE_YAML

- Kind: `template`
- Source: `packages/templates/phases/10_implementation/interview-gate.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_10_IMPLEMENTATION_INTERVIEW_GATE_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_10_IMPLEMENTATION_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `template`
- Source: `packages/templates/phases/10_implementation/official-doc-manifest.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_10_IMPLEMENTATION_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_10_IMPLEMENTATION_PRODUCT_OWNER_GUIDE_MD

- Kind: `template`
- Source: `packages/templates/phases/10_implementation/product-owner-guide.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_10_IMPLEMENTATION_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_10_IMPLEMENTATION_SUBAGENTS_README_MD

- Kind: `template`
- Source: `packages/templates/phases/10_implementation/subagents/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_10_IMPLEMENTATION_SUBAGENTS_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_10_IMPLEMENTATION_SUBAGENTS_DELIVERY_IMPLEMENTATION_MD

- Kind: `template`
- Source: `packages/templates/phases/10_implementation/subagents/delivery-implementation.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_10_IMPLEMENTATION_SUBAGENTS_DELIVERY_IMPLEMENTATION_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_10_IMPLEMENTATION_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `template`
- Source: `packages/templates/phases/10_implementation/subagents/delivery-verifier.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_10_IMPLEMENTATION_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_README_MD

- Kind: `template`
- Source: `packages/templates/phases/11_refactor_and_code_quality_review/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_AI_COMMANDS_MD

- Kind: `template`
- Source: `packages/templates/phases/11_refactor_and_code_quality_review/ai-commands.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_AI_COMMANDS_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_INTERVIEW_GATE_YAML

- Kind: `template`
- Source: `packages/templates/phases/11_refactor_and_code_quality_review/interview-gate.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_INTERVIEW_GATE_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `template`
- Source: `packages/templates/phases/11_refactor_and_code_quality_review/official-doc-manifest.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_PRODUCT_OWNER_GUIDE_MD

- Kind: `template`
- Source: `packages/templates/phases/11_refactor_and_code_quality_review/product-owner-guide.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_SUBAGENTS_README_MD

- Kind: `template`
- Source: `packages/templates/phases/11_refactor_and_code_quality_review/subagents/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_SUBAGENTS_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_SUBAGENTS_DELIVERY_REFACTOR_QUALITY_MD

- Kind: `template`
- Source: `packages/templates/phases/11_refactor_and_code_quality_review/subagents/delivery-refactor-quality.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_SUBAGENTS_DELIVERY_REFACTOR_QUALITY_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `template`
- Source: `packages/templates/phases/11_refactor_and_code_quality_review/subagents/delivery-verifier.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_README_MD

- Kind: `template`
- Source: `packages/templates/phases/12_production_visual_ux_review/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_AI_COMMANDS_MD

- Kind: `template`
- Source: `packages/templates/phases/12_production_visual_ux_review/ai-commands.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_AI_COMMANDS_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_INTERVIEW_GATE_YAML

- Kind: `template`
- Source: `packages/templates/phases/12_production_visual_ux_review/interview-gate.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_INTERVIEW_GATE_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `template`
- Source: `packages/templates/phases/12_production_visual_ux_review/official-doc-manifest.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_PRODUCT_OWNER_GUIDE_MD

- Kind: `template`
- Source: `packages/templates/phases/12_production_visual_ux_review/product-owner-guide.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_SUBAGENTS_README_MD

- Kind: `template`
- Source: `packages/templates/phases/12_production_visual_ux_review/subagents/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_SUBAGENTS_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_SUBAGENTS_DELIVERY_UI_UX_REVIEW_MD

- Kind: `template`
- Source: `packages/templates/phases/12_production_visual_ux_review/subagents/delivery-ui-ux-review.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_SUBAGENTS_DELIVERY_UI_UX_REVIEW_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `template`
- Source: `packages/templates/phases/12_production_visual_ux_review/subagents/delivery-verifier.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_13_CLIENT_HANDOFF_README_MD

- Kind: `template`
- Source: `packages/templates/phases/13_client_handoff/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_13_CLIENT_HANDOFF_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_13_CLIENT_HANDOFF_AI_COMMANDS_MD

- Kind: `template`
- Source: `packages/templates/phases/13_client_handoff/ai-commands.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_13_CLIENT_HANDOFF_AI_COMMANDS_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_13_CLIENT_HANDOFF_INTERVIEW_GATE_YAML

- Kind: `template`
- Source: `packages/templates/phases/13_client_handoff/interview-gate.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_13_CLIENT_HANDOFF_INTERVIEW_GATE_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_13_CLIENT_HANDOFF_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `template`
- Source: `packages/templates/phases/13_client_handoff/official-doc-manifest.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_13_CLIENT_HANDOFF_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PACKAGES_TEMPLATES_PHASES_13_CLIENT_HANDOFF_PRODUCT_OWNER_GUIDE_MD

- Kind: `template`
- Source: `packages/templates/phases/13_client_handoff/product-owner-guide.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_13_CLIENT_HANDOFF_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_13_CLIENT_HANDOFF_SUBAGENTS_README_MD

- Kind: `template`
- Source: `packages/templates/phases/13_client_handoff/subagents/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_13_CLIENT_HANDOFF_SUBAGENTS_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_13_CLIENT_HANDOFF_SUBAGENTS_DELIVERY_HANDOFF_MD

- Kind: `template`
- Source: `packages/templates/phases/13_client_handoff/subagents/delivery-handoff.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_13_CLIENT_HANDOFF_SUBAGENTS_DELIVERY_HANDOFF_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_13_CLIENT_HANDOFF_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `template`
- Source: `packages/templates/phases/13_client_handoff/subagents/delivery-verifier.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_13_CLIENT_HANDOFF_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_OFFICIAL_DOC_RESEARCH_REVIEW_MD

- Kind: `template`
- Source: `packages/templates/phases/OFFICIAL_DOC_RESEARCH_REVIEW.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_OFFICIAL_DOC_RESEARCH_REVIEW_MD`

### SURFACE-PACKAGES_TEMPLATES_PHASES_README_MD

- Kind: `template`
- Source: `packages/templates/phases/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PHASES_README_MD`

### SURFACE-PACKAGES_TEMPLATES_PROMPT_CARDS_DELIVERY_ROUTER_PLAN_MODE_MD

- Kind: `prompt_card`
- Source: `packages/templates/prompt-cards/delivery-router-plan-mode.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_PROMPT_CARDS_DELIVERY_ROUTER_PLAN_MODE_MD`

### SURFACE-PACKAGES_TEMPLATES_SCRIPTS_DELIVERY_BUILD_JOURNEY_YAML_FROM_SPEC_MJS

- Kind: `template`
- Source: `packages/templates/scripts/delivery/build-journey-yaml-from-spec.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_SCRIPTS_DELIVERY_BUILD_JOURNEY_YAML_FROM_SPEC_MJS`

### SURFACE-PACKAGES_TEMPLATES_SCRIPTS_DELIVERY_RECORD_WALKTHROUGH_MJS

- Kind: `template`
- Source: `packages/templates/scripts/delivery/record-walkthrough.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_SCRIPTS_DELIVERY_RECORD_WALKTHROUGH_MJS`

### SURFACE-PACKAGES_TEMPLATES_SCRIPTS_DELIVERY_SYNC_WALKTHROUGHS_MJS

- Kind: `template`
- Source: `packages/templates/scripts/delivery/sync-walkthroughs.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_SCRIPTS_DELIVERY_SYNC_WALKTHROUGHS_MJS`

### SURFACE-PACKAGES_TEMPLATES_SCRIPTS_UPLOAD_FRAMEIO_PACKAGE_MJS

- Kind: `template`
- Source: `packages/templates/scripts/upload-frameio-package.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-PACKAGES_TEMPLATES_SCRIPTS_UPLOAD_FRAMEIO_PACKAGE_MJS`

### SURFACE-PHASES_00_PROJECT_SETUP_README_MD

- Kind: `documentation`
- Source: `phases/00_project_setup/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_00_PROJECT_SETUP_README_MD`

### SURFACE-PHASES_00_PROJECT_SETUP_AI_COMMANDS_MD

- Kind: `documentation`
- Source: `phases/00_project_setup/ai-commands.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_00_PROJECT_SETUP_AI_COMMANDS_MD`

### SURFACE-PHASES_00_PROJECT_SETUP_INTERVIEW_GATE_YAML

- Kind: `documentation`
- Source: `phases/00_project_setup/interview-gate.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_00_PROJECT_SETUP_INTERVIEW_GATE_YAML`

### SURFACE-PHASES_00_PROJECT_SETUP_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `documentation`
- Source: `phases/00_project_setup/official-doc-manifest.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_00_PROJECT_SETUP_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PHASES_00_PROJECT_SETUP_PRODUCT_OWNER_GUIDE_MD

- Kind: `documentation`
- Source: `phases/00_project_setup/product-owner-guide.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_00_PROJECT_SETUP_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PHASES_00_PROJECT_SETUP_SUBAGENTS_README_MD

- Kind: `documentation`
- Source: `phases/00_project_setup/subagents/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_00_PROJECT_SETUP_SUBAGENTS_README_MD`

### SURFACE-PHASES_00_PROJECT_SETUP_SUBAGENTS_DELIVERY_ORCHESTRATOR_MD

- Kind: `documentation`
- Source: `phases/00_project_setup/subagents/delivery-orchestrator.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_00_PROJECT_SETUP_SUBAGENTS_DELIVERY_ORCHESTRATOR_MD`

### SURFACE-PHASES_00_PROJECT_SETUP_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `documentation`
- Source: `phases/00_project_setup/subagents/delivery-verifier.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_00_PROJECT_SETUP_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PHASES_01_DISCOVERY_CURRENT_STATE_README_MD

- Kind: `documentation`
- Source: `phases/01_discovery_current_state/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_01_DISCOVERY_CURRENT_STATE_README_MD`

### SURFACE-PHASES_01_DISCOVERY_CURRENT_STATE_AI_COMMANDS_MD

- Kind: `documentation`
- Source: `phases/01_discovery_current_state/ai-commands.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_01_DISCOVERY_CURRENT_STATE_AI_COMMANDS_MD`

### SURFACE-PHASES_01_DISCOVERY_CURRENT_STATE_INTERVIEW_GATE_YAML

- Kind: `documentation`
- Source: `phases/01_discovery_current_state/interview-gate.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_01_DISCOVERY_CURRENT_STATE_INTERVIEW_GATE_YAML`

### SURFACE-PHASES_01_DISCOVERY_CURRENT_STATE_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `documentation`
- Source: `phases/01_discovery_current_state/official-doc-manifest.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_01_DISCOVERY_CURRENT_STATE_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PHASES_01_DISCOVERY_CURRENT_STATE_PRODUCT_OWNER_GUIDE_MD

- Kind: `documentation`
- Source: `phases/01_discovery_current_state/product-owner-guide.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_01_DISCOVERY_CURRENT_STATE_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PHASES_01_DISCOVERY_CURRENT_STATE_SUBAGENTS_README_MD

- Kind: `documentation`
- Source: `phases/01_discovery_current_state/subagents/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_01_DISCOVERY_CURRENT_STATE_SUBAGENTS_README_MD`

### SURFACE-PHASES_01_DISCOVERY_CURRENT_STATE_SUBAGENTS_DELIVERY_DISCOVERY_MD

- Kind: `documentation`
- Source: `phases/01_discovery_current_state/subagents/delivery-discovery.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_01_DISCOVERY_CURRENT_STATE_SUBAGENTS_DELIVERY_DISCOVERY_MD`

### SURFACE-PHASES_01_DISCOVERY_CURRENT_STATE_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `documentation`
- Source: `phases/01_discovery_current_state/subagents/delivery-verifier.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_01_DISCOVERY_CURRENT_STATE_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PHASES_02_RESEARCH_AND_STANDARDS_README_MD

- Kind: `documentation`
- Source: `phases/02_research_and_standards/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_02_RESEARCH_AND_STANDARDS_README_MD`

### SURFACE-PHASES_02_RESEARCH_AND_STANDARDS_AI_COMMANDS_MD

- Kind: `documentation`
- Source: `phases/02_research_and_standards/ai-commands.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_02_RESEARCH_AND_STANDARDS_AI_COMMANDS_MD`

### SURFACE-PHASES_02_RESEARCH_AND_STANDARDS_INTERVIEW_GATE_YAML

- Kind: `documentation`
- Source: `phases/02_research_and_standards/interview-gate.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_02_RESEARCH_AND_STANDARDS_INTERVIEW_GATE_YAML`

### SURFACE-PHASES_02_RESEARCH_AND_STANDARDS_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `documentation`
- Source: `phases/02_research_and_standards/official-doc-manifest.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_02_RESEARCH_AND_STANDARDS_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PHASES_02_RESEARCH_AND_STANDARDS_PRODUCT_OWNER_GUIDE_MD

- Kind: `documentation`
- Source: `phases/02_research_and_standards/product-owner-guide.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_02_RESEARCH_AND_STANDARDS_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PHASES_02_RESEARCH_AND_STANDARDS_SUBAGENTS_README_MD

- Kind: `documentation`
- Source: `phases/02_research_and_standards/subagents/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_02_RESEARCH_AND_STANDARDS_SUBAGENTS_README_MD`

### SURFACE-PHASES_02_RESEARCH_AND_STANDARDS_SUBAGENTS_DELIVERY_RESEARCH_STANDARDS_MD

- Kind: `documentation`
- Source: `phases/02_research_and_standards/subagents/delivery-research-standards.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_02_RESEARCH_AND_STANDARDS_SUBAGENTS_DELIVERY_RESEARCH_STANDARDS_MD`

### SURFACE-PHASES_02_RESEARCH_AND_STANDARDS_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `documentation`
- Source: `phases/02_research_and_standards/subagents/delivery-verifier.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_02_RESEARCH_AND_STANDARDS_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_README_MD

- Kind: `documentation`
- Source: `phases/03_future_state_journeys_features/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_README_MD`

### SURFACE-PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_AI_COMMANDS_MD

- Kind: `documentation`
- Source: `phases/03_future_state_journeys_features/ai-commands.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_AI_COMMANDS_MD`

### SURFACE-PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_INTERVIEW_GATE_YAML

- Kind: `documentation`
- Source: `phases/03_future_state_journeys_features/interview-gate.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_INTERVIEW_GATE_YAML`

### SURFACE-PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `documentation`
- Source: `phases/03_future_state_journeys_features/official-doc-manifest.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_PRODUCT_OWNER_GUIDE_MD

- Kind: `documentation`
- Source: `phases/03_future_state_journeys_features/product-owner-guide.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_SUBAGENTS_README_MD

- Kind: `documentation`
- Source: `phases/03_future_state_journeys_features/subagents/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_SUBAGENTS_README_MD`

### SURFACE-PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_SUBAGENTS_DELIVERY_FUTURE_STATE_MD

- Kind: `documentation`
- Source: `phases/03_future_state_journeys_features/subagents/delivery-future-state.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_SUBAGENTS_DELIVERY_FUTURE_STATE_MD`

### SURFACE-PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `documentation`
- Source: `phases/03_future_state_journeys_features/subagents/delivery-verifier.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_03_FUTURE_STATE_JOURNEYS_FEATURES_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PHASES_04_WORKPLACE_JOURNEY_VALIDATION_README_MD

- Kind: `documentation`
- Source: `phases/04_workplace_journey_validation/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_04_WORKPLACE_JOURNEY_VALIDATION_README_MD`

### SURFACE-PHASES_04_WORKPLACE_JOURNEY_VALIDATION_AI_COMMANDS_MD

- Kind: `documentation`
- Source: `phases/04_workplace_journey_validation/ai-commands.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_04_WORKPLACE_JOURNEY_VALIDATION_AI_COMMANDS_MD`

### SURFACE-PHASES_04_WORKPLACE_JOURNEY_VALIDATION_INTERVIEW_GATE_YAML

- Kind: `documentation`
- Source: `phases/04_workplace_journey_validation/interview-gate.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_04_WORKPLACE_JOURNEY_VALIDATION_INTERVIEW_GATE_YAML`

### SURFACE-PHASES_04_WORKPLACE_JOURNEY_VALIDATION_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `documentation`
- Source: `phases/04_workplace_journey_validation/official-doc-manifest.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_04_WORKPLACE_JOURNEY_VALIDATION_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PHASES_04_WORKPLACE_JOURNEY_VALIDATION_PRODUCT_OWNER_GUIDE_MD

- Kind: `documentation`
- Source: `phases/04_workplace_journey_validation/product-owner-guide.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_04_WORKPLACE_JOURNEY_VALIDATION_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PHASES_04_WORKPLACE_JOURNEY_VALIDATION_SUBAGENTS_README_MD

- Kind: `documentation`
- Source: `phases/04_workplace_journey_validation/subagents/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_04_WORKPLACE_JOURNEY_VALIDATION_SUBAGENTS_README_MD`

### SURFACE-PHASES_04_WORKPLACE_JOURNEY_VALIDATION_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `documentation`
- Source: `phases/04_workplace_journey_validation/subagents/delivery-verifier.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_04_WORKPLACE_JOURNEY_VALIDATION_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PHASES_04_WORKPLACE_JOURNEY_VALIDATION_SUBAGENTS_DELIVERY_WORKPLACE_VALIDATION_MD

- Kind: `documentation`
- Source: `phases/04_workplace_journey_validation/subagents/delivery-workplace-validation.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_04_WORKPLACE_JOURNEY_VALIDATION_SUBAGENTS_DELIVERY_WORKPLACE_VALIDATION_MD`

### SURFACE-PHASES_05_PROTOTYPE_PLANNING_README_MD

- Kind: `documentation`
- Source: `phases/05_prototype_planning/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_05_PROTOTYPE_PLANNING_README_MD`

### SURFACE-PHASES_05_PROTOTYPE_PLANNING_AI_COMMANDS_MD

- Kind: `documentation`
- Source: `phases/05_prototype_planning/ai-commands.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_05_PROTOTYPE_PLANNING_AI_COMMANDS_MD`

### SURFACE-PHASES_05_PROTOTYPE_PLANNING_INTERVIEW_GATE_YAML

- Kind: `documentation`
- Source: `phases/05_prototype_planning/interview-gate.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_05_PROTOTYPE_PLANNING_INTERVIEW_GATE_YAML`

### SURFACE-PHASES_05_PROTOTYPE_PLANNING_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `documentation`
- Source: `phases/05_prototype_planning/official-doc-manifest.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_05_PROTOTYPE_PLANNING_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PHASES_05_PROTOTYPE_PLANNING_PRODUCT_OWNER_GUIDE_MD

- Kind: `documentation`
- Source: `phases/05_prototype_planning/product-owner-guide.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_05_PROTOTYPE_PLANNING_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PHASES_05_PROTOTYPE_PLANNING_SUBAGENTS_README_MD

- Kind: `documentation`
- Source: `phases/05_prototype_planning/subagents/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_05_PROTOTYPE_PLANNING_SUBAGENTS_README_MD`

### SURFACE-PHASES_05_PROTOTYPE_PLANNING_SUBAGENTS_DELIVERY_PROTOTYPE_MD

- Kind: `documentation`
- Source: `phases/05_prototype_planning/subagents/delivery-prototype.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_05_PROTOTYPE_PLANNING_SUBAGENTS_DELIVERY_PROTOTYPE_MD`

### SURFACE-PHASES_05_PROTOTYPE_PLANNING_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `documentation`
- Source: `phases/05_prototype_planning/subagents/delivery-verifier.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_05_PROTOTYPE_PLANNING_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PHASES_06_PROTOTYPE_BUILD_README_MD

- Kind: `documentation`
- Source: `phases/06_prototype_build/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_06_PROTOTYPE_BUILD_README_MD`

### SURFACE-PHASES_06_PROTOTYPE_BUILD_AI_COMMANDS_MD

- Kind: `documentation`
- Source: `phases/06_prototype_build/ai-commands.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_06_PROTOTYPE_BUILD_AI_COMMANDS_MD`

### SURFACE-PHASES_06_PROTOTYPE_BUILD_INTERVIEW_GATE_YAML

- Kind: `documentation`
- Source: `phases/06_prototype_build/interview-gate.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_06_PROTOTYPE_BUILD_INTERVIEW_GATE_YAML`

### SURFACE-PHASES_06_PROTOTYPE_BUILD_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `documentation`
- Source: `phases/06_prototype_build/official-doc-manifest.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_06_PROTOTYPE_BUILD_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PHASES_06_PROTOTYPE_BUILD_PRODUCT_OWNER_GUIDE_MD

- Kind: `documentation`
- Source: `phases/06_prototype_build/product-owner-guide.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_06_PROTOTYPE_BUILD_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PHASES_06_PROTOTYPE_BUILD_SUBAGENTS_README_MD

- Kind: `documentation`
- Source: `phases/06_prototype_build/subagents/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_06_PROTOTYPE_BUILD_SUBAGENTS_README_MD`

### SURFACE-PHASES_06_PROTOTYPE_BUILD_SUBAGENTS_DELIVERY_PROTOTYPE_MD

- Kind: `documentation`
- Source: `phases/06_prototype_build/subagents/delivery-prototype.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_06_PROTOTYPE_BUILD_SUBAGENTS_DELIVERY_PROTOTYPE_MD`

### SURFACE-PHASES_06_PROTOTYPE_BUILD_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `documentation`
- Source: `phases/06_prototype_build/subagents/delivery-verifier.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_06_PROTOTYPE_BUILD_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_README_MD

- Kind: `documentation`
- Source: `phases/07_prototype_visual_ux_review/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_README_MD`

### SURFACE-PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_AI_COMMANDS_MD

- Kind: `documentation`
- Source: `phases/07_prototype_visual_ux_review/ai-commands.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_AI_COMMANDS_MD`

### SURFACE-PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_INTERVIEW_GATE_YAML

- Kind: `documentation`
- Source: `phases/07_prototype_visual_ux_review/interview-gate.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_INTERVIEW_GATE_YAML`

### SURFACE-PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `documentation`
- Source: `phases/07_prototype_visual_ux_review/official-doc-manifest.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_PRODUCT_OWNER_GUIDE_MD

- Kind: `documentation`
- Source: `phases/07_prototype_visual_ux_review/product-owner-guide.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_SUBAGENTS_README_MD

- Kind: `documentation`
- Source: `phases/07_prototype_visual_ux_review/subagents/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_SUBAGENTS_README_MD`

### SURFACE-PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_SUBAGENTS_DELIVERY_UI_UX_REVIEW_MD

- Kind: `documentation`
- Source: `phases/07_prototype_visual_ux_review/subagents/delivery-ui-ux-review.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_SUBAGENTS_DELIVERY_UI_UX_REVIEW_MD`

### SURFACE-PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `documentation`
- Source: `phases/07_prototype_visual_ux_review/subagents/delivery-verifier.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_07_PROTOTYPE_VISUAL_UX_REVIEW_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PHASES_08_PROTOTYPE_APPROVAL_README_MD

- Kind: `documentation`
- Source: `phases/08_prototype_approval/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_08_PROTOTYPE_APPROVAL_README_MD`

### SURFACE-PHASES_08_PROTOTYPE_APPROVAL_AI_COMMANDS_MD

- Kind: `documentation`
- Source: `phases/08_prototype_approval/ai-commands.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_08_PROTOTYPE_APPROVAL_AI_COMMANDS_MD`

### SURFACE-PHASES_08_PROTOTYPE_APPROVAL_INTERVIEW_GATE_YAML

- Kind: `documentation`
- Source: `phases/08_prototype_approval/interview-gate.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_08_PROTOTYPE_APPROVAL_INTERVIEW_GATE_YAML`

### SURFACE-PHASES_08_PROTOTYPE_APPROVAL_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `documentation`
- Source: `phases/08_prototype_approval/official-doc-manifest.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_08_PROTOTYPE_APPROVAL_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PHASES_08_PROTOTYPE_APPROVAL_PRODUCT_OWNER_GUIDE_MD

- Kind: `documentation`
- Source: `phases/08_prototype_approval/product-owner-guide.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_08_PROTOTYPE_APPROVAL_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PHASES_08_PROTOTYPE_APPROVAL_SUBAGENTS_README_MD

- Kind: `documentation`
- Source: `phases/08_prototype_approval/subagents/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_08_PROTOTYPE_APPROVAL_SUBAGENTS_README_MD`

### SURFACE-PHASES_08_PROTOTYPE_APPROVAL_SUBAGENTS_DELIVERY_APPROVAL_MD

- Kind: `documentation`
- Source: `phases/08_prototype_approval/subagents/delivery-approval.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_08_PROTOTYPE_APPROVAL_SUBAGENTS_DELIVERY_APPROVAL_MD`

### SURFACE-PHASES_08_PROTOTYPE_APPROVAL_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `documentation`
- Source: `phases/08_prototype_approval/subagents/delivery-verifier.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_08_PROTOTYPE_APPROVAL_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PHASES_09_IMPLEMENTATION_PLANNING_README_MD

- Kind: `documentation`
- Source: `phases/09_implementation_planning/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_09_IMPLEMENTATION_PLANNING_README_MD`

### SURFACE-PHASES_09_IMPLEMENTATION_PLANNING_AI_COMMANDS_MD

- Kind: `documentation`
- Source: `phases/09_implementation_planning/ai-commands.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_09_IMPLEMENTATION_PLANNING_AI_COMMANDS_MD`

### SURFACE-PHASES_09_IMPLEMENTATION_PLANNING_INTERVIEW_GATE_YAML

- Kind: `documentation`
- Source: `phases/09_implementation_planning/interview-gate.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_09_IMPLEMENTATION_PLANNING_INTERVIEW_GATE_YAML`

### SURFACE-PHASES_09_IMPLEMENTATION_PLANNING_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `documentation`
- Source: `phases/09_implementation_planning/official-doc-manifest.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_09_IMPLEMENTATION_PLANNING_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PHASES_09_IMPLEMENTATION_PLANNING_PRODUCT_OWNER_GUIDE_MD

- Kind: `documentation`
- Source: `phases/09_implementation_planning/product-owner-guide.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_09_IMPLEMENTATION_PLANNING_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PHASES_09_IMPLEMENTATION_PLANNING_SUBAGENTS_README_MD

- Kind: `documentation`
- Source: `phases/09_implementation_planning/subagents/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_09_IMPLEMENTATION_PLANNING_SUBAGENTS_README_MD`

### SURFACE-PHASES_09_IMPLEMENTATION_PLANNING_SUBAGENTS_DELIVERY_IMPLEMENTATION_MD

- Kind: `documentation`
- Source: `phases/09_implementation_planning/subagents/delivery-implementation.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_09_IMPLEMENTATION_PLANNING_SUBAGENTS_DELIVERY_IMPLEMENTATION_MD`

### SURFACE-PHASES_09_IMPLEMENTATION_PLANNING_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `documentation`
- Source: `phases/09_implementation_planning/subagents/delivery-verifier.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_09_IMPLEMENTATION_PLANNING_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PHASES_10_IMPLEMENTATION_README_MD

- Kind: `documentation`
- Source: `phases/10_implementation/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_10_IMPLEMENTATION_README_MD`

### SURFACE-PHASES_10_IMPLEMENTATION_AI_COMMANDS_MD

- Kind: `documentation`
- Source: `phases/10_implementation/ai-commands.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_10_IMPLEMENTATION_AI_COMMANDS_MD`

### SURFACE-PHASES_10_IMPLEMENTATION_INTERVIEW_GATE_YAML

- Kind: `documentation`
- Source: `phases/10_implementation/interview-gate.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_10_IMPLEMENTATION_INTERVIEW_GATE_YAML`

### SURFACE-PHASES_10_IMPLEMENTATION_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `documentation`
- Source: `phases/10_implementation/official-doc-manifest.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_10_IMPLEMENTATION_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PHASES_10_IMPLEMENTATION_PRODUCT_OWNER_GUIDE_MD

- Kind: `documentation`
- Source: `phases/10_implementation/product-owner-guide.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_10_IMPLEMENTATION_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PHASES_10_IMPLEMENTATION_SUBAGENTS_README_MD

- Kind: `documentation`
- Source: `phases/10_implementation/subagents/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_10_IMPLEMENTATION_SUBAGENTS_README_MD`

### SURFACE-PHASES_10_IMPLEMENTATION_SUBAGENTS_DELIVERY_IMPLEMENTATION_MD

- Kind: `documentation`
- Source: `phases/10_implementation/subagents/delivery-implementation.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_10_IMPLEMENTATION_SUBAGENTS_DELIVERY_IMPLEMENTATION_MD`

### SURFACE-PHASES_10_IMPLEMENTATION_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `documentation`
- Source: `phases/10_implementation/subagents/delivery-verifier.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_10_IMPLEMENTATION_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_README_MD

- Kind: `documentation`
- Source: `phases/11_refactor_and_code_quality_review/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_README_MD`

### SURFACE-PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_AI_COMMANDS_MD

- Kind: `documentation`
- Source: `phases/11_refactor_and_code_quality_review/ai-commands.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_AI_COMMANDS_MD`

### SURFACE-PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_INTERVIEW_GATE_YAML

- Kind: `documentation`
- Source: `phases/11_refactor_and_code_quality_review/interview-gate.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_INTERVIEW_GATE_YAML`

### SURFACE-PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `documentation`
- Source: `phases/11_refactor_and_code_quality_review/official-doc-manifest.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_PRODUCT_OWNER_GUIDE_MD

- Kind: `documentation`
- Source: `phases/11_refactor_and_code_quality_review/product-owner-guide.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_SUBAGENTS_README_MD

- Kind: `documentation`
- Source: `phases/11_refactor_and_code_quality_review/subagents/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_SUBAGENTS_README_MD`

### SURFACE-PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_SUBAGENTS_DELIVERY_REFACTOR_QUALITY_MD

- Kind: `documentation`
- Source: `phases/11_refactor_and_code_quality_review/subagents/delivery-refactor-quality.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_SUBAGENTS_DELIVERY_REFACTOR_QUALITY_MD`

### SURFACE-PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `documentation`
- Source: `phases/11_refactor_and_code_quality_review/subagents/delivery-verifier.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_11_REFACTOR_AND_CODE_QUALITY_REVIEW_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_README_MD

- Kind: `documentation`
- Source: `phases/12_production_visual_ux_review/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_README_MD`

### SURFACE-PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_AI_COMMANDS_MD

- Kind: `documentation`
- Source: `phases/12_production_visual_ux_review/ai-commands.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_AI_COMMANDS_MD`

### SURFACE-PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_INTERVIEW_GATE_YAML

- Kind: `documentation`
- Source: `phases/12_production_visual_ux_review/interview-gate.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_INTERVIEW_GATE_YAML`

### SURFACE-PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `documentation`
- Source: `phases/12_production_visual_ux_review/official-doc-manifest.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_PRODUCT_OWNER_GUIDE_MD

- Kind: `documentation`
- Source: `phases/12_production_visual_ux_review/product-owner-guide.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_SUBAGENTS_README_MD

- Kind: `documentation`
- Source: `phases/12_production_visual_ux_review/subagents/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_SUBAGENTS_README_MD`

### SURFACE-PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_SUBAGENTS_DELIVERY_UI_UX_REVIEW_MD

- Kind: `documentation`
- Source: `phases/12_production_visual_ux_review/subagents/delivery-ui-ux-review.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_SUBAGENTS_DELIVERY_UI_UX_REVIEW_MD`

### SURFACE-PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `documentation`
- Source: `phases/12_production_visual_ux_review/subagents/delivery-verifier.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_12_PRODUCTION_VISUAL_UX_REVIEW_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PHASES_13_CLIENT_HANDOFF_README_MD

- Kind: `documentation`
- Source: `phases/13_client_handoff/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_13_CLIENT_HANDOFF_README_MD`

### SURFACE-PHASES_13_CLIENT_HANDOFF_AI_COMMANDS_MD

- Kind: `documentation`
- Source: `phases/13_client_handoff/ai-commands.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_13_CLIENT_HANDOFF_AI_COMMANDS_MD`

### SURFACE-PHASES_13_CLIENT_HANDOFF_INTERVIEW_GATE_YAML

- Kind: `documentation`
- Source: `phases/13_client_handoff/interview-gate.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_13_CLIENT_HANDOFF_INTERVIEW_GATE_YAML`

### SURFACE-PHASES_13_CLIENT_HANDOFF_OFFICIAL_DOC_MANIFEST_YAML

- Kind: `documentation`
- Source: `phases/13_client_handoff/official-doc-manifest.yaml`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_13_CLIENT_HANDOFF_OFFICIAL_DOC_MANIFEST_YAML`

### SURFACE-PHASES_13_CLIENT_HANDOFF_PRODUCT_OWNER_GUIDE_MD

- Kind: `documentation`
- Source: `phases/13_client_handoff/product-owner-guide.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_13_CLIENT_HANDOFF_PRODUCT_OWNER_GUIDE_MD`

### SURFACE-PHASES_13_CLIENT_HANDOFF_SUBAGENTS_README_MD

- Kind: `documentation`
- Source: `phases/13_client_handoff/subagents/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_13_CLIENT_HANDOFF_SUBAGENTS_README_MD`

### SURFACE-PHASES_13_CLIENT_HANDOFF_SUBAGENTS_DELIVERY_HANDOFF_MD

- Kind: `documentation`
- Source: `phases/13_client_handoff/subagents/delivery-handoff.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_13_CLIENT_HANDOFF_SUBAGENTS_DELIVERY_HANDOFF_MD`

### SURFACE-PHASES_13_CLIENT_HANDOFF_SUBAGENTS_DELIVERY_VERIFIER_MD

- Kind: `documentation`
- Source: `phases/13_client_handoff/subagents/delivery-verifier.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_13_CLIENT_HANDOFF_SUBAGENTS_DELIVERY_VERIFIER_MD`

### SURFACE-PHASES_OFFICIAL_DOC_RESEARCH_REVIEW_MD

- Kind: `documentation`
- Source: `phases/OFFICIAL_DOC_RESEARCH_REVIEW.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_OFFICIAL_DOC_RESEARCH_REVIEW_MD`

### SURFACE-PHASES_README_MD

- Kind: `documentation`
- Source: `phases/README.md`
- Disposition: `rewrite`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: `packages/templates/phases/`
- Claims: `CLAIM-PHASES_README_MD`

### SURFACE-SCRIPTS_APPLY_DESIGN_RATIONALE_PACKAGE_MJS

- Kind: `script`
- Source: `scripts/apply-design-rationale-package.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_APPLY_DESIGN_RATIONALE_PACKAGE_MJS`

### SURFACE-SCRIPTS_APPLY_GRANULAR_FEATURE_OFFICIAL_DOC_REFS_MJS

- Kind: `script`
- Source: `scripts/apply-granular-feature-official-doc-refs.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_APPLY_GRANULAR_FEATURE_OFFICIAL_DOC_REFS_MJS`

### SURFACE-SCRIPTS_ARCHIVE_README_MD

- Kind: `script`
- Source: `scripts/archive/README.md`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_ARCHIVE_README_MD`

### SURFACE-SCRIPTS_BACKFILL_FRAMEIO_EVIDENCE_MJS

- Kind: `script`
- Source: `scripts/backfill-frameio-evidence.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_BACKFILL_FRAMEIO_EVIDENCE_MJS`

### SURFACE-SCRIPTS_BACKFILL_V1_APPROVALS_MJS

- Kind: `script`
- Source: `scripts/backfill-v1-approvals.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_BACKFILL_V1_APPROVALS_MJS`

### SURFACE-SCRIPTS_BOOTSTRAP_DELIVERY_OS_PROJECT_MJS

- Kind: `script`
- Source: `scripts/bootstrap-delivery-os-project.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_BOOTSTRAP_DELIVERY_OS_PROJECT_MJS`

### SURFACE-SCRIPTS_BUILD_AUTHORITY_REGISTRY_MJS

- Kind: `script`
- Source: `scripts/build-authority-registry.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_BUILD_AUTHORITY_REGISTRY_MJS`

### SURFACE-SCRIPTS_BUILD_ISO_VERIFIED_CACHE_MJS

- Kind: `script`
- Source: `scripts/build-iso-verified-cache.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_BUILD_ISO_VERIFIED_CACHE_MJS`

### SURFACE-SCRIPTS_BUILD_VERIFIED_SOURCE_CACHE_MJS

- Kind: `script`
- Source: `scripts/build-verified-source-cache.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_BUILD_VERIFIED_SOURCE_CACHE_MJS`

### SURFACE-SCRIPTS_COMPACT_REGISTRY_TRACE_IDS_MJS

- Kind: `script`
- Source: `scripts/compact-registry-trace-ids.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_COMPACT_REGISTRY_TRACE_IDS_MJS`

### SURFACE-SCRIPTS_CONFIGURE_FRAMEIO_LOCATION_MJS

- Kind: `script`
- Source: `scripts/configure-frameio-location.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_CONFIGURE_FRAMEIO_LOCATION_MJS`

### SURFACE-SCRIPTS_DELIVERY_OS_WRAPPER_MJS

- Kind: `script`
- Source: `scripts/delivery-os-wrapper.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_DELIVERY_OS_WRAPPER_MJS`

### SURFACE-SCRIPTS_DELIVERY_OS_MJS

- Kind: `script`
- Source: `scripts/delivery-os.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_DELIVERY_OS_MJS`

### SURFACE-SCRIPTS_DESIGN_RATIONALE_PROFILES_YAML

- Kind: `script`
- Source: `scripts/design-rationale-profiles.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_DESIGN_RATIONALE_PROFILES_YAML`

### SURFACE-SCRIPTS_ENABLE_FRAMEIO_REPOS_MJS

- Kind: `script`
- Source: `scripts/enable-frameio-repos.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_ENABLE_FRAMEIO_REPOS_MJS`

### SURFACE-SCRIPTS_FIX_JOURNEY_SLUG_PATHS_MJS

- Kind: `script`
- Source: `scripts/fix-journey-slug-paths.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_FIX_JOURNEY_SLUG_PATHS_MJS`

### SURFACE-SCRIPTS_FIX_STALE_HASHES_MJS

- Kind: `script`
- Source: `scripts/fix-stale-hashes.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_FIX_STALE_HASHES_MJS`

### SURFACE-SCRIPTS_GENERATE_BUSINESS_FLOW_PDF_MJS

- Kind: `script`
- Source: `scripts/generate-business-flow-pdf.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_GENERATE_BUSINESS_FLOW_PDF_MJS`

### SURFACE-SCRIPTS_GENERATE_CAPABILITY_CATALOG_MJS

- Kind: `script`
- Source: `scripts/generate-capability-catalog.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_GENERATE_CAPABILITY_CATALOG_MJS`

### SURFACE-SCRIPTS_GENERATE_DELIVERY_SUBAGENTS_MJS

- Kind: `script`
- Source: `scripts/generate-delivery-subagents.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_GENERATE_DELIVERY_SUBAGENTS_MJS`

### SURFACE-SCRIPTS_GENERATE_PHASE_CONTRACTS_MJS

- Kind: `script`
- Source: `scripts/generate-phase-contracts.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_GENERATE_PHASE_CONTRACTS_MJS`

### SURFACE-SCRIPTS_GENERATE_PHASE_DOCS_MJS

- Kind: `script`
- Source: `scripts/generate-phase-docs.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_GENERATE_PHASE_DOCS_MJS`

### SURFACE-SCRIPTS_GENERATE_WALKTHROUGH_FROM_SCREENSHOTS_MJS

- Kind: `script`
- Source: `scripts/generate-walkthrough-from-screenshots.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_GENERATE_WALKTHROUGH_FROM_SCREENSHOTS_MJS`

### SURFACE-SCRIPTS_LIB_DISCOVER_DELIVERY_REPOS_MJS

- Kind: `script`
- Source: `scripts/lib/discover_delivery_repos.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_LIB_DISCOVER_DELIVERY_REPOS_MJS`

### SURFACE-SCRIPTS_LIB_FRAMEIO_DEFAULTS_MJS

- Kind: `script`
- Source: `scripts/lib/frameio_defaults.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_LIB_FRAMEIO_DEFAULTS_MJS`

### SURFACE-SCRIPTS_LIB_INTERVIEW_DOMAINS_MJS

- Kind: `script`
- Source: `scripts/lib/interview-domains.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_LIB_INTERVIEW_DOMAINS_MJS`

### SURFACE-SCRIPTS_LIB_ISO_SOURCE_FETCH_MJS

- Kind: `script`
- Source: `scripts/lib/iso-source-fetch.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_LIB_ISO_SOURCE_FETCH_MJS`

### SURFACE-SCRIPTS_LIB_OFFICIAL_DOC_EXCERPT_MJS

- Kind: `script`
- Source: `scripts/lib/official-doc-excerpt.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_LIB_OFFICIAL_DOC_EXCERPT_MJS`

### SURFACE-SCRIPTS_LIB_PHASE_PO_GUIDE_MJS

- Kind: `script`
- Source: `scripts/lib/phase-po-guide.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_LIB_PHASE_PO_GUIDE_MJS`

### SURFACE-SCRIPTS_LIB_PHASE_SUBAGENT_DOCS_MJS

- Kind: `script`
- Source: `scripts/lib/phase-subagent-docs.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_LIB_PHASE_SUBAGENT_DOCS_MJS`

### SURFACE-SCRIPTS_LIB_VERIFIED_SOURCE_FETCH_MJS

- Kind: `script`
- Source: `scripts/lib/verified-source-fetch.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_LIB_VERIFIED_SOURCE_FETCH_MJS`

### SURFACE-SCRIPTS_LINK_CAPABILITY_CLAIMS_MJS

- Kind: `script`
- Source: `scripts/link-capability-claims.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_LINK_CAPABILITY_CLAIMS_MJS`

### SURFACE-SCRIPTS_LINT_MJS

- Kind: `script`
- Source: `scripts/lint.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_LINT_MJS`

### SURFACE-SCRIPTS_QUARANTINE_DUPLICATE_AUTHORITY_SOURCES_MJS

- Kind: `script`
- Source: `scripts/quarantine-duplicate-authority-sources.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_QUARANTINE_DUPLICATE_AUTHORITY_SOURCES_MJS`

### SURFACE-SCRIPTS_REMEDIATE_ALL_WORKSPACES_MJS

- Kind: `script`
- Source: `scripts/remediate-all-workspaces.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_REMEDIATE_ALL_WORKSPACES_MJS`

### SURFACE-SCRIPTS_REMEDIATE_DOCUMENTATION_FIRST_MJS

- Kind: `script`
- Source: `scripts/remediate-documentation-first.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_REMEDIATE_DOCUMENTATION_FIRST_MJS`

### SURFACE-SCRIPTS_REMEDIATE_STAKEHOLDER_PDFS_MJS

- Kind: `script`
- Source: `scripts/remediate-stakeholder-pdfs.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_REMEDIATE_STAKEHOLDER_PDFS_MJS`

### SURFACE-SCRIPTS_RESET_FRAMEIO_PROGRESS_MJS

- Kind: `script`
- Source: `scripts/reset-frameio-progress.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_RESET_FRAMEIO_PROGRESS_MJS`

### SURFACE-SCRIPTS_ROLLOUT_DESIGN_CONSTITUTION_MJS

- Kind: `script`
- Source: `scripts/rollout-design-constitution.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_ROLLOUT_DESIGN_CONSTITUTION_MJS`

### SURFACE-SCRIPTS_RUN_PROJECT_VERIFICATION_MJS

- Kind: `script`
- Source: `scripts/run-project-verification.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_RUN_PROJECT_VERIFICATION_MJS`

### SURFACE-SCRIPTS_RUN_ROUTER_EVALS_MJS

- Kind: `script`
- Source: `scripts/run-router-evals.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_RUN_ROUTER_EVALS_MJS`

### SURFACE-SCRIPTS_RUN_ROUTER_SDK_EVALS_MJS

- Kind: `script`
- Source: `scripts/run-router-sdk-evals.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_RUN_ROUTER_SDK_EVALS_MJS`

### SURFACE-SCRIPTS_RUN_SKILL_EVALS_MJS

- Kind: `script`
- Source: `scripts/run-skill-evals.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_RUN_SKILL_EVALS_MJS`

### SURFACE-SCRIPTS_RUN_SKILL_SDK_EVALS_MJS

- Kind: `script`
- Source: `scripts/run-skill-sdk-evals.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_RUN_SKILL_SDK_EVALS_MJS`

### SURFACE-SCRIPTS_RUN_SKILL_TRIGGER_EVALS_MJS

- Kind: `script`
- Source: `scripts/run-skill-trigger-evals.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_RUN_SKILL_TRIGGER_EVALS_MJS`

### SURFACE-SCRIPTS_SWAP_PHASE_01_02_REFS_MJS

- Kind: `script`
- Source: `scripts/swap-phase-01-02-refs.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_SWAP_PHASE_01_02_REFS_MJS`

### SURFACE-SCRIPTS_SYNC_ALL_DELIVERY_REPOS_MJS

- Kind: `script`
- Source: `scripts/sync-all-delivery-repos.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_SYNC_ALL_DELIVERY_REPOS_MJS`

### SURFACE-SCRIPTS_SYNC_PHASE_OFFICIAL_SOURCES_MJS

- Kind: `script`
- Source: `scripts/sync-phase-official-sources.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_SYNC_PHASE_OFFICIAL_SOURCES_MJS`

### SURFACE-SCRIPTS_SYNC_PLUGIN_SKILLS_MJS

- Kind: `script`
- Source: `scripts/sync-plugin-skills.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_SYNC_PLUGIN_SKILLS_MJS`

### SURFACE-SCRIPTS_UPDATE_MANAGED_VERSION_MJS

- Kind: `script`
- Source: `scripts/update-managed-version.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_UPDATE_MANAGED_VERSION_MJS`

### SURFACE-SCRIPTS_VALIDATE_FIXTURE_MJS

- Kind: `script`
- Source: `scripts/validate-fixture.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_VALIDATE_FIXTURE_MJS`

### SURFACE-SCRIPTS_VALIDATE_ISO_SOURCE_CLAIMS_MJS

- Kind: `script`
- Source: `scripts/validate-iso-source-claims.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_VALIDATE_ISO_SOURCE_CLAIMS_MJS`

### SURFACE-SCRIPTS_VALIDATE_PHASE_DOC_CACHE_MJS

- Kind: `script`
- Source: `scripts/validate-phase-doc-cache.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_VALIDATE_PHASE_DOC_CACHE_MJS`

### SURFACE-SCRIPTS_VALIDATE_PHASE_DOC_PROSE_MJS

- Kind: `script`
- Source: `scripts/validate-phase-doc-prose.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_VALIDATE_PHASE_DOC_PROSE_MJS`

### SURFACE-SCRIPTS_VALIDATE_SETUP_COMPLIANCE_MJS

- Kind: `script`
- Source: `scripts/validate-setup-compliance.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_VALIDATE_SETUP_COMPLIANCE_MJS`

### SURFACE-SCRIPTS_VALIDATE_V3_PROOF_MJS

- Kind: `script`
- Source: `scripts/validate-v3-proof.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_VALIDATE_V3_PROOF_MJS`

### SURFACE-SCRIPTS_VALIDATE_VERIFIED_SOURCES_MJS

- Kind: `script`
- Source: `scripts/validate-verified-sources.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_VALIDATE_VERIFIED_SOURCES_MJS`

### SURFACE-SCRIPTS_WATCH_SDK_EVAL_PROGRESS_MJS

- Kind: `script`
- Source: `scripts/watch-sdk-eval-progress.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SCRIPTS_WATCH_SDK_EVAL_PROGRESS_MJS`

### SURFACE-SRC_CLI_DELIVERY_OS_MJS

- Kind: `cli`
- Source: `src/cli/delivery-os.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_CLI_DELIVERY_OS_MJS`

### SURFACE-SRC_LIB_ACCESSIBILITY_VALIDATE_WCAG_AA_MJS

- Kind: `source`
- Source: `src/lib/accessibility/validate_wcag_aa.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_ACCESSIBILITY_VALIDATE_WCAG_AA_MJS`

### SURFACE-SRC_LIB_ADAPTERS_CONFIG_HASH_MJS

- Kind: `integration`
- Source: `src/lib/adapters/config_hash.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_ADAPTERS_CONFIG_HASH_MJS`

### SURFACE-SRC_LIB_ADAPTERS_CONTRACTS_MJS

- Kind: `integration`
- Source: `src/lib/adapters/contracts.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_ADAPTERS_CONTRACTS_MJS`

### SURFACE-SRC_LIB_ADAPTERS_FRAMEIO_MJS

- Kind: `integration`
- Source: `src/lib/adapters/frameio.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_ADAPTERS_FRAMEIO_MJS`

### SURFACE-SRC_LIB_ADAPTERS_FRAMEIO_COMMENT_EVAL_MJS

- Kind: `integration`
- Source: `src/lib/adapters/frameio_comment_eval.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_ADAPTERS_FRAMEIO_COMMENT_EVAL_MJS`

### SURFACE-SRC_LIB_ADAPTERS_FRAMEIO_RECONCILIATION_MJS

- Kind: `integration`
- Source: `src/lib/adapters/frameio_reconciliation.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_ADAPTERS_FRAMEIO_RECONCILIATION_MJS`

### SURFACE-SRC_LIB_ADAPTERS_FRAMEIO_UPLOAD_GATE_MJS

- Kind: `integration`
- Source: `src/lib/adapters/frameio_upload_gate.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_ADAPTERS_FRAMEIO_UPLOAD_GATE_MJS`

### SURFACE-SRC_LIB_ADAPTERS_REGISTRY_MJS

- Kind: `integration`
- Source: `src/lib/adapters/registry.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_ADAPTERS_REGISTRY_MJS`

### SURFACE-SRC_LIB_ADAPTERS_VALIDATE_CONFIG_MJS

- Kind: `integration`
- Source: `src/lib/adapters/validate_config.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_ADAPTERS_VALIDATE_CONFIG_MJS`

### SURFACE-SRC_LIB_ADAPTERS_VALIDATE_CONFIG_INTEGRITY_MJS

- Kind: `integration`
- Source: `src/lib/adapters/validate_config_integrity.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_ADAPTERS_VALIDATE_CONFIG_INTEGRITY_MJS`

### SURFACE-SRC_LIB_AUDIT_VIABILITY_AUDIT_MJS

- Kind: `source`
- Source: `src/lib/audit/viability_audit.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_AUDIT_VIABILITY_AUDIT_MJS`

### SURFACE-SRC_LIB_BRIEF_BUILD_DELEGATION_CONTRACT_MJS

- Kind: `source`
- Source: `src/lib/brief/build_delegation_contract.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_BRIEF_BUILD_DELEGATION_CONTRACT_MJS`

### SURFACE-SRC_LIB_BRIEF_COMPUTE_BRIEF_MJS

- Kind: `source`
- Source: `src/lib/brief/compute_brief.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_BRIEF_COMPUTE_BRIEF_MJS`

### SURFACE-SRC_LIB_BRIEF_LOAD_PROJECT_BRIEF_MJS

- Kind: `source`
- Source: `src/lib/brief/load_project_brief.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_BRIEF_LOAD_PROJECT_BRIEF_MJS`

### SURFACE-SRC_LIB_COMPLIANCE_SETUP_COMPLIANCE_MJS

- Kind: `source`
- Source: `src/lib/compliance/setup_compliance.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_COMPLIANCE_SETUP_COMPLIANCE_MJS`

### SURFACE-SRC_LIB_EVAL_RESOLVE_PHASE_EVAL_PACK_MJS

- Kind: `source`
- Source: `src/lib/eval/resolve_phase_eval_pack.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_EVAL_RESOLVE_PHASE_EVAL_PACK_MJS`

### SURFACE-SRC_LIB_EVAL_SCORE_ROUTER_OUTPUT_MJS

- Kind: `source`
- Source: `src/lib/eval/score_router_output.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_EVAL_SCORE_ROUTER_OUTPUT_MJS`

### SURFACE-SRC_LIB_EVAL_SCORE_SKILL_OUTPUT_MJS

- Kind: `source`
- Source: `src/lib/eval/score_skill_output.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_EVAL_SCORE_SKILL_OUTPUT_MJS`

### SURFACE-SRC_LIB_EVAL_SCORE_SKILL_SDK_OUTPUT_MJS

- Kind: `source`
- Source: `src/lib/eval/score_skill_sdk_output.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_EVAL_SCORE_SKILL_SDK_OUTPUT_MJS`

### SURFACE-SRC_LIB_EVAL_SCORE_TRIGGER_QUERIES_MJS

- Kind: `source`
- Source: `src/lib/eval/score_trigger_queries.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_EVAL_SCORE_TRIGGER_QUERIES_MJS`

### SURFACE-SRC_LIB_EVAL_SDK_EVAL_RUNNER_MJS

- Kind: `source`
- Source: `src/lib/eval/sdk_eval_runner.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_EVAL_SDK_EVAL_RUNNER_MJS`

### SURFACE-SRC_LIB_FRAMEIO_FETCH_COMMENTS_MJS

- Kind: `integration`
- Source: `src/lib/frameio/fetch_comments.mjs`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_FRAMEIO_FETCH_COMMENTS_MJS`

### SURFACE-SRC_LIB_FRAMEIO_FOLDERS_MJS

- Kind: `integration`
- Source: `src/lib/frameio/folders.mjs`
- Disposition: `retain`
- Support: `conditional`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_FRAMEIO_FOLDERS_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_APP_SURFACE_COVERAGE_MJS

- Kind: `source`
- Source: `src/lib/governance/app_surface_coverage.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_APP_SURFACE_COVERAGE_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_APP_SURFACE_SCAN_MJS

- Kind: `source`
- Source: `src/lib/governance/app_surface_scan.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_APP_SURFACE_SCAN_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_APPROVALS_MJS

- Kind: `source`
- Source: `src/lib/governance/approvals.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_APPROVALS_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_AUDIT_MJS

- Kind: `source`
- Source: `src/lib/governance/audit.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_AUDIT_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_AUTHORITY_REFS_MJS

- Kind: `source`
- Source: `src/lib/governance/authority_refs.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_AUTHORITY_REFS_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_BUILD_JOURNEY_YAML_FROM_SPEC_MJS

- Kind: `source`
- Source: `src/lib/governance/build_journey_yaml_from_spec.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_BUILD_JOURNEY_YAML_FROM_SPEC_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_CAPABILITY_CATALOG_MJS

- Kind: `source`
- Source: `src/lib/governance/capability_catalog.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_CAPABILITY_CATALOG_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_CONSTITUTION_ROLLOUT_MJS

- Kind: `source`
- Source: `src/lib/governance/constitution_rollout.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_CONSTITUTION_ROLLOUT_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_CURSOR_AUDIT_MJS

- Kind: `source`
- Source: `src/lib/governance/cursor_audit.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_CURSOR_AUDIT_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_CURSOR_AUDIT_COMMANDS_MJS

- Kind: `source`
- Source: `src/lib/governance/cursor_audit_commands.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_CURSOR_AUDIT_COMMANDS_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_CURSOR_AUDIT_COVERAGE_MJS

- Kind: `source`
- Source: `src/lib/governance/cursor_audit_coverage.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_CURSOR_AUDIT_COVERAGE_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_DECISION_RECORDS_MJS

- Kind: `source`
- Source: `src/lib/governance/decision_records.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_DECISION_RECORDS_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_DELEGATION_AUDIT_MJS

- Kind: `source`
- Source: `src/lib/governance/delegation_audit.mjs`
- Disposition: `quarantine`
- Support: `deprecated`
- Owner: `delivery_os_maintainer`
- Lifecycle: 2.x compatibility window; remove after migration and rollback verification
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-SRC_LIB_GOVERNANCE_DELIVERY_LAYOUT_MJS

- Kind: `source`
- Source: `src/lib/governance/delivery_layout.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_DELIVERY_LAYOUT_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_DESIGN_CONSTITUTION_MJS

- Kind: `source`
- Source: `src/lib/governance/design_constitution.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_DESIGN_CONSTITUTION_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_DESIGN_RATIONALE_MJS

- Kind: `source`
- Source: `src/lib/governance/design_rationale.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_DESIGN_RATIONALE_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_DESIGN_RATIONALE_HEALTH_MJS

- Kind: `source`
- Source: `src/lib/governance/design_rationale_health.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_DESIGN_RATIONALE_HEALTH_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_DESIGN_RATIONALE_REVIEW_MJS

- Kind: `source`
- Source: `src/lib/governance/design_rationale_review.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_DESIGN_RATIONALE_REVIEW_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_DESIGN_STANDARDS_MJS

- Kind: `source`
- Source: `src/lib/governance/design_standards.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_DESIGN_STANDARDS_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_DESIGN_TOKEN_COMPLIANCE_MJS

- Kind: `source`
- Source: `src/lib/governance/design_token_compliance.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_DESIGN_TOKEN_COMPLIANCE_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_DISCOVERY_VALIDATION_MJS

- Kind: `source`
- Source: `src/lib/governance/discovery_validation.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_DISCOVERY_VALIDATION_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_ENRICH_DA_LOCALES_MJS

- Kind: `source`
- Source: `src/lib/governance/enrich_da_locales.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_ENRICH_DA_LOCALES_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_EVIDENCE_MJS

- Kind: `source`
- Source: `src/lib/governance/evidence.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_EVIDENCE_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_EVIDENCE_TYPES_MJS

- Kind: `source`
- Source: `src/lib/governance/evidence_types.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_EVIDENCE_TYPES_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_EXECUTION_LEASE_MJS

- Kind: `source`
- Source: `src/lib/governance/execution_lease.mjs`
- Disposition: `quarantine`
- Support: `deprecated`
- Owner: `delivery_os_maintainer`
- Lifecycle: 2.x compatibility window; remove after migration and rollback verification
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-SRC_LIB_GOVERNANCE_FEATURE_ARTIFACTS_MJS

- Kind: `source`
- Source: `src/lib/governance/feature_artifacts.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_FEATURE_ARTIFACTS_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_GENERATE_JOURNEY_CLIENT_LOCALES_MJS

- Kind: `source`
- Source: `src/lib/governance/generate_journey_client_locales.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_GENERATE_JOURNEY_CLIENT_LOCALES_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_HANDOFF_MEDIA_MJS

- Kind: `source`
- Source: `src/lib/governance/handoff_media.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_HANDOFF_MEDIA_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_INTERVIEW_MJS

- Kind: `source`
- Source: `src/lib/governance/interview.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_INTERVIEW_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_INVALIDATION_CREATE_MJS

- Kind: `source`
- Source: `src/lib/governance/invalidation_create.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_INVALIDATION_CREATE_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_INVALIDATION_INTEGRITY_MJS

- Kind: `source`
- Source: `src/lib/governance/invalidation_integrity.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_INVALIDATION_INTEGRITY_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_INVALIDATION_SCOPE_MJS

- Kind: `source`
- Source: `src/lib/governance/invalidation_scope.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_INVALIDATION_SCOPE_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_INVALIDATION_STATE_MJS

- Kind: `source`
- Source: `src/lib/governance/invalidation_state.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_INVALIDATION_STATE_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_INVALIDATION_VALIDATE_MJS

- Kind: `source`
- Source: `src/lib/governance/invalidation_validate.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_INVALIDATION_VALIDATE_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_INVALIDATIONS_MJS

- Kind: `source`
- Source: `src/lib/governance/invalidations.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_INVALIDATIONS_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_JOURNEY_ARTIFACTS_MJS

- Kind: `source`
- Source: `src/lib/governance/journey_artifacts.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_JOURNEY_ARTIFACTS_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_JOURNEY_CLIENT_MARKDOWN_BUILDER_MJS

- Kind: `source`
- Source: `src/lib/governance/journey_client_markdown_builder.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_JOURNEY_CLIENT_MARKDOWN_BUILDER_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_JOURNEY_FEATURE_COVERAGE_MJS

- Kind: `source`
- Source: `src/lib/governance/journey_feature_coverage.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_JOURNEY_FEATURE_COVERAGE_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_JOURNEY_REVIEW_PACKAGE_MJS

- Kind: `source`
- Source: `src/lib/governance/journey_review_package.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_JOURNEY_REVIEW_PACKAGE_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_LAYOUT_CAPTURE_PROBE_MJS

- Kind: `source`
- Source: `src/lib/governance/layout_capture_probe.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_LAYOUT_CAPTURE_PROBE_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_MEDIA_PACKAGE_MJS

- Kind: `source`
- Source: `src/lib/governance/media_package.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_MEDIA_PACKAGE_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_MIGRATE_AGENT_MUTATION_ENFORCEMENT_MJS

- Kind: `source`
- Source: `src/lib/governance/migrate_agent_mutation_enforcement.mjs`
- Disposition: `quarantine`
- Support: `deprecated`
- Owner: `delivery_os_maintainer`
- Lifecycle: 2.x compatibility window; remove after migration and rollback verification
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-SRC_LIB_GOVERNANCE_MIGRATE_DECISION_AUTHORITY_2_10_MJS

- Kind: `source`
- Source: `src/lib/governance/migrate_decision_authority_2_10.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_MIGRATE_DECISION_AUTHORITY_2_10_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_MIGRATE_PHASE_RENUMBER_MJS

- Kind: `source`
- Source: `src/lib/governance/migrate_phase_renumber.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_MIGRATE_PHASE_RENUMBER_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_MIGRATE_PHASE_RENUMBER_2_9_MJS

- Kind: `source`
- Source: `src/lib/governance/migrate_phase_renumber_2_9.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_MIGRATE_PHASE_RENUMBER_2_9_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_MIGRATE_PHASES_ROOT_MJS

- Kind: `source`
- Source: `src/lib/governance/migrate_phases_root.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_MIGRATE_PHASES_ROOT_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_MIGRATE_REVIEW_LAYOUT_MJS

- Kind: `source`
- Source: `src/lib/governance/migrate_review_layout.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_MIGRATE_REVIEW_LAYOUT_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_MIGRATE_SPLIT_LAYOUT_MJS

- Kind: `source`
- Source: `src/lib/governance/migrate_split_layout.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_MIGRATE_SPLIT_LAYOUT_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_MIGRATE_V3_MJS

- Kind: `source`
- Source: `src/lib/governance/migrate_v3.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_MIGRATE_V3_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_MUTATION_AUTHORIZE_MJS

- Kind: `source`
- Source: `src/lib/governance/mutation_authorize.mjs`
- Disposition: `quarantine`
- Support: `deprecated`
- Owner: `delivery_os_maintainer`
- Lifecycle: 2.x compatibility window; remove after migration and rollback verification
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-SRC_LIB_GOVERNANCE_NEXT_STEP_MJS

- Kind: `source`
- Source: `src/lib/governance/next_step.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_NEXT_STEP_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_OFFICIAL_DOC_REFS_MJS

- Kind: `source`
- Source: `src/lib/governance/official_doc_refs.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_OFFICIAL_DOC_REFS_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_OFFICIAL_DOC_REFS_REVIEW_MJS

- Kind: `source`
- Source: `src/lib/governance/official_doc_refs_review.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_OFFICIAL_DOC_REFS_REVIEW_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_OPEN_ISSUE_GATE_MJS

- Kind: `source`
- Source: `src/lib/governance/open_issue_gate.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_OPEN_ISSUE_GATE_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_PHASE_DOCS_MJS

- Kind: `source`
- Source: `src/lib/governance/phase_docs.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_PHASE_DOCS_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_PHASE_EVIDENCE_MJS

- Kind: `source`
- Source: `src/lib/governance/phase_evidence.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_PHASE_EVIDENCE_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_PHASE_EXCEPTIONS_MJS

- Kind: `source`
- Source: `src/lib/governance/phase_exceptions.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_PHASE_EXCEPTIONS_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_PHASE_REGISTRY_MJS

- Kind: `source`
- Source: `src/lib/governance/phase_registry.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_PHASE_REGISTRY_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_PHASES_MJS

- Kind: `source`
- Source: `src/lib/governance/phases.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_PHASES_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_PO_CHAT_AUDIT_MJS

- Kind: `source`
- Source: `src/lib/governance/po_chat_audit.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_PO_CHAT_AUDIT_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_PROOF_REGISTRY_MJS

- Kind: `source`
- Source: `src/lib/governance/proof_registry.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_PROOF_REGISTRY_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_QA_JOURNEY_REVIEW_PACKAGES_MJS

- Kind: `source`
- Source: `src/lib/governance/qa_journey_review_packages.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_QA_JOURNEY_REVIEW_PACKAGES_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_QA_LAYOUT_CAPTURE_MJS

- Kind: `source`
- Source: `src/lib/governance/qa_layout_capture.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_QA_LAYOUT_CAPTURE_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_QA_STAKEHOLDER_PDF_MJS

- Kind: `source`
- Source: `src/lib/governance/qa_stakeholder_pdf.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_QA_STAKEHOLDER_PDF_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_QA_STAKEHOLDER_WALKTHROUGH_SIGNOFF_MJS

- Kind: `source`
- Source: `src/lib/governance/qa_stakeholder_walkthrough_signoff.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_QA_STAKEHOLDER_WALKTHROUGH_SIGNOFF_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_QA_VISUAL_EVIDENCE_MJS

- Kind: `source`
- Source: `src/lib/governance/qa_visual_evidence.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_QA_VISUAL_EVIDENCE_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_QA_WALKTHROUGH_CONTENT_MJS

- Kind: `source`
- Source: `src/lib/governance/qa_walkthrough_content.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_QA_WALKTHROUGH_CONTENT_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_QA_WALKTHROUGH_RECORDING_MJS

- Kind: `source`
- Source: `src/lib/governance/qa_walkthrough_recording.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_QA_WALKTHROUGH_RECORDING_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_QUESTION_BRIDGE_MJS

- Kind: `source`
- Source: `src/lib/governance/question_bridge.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_QUESTION_BRIDGE_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_REBASELINE_MJS

- Kind: `source`
- Source: `src/lib/governance/rebaseline.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_REBASELINE_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_REGISTRY_MJS

- Kind: `source`
- Source: `src/lib/governance/registry.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_REGISTRY_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_REGISTRY_COVERAGE_MJS

- Kind: `source`
- Source: `src/lib/governance/registry_coverage.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_REGISTRY_COVERAGE_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_REPLACEMENT_APPROVAL_MJS

- Kind: `source`
- Source: `src/lib/governance/replacement_approval.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_REPLACEMENT_APPROVAL_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_ROUTER_VALIDATION_MJS

- Kind: `source`
- Source: `src/lib/governance/router_validation.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_ROUTER_VALIDATION_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_RUNTIME_CAPABILITY_MJS

- Kind: `source`
- Source: `src/lib/governance/runtime_capability.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_RUNTIME_CAPABILITY_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_STATE_MUTATION_MJS

- Kind: `source`
- Source: `src/lib/governance/state_mutation.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_STATE_MUTATION_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_TASK_ENVELOPE_MJS

- Kind: `source`
- Source: `src/lib/governance/task_envelope.mjs`
- Disposition: `quarantine`
- Support: `deprecated`
- Owner: `delivery_os_maintainer`
- Lifecycle: 2.x compatibility window; remove after migration and rollback verification
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-SRC_LIB_GOVERNANCE_TEMPORAL_MJS

- Kind: `source`
- Source: `src/lib/governance/temporal.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_TEMPORAL_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_VERIFIER_RECEIPT_MJS

- Kind: `source`
- Source: `src/lib/governance/verifier_receipt.mjs`
- Disposition: `quarantine`
- Support: `deprecated`
- Owner: `delivery_os_maintainer`
- Lifecycle: 2.x compatibility window; remove after migration and rollback verification
- Generated from: not generated
- Claims: none; support claim remains unverified

### SURFACE-SRC_LIB_GOVERNANCE_VIABILITY_AUDIT_GATE_MJS

- Kind: `source`
- Source: `src/lib/governance/viability_audit_gate.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_VIABILITY_AUDIT_GATE_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_VISUAL_IDENTITY_MJS

- Kind: `source`
- Source: `src/lib/governance/visual_identity.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_VISUAL_IDENTITY_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_VISUAL_REVIEW_RUBRIC_MJS

- Kind: `source`
- Source: `src/lib/governance/visual_review_rubric.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_VISUAL_REVIEW_RUBRIC_MJS`

### SURFACE-SRC_LIB_GOVERNANCE_WORKPLACE_VALIDATION_MJS

- Kind: `source`
- Source: `src/lib/governance/workplace_validation.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_GOVERNANCE_WORKPLACE_VALIDATION_MJS`

### SURFACE-SRC_LIB_SCHEMA_ARTIFACT_CONTRACTS_MJS

- Kind: `source`
- Source: `src/lib/schema/artifact_contracts.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_SCHEMA_ARTIFACT_CONTRACTS_MJS`

### SURFACE-SRC_LIB_SCHEMA_LOADER_MJS

- Kind: `source`
- Source: `src/lib/schema/loader.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_SCHEMA_LOADER_MJS`

### SURFACE-SRC_LIB_SCHEMA_VALIDATE_MJS

- Kind: `source`
- Source: `src/lib/schema/validate.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_SCHEMA_VALIDATE_MJS`

### SURFACE-SRC_LIB_SETUP_DETECT_MJS

- Kind: `source`
- Source: `src/lib/setup/detect.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_SETUP_DETECT_MJS`

### SURFACE-SRC_LIB_SETUP_FRAMEIO_DOCTOR_MJS

- Kind: `source`
- Source: `src/lib/setup/frameio_doctor.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_SETUP_FRAMEIO_DOCTOR_MJS`

### SURFACE-SRC_LIB_SETUP_FRAMEIO_INTERVIEW_MJS

- Kind: `source`
- Source: `src/lib/setup/frameio_interview.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_SETUP_FRAMEIO_INTERVIEW_MJS`

### SURFACE-SRC_LIB_SETUP_FRAMEIO_LOCAL_MJS

- Kind: `source`
- Source: `src/lib/setup/frameio_local.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_SETUP_FRAMEIO_LOCAL_MJS`

### SURFACE-SRC_LIB_SETUP_MIGRATE_MJS

- Kind: `source`
- Source: `src/lib/setup/migrate.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_SETUP_MIGRATE_MJS`

### SURFACE-SRC_LIB_SETUP_ORCHESTRATE_MJS

- Kind: `source`
- Source: `src/lib/setup/orchestrate.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_SETUP_ORCHESTRATE_MJS`

### SURFACE-SRC_LIB_SETUP_PROMPT_MJS

- Kind: `source`
- Source: `src/lib/setup/prompt.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_SETUP_PROMPT_MJS`

### SURFACE-SRC_LIB_SETUP_SCAFFOLD_CONFIG_MJS

- Kind: `source`
- Source: `src/lib/setup/scaffold_config.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_SETUP_SCAFFOLD_CONFIG_MJS`

### SURFACE-SRC_LIB_SETUP_SETUP_MODES_MJS

- Kind: `source`
- Source: `src/lib/setup/setup_modes.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_SETUP_SETUP_MODES_MJS`

### SURFACE-SRC_LIB_SETUP_STACK_TEMPLATES_MJS

- Kind: `source`
- Source: `src/lib/setup/stack_templates.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_SETUP_STACK_TEMPLATES_MJS`

### SURFACE-SRC_LIB_SETUP_STEPS_MJS

- Kind: `source`
- Source: `src/lib/setup/steps.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_SETUP_STEPS_MJS`

### SURFACE-SRC_LIB_SETUP_VALIDATE_SETUP_MJS

- Kind: `source`
- Source: `src/lib/setup/validate_setup.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_SETUP_VALIDATE_SETUP_MJS`

### SURFACE-SRC_LIB_SYNC_INSTALL_ENFORCEMENT_MJS

- Kind: `source`
- Source: `src/lib/sync/install_enforcement.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_SYNC_INSTALL_ENFORCEMENT_MJS`

### SURFACE-SRC_LIB_SYNC_INSTALL_PLUGIN_MJS

- Kind: `source`
- Source: `src/lib/sync/install_plugin.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_SYNC_INSTALL_PLUGIN_MJS`

### SURFACE-SRC_LIB_SYNC_MANAGED_HEADER_MJS

- Kind: `source`
- Source: `src/lib/sync/managed_header.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_SYNC_MANAGED_HEADER_MJS`

### SURFACE-SRC_LIB_SYNC_SYNC_CURSOR_MJS

- Kind: `source`
- Source: `src/lib/sync/sync_cursor.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_SYNC_SYNC_CURSOR_MJS`

### SURFACE-SRC_LIB_UTILS_FS_MJS

- Kind: `source`
- Source: `src/lib/utils/fs.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_UTILS_FS_MJS`

### SURFACE-SRC_LIB_UTILS_PATHS_MJS

- Kind: `source`
- Source: `src/lib/utils/paths.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_UTILS_PATHS_MJS`

### SURFACE-SRC_LIB_UTILS_SANITIZE_MJS

- Kind: `source`
- Source: `src/lib/utils/sanitize.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_UTILS_SANITIZE_MJS`

### SURFACE-SRC_LIB_WORKSPACE_COMMANDS_MJS

- Kind: `source`
- Source: `src/lib/workspace/commands.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_WORKSPACE_COMMANDS_MJS`

### SURFACE-SRC_LIB_WORKSPACE_REGISTRY_MJS

- Kind: `source`
- Source: `src/lib/workspace/registry.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_WORKSPACE_REGISTRY_MJS`

### SURFACE-SRC_LIB_WORKSPACE_WORKSPACE_ROUTER_MJS

- Kind: `source`
- Source: `src/lib/workspace/workspace_router.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-SRC_LIB_WORKSPACE_WORKSPACE_ROUTER_MJS`

### SURFACE-TESTS_FIXTURES_DESIGN_CONSTITUTION_AWAITING_PARTS_FLOW_YAML

- Kind: `test`
- Source: `tests/fixtures/design_constitution/awaiting_parts_flow.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_FIXTURES_DESIGN_CONSTITUTION_AWAITING_PARTS_FLOW_YAML`

### SURFACE-TESTS_FIXTURES_DESIGN_CONSTITUTION_LEAD_DETAIL_YAML

- Kind: `test`
- Source: `tests/fixtures/design_constitution/lead_detail.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_FIXTURES_DESIGN_CONSTITUTION_LEAD_DETAIL_YAML`

### SURFACE-TESTS_FIXTURES_DESIGN_CONSTITUTION_LEAD_LIST_YAML

- Kind: `test`
- Source: `tests/fixtures/design_constitution/lead_list.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_FIXTURES_DESIGN_CONSTITUTION_LEAD_LIST_YAML`

### SURFACE-TESTS_FIXTURES_DESIGN_CONSTITUTION_OFFER_REFERENCE_YAML

- Kind: `test`
- Source: `tests/fixtures/design_constitution/offer_reference.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_FIXTURES_DESIGN_CONSTITUTION_OFFER_REFERENCE_YAML`

### SURFACE-TESTS_FIXTURES_DESIGN_CONSTITUTION_SCHEDULE_VISIT_MODAL_YAML

- Kind: `test`
- Source: `tests/fixtures/design_constitution/schedule_visit_modal.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_FIXTURES_DESIGN_CONSTITUTION_SCHEDULE_VISIT_MODAL_YAML`

### SURFACE-TESTS_FIXTURES_DESIGN_CONSTITUTION_TECHNICIAN_TASK_DETAIL_YAML

- Kind: `test`
- Source: `tests/fixtures/design_constitution/technician_task_detail.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_FIXTURES_DESIGN_CONSTITUTION_TECHNICIAN_TASK_DETAIL_YAML`

### SURFACE-TESTS_FIXTURES_FRAMEIO_COMMENTS_PAGE_1_JSON

- Kind: `test`
- Source: `tests/fixtures/frameio-comments-page-1.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_FIXTURES_FRAMEIO_COMMENTS_PAGE_1_JSON`

### SURFACE-TESTS_FIXTURES_FRAMEIO_COMMENTS_PAGE_2_JSON

- Kind: `test`
- Source: `tests/fixtures/frameio-comments-page-2.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_FIXTURES_FRAMEIO_COMMENTS_PAGE_2_JSON`

### SURFACE-TESTS_FIXTURES_FRAMEIO_COMMENTS_RESPONSE_JSON

- Kind: `test`
- Source: `tests/fixtures/frameio-comments-response.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_FIXTURES_FRAMEIO_COMMENTS_RESPONSE_JSON`

### SURFACE-TESTS_FIXTURES_FRAMEIO_COMMENTS_WITH_REPLIES_JSON

- Kind: `test`
- Source: `tests/fixtures/frameio-comments-with-replies.json`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_FIXTURES_FRAMEIO_COMMENTS_WITH_REPLIES_JSON`

### SURFACE-TESTS_FIXTURES_FRAMEIO_RECONCILIATION_MINIMAL_YAML

- Kind: `test`
- Source: `tests/fixtures/frameio-reconciliation-minimal.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_FIXTURES_FRAMEIO_RECONCILIATION_MINIMAL_YAML`

### SURFACE-TESTS_FIXTURES_HELPERS_GOVERNANCE_FIXTURES_MJS

- Kind: `test`
- Source: `tests/fixtures/helpers/governance_fixtures.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_FIXTURES_HELPERS_GOVERNANCE_FIXTURES_MJS`

### SURFACE-TESTS_FIXTURES_HELPERS_VALIDATION_FIXTURES_MJS

- Kind: `test`
- Source: `tests/fixtures/helpers/validation_fixtures.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_FIXTURES_HELPERS_VALIDATION_FIXTURES_MJS`

### SURFACE-TESTS_FIXTURES_INVALID_INTERVIEW_BLOCKING_YAML

- Kind: `test`
- Source: `tests/fixtures/invalid/interview-blocking.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_FIXTURES_INVALID_INTERVIEW_BLOCKING_YAML`

### SURFACE-TESTS_FIXTURES_VALID_PROGRESS_YAML

- Kind: `test`
- Source: `tests/fixtures/valid/progress.yaml`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_FIXTURES_VALID_PROGRESS_YAML`

### SURFACE-TESTS_INTEGRATION_CLI_TEST_MJS

- Kind: `test`
- Source: `tests/integration/cli.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_INTEGRATION_CLI_TEST_MJS`

### SURFACE-TESTS_INTEGRATION_CURSOR_AUDIT_HOOKS_TEST_MJS

- Kind: `test`
- Source: `tests/integration/cursor_audit_hooks.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_INTEGRATION_CURSOR_AUDIT_HOOKS_TEST_MJS`

### SURFACE-TESTS_INTEGRATION_DOCS_TESTS_CI_TEST_MJS

- Kind: `test`
- Source: `tests/integration/docs_tests_ci.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_INTEGRATION_DOCS_TESTS_CI_TEST_MJS`

### SURFACE-TESTS_INTEGRATION_FINAL_HARDENING_TEST_MJS

- Kind: `test`
- Source: `tests/integration/final_hardening.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_INTEGRATION_FINAL_HARDENING_TEST_MJS`

### SURFACE-TESTS_INTEGRATION_FINAL_RELEASE_TEST_MJS

- Kind: `test`
- Source: `tests/integration/final_release.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_INTEGRATION_FINAL_RELEASE_TEST_MJS`

### SURFACE-TESTS_INTEGRATION_FRAMEIO_CONTRACT_TEST_MJS

- Kind: `test`
- Source: `tests/integration/frameio_contract.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_INTEGRATION_FRAMEIO_CONTRACT_TEST_MJS`

### SURFACE-TESTS_INTEGRATION_FRAMEIO_FETCH_TEST_MJS

- Kind: `test`
- Source: `tests/integration/frameio_fetch.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_INTEGRATION_FRAMEIO_FETCH_TEST_MJS`

### SURFACE-TESTS_INTEGRATION_FRAMEIO_INTERVIEW_TEST_MJS

- Kind: `test`
- Source: `tests/integration/frameio_interview.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_INTEGRATION_FRAMEIO_INTERVIEW_TEST_MJS`

### SURFACE-TESTS_INTEGRATION_FRAMEIO_PUSH_PREFLIGHT_TEST_MJS

- Kind: `test`
- Source: `tests/integration/frameio_push_preflight.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_INTEGRATION_FRAMEIO_PUSH_PREFLIGHT_TEST_MJS`

### SURFACE-TESTS_INTEGRATION_HARDENING_TEST_MJS

- Kind: `test`
- Source: `tests/integration/hardening.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_INTEGRATION_HARDENING_TEST_MJS`

### SURFACE-TESTS_INTEGRATION_JOURNEY_ARTIFACTS_TEST_MJS

- Kind: `test`
- Source: `tests/integration/journey_artifacts.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_INTEGRATION_JOURNEY_ARTIFACTS_TEST_MJS`

### SURFACE-TESTS_INTEGRATION_POLISH_TEST_MJS

- Kind: `test`
- Source: `tests/integration/polish.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_INTEGRATION_POLISH_TEST_MJS`

### SURFACE-TESTS_INTEGRATION_RELEASE_HARDENING_TEST_MJS

- Kind: `test`
- Source: `tests/integration/release_hardening.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_INTEGRATION_RELEASE_HARDENING_TEST_MJS`

### SURFACE-TESTS_INTEGRATION_SETUP_WIZARD_TEST_MJS

- Kind: `test`
- Source: `tests/integration/setup_wizard.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_INTEGRATION_SETUP_WIZARD_TEST_MJS`

### SURFACE-TESTS_UNIT_APP_SURFACE_COVERAGE_TEST_MJS

- Kind: `test`
- Source: `tests/unit/app_surface_coverage.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_APP_SURFACE_COVERAGE_TEST_MJS`

### SURFACE-TESTS_UNIT_APP_SURFACE_SCAN_TEST_MJS

- Kind: `test`
- Source: `tests/unit/app_surface_scan.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_APP_SURFACE_SCAN_TEST_MJS`

### SURFACE-TESTS_UNIT_APPROVALS_TEST_MJS

- Kind: `test`
- Source: `tests/unit/approvals.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_APPROVALS_TEST_MJS`

### SURFACE-TESTS_UNIT_APPROVE_CI_MODE_TEST_MJS

- Kind: `test`
- Source: `tests/unit/approve_ci_mode.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_APPROVE_CI_MODE_TEST_MJS`

### SURFACE-TESTS_UNIT_AUTHORITY_REFS_FAIL_CLOSED_TEST_MJS

- Kind: `test`
- Source: `tests/unit/authority_refs_fail_closed.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_AUTHORITY_REFS_FAIL_CLOSED_TEST_MJS`

### SURFACE-TESTS_UNIT_CAPABILITY_CATALOG_TEST_MJS

- Kind: `test`
- Source: `tests/unit/capability_catalog.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_CAPABILITY_CATALOG_TEST_MJS`

### SURFACE-TESTS_UNIT_COMPLIANCE_TEST_MJS

- Kind: `test`
- Source: `tests/unit/compliance.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_COMPLIANCE_TEST_MJS`

### SURFACE-TESTS_UNIT_COMPUTE_BRIEF_SETUP_TEST_MJS

- Kind: `test`
- Source: `tests/unit/compute_brief_setup.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_COMPUTE_BRIEF_SETUP_TEST_MJS`

### SURFACE-TESTS_UNIT_CRITICAL_JOURNEYS_TEST_MJS

- Kind: `test`
- Source: `tests/unit/critical_journeys.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_CRITICAL_JOURNEYS_TEST_MJS`

### SURFACE-TESTS_UNIT_CURSOR_AUDIT_TEST_MJS

- Kind: `test`
- Source: `tests/unit/cursor_audit.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_CURSOR_AUDIT_TEST_MJS`

### SURFACE-TESTS_UNIT_DECISION_RECORDS_TEST_MJS

- Kind: `test`
- Source: `tests/unit/decision_records.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_DECISION_RECORDS_TEST_MJS`

### SURFACE-TESTS_UNIT_DELEGATION_CONTRACT_TEST_MJS

- Kind: `test`
- Source: `tests/unit/delegation_contract.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_DELEGATION_CONTRACT_TEST_MJS`

### SURFACE-TESTS_UNIT_DELIVERY_ARTIFACT_CONTRACTS_TEST_MJS

- Kind: `test`
- Source: `tests/unit/delivery_artifact_contracts.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_DELIVERY_ARTIFACT_CONTRACTS_TEST_MJS`

### SURFACE-TESTS_UNIT_DESIGN_CONSTITUTION_TEST_MJS

- Kind: `test`
- Source: `tests/unit/design_constitution.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_DESIGN_CONSTITUTION_TEST_MJS`

### SURFACE-TESTS_UNIT_DESIGN_RATIONALE_TEST_MJS

- Kind: `test`
- Source: `tests/unit/design_rationale.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_DESIGN_RATIONALE_TEST_MJS`

### SURFACE-TESTS_UNIT_DESIGN_RATIONALE_HEALTH_TEST_MJS

- Kind: `test`
- Source: `tests/unit/design_rationale_health.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_DESIGN_RATIONALE_HEALTH_TEST_MJS`

### SURFACE-TESTS_UNIT_DESIGN_STANDARDS_TEST_MJS

- Kind: `test`
- Source: `tests/unit/design_standards.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_DESIGN_STANDARDS_TEST_MJS`

### SURFACE-TESTS_UNIT_DESIGN_TOKEN_COMPLIANCE_TEST_MJS

- Kind: `test`
- Source: `tests/unit/design_token_compliance.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_DESIGN_TOKEN_COMPLIANCE_TEST_MJS`

### SURFACE-TESTS_UNIT_DISCOVERY_VALIDATION_TEST_MJS

- Kind: `test`
- Source: `tests/unit/discovery_validation.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_DISCOVERY_VALIDATION_TEST_MJS`

### SURFACE-TESTS_UNIT_FEATURE_ARTIFACTS_TEST_MJS

- Kind: `test`
- Source: `tests/unit/feature_artifacts.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_FEATURE_ARTIFACTS_TEST_MJS`

### SURFACE-TESTS_UNIT_FIXTURES_TEST_MJS

- Kind: `test`
- Source: `tests/unit/fixtures.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_FIXTURES_TEST_MJS`

### SURFACE-TESTS_UNIT_FRAMEIO_COMMENT_EVAL_TEST_MJS

- Kind: `test`
- Source: `tests/unit/frameio_comment_eval.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_FRAMEIO_COMMENT_EVAL_TEST_MJS`

### SURFACE-TESTS_UNIT_FRAMEIO_DOCTOR_TEST_MJS

- Kind: `test`
- Source: `tests/unit/frameio_doctor.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_FRAMEIO_DOCTOR_TEST_MJS`

### SURFACE-TESTS_UNIT_FRAMEIO_FOLDERS_TEST_MJS

- Kind: `test`
- Source: `tests/unit/frameio_folders.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_FRAMEIO_FOLDERS_TEST_MJS`

### SURFACE-TESTS_UNIT_FRAMEIO_GATE_POLICY_TEST_MJS

- Kind: `test`
- Source: `tests/unit/frameio_gate_policy.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_FRAMEIO_GATE_POLICY_TEST_MJS`

### SURFACE-TESTS_UNIT_FRAMEIO_LOCAL_TEST_MJS

- Kind: `test`
- Source: `tests/unit/frameio_local.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_FRAMEIO_LOCAL_TEST_MJS`

### SURFACE-TESTS_UNIT_FRAMEIO_RECONCILIATION_TEST_MJS

- Kind: `test`
- Source: `tests/unit/frameio_reconciliation.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_FRAMEIO_RECONCILIATION_TEST_MJS`

### SURFACE-TESTS_UNIT_FRAMEIO_UPLOAD_GATE_TEST_MJS

- Kind: `test`
- Source: `tests/unit/frameio_upload_gate.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_FRAMEIO_UPLOAD_GATE_TEST_MJS`

### SURFACE-TESTS_UNIT_GOVERNANCE_HARDENING_TEST_MJS

- Kind: `test`
- Source: `tests/unit/governance_hardening.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_GOVERNANCE_HARDENING_TEST_MJS`

### SURFACE-TESTS_UNIT_INTERVIEW_TEST_MJS

- Kind: `test`
- Source: `tests/unit/interview.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_INTERVIEW_TEST_MJS`

### SURFACE-TESTS_UNIT_ISO_SOURCE_CLAIMS_TEST_MJS

- Kind: `test`
- Source: `tests/unit/iso_source_claims.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_ISO_SOURCE_CLAIMS_TEST_MJS`

### SURFACE-TESTS_UNIT_JOURNEY_ARTIFACTS_TEST_MJS

- Kind: `test`
- Source: `tests/unit/journey_artifacts.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_JOURNEY_ARTIFACTS_TEST_MJS`

### SURFACE-TESTS_UNIT_JOURNEY_FEATURE_COVERAGE_TEST_MJS

- Kind: `test`
- Source: `tests/unit/journey_feature_coverage.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_JOURNEY_FEATURE_COVERAGE_TEST_MJS`

### SURFACE-TESTS_UNIT_JOURNEY_REVIEW_PACKAGE_TEST_MJS

- Kind: `test`
- Source: `tests/unit/journey_review_package.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_JOURNEY_REVIEW_PACKAGE_TEST_MJS`

### SURFACE-TESTS_UNIT_LAYOUT_CAPTURE_PROBE_TEST_MJS

- Kind: `test`
- Source: `tests/unit/layout_capture_probe.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_LAYOUT_CAPTURE_PROBE_TEST_MJS`

### SURFACE-TESTS_UNIT_MANAGED_HEADER_TEST_MJS

- Kind: `test`
- Source: `tests/unit/managed_header.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_MANAGED_HEADER_TEST_MJS`

### SURFACE-TESTS_UNIT_MEDIA_PACKAGE_TEST_MJS

- Kind: `test`
- Source: `tests/unit/media_package.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_MEDIA_PACKAGE_TEST_MJS`

### SURFACE-TESTS_UNIT_MIGRATE_REVIEW_LAYOUT_TEST_MJS

- Kind: `test`
- Source: `tests/unit/migrate_review_layout.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_MIGRATE_REVIEW_LAYOUT_TEST_MJS`

### SURFACE-TESTS_UNIT_MIGRATE_V3_TEST_MJS

- Kind: `test`
- Source: `tests/unit/migrate_v3.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_MIGRATE_V3_TEST_MJS`

### SURFACE-TESTS_UNIT_OFFICIAL_DOC_REFS_TEST_MJS

- Kind: `test`
- Source: `tests/unit/official_doc_refs.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_OFFICIAL_DOC_REFS_TEST_MJS`

### SURFACE-TESTS_UNIT_OFFICIAL_DOC_REFS_REVIEW_TEST_MJS

- Kind: `test`
- Source: `tests/unit/official_doc_refs_review.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_OFFICIAL_DOC_REFS_REVIEW_TEST_MJS`

### SURFACE-TESTS_UNIT_OPEN_ISSUE_GATE_TEST_MJS

- Kind: `test`
- Source: `tests/unit/open_issue_gate.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_OPEN_ISSUE_GATE_TEST_MJS`

### SURFACE-TESTS_UNIT_PHASE_DOCS_TEST_MJS

- Kind: `test`
- Source: `tests/unit/phase_docs.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_PHASE_DOCS_TEST_MJS`

### SURFACE-TESTS_UNIT_PHASE_EVIDENCE_TEST_MJS

- Kind: `test`
- Source: `tests/unit/phase_evidence.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_PHASE_EVIDENCE_TEST_MJS`

### SURFACE-TESTS_UNIT_PLUGIN_DISTRIBUTION_V3_TEST_MJS

- Kind: `test`
- Source: `tests/unit/plugin_distribution_v3.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_PLUGIN_DISTRIBUTION_V3_TEST_MJS`

### SURFACE-TESTS_UNIT_PROOF_REGISTRY_TEST_MJS

- Kind: `test`
- Source: `tests/unit/proof_registry.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_PROOF_REGISTRY_TEST_MJS`

### SURFACE-TESTS_UNIT_QA_LAYOUT_CAPTURE_TEST_MJS

- Kind: `test`
- Source: `tests/unit/qa_layout_capture.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_QA_LAYOUT_CAPTURE_TEST_MJS`

### SURFACE-TESTS_UNIT_QA_STAKEHOLDER_PDF_TEST_MJS

- Kind: `test`
- Source: `tests/unit/qa_stakeholder_pdf.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_QA_STAKEHOLDER_PDF_TEST_MJS`

### SURFACE-TESTS_UNIT_QA_WALKTHROUGH_CONTENT_TEST_MJS

- Kind: `test`
- Source: `tests/unit/qa_walkthrough_content.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_QA_WALKTHROUGH_CONTENT_TEST_MJS`

### SURFACE-TESTS_UNIT_QA_WALKTHROUGH_RECORDING_TEST_MJS

- Kind: `test`
- Source: `tests/unit/qa_walkthrough_recording.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_QA_WALKTHROUGH_RECORDING_TEST_MJS`

### SURFACE-TESTS_UNIT_QUESTION_BRIDGE_TEST_MJS

- Kind: `test`
- Source: `tests/unit/question_bridge.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_QUESTION_BRIDGE_TEST_MJS`

### SURFACE-TESTS_UNIT_REGISTRY_TEST_MJS

- Kind: `test`
- Source: `tests/unit/registry.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_REGISTRY_TEST_MJS`

### SURFACE-TESTS_UNIT_REGISTRY_COVERAGE_TEST_MJS

- Kind: `test`
- Source: `tests/unit/registry_coverage.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_REGISTRY_COVERAGE_TEST_MJS`

### SURFACE-TESTS_UNIT_REPLACEMENT_APPROVAL_TEST_MJS

- Kind: `test`
- Source: `tests/unit/replacement_approval.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_REPLACEMENT_APPROVAL_TEST_MJS`

### SURFACE-TESTS_UNIT_SCORE_SKILL_SDK_OUTPUT_TEST_MJS

- Kind: `test`
- Source: `tests/unit/score_skill_sdk_output.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_SCORE_SKILL_SDK_OUTPUT_TEST_MJS`

### SURFACE-TESTS_UNIT_SETUP_DETECT_TEST_MJS

- Kind: `test`
- Source: `tests/unit/setup_detect.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_SETUP_DETECT_TEST_MJS`

### SURFACE-TESTS_UNIT_SETUP_MODES_TEST_MJS

- Kind: `test`
- Source: `tests/unit/setup_modes.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_SETUP_MODES_TEST_MJS`

### SURFACE-TESTS_UNIT_SKILL_CONTENT_TEST_MJS

- Kind: `test`
- Source: `tests/unit/skill_content.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_SKILL_CONTENT_TEST_MJS`

### SURFACE-TESTS_UNIT_STACK_TEMPLATES_TEST_MJS

- Kind: `test`
- Source: `tests/unit/stack_templates.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_STACK_TEMPLATES_TEST_MJS`

### SURFACE-TESTS_UNIT_STATE_MUTATION_TEST_MJS

- Kind: `test`
- Source: `tests/unit/state_mutation.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_STATE_MUTATION_TEST_MJS`

### SURFACE-TESTS_UNIT_TRIGGER_EVAL_TEST_MJS

- Kind: `test`
- Source: `tests/unit/trigger_eval.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_TRIGGER_EVAL_TEST_MJS`

### SURFACE-TESTS_UNIT_V3_DOCUMENTATION_COVERAGE_TEST_MJS

- Kind: `test`
- Source: `tests/unit/v3_documentation_coverage.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_V3_DOCUMENTATION_COVERAGE_TEST_MJS`

### SURFACE-TESTS_UNIT_VALIDATE_TEST_MJS

- Kind: `test`
- Source: `tests/unit/validate.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_VALIDATE_TEST_MJS`

### SURFACE-TESTS_UNIT_VALIDATE_WCAG_AA_TEST_MJS

- Kind: `test`
- Source: `tests/unit/validate_wcag_aa.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_VALIDATE_WCAG_AA_TEST_MJS`

### SURFACE-TESTS_UNIT_VIABILITY_AUDIT_TEST_MJS

- Kind: `test`
- Source: `tests/unit/viability_audit.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_VIABILITY_AUDIT_TEST_MJS`

### SURFACE-TESTS_UNIT_VISUAL_EVIDENCE_QA_TEST_MJS

- Kind: `test`
- Source: `tests/unit/visual_evidence_qa.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_VISUAL_EVIDENCE_QA_TEST_MJS`

### SURFACE-TESTS_UNIT_VISUAL_IDENTITY_TEST_MJS

- Kind: `test`
- Source: `tests/unit/visual_identity.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_VISUAL_IDENTITY_TEST_MJS`

### SURFACE-TESTS_UNIT_VISUAL_REVIEW_RUBRIC_TEST_MJS

- Kind: `test`
- Source: `tests/unit/visual_review_rubric.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_VISUAL_REVIEW_RUBRIC_TEST_MJS`

### SURFACE-TESTS_UNIT_WALKTHROUGH_VIDEO_QUALITY_TEST_MJS

- Kind: `test`
- Source: `tests/unit/walkthrough_video_quality.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_WALKTHROUGH_VIDEO_QUALITY_TEST_MJS`

### SURFACE-TESTS_UNIT_WORKPLACE_VALIDATION_TEST_MJS

- Kind: `test`
- Source: `tests/unit/workplace_validation.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_WORKPLACE_VALIDATION_TEST_MJS`

### SURFACE-TESTS_UNIT_WORKSPACE_BRIEF_TEST_MJS

- Kind: `test`
- Source: `tests/unit/workspace_brief.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_WORKSPACE_BRIEF_TEST_MJS`

### SURFACE-TESTS_UNIT_WORKSPACE_ROUTER_TEST_MJS

- Kind: `test`
- Source: `tests/unit/workspace_router.test.mjs`
- Disposition: `retain`
- Support: `supported`
- Owner: `delivery_os_maintainer`
- Lifecycle: active 3.x inventory; re-evaluate on source or support change
- Generated from: not generated
- Claims: `CLAIM-TESTS_UNIT_WORKSPACE_ROUTER_TEST_MJS`

# Official Documentation Research Review

> Audience: review

Research audit for Delivery OS phases 00–13. Default `user_decision: keep` applied for `delivery_os_policy` rules pending explicit review.

## Official-doc-backed

| Phase | Rule | Description | Recommendation | Your decision |
|-------|------|-------------|----------------|---------------|
| 00_project_setup | cursor_plugin_install | Install Cursor plugin via delivery-os install-plugin | keep | keep |
| 00_project_setup | cursor_rules_governance | Managed .mdc rules guide agent behavior | keep | keep |
| 00_project_setup | cursor_subagents_delegation | Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | keep | keep |
| 01_discovery_current_state | cursor_subagents_delegation | Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | keep | keep |
| 02_research_and_standards | laravel_release_and_support_policy | Detect exact Laravel versions and risk-gate unsupported or security-only majors | keep | keep |
| 02_research_and_standards | php_support_lifecycle | Detect exact PHP runtimes and compare them with PHP support status | keep | keep |
| 02_research_and_standards | composer_lock_authority | Use composer.lock for exact installed PHP dependency versions | keep | keep |
| 02_research_and_standards | composer_platform_detection | Detect PHP and extension requirements and verify deployment platform compatibility | keep | keep |
| 02_research_and_standards | frontend_lockfile_detection | Detect the frontend package manager and exact dependency versions from its lockfile | keep | keep |
| 02_research_and_standards | laravel_test_layers | Select Laravel test layers according to behavior and risk | keep | keep |
| 02_research_and_standards | laravel_http_tests | Verify Laravel request and response behavior with first-party HTTP test APIs | keep | keep |
| 02_research_and_standards | laravel_database_tests | Isolate database tests with the strategy appropriate to the runtime boundary | keep | keep |
| 02_research_and_standards | laravel_browser_tests | Use the detected first-party browser test path for browser-visible Laravel behavior | keep | keep |
| 02_research_and_standards | laravel_deployment_operations | Apply Laravel deployment optimization, health, and process reload guidance | keep | keep |
| 02_research_and_standards | laravel_isolated_migrations | Prevent concurrent multi-server migration execution where deployment nodes can race | keep | keep |
| 02_research_and_standards | laravel_queues_after_commit | Defer transaction-dependent queued work until database commit | keep | keep |
| 02_research_and_standards | stack_standards_mirror | Record adapter-specific vendor documentation in standards-snapshot.yaml | keep | keep |
| 02_research_and_standards | std-npm-package-json-version | npm package metadata, version, and packaged-file authority | keep | keep |
| 02_research_and_standards | std-npm-semantic-versioning | npm semantic version meaning | keep | keep |
| 02_research_and_standards | std-npm-publish | npm registry publication and immutable name/version identity | keep | keep |
| 02_research_and_standards | std-npm-unpublish | npm registry unpublish and non-reuse behavior | keep | keep |
| 02_research_and_standards | std-cursor-plugin-distribution | Cursor plugin manifest and distribution structure | keep | keep |
| 02_research_and_standards | std-cursor-hooks-fail-closed | Fail-closed Cursor Task and preToolUse hooks | keep | keep |
| 02_research_and_standards | std-cursor-agent-ask-questions | Desktop Agent Ask questions HITL surface | keep | keep |
| 02_research_and_standards | std-cursor-plan-mode-questions | Plan Mode clarifying questions | keep | keep |
| 02_research_and_standards | std-cursor-acp-ask-question | Blocking ACP ask_question and task telemetry | keep | keep |
| 02_research_and_standards | std-cursor-model-tool-claims | Model pages claim all agent tools; injection is late-bound | keep | keep |
| 02_research_and_standards | cursor_subagents_delegation | Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | keep | keep |
| 03_future_state_journeys_features | cursor_subagents_delegation | Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | keep | keep |
| 04_workplace_journey_validation | cursor_subagents_delegation | Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | keep | keep |
| 05_prototype_planning | cursor_subagents_delegation | Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | keep | keep |
| 06_prototype_build | tailwind_responsive | Responsive layout per Tailwind docs when stack uses Tailwind | keep | keep |
| 06_prototype_build | cursor_subagents_delegation | Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | keep | keep |
| 07_prototype_visual_ux_review | cursor_subagents_delegation | Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | keep | keep |
| 08_prototype_approval | frameio_reconciliation | Frame.io comment reconciliation when enabled | keep | keep |
| 08_prototype_approval | cursor_subagents_delegation | Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | keep | keep |
| 09_implementation_planning | cursor_subagents_delegation | Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | keep | keep |
| 10_implementation | stack_official_docs | Implement per project standards-snapshot and stack docs | keep | keep |
| 10_implementation | shopify_theme_check | Shopify Theme Check when stack is Shopify | keep | keep |
| 10_implementation | cursor_subagents_delegation | Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | keep | keep |
| 11_refactor_and_code_quality_review | cursor_subagents_delegation | Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | keep | keep |
| 12_production_visual_ux_review | cursor_subagents_delegation | Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | keep | keep |
| 13_client_handoff | cursor_subagents_delegation | Phase specialists delegate as Cursor subagents with isolated context per cursor.com/docs/subagents | keep | keep |

## Industry-standard-backed

| Phase | Rule | Description | Recommendation | Your decision |
|-------|------|-------------|----------------|---------------|
| 01_discovery_current_state | legacy_intake | Evaluate and trace legacy documentation sources before reuse per ISO/IEC/IEEE 29148 §6.3 | keep | keep |
| 01_discovery_current_state | operational_concept | Document business context and operational concept for existing systems per ISO/IEC/IEEE 15288 | keep | keep |
| 01_discovery_current_state | context_of_use | Document users, tasks, and environment per ISO 9241-210 context of use before specification | keep | keep |
| 02_research_and_standards | whatwg_html_authority | Use the WHATWG HTML Living Standard for HTML semantics and browser behavior | keep | keep |
| 02_research_and_standards | ietf_http_semantics | Use IETF RFC 9110 / STD 97 for HTTP semantics | keep | keep |
| 02_research_and_standards | accessibility_iterative_lifecycle | Integrate accessibility requirements and user involvement throughout iterative delivery | keep | keep |
| 02_research_and_standards | owasp_samm_lifecycle_security | Apply risk-driven security activities throughout the complete software lifecycle | keep | keep |
| 02_research_and_standards | software_lifecycle_process_flexibility | Treat Delivery OS phases as governance checkpoints rather than a universal mandated lifecycle order | keep | keep |
| 02_research_and_standards | human_centred_design_authority | Confirm design standards authority after context-of-use discovery via human-centred design | keep | keep |
| 02_research_and_standards | wcag_accessibility_floor | WCAG 2.2 AA as accessibility standard option | keep | keep |
| 02_research_and_standards | design_tokens_format | W3C Design Tokens Format for visual identity specs | keep | keep |
| 02_research_and_standards | wai_aria_interaction_patterns | WAI-ARIA APG for interaction standards in the snapshot | keep | keep |
| 02_research_and_standards | std-nist-sp-800-53-ac-au | Separation of duties, least privilege, audit protection | keep | keep |
| 02_research_and_standards | std-owasp-authorization | Deny-by-default authorization | keep | keep |
| 02_research_and_standards | std-fips-180-4-sha2 | SHA-2 integrity digests | keep | keep |
| 02_research_and_standards | std-json-schema-2020-12 | JSON Schema structural validation | keep | keep |
| 03_future_state_journeys_features | requirements_traceability | Structured requirements in future-state-spec.yaml | keep | keep |
| 04_workplace_journey_validation | usability_validation | Validate designs against real context of use | keep | keep |
| 07_prototype_visual_ux_review | wcag_aa_checklist | Scoped 6-item WCAG 2.2 AA checklist | keep | keep |
| 07_prototype_visual_ux_review | wai_aria_patterns | ARIA APG for interaction patterns | keep | keep |
| 12_production_visual_ux_review | production_wcag | Production WCAG AA checklist | keep | keep |

## Delivery OS policy only (no external official doc)

| Phase | Rule | Description | Recommendation | Your decision |
|-------|------|-------------|----------------|---------------|
| 00_project_setup | setup_wizard | delivery-os setup orchestrates init, config, adapter lock | relabel_policy_only | keep |
| 00_project_setup | progress_yaml_canonical | progress.yaml is canonical machine state | relabel_policy_only | keep |
| 02_research_and_standards | standards_snapshot | Phase 02 requires standards-snapshot.yaml with official doc refs | relabel_policy_only | keep |
| 02_research_and_standards | documentation_first | No journey/feature without official doc refs | relabel_policy_only | keep |
| 02_research_and_standards | online_source_verification_limits | Treat network verification warnings as fail-open diagnostics, not live authority proof | relabel_policy_only | keep |
| 03_future_state_journeys_features | journey_feature_mapping | Every journey step maps to documented feature with official doc refs | relabel_policy_only | keep |
| 03_future_state_journeys_features | feature_official_doc_refs | Each feature requires feature_official_doc_refs artifact | relabel_policy_only | keep |
| 04_workplace_journey_validation | workplace_meeting | On-site or live validation of journeys with client staff | relabel_policy_only | keep |
| 05_prototype_planning | design_constitution | Product design constitution before prototype approval | relabel_policy_only | keep |
| 05_prototype_planning | prototype_plan_artifact | Registered prototype_plan evidence | relabel_policy_only | keep |
| 06_prototype_build | journey_visual_flow | Visual flow artifact per journey | relabel_policy_only | keep |
| 07_prototype_visual_ux_review | frameio_location_interview | Frame.io folder location confirmed in phase 07 interview before stakeholder uploads | relabel_policy_only | keep |
| 07_prototype_visual_ux_review | desktop_mobile_evidence | Desktop and mobile screenshot evidence required | relabel_policy_only | keep |
| 08_prototype_approval | cli_only_approval | Approvals recorded via delivery-os approve only | relabel_policy_only | keep |
| 09_implementation_planning | implementation_trace | Trace rows link journey, feature, acceptance criteria, official doc refs | relabel_policy_only | keep |
| 09_implementation_planning | adapter_lock | Adapter locked before implementation phases | relabel_policy_only | keep |
| 10_implementation | test_and_ci_evidence | test_result and github_check evidence required | relabel_policy_only | keep |
| 11_refactor_and_code_quality_review | refactor_quality_review | Code quality review before production UX | relabel_policy_only | keep |
| 12_production_visual_ux_review | stricter_production_rubric | Stricter visual rubric thresholds than prototype | relabel_policy_only | keep |
| 13_client_handoff | walkthrough_qa | Walkthrough content and recording QA before handoff | relabel_policy_only | keep |
| 13_client_handoff | unique_journey_media | Unique PDF and walkthrough per journey | relabel_policy_only | keep |
| 13_client_handoff | handoff_signoff | stakeholder-walkthrough-signoff with po_explicit_video_approval | relabel_policy_only | keep |

## No authority found

None — all rules classified into one of the categories above.

## Per-phase manifests

Each phase folder contains `official-doc-manifest.yaml` with full citations and `toolkit_cache_path` where cached.

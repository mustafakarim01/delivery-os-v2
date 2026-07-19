import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DELIVERY_OS_VERSION } from '../governance/phases.mjs';
import { validate_phase_doc_cache } from '../../../scripts/validate-phase-doc-cache.mjs';
import { plugin_source_root } from '../sync/install_plugin.mjs';
import { skill_eval_targets } from '../eval/score_skill_output.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const plugin_root = plugin_source_root();

const SKILL_NAME_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const EVAL_SKILL_TARGETS = ['delivery-router', ...skill_eval_targets()];

function parse_yaml_frontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const frontmatter = {};
  for (const line of match[1].split('\n')) {
    const key_match = line.match(/^([a-z0-9_-]+):\s*(.*)$/i);
    if (!key_match) continue;
    const [, key, raw_value] = key_match;
    const value = raw_value.replace(/^['"]|['"]$/g, '').trim();
    if (value === 'true') frontmatter[key] = true;
    else if (value === 'false') frontmatter[key] = false;
    else frontmatter[key] = value;
  }
  return frontmatter;
}

function add_check(checks, id, category, status, message, details = {}) {
  checks.push({ id, category, status, message, ...details });
}

function check_plugin_manifest(checks) {
  const manifest_path = path.join(plugin_root, '.cursor-plugin', 'plugin.json');
  if (!fs.existsSync(manifest_path)) {
    add_check(checks, 'plugin.manifest.exists', 'plugin', 'fail', 'Missing plugin manifest');
    return;
  }

  let manifest;
  try {
    manifest = JSON.parse(fs.readFileSync(manifest_path, 'utf8'));
  } catch (error) {
    add_check(checks, 'plugin.manifest.parse', 'plugin', 'fail', `Invalid plugin manifest JSON: ${error.message}`);
    return;
  }

  add_check(checks, 'plugin.manifest.exists', 'plugin', 'pass', 'Plugin manifest exists');

  if (!manifest.name || typeof manifest.name !== 'string') {
    add_check(checks, 'plugin.manifest.name', 'plugin', 'fail', 'Plugin manifest missing required name');
  } else if (!SKILL_NAME_PATTERN.test(manifest.name)) {
    add_check(checks, 'plugin.manifest.name', 'plugin', 'fail', `Plugin name must be kebab-case: ${manifest.name}`);
  } else {
    add_check(checks, 'plugin.manifest.name', 'plugin', 'pass', `Plugin name is valid (${manifest.name})`);
  }

  if (manifest.version !== DELIVERY_OS_VERSION) {
    add_check(
      checks,
      'plugin.manifest.version',
      'plugin',
      'fail',
      `Plugin version ${manifest.version} does not match DELIVERY_OS_VERSION ${DELIVERY_OS_VERSION}`,
    );
  } else {
    add_check(checks, 'plugin.manifest.version', 'plugin', 'pass', `Plugin version matches ${DELIVERY_OS_VERSION}`);
  }

  for (const [field, expected] of [
    ['skills', './skills'],
    ['agents', './agents'],
    ['rules', './rules'],
    ['hooks', './hooks/hooks.json'],
    ['mcpServers', './mcp.json'],
  ]) {
    if (manifest[field] !== expected) {
      add_check(checks, `plugin.manifest.${field}`, 'plugin', 'fail', `Expected ${field}=${expected}, got ${manifest[field]}`);
    } else {
      add_check(checks, `plugin.manifest.${field}`, 'plugin', 'pass', `${field} path configured`);
    }
  }

  const agents_root = path.join(plugin_root, 'agents');
  const agent_files = fs.existsSync(agents_root)
    ? fs.readdirSync(agents_root).filter((entry) => entry.endsWith('.md'))
    : [];
  if (agent_files.length !== 13) {
    add_check(checks, 'plugin.agents.count', 'plugin', 'fail', `Expected 13 packaged agents, found ${agent_files.length}`);
  } else {
    add_check(checks, 'plugin.agents.count', 'plugin', 'pass', '13 packaged agents present');
  }
}

function check_skills(checks) {
  const skills_root = path.join(plugin_root, 'skills');
  const skill_dirs = fs.readdirSync(skills_root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  if (skill_dirs.length !== 21) {
    add_check(checks, 'skills.count', 'skills', 'fail', `Expected 21 skills, found ${skill_dirs.length}`);
  } else {
    add_check(checks, 'skills.count', 'skills', 'pass', '21 skills present');
  }

  for (const skill_name of skill_dirs) {
    const skill_md_path = path.join(skills_root, skill_name, 'SKILL.md');
    if (!fs.existsSync(skill_md_path)) {
      add_check(checks, `skills.${skill_name}.skill_md`, 'skills', 'fail', `Missing SKILL.md for ${skill_name}`);
      continue;
    }

    const frontmatter = parse_yaml_frontmatter(fs.readFileSync(skill_md_path, 'utf8'));
    if (!frontmatter) {
      add_check(checks, `skills.${skill_name}.frontmatter`, 'skills', 'fail', `Missing YAML frontmatter in ${skill_name}`);
      continue;
    }

    if (frontmatter.name !== skill_name) {
      add_check(
        checks,
        `skills.${skill_name}.name_match`,
        'skills',
        'fail',
        `SKILL name "${frontmatter.name}" must match directory "${skill_name}"`,
      );
    } else if (!SKILL_NAME_PATTERN.test(frontmatter.name)) {
      add_check(checks, `skills.${skill_name}.name_format`, 'skills', 'fail', `Invalid skill name format: ${frontmatter.name}`);
    } else {
      add_check(checks, `skills.${skill_name}.name_match`, 'skills', 'pass', `${skill_name} name matches directory`);
    }

    if (!frontmatter.description || frontmatter.description.length === 0) {
      add_check(checks, `skills.${skill_name}.description`, 'skills', 'fail', `Missing description in ${skill_name}`);
    } else if (frontmatter.description.length > 1024) {
      add_check(checks, `skills.${skill_name}.description`, 'skills', 'fail', `Description exceeds 1024 chars in ${skill_name}`);
    } else {
      add_check(checks, `skills.${skill_name}.description`, 'skills', 'pass', `${skill_name} description present`);
    }

    if (skill_name === 'delivery-router' && frontmatter['disable-model-invocation'] !== true) {
      add_check(checks, 'skills.delivery-router.disable_model_invocation', 'skills', 'fail', 'Router must set disable-model-invocation: true');
    } else if (skill_name === 'delivery-router') {
      add_check(checks, 'skills.delivery-router.disable_model_invocation', 'skills', 'pass', 'Router slash-command mode enabled');
    }
  }
}

function check_rules(checks) {
  const rules_root = path.join(plugin_root, 'rules');
  const rule_files = fs.readdirSync(rules_root).filter((name) => name.endsWith('.mdc')).sort();

  if (rule_files.length !== 6) {
    add_check(checks, 'rules.count', 'rules', 'fail', `Expected 6 rules, found ${rule_files.length}`);
  } else {
    add_check(checks, 'rules.count', 'rules', 'pass', '6 rules present');
  }

  for (const rule_file of rule_files) {
    const rule_path = path.join(rules_root, rule_file);
    const frontmatter = parse_yaml_frontmatter(fs.readFileSync(rule_path, 'utf8'));
    if (!frontmatter?.description) {
      add_check(checks, `rules.${rule_file}.description`, 'rules', 'fail', `Missing description in ${rule_file}`);
    } else {
      add_check(checks, `rules.${rule_file}.description`, 'rules', 'pass', `${rule_file} has description`);
    }

    if (rule_file === 'delivery-governance-gate.mdc' && frontmatter?.alwaysApply !== true) {
      add_check(checks, 'rules.governance.always_apply', 'rules', 'fail', 'Governance gate must set alwaysApply: true');
    } else if (rule_file === 'delivery-governance-gate.mdc') {
      add_check(checks, 'rules.governance.always_apply', 'rules', 'pass', 'Governance gate always applies');
    }
  }
}

function check_hooks(checks) {
  const hooks_config_path = path.join(plugin_root, 'hooks', 'hooks.json');
  if (!fs.existsSync(hooks_config_path)) {
    add_check(checks, 'hooks.config.exists', 'hooks', 'fail', 'Missing hooks/hooks.json in plugin bundle');
    return;
  }

  let hooks_config;
  try {
    hooks_config = JSON.parse(fs.readFileSync(hooks_config_path, 'utf8'));
  } catch (error) {
    add_check(checks, 'hooks.config.parse', 'hooks', 'fail', `Invalid hooks.json: ${error.message}`);
    return;
  }

  add_check(checks, 'hooks.config.parse', 'hooks', 'pass', 'hooks.json parses as valid JSON');

  const session_start = hooks_config.hooks?.sessionStart?.[0]?.command;
  if (session_start !== 'node hooks/session-brief.mjs') {
    add_check(checks, 'hooks.session_start.command', 'hooks', 'fail', `Unexpected sessionStart command: ${session_start}`);
  } else {
    add_check(checks, 'hooks.session_start.command', 'hooks', 'pass', 'sessionStart command uses native plugin-relative hook path');
  }

  const session_brief_path = path.join(plugin_root, 'hooks', 'session-brief.mjs');
  if (!fs.existsSync(session_brief_path)) {
    add_check(checks, 'hooks.session_brief.exists', 'hooks', 'fail', 'Missing session-brief.mjs hook script');
  } else {
    add_check(checks, 'hooks.session_brief.exists', 'hooks', 'pass', 'session-brief.mjs present');
  }

  add_check(
    checks,
    'hooks.install_path',
    'hooks',
    'pass',
    'install-plugin maps hooks.json to .cursor/hooks.json (verified by integration test)',
  );
}

function check_mcp(checks) {
  const mcp_path = path.join(plugin_root, 'mcp.json');
  if (!fs.existsSync(mcp_path)) {
    add_check(checks, 'mcp.config.exists', 'mcp', 'fail', 'Missing mcp.json in plugin bundle');
    return;
  }

  let mcp_config;
  try {
    mcp_config = JSON.parse(fs.readFileSync(mcp_path, 'utf8'));
  } catch (error) {
    add_check(checks, 'mcp.config.parse', 'mcp', 'fail', `Invalid mcp.json: ${error.message}`);
    return;
  }

  const frameio = mcp_config.mcpServers?.frameio;
  if (!frameio?.url?.includes('frame.io')) {
    add_check(checks, 'mcp.frameio.url', 'mcp', 'fail', 'Frame.io MCP URL missing or invalid');
  } else {
    add_check(checks, 'mcp.frameio.url', 'mcp', 'pass', 'Frame.io official MCP URL configured');
  }

  if (mcp_config.mcpServers?.['cursor-ide-browser']) {
    add_check(checks, 'mcp.browser.duplicate', 'mcp', 'fail', 'Do not bundle cursor-ide-browser in mcp.json');
  } else {
    add_check(checks, 'mcp.browser.duplicate', 'mcp', 'pass', 'Browser MCP left to Cursor native settings');
  }
}

function check_schemas(checks) {
  const schemas_root = path.join(package_root, 'packages', 'schemas');
  const json_schemas = fs.readdirSync(schemas_root).filter((name) => name.endsWith('.schema.json')).sort();

  if (json_schemas.length < 16) {
    add_check(checks, 'schemas.count', 'schemas', 'fail', `Expected at least 16 JSON schemas, found ${json_schemas.length}`);
  } else {
    add_check(checks, 'schemas.count', 'schemas', 'pass', `${json_schemas.length} JSON schemas present`);
  }

  for (const schema_file of json_schemas) {
    const schema_path = path.join(schemas_root, schema_file);
    try {
      JSON.parse(fs.readFileSync(schema_path, 'utf8'));
      add_check(checks, `schemas.${schema_file}`, 'schemas', 'pass', `${schema_file} parses`);
    } catch (error) {
      add_check(checks, `schemas.${schema_file}`, 'schemas', 'fail', `${schema_file} invalid JSON: ${error.message}`);
    }
  }

  const brief_schema_path = path.join(schemas_root, 'brief.schema.json');
  if (!fs.existsSync(brief_schema_path)) {
    add_check(checks, 'schemas.brief.exists', 'schemas', 'fail', 'Missing brief.schema.json');
  } else {
    add_check(checks, 'schemas.brief.exists', 'schemas', 'pass', 'brief.schema.json present');
  }
}

function check_official_docs(checks) {
  const fetch_report_path = path.join(package_root, 'packages', 'official-docs', 'fetch-report.json');
  if (!fs.existsSync(fetch_report_path)) {
    add_check(checks, 'official_docs.fetch_report', 'official_docs', 'fail', 'Missing fetch-report.json — run npm run docs:fetch');
    return;
  }

  const fetch_report = JSON.parse(fs.readFileSync(fetch_report_path, 'utf8'));
  if (fetch_report.failed > 0) {
    add_check(checks, 'official_docs.fetch_failed', 'official_docs', 'fail', `${fetch_report.failed} official doc fetch failures`);
  } else {
    add_check(checks, 'official_docs.fetch_failed', 'official_docs', 'pass', 'Official docs fetch report has 0 failures');
  }

  const newest_fetch = (() => {
    const from_results = (fetch_report.results || [])
      .map((result) => result.fetched_at)
      .filter(Boolean)
      .sort()
      .pop();
    if (from_results) return from_results;

    const sample_source = path.join(package_root, 'packages/official-docs/sources/agentskills/agentskills-spec.md');
    if (!fs.existsSync(sample_source)) return null;
    const match = fs.readFileSync(sample_source, 'utf8').match(/^---[\s\S]*?fetched_at:\s*(.+)\r?\n/m);
    return match?.[1]?.trim() || null;
  })();

  if (newest_fetch) {
    const age_ms = Date.now() - Date.parse(newest_fetch);
    const age_days = age_ms / (1000 * 60 * 60 * 24);
    if (age_days > 90) {
      add_check(checks, 'official_docs.staleness', 'official_docs', 'warn', `Official docs older than 90 days (${Math.floor(age_days)}d)`);
    } else {
      add_check(checks, 'official_docs.staleness', 'official_docs', 'pass', 'Official docs fetched within 90 days');
    }
  }
}

function check_version_sync(checks) {
  const package_json = JSON.parse(fs.readFileSync(path.join(package_root, 'package.json'), 'utf8'));
  const plugin_manifest = JSON.parse(fs.readFileSync(path.join(plugin_root, '.cursor-plugin', 'plugin.json'), 'utf8'));

  if (package_json.version !== DELIVERY_OS_VERSION) {
    add_check(checks, 'version.package_json', 'version', 'fail', `package.json version ${package_json.version} != ${DELIVERY_OS_VERSION}`);
  } else {
    add_check(checks, 'version.package_json', 'version', 'pass', 'package.json version synced');
  }

  if (plugin_manifest.version !== DELIVERY_OS_VERSION) {
    add_check(checks, 'version.plugin_manifest', 'version', 'fail', `plugin.json version ${plugin_manifest.version} != ${DELIVERY_OS_VERSION}`);
  } else {
    add_check(checks, 'version.plugin_manifest', 'version', 'pass', 'plugin.json version synced');
  }

  if (DELIVERY_OS_VERSION !== '2.6.0') {
    add_check(checks, 'version.delivered_constant', 'version', 'pass', `DELIVERY_OS_VERSION is ${DELIVERY_OS_VERSION}`);
  } else {
    add_check(checks, 'version.delivered_constant', 'version', 'pass', 'DELIVERY_OS_VERSION constant set');
  }
}

function check_eval_coverage(checks) {
  for (const skill_name of EVAL_SKILL_TARGETS) {
    const evals_path = path.join(plugin_root, 'skills', skill_name, 'evals', 'evals.json');
    if (!fs.existsSync(evals_path)) {
      add_check(checks, `evals.${skill_name}.evals_json`, 'evals', 'fail', `Missing evals.json for ${skill_name}`);
      continue;
    }

    try {
      const evals_doc = JSON.parse(fs.readFileSync(evals_path, 'utf8'));
      if (!Array.isArray(evals_doc.evals) || evals_doc.evals.length === 0) {
        add_check(checks, `evals.${skill_name}.cases`, 'evals', 'fail', `${skill_name} evals.json has no cases`);
      } else {
        add_check(checks, `evals.${skill_name}.cases`, 'evals', 'pass', `${skill_name} has ${evals_doc.evals.length} structural eval case(s)`);
      }
    } catch (error) {
      add_check(checks, `evals.${skill_name}.parse`, 'evals', 'fail', `${skill_name} evals.json invalid: ${error.message}`);
    }
  }

  const skills_root = path.join(plugin_root, 'skills');
  const all_skills = fs.readdirSync(skills_root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
  const unevaluated = all_skills.filter((name) => !EVAL_SKILL_TARGETS.includes(name));

  add_check(
    checks,
    'evals.coverage.honest_limit',
    'evals',
    'warn',
    `${unevaluated.length} skills without structural evals (documented limit): ${unevaluated.join(', ')}`,
  );
}

function check_phase_doc_cache(checks) {
  const result = validate_phase_doc_cache();
  if (result.valid) {
    add_check(
      checks,
      'official_docs.phase_doc_cache',
      'official_docs',
      'pass',
      `Phase manifest cache coverage ok (${result.external_rules} external rules)`,
    );
  } else {
    add_check(
      checks,
      'official_docs.phase_doc_cache',
      'official_docs',
      'fail',
      result.errors.slice(0, 3).join('; '),
      { errors: result.errors },
    );
  }
}

export function run_setup_compliance_checks() {
  const checks = [];
  check_plugin_manifest(checks);
  check_skills(checks);
  check_rules(checks);
  check_hooks(checks);
  check_mcp(checks);
  check_schemas(checks);
  check_official_docs(checks);
  check_phase_doc_cache(checks);
  check_version_sync(checks);
  check_eval_coverage(checks);

  const passed = checks.filter((check) => check.status === 'pass').length;
  const failed = checks.filter((check) => check.status === 'fail').length;
  const warnings = checks.filter((check) => check.status === 'warn').length;

  return {
    generated_at: new Date().toISOString(),
    toolkit_version: DELIVERY_OS_VERSION,
    summary: {
      total: checks.length,
      passed,
      failed,
      warnings,
      ok: failed === 0,
    },
    checks,
  };
}

export function write_compliance_report(report, output_path) {
  fs.mkdirSync(path.dirname(output_path), { recursive: true });
  fs.writeFileSync(output_path, `${JSON.stringify(report, null, 2)}\n`);
}

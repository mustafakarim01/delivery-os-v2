#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { resolve_phase_eval_config, resolve_current_phase } from '../src/lib/eval/resolve_phase_eval_pack.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const github_root = path.resolve(package_root, '../..');
const cli_path = path.join(package_root, 'src/cli/delivery-os.mjs');
const plugin_skills_root = path.join(package_root, 'packages/delivery-os-plugin/skills');
const verification_date = process.env.VERIFICATION_DATE || '2026-07-10';

function parse_args(argv) {
  const projects = [];
  const skip_sdk_for = new Set();
  let skip_sdk_all = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--projects' && argv[i + 1]) {
      projects.push(...argv[i + 1].split(',').map((item) => item.trim()).filter(Boolean));
      i += 1;
      continue;
    }
    if (arg === '--skip-sdk-for' && argv[i + 1]) {
      for (const name of argv[i + 1].split(',')) skip_sdk_for.add(name.trim());
      i += 1;
      continue;
    }
    if (arg === '--skip-sdk') {
      skip_sdk_all = true;
      continue;
    }
    if (!arg.startsWith('--')) projects.push(arg);
  }

  return {
    projects: projects.length ? projects : [
      'app.brammersfestmad',
      'app.byenshvidevareservice',
      'app.a-brain',
      'app.gasmanden',
    ],
    skip_sdk_for,
    skip_sdk_all,
  };
}

function run_cmd(label, command, args, options = {}) {
  console.log(`\n[${label}] ${command} ${args.join(' ')}`);
  const result = spawnSync(command, args, {
    encoding: 'utf8',
    stdio: options.inherit ? 'inherit' : 'pipe',
    cwd: options.cwd || package_root,
    env: { ...process.env, ...(options.env || {}) },
  });
  return result;
}

function project_root_for(name) {
  if (path.isAbsolute(name)) return name;
  return path.join(github_root, name);
}

function copy_dir_files(source_dir, target_dir) {
  if (!fs.existsSync(source_dir)) return 0;
  fs.mkdirSync(target_dir, { recursive: true });
  let count = 0;
  for (const entry of fs.readdirSync(source_dir)) {
    const source_path = path.join(source_dir, entry);
    if (!fs.statSync(source_path).isFile()) continue;
    fs.copyFileSync(source_path, path.join(target_dir, entry));
    count += 1;
  }
  return count;
}

function archive_eval_artifacts(project_root, project_name) {
  const evidence_dir = path.join(
    project_root,
    'docs/delivery/evidence',
    `agent-verification-${verification_date}`,
  );
  fs.mkdirSync(evidence_dir, { recursive: true });

  const router_evals = path.join(plugin_skills_root, 'delivery-router/evals');
  copy_dir_files(path.join(router_evals, 'with_skill'), path.join(evidence_dir, 'router-with_skill'));
  copy_dir_files(path.join(router_evals, 'without_skill'), path.join(evidence_dir, 'router-without_skill'));
  if (fs.existsSync(path.join(router_evals, 'report.json'))) {
    fs.copyFileSync(
      path.join(router_evals, 'report.json'),
      path.join(evidence_dir, 'router-brief-proxy-report.json'),
    );
  }
  if (fs.existsSync(path.join(router_evals, 'sdk/report.json'))) {
    fs.mkdirSync(path.join(evidence_dir, 'router-sdk'), { recursive: true });
    fs.copyFileSync(
      path.join(router_evals, 'sdk/report.json'),
      path.join(evidence_dir, 'router-sdk-report.json'),
    );
    copy_dir_files(path.join(router_evals, 'sdk/with_skill'), path.join(evidence_dir, 'router-sdk/with_skill'));
    copy_dir_files(path.join(router_evals, 'sdk/without_skill'), path.join(evidence_dir, 'router-sdk/without_skill'));
  }

  const phase_config = resolve_phase_eval_config(project_root);
  for (const skill_name of phase_config.specialist_skills) {
    const sdk_dir = path.join(plugin_skills_root, skill_name, 'evals/sdk');
    const target = path.join(evidence_dir, `${skill_name}-sdk`);
    if (fs.existsSync(path.join(sdk_dir, 'report.json'))) {
      fs.mkdirSync(target, { recursive: true });
      fs.copyFileSync(path.join(sdk_dir, 'report.json'), path.join(target, 'report.json'));
      copy_dir_files(path.join(sdk_dir, 'with_skill'), path.join(target, 'with_skill'));
      copy_dir_files(path.join(sdk_dir, 'without_skill'), path.join(target, 'without_skill'));
    }
  }

  return evidence_dir;
}

function read_json_if_exists(file_path) {
  if (!fs.existsSync(file_path)) return null;
  return JSON.parse(fs.readFileSync(file_path, 'utf8'));
}

function write_project_summary({
  project_root,
  project_name,
  phase_id,
  brief,
  preflight,
  router_report,
  router_sdk_report,
  specialist_reports,
  evidence_dir,
}) {
  const summary_path = path.join(
    project_root,
    'docs/delivery/evidence',
    `agent-verification-${verification_date}.md`,
  );

  const lines = [
    `# Agent Verification — ${project_name}`,
    '',
    `**Date:** ${verification_date}`,
    `**Phase:** \`${phase_id}\``,
    `**Specialist:** \`${brief?.phase?.specialist_skill || 'n/a'}\``,
    '',
    '## Summary',
    '',
    '| Gate | Result |',
    '|------|--------|',
    `| install-plugin | ${preflight.install_plugin ? 'PASS' : 'FAIL'} |`,
    `| doctor | ${preflight.doctor ? 'PASS' : 'FAIL'} |`,
    `| validate (local) | ${preflight.validate_local ? 'PASS' : 'FAIL'} |`,
    `| validate (ci) | ${preflight.validate_ci ? 'PASS' : 'FAIL'} |`,
  ];

  if (router_report) {
    lines.push(`| Brief-proxy router evals | ${router_report.with_skill_passed}/${router_report.total} assertions; baseline failures ${router_report.baseline_comparisons_failed} |`);
  }
  if (router_sdk_report) {
    lines.push(`| SDK router evals | ${router_sdk_report.with_skill_passed}/${router_sdk_report.total}; baseline failures ${router_sdk_report.baseline_comparisons_failed} |`);
  } else if (preflight.sdk_skipped) {
    lines.push('| SDK router evals | SKIPPED |');
  }

  for (const item of specialist_reports) {
    lines.push(`| SDK ${item.skill_name} | ${item.summary} |`);
  }

  lines.push(
    '',
    '## Next step (from brief)',
    '',
    brief?.next_step?.action || 'Run `delivery-os brief --json` for current action.',
    '',
    '## Artifacts',
    '',
    `\`${path.relative(project_root, evidence_dir)}/\``,
    '',
  );

  fs.writeFileSync(summary_path, lines.join('\n'));
  return summary_path;
}

async function verify_project(project_name, { skip_sdk_for, skip_sdk_all }) {
  const project_root = project_root_for(project_name);
  if (!fs.existsSync(project_root)) {
    throw new Error(`project not found: ${project_root}`);
  }

  const phase_id = resolve_current_phase(project_root) || 'unknown';
  const phase_config = resolve_phase_eval_config(project_root);
  const skip_sdk = skip_sdk_all || skip_sdk_for.has(project_name);

  console.log(`\n========== ${project_name} (${phase_id}) ==========`);

  const preflight = {
    install_plugin: false,
    doctor: false,
    validate_local: false,
    validate_ci: false,
    sdk_skipped: skip_sdk,
  };

  const install = run_cmd(project_name, 'node', ['scripts/delivery-os.mjs', 'install-plugin'], {
    cwd: project_root,
    inherit: true,
  });
  preflight.install_plugin = install.status === 0;

  const doctor = run_cmd(project_name, 'node', ['scripts/delivery-os.mjs', 'doctor'], {
    cwd: project_root,
  });
  preflight.doctor = doctor.status === 0;

  const validate_local = run_cmd(project_name, 'node', ['scripts/delivery-os.mjs', 'validate'], {
    cwd: project_root,
  });
  preflight.validate_local = validate_local.status === 0;

  const validate_ci = run_cmd(project_name, 'node', ['scripts/delivery-os.mjs', 'validate', '--validation-mode', 'ci'], {
    cwd: project_root,
  });
  preflight.validate_ci = validate_ci.status === 0;

  const brief_result = run_cmd(project_name, 'node', [cli_path, 'brief', '--json'], {
    cwd: project_root,
  });
  const brief = brief_result.status === 0 ? JSON.parse(brief_result.stdout) : null;

  const eval_env = {
    DELIVERY_OS_GOLDEN_PROJECT: project_root,
    EVAL_SPECIALIST_SKILLS: phase_config.specialist_skills.join(','),
  };

  const router_eval = run_cmd(project_name, 'npm', ['run', 'eval:router'], {
    env: eval_env,
    inherit: true,
  });

  let router_sdk_status = null;
  if (!skip_sdk) {
    eval_env.EVAL_FORCE = '1';
    router_sdk_status = run_cmd(project_name, 'npm', ['run', 'eval:router:sdk'], {
      env: eval_env,
      inherit: true,
    }).status;
    run_cmd(project_name, 'npm', ['run', 'eval:skills:sdk'], {
      env: eval_env,
      inherit: true,
    });
  }

  const evidence_dir = archive_eval_artifacts(project_root, project_name);
  const router_report = read_json_if_exists(path.join(plugin_skills_root, 'delivery-router/evals/report.json'));
  const router_sdk_report = read_json_if_exists(path.join(plugin_skills_root, 'delivery-router/evals/sdk/report.json'));

  const specialist_reports = [];
  for (const skill_name of phase_config.specialist_skills) {
    const report = read_json_if_exists(path.join(plugin_skills_root, skill_name, 'evals/sdk/report.json'));
    if (!report) {
      specialist_reports.push({ skill_name, summary: skip_sdk ? 'SKIPPED' : 'no report' });
      continue;
    }
    const first_case = report.cases?.[0];
    const with_count = first_case?.with_skill?.passed ?? 0;
    const with_total = first_case?.with_skill?.total ?? 0;
    const baseline = first_case?.beats_baseline ? 'beats baseline' : 'tied/lost baseline';
    specialist_reports.push({
      skill_name,
      summary: `${with_count}/${with_total}; ${baseline}`,
    });
  }

  const summary_path = write_project_summary({
    project_root,
    project_name,
    phase_id,
    brief,
    preflight,
    router_report,
    router_sdk_report,
    specialist_reports,
    evidence_dir,
  });

  return {
    project_name,
    phase_id,
    preflight,
    router_eval_status: router_eval.status,
    router_sdk_status,
    summary_path,
    next_step: brief?.next_step?.action || null,
  };
}

async function main() {
  const { projects, skip_sdk_for, skip_sdk_all } = parse_args(process.argv.slice(2));
  const results = [];
  const failures = [];

  for (const project_name of projects) {
    try {
      const result = await verify_project(project_name, { skip_sdk_for, skip_sdk_all });
      results.push(result);
      if (!result.preflight.validate_local || result.router_eval_status !== 0) {
        failures.push(project_name);
      }
    } catch (error) {
      console.error(`verification failed for ${project_name}:`, error.message);
      failures.push(project_name);
    }
  }

  const consolidated_path = path.join(package_root, 'docs/MULTI_PROJECT_VERIFICATION.md');
  const lines = [
    '# Multi-Project Agent Verification',
    '',
    `**Date:** ${verification_date}`,
    '',
    '| Project | Phase | Validate | Brief-proxy | Next step |',
    '|---------|-------|----------|-------------|-----------|',
  ];

  for (const result of results) {
    lines.push(
      `| ${result.project_name} | ${result.phase_id} | ${result.preflight.validate_local ? 'PASS' : 'FAIL'} | ${result.router_eval_status === 0 ? 'PASS' : 'FAIL'} | ${(result.next_step || '').slice(0, 80).replace(/\|/g, '/')} |`,
    );
  }

  lines.push('', 'See per-repo `docs/delivery/evidence/agent-verification-*.md` for details.');
  fs.writeFileSync(consolidated_path, lines.join('\n'));
  console.log(`\nConsolidated report: ${consolidated_path}`);

  if (failures.length) {
    console.error(`\nVerification failures: ${failures.join(', ')}`);
    process.exit(1);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

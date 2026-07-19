#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  build_without_skill_baseline,
  count_passed,
  score_brief,
  score_text_output,
} from '../src/lib/eval/score_router_output.mjs';
import { resolve_phase_eval_config } from '../src/lib/eval/resolve_phase_eval_pack.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const evals_output_dir = path.join(
  package_root,
  'packages/delivery-os-plugin/skills/delivery-router/evals',
);
const cli_path = path.join(package_root, 'src/cli/delivery-os.mjs');
const fetch_script_path = path.join(
  package_root,
  'packages/delivery-os-plugin/skills/delivery-approval/scripts/fetch_frameio_comments.mjs',
);
const golden_project = path.resolve(
  package_root,
  process.env.DELIVERY_OS_GOLDEN_PROJECT || '.',
);
const write_artifacts = process.argv.includes('--write');

function run_brief(project_root) {
  const result = spawnSync('node', [cli_path, 'brief', '--json'], {
    cwd: project_root,
    encoding: 'utf8',
  });
  if (result.status !== 0) {
    throw new Error(result.stderr || result.stdout || 'brief failed');
  }
  return JSON.parse(result.stdout);
}

function validate_frameio_structural(brief) {
  const checks = [];
  checks.push({
    assertion: 'fetch_frameio_comments.mjs exists in plugin bundle',
    passed: fs.existsSync(fetch_script_path),
    evidence: fetch_script_path,
  });
  checks.push({
    assertion: 'fetch script parses --account-id and --file-id flags',
    passed: /(--account-id|--file-id)/.test(fs.readFileSync(fetch_script_path, 'utf8')),
    evidence: 'flag parsing present',
  });
  checks.push({
    assertion: 'brief.frameio.workflow includes push step',
    passed: Array.isArray(brief.frameio?.workflow)
      && brief.frameio.workflow.some((step) => /push|upload/i.test(step)),
    evidence: `workflow=${JSON.stringify(brief.frameio?.workflow || [])}`,
  });
  checks.push({
    assertion: 'brief does not use pending_manual_reconciliation placeholder',
    passed: !JSON.stringify(brief).includes('pending_manual_reconciliation'),
    evidence: 'no placeholder id',
  });
  return checks;
}

function write_eval_artifact(relative_dir, filename, payload) {
  if (!write_artifacts) return;
  const dir = path.join(evals_output_dir, relative_dir);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, filename), JSON.stringify(payload, null, 2));
}

function main() {
  if (!fs.existsSync(golden_project)) {
    console.error(`golden project not found: ${golden_project}`);
    process.exit(1);
  }

  const phase_config = resolve_phase_eval_config(golden_project);
  const evals_doc = { evals: phase_config.evals };
  const router_skill_text = fs.readFileSync(
    path.join(package_root, 'packages/delivery-os-plugin/skills/delivery-router/SKILL.md'),
    'utf8',
  );

  const with_skill_brief = run_brief(golden_project);
  const without_skill_brief = build_without_skill_baseline(with_skill_brief);

  write_eval_artifact('with_skill', 'output.json', with_skill_brief);
  write_eval_artifact('without_skill', 'output.json', without_skill_brief);

  let total = 0;
  let with_skill_passed = 0;
  let without_skill_passed = 0;
  const report = [];
  let baseline_failures = 0;
  const structural_checks = phase_config.phase_id === '07_prototype_visual_ux_review'
    ? validate_frameio_structural(with_skill_brief)
    : [];

  for (const eval_case of evals_doc.evals) {
    const interaction_contract_case = eval_case.assertions.some(
      (assertion) => assertion.includes('authorize_question_recording'),
    );
    const with_results = interaction_contract_case
      ? score_text_output(router_skill_text, eval_case, with_skill_brief)
      : score_brief(with_skill_brief, eval_case);
    const without_results = interaction_contract_case
      ? score_text_output('', eval_case, without_skill_brief)
      : score_brief(without_skill_brief, eval_case);
    const with_count = count_passed(with_results);
    const without_count = count_passed(without_results);
    const beats_baseline = with_count > without_count;

    for (const result of with_results) {
      total += 1;
      if (result.passed) with_skill_passed += 1;
    }
    without_skill_passed += without_count;

    if (!beats_baseline) baseline_failures += 1;

    report.push({
      id: eval_case.id,
      prompt: eval_case.prompt,
      with_skill: { passed: with_count, total: with_results.length, results: with_results },
      without_skill: { passed: without_count, total: without_results.length, results: without_results },
      beats_baseline,
    });
  }

  const structural_failed = structural_checks.filter((item) => !item.passed).length;
  for (const check of structural_checks) {
    total += 1;
    if (check.passed) with_skill_passed += 1;
  }

  const summary = {
    golden_project,
    phase_id: phase_config.phase_id,
    phase_pack: phase_config.pack_path,
    methodology: 'brief-proxy with/without baseline per evals/README.md',
    with_skill_pass_rate: total ? with_skill_passed / total : 0,
    with_skill_passed,
    without_skill_passed,
    total,
    baseline_comparisons_failed: baseline_failures,
    frameio_structural_checks: structural_checks,
    frameio_structural_failed: structural_failed,
    report,
  };

  write_eval_artifact('', 'report.json', summary);
  console.log(JSON.stringify(summary, null, 2));

  if (with_skill_passed !== total || baseline_failures > 0 || structural_failed > 0) process.exit(1);
}

const is_main = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (is_main) main();

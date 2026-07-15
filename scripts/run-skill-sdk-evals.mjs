#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  assert_node_version_for_sdk,
  create_eval_progress_tracker,
  load_env_local,
  read_eval_artifact,
  resolve_api_key,
  run_agent_prompt,
  should_require_sdk,
  should_resume_eval_artifacts,
  write_eval_artifact,
} from '../src/lib/eval/sdk_eval_runner.mjs';
import {
  count_passed,
  score_skill_sdk_output,
} from '../src/lib/eval/score_skill_sdk_output.mjs';
import { skill_eval_targets } from '../src/lib/eval/score_skill_output.mjs';
import { resolve_phase_eval_config } from '../src/lib/eval/resolve_phase_eval_pack.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plugin_skills_root = path.join(package_root, 'packages/delivery-os-plugin/skills');
const golden_project = process.env.DELIVERY_OS_GOLDEN_PROJECT
  || '/Users/mustafakarim/Documents/GitHub/app.byenshvidevareservice';

function resolve_skill_names() {
  if (process.env.EVAL_SPECIALIST_SKILLS) {
    return process.env.EVAL_SPECIALIST_SKILLS.split(',').map((item) => item.trim()).filter(Boolean);
  }
  if (fs.existsSync(golden_project)) {
    return resolve_phase_eval_config(golden_project).specialist_skills;
  }
  return skill_eval_targets();
}

async function main() {
  load_env_local();
  assert_node_version_for_sdk();
  const api_key = resolve_api_key();
  if (!api_key) {
    console.log('CURSOR_API_KEY not set; skipping specialist SDK evals');
    if (should_require_sdk()) {
      console.error('EVAL_REQUIRE_SDK=1 or run-sdk-evals label requires CURSOR_API_KEY');
      process.exit(1);
    }
    process.exit(0);
  }
  if (!fs.existsSync(golden_project)) {
    console.error(`golden project not found: ${golden_project}`);
    process.exit(1);
  }

  const resume = should_resume_eval_artifacts();
  const skill_names = resolve_skill_names();
  const phase_config = fs.existsSync(golden_project)
    ? resolve_phase_eval_config(golden_project)
    : { phase_id: 'unknown', specialist_skills: skill_names };
  let total_cases = 0;
  for (const skill_name of skill_names) {
    const sdk_evals_path = path.join(plugin_skills_root, skill_name, 'evals/sdk-evals.json');
    const sdk_doc = JSON.parse(fs.readFileSync(sdk_evals_path, 'utf8'));
    total_cases += sdk_doc.evals.length;
  }

  let total = 0;
  let with_skill_passed = 0;
  let baseline_failures = 0;
  const report = [];
  let global_step = 0;

  for (const skill_name of skill_names) {
    const sdk_evals_path = path.join(plugin_skills_root, skill_name, 'evals/sdk-evals.json');
    if (!fs.existsSync(sdk_evals_path)) {
      console.error(`missing sdk evals: ${sdk_evals_path}`);
      process.exit(1);
    }

    const sdk_doc = JSON.parse(fs.readFileSync(sdk_evals_path, 'utf8'));
    const output_dir = path.join(plugin_skills_root, skill_name, 'evals/sdk');
    const skill_report = [];
    const progress = create_eval_progress_tracker({
      eval_name: skill_name,
      output_dir,
      golden_project,
      total_steps: sdk_doc.evals.length * 2,
    });

    progress.log(`skill ${skill_name}: ${sdk_doc.evals.length} case(s), resume=${resume}`);

    for (const eval_case of sdk_doc.evals) {
      progress.log(`case ${eval_case.id}: starting with_skill`, {
        current_case: eval_case.id,
        phase: 'with_skill',
        status: 'running',
      });

      let with_output = resume
        ? read_eval_artifact(output_dir, 'with_skill', `case-${eval_case.id}.json`)
        : null;
      if (with_output) {
        progress.step_done(`case ${eval_case.id}: reusing cached with_skill`, {
          current_case: eval_case.id,
          phase: 'with_skill',
          status: 'cached',
        });
      } else {
        with_output = await run_agent_prompt({
          prompt: eval_case.prompt,
          setting_sources: sdk_doc.with_skill_setting_sources || ['project'],
          golden_project,
          model: sdk_doc.model || 'composer-2.5',
          api_key,
        });
        write_eval_artifact(output_dir, 'with_skill', `case-${eval_case.id}.json`, with_output);
        progress.step_done(`case ${eval_case.id}: with_skill ${with_output.status} (${with_output.text.length} chars)`, {
          current_case: eval_case.id,
          phase: 'with_skill',
          status: with_output.status,
          run_id: with_output.run_id,
        });
      }
      global_step += 1;

      progress.log(`case ${eval_case.id}: starting without_skill`, {
        current_case: eval_case.id,
        phase: 'without_skill',
        status: 'running',
      });

      let without_output = resume
        ? read_eval_artifact(output_dir, 'without_skill', `case-${eval_case.id}.json`)
        : null;
      if (without_output) {
        progress.step_done(`case ${eval_case.id}: reusing cached without_skill`, {
          current_case: eval_case.id,
          phase: 'without_skill',
          status: 'cached',
        });
      } else {
        without_output = await run_agent_prompt({
          prompt: eval_case.prompt,
          setting_sources: sdk_doc.without_skill_setting_sources || [],
          golden_project,
          model: sdk_doc.model || 'composer-2.5',
          api_key,
        });
        write_eval_artifact(output_dir, 'without_skill', `case-${eval_case.id}.json`, without_output);
        progress.step_done(`case ${eval_case.id}: without_skill ${without_output.status} (${without_output.text.length} chars)`, {
          current_case: eval_case.id,
          phase: 'without_skill',
          status: without_output.status,
          run_id: without_output.run_id,
        });
      }
      global_step += 1;

      const with_results = score_skill_sdk_output(with_output.text, eval_case);
      const without_results = score_skill_sdk_output(without_output.text, eval_case);
      const with_count = count_passed(with_results);
      const without_count = count_passed(without_results);
      const beats_baseline = with_count > without_count;

      for (const result of with_results) {
        total += 1;
        if (result.passed) with_skill_passed += 1;
      }
      if (!beats_baseline) baseline_failures += 1;

      progress.log(
        `case ${eval_case.id}: scored with ${with_count}/${with_results.length}, baseline ${without_count}/${without_results.length}`,
        {
          current_case: eval_case.id,
          phase: 'scored',
          with_skill_passed: with_count,
          with_skill_total: with_results.length,
          without_skill_passed: without_count,
          without_skill_total: without_results.length,
          beats_baseline,
          global_step,
          global_total_steps: total_cases * 2,
        },
      );

      skill_report.push({
        id: eval_case.id,
        prompt: eval_case.prompt,
        with_skill: { passed: with_count, total: with_results.length, results: with_results },
        without_skill: { passed: without_count, total: without_results.length, results: without_results },
        beats_baseline,
      });
    }

    write_eval_artifact(output_dir, '', 'report.json', { skill_name, cases: skill_report });
    progress.write({
      message: `${skill_name} complete`,
      status: 'passed',
    });
    report.push({ skill_name, cases: skill_report });
  }

  const summary = {
    golden_project,
    phase_id: phase_config.phase_id,
    specialist_skills: skill_names,
    methodology: 'cursor-sdk Agent.prompt with/without project skills for specialist skills',
    with_skill_passed,
    total,
    baseline_comparisons_failed: baseline_failures,
    skills: report,
  };

  console.log(JSON.stringify(summary, null, 2));
  if (with_skill_passed !== total || baseline_failures > 0) process.exit(1);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

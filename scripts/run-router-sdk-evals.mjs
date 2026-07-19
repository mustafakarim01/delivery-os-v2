#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const {
  assert_node_version_for_sdk,
  create_eval_progress_tracker,
  load_env_local,
  read_eval_artifact,
  resolve_api_key,
  should_resume_eval_artifacts,
} = await import('../src/lib/eval/sdk_eval_runner.mjs');
load_env_local();
assert_node_version_for_sdk();
const api_key = resolve_api_key();
const require_sdk = process.env.EVAL_REQUIRE_SDK === '1'
  || process.env.CI === 'true'
  || process.env.GITHUB_ACTIONS === 'true';

const sdk_config_path = path.join(
  package_root,
  'packages/delivery-os-plugin/skills/delivery-router/evals/sdk-config.json',
);
const evals_output_dir = path.join(
  package_root,
  'packages/delivery-os-plugin/skills/delivery-router/evals/sdk',
);

const sdk_config = JSON.parse(fs.readFileSync(sdk_config_path, 'utf8'));
const configured_golden_project = process.env.DELIVERY_OS_GOLDEN_PROJECT
  || sdk_config.golden_project_path
  || '.';
const golden_project = path.resolve(package_root, configured_golden_project);

function write_artifact(relative_dir, filename, payload) {
  const dir = path.join(evals_output_dir, relative_dir);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, filename), JSON.stringify(payload, null, 2));
}

async function run_agent_prompt({ prompt, setting_sources }) {
  const { Agent } = await import('@cursor/sdk');
  const result = await Agent.prompt(prompt, {
    apiKey: api_key,
    model: { id: sdk_config.model || 'composer-2.5' },
    local: {
      cwd: golden_project,
      settingSources: setting_sources,
    },
  });
  return {
    status: result.status,
    text: result.result || '',
    run_id: result.id || null,
    error: result.error || null,
  };
}

async function main() {
  if (!api_key) {
    const message = 'CURSOR_API_KEY not set; skipping SDK router evals';
    console.log(message);
    if (require_sdk) {
      console.error('EVAL_REQUIRE_SDK=1 or CI requires CURSOR_API_KEY');
      process.exit(1);
    }
    process.exit(0);
  }

  if (!fs.existsSync(golden_project)) {
    console.error(`golden project not found: ${golden_project}`);
    process.exit(1);
  }

  const { resolve_phase_eval_config } = await import('../src/lib/eval/resolve_phase_eval_pack.mjs');
  const phase_config = resolve_phase_eval_config(golden_project);
  const evals_doc = { evals: phase_config.evals };

  const { score_text_output, count_passed } = await import('../src/lib/eval/score_router_output.mjs');
  const max_cases = sdk_config.max_eval_cases || evals_doc.evals.length;
  const eval_cases = evals_doc.evals.slice(0, max_cases);
  const resume = should_resume_eval_artifacts();
  const progress = create_eval_progress_tracker({
    eval_name: 'delivery-router',
    output_dir: evals_output_dir,
    golden_project,
    total_steps: eval_cases.length * 2,
  });

  progress.log(`golden project: ${golden_project}`);
  progress.log(`phase: ${phase_config.phase_id}, cases: ${eval_cases.length}, resume: ${resume}`);

  let total = 0;
  let with_skill_passed = 0;
  let without_skill_passed = 0;
  let baseline_failures = 0;
  const report = [];

  for (const eval_case of eval_cases) {
    progress.log(`case ${eval_case.id}: starting with_skill — ${eval_case.prompt.slice(0, 80)}`, {
      current_case: eval_case.id,
      phase: 'with_skill',
      status: 'running',
    });

    let with_output = resume
      ? read_eval_artifact(evals_output_dir, 'with_skill', `case-${eval_case.id}.json`)
      : null;
    if (with_output) {
      progress.step_done(`case ${eval_case.id}: reusing cached with_skill artifact`, {
        current_case: eval_case.id,
        phase: 'with_skill',
        status: 'cached',
      });
    } else {
      with_output = await run_agent_prompt({
        prompt: eval_case.prompt,
        setting_sources: sdk_config.with_skill_setting_sources || ['project'],
      });
      write_artifact('with_skill', `case-${eval_case.id}.json`, with_output);
      progress.step_done(`case ${eval_case.id}: with_skill ${with_output.status} (${with_output.text.length} chars)`, {
        current_case: eval_case.id,
        phase: 'with_skill',
        status: with_output.status,
        run_id: with_output.run_id,
      });
    }

    progress.log(`case ${eval_case.id}: starting without_skill`, {
      current_case: eval_case.id,
      phase: 'without_skill',
      status: 'running',
    });

    let without_output = resume
      ? read_eval_artifact(evals_output_dir, 'without_skill', `case-${eval_case.id}.json`)
      : null;
    if (without_output) {
      progress.step_done(`case ${eval_case.id}: reusing cached without_skill artifact`, {
        current_case: eval_case.id,
        phase: 'without_skill',
        status: 'cached',
      });
    } else {
      without_output = await run_agent_prompt({
        prompt: eval_case.prompt,
        setting_sources: sdk_config.without_skill_setting_sources || [],
      });
      write_artifact('without_skill', `case-${eval_case.id}.json`, without_output);
      progress.step_done(`case ${eval_case.id}: without_skill ${without_output.status} (${without_output.text.length} chars)`, {
        current_case: eval_case.id,
        phase: 'without_skill',
        status: without_output.status,
        run_id: without_output.run_id,
      });
    }

    const with_results = score_text_output(with_output.text, eval_case);
    const without_results = score_text_output(without_output.text, eval_case);
    const with_count = count_passed(with_results);
    const without_count = count_passed(without_results);
    const beats_baseline = with_count > without_count;

    for (const result of with_results) {
      total += 1;
      if (result.passed) with_skill_passed += 1;
    }
    without_skill_passed += without_count;
    if (!beats_baseline) baseline_failures += 1;

    progress.log(
      `case ${eval_case.id}: scored with ${with_count}/${with_results.length}, baseline ${without_count}/${without_results.length}, beats_baseline=${beats_baseline}`,
      {
        current_case: eval_case.id,
        phase: 'scored',
        with_skill_passed: with_count,
        with_skill_total: with_results.length,
        without_skill_passed: without_count,
        without_skill_total: without_results.length,
        beats_baseline,
      },
    );

    report.push({
      id: eval_case.id,
      prompt: eval_case.prompt,
      with_skill: { passed: with_count, total: with_results.length, status: with_output.status, results: with_results },
      without_skill: { passed: without_count, total: without_results.length, status: without_output.status, results: without_results },
      beats_baseline,
    });
  }

  const summary = {
    golden_project,
    phase_id: phase_config.phase_id,
    phase_pack: phase_config.pack_path,
    methodology: 'cursor-sdk Agent.prompt with/without project skills',
    with_skill_passed,
    without_skill_passed,
    total,
    baseline_comparisons_failed: baseline_failures,
    report,
  };

  write_artifact('', 'report.json', summary);
  progress.write({
    message: 'complete',
    status: with_skill_passed === total && baseline_failures === 0 ? 'passed' : 'failed',
    with_skill_passed,
    total,
    baseline_comparisons_failed: baseline_failures,
  });
  console.log(JSON.stringify(summary, null, 2));

  if (with_skill_passed !== total || baseline_failures > 0) process.exit(1);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

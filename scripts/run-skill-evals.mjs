#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  count_passed,
  load_skill_bundle,
  score_skill_structural,
  skill_eval_targets,
} from '../src/lib/eval/score_skill_output.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plugin_skills_root = path.join(package_root, 'packages/delivery-os-plugin/skills');

function main() {
  const report = [];
  let total = 0;
  let passed = 0;

  for (const skill_name of skill_eval_targets()) {
    const skill_root = path.join(plugin_skills_root, skill_name);
    const evals_path = path.join(skill_root, 'evals/evals.json');
    if (!fs.existsSync(evals_path)) {
      console.error(`missing evals for ${skill_name}: ${evals_path}`);
      process.exit(1);
    }

    const evals_doc = JSON.parse(fs.readFileSync(evals_path, 'utf8'));
    const bundle = load_skill_bundle(skill_root);
    const skill_report = [];

    for (const eval_case of evals_doc.evals) {
      const results = score_skill_structural(bundle, eval_case);
      const pass_count = count_passed(results);
      total += results.length;
      passed += pass_count;
      skill_report.push({
        id: eval_case.id,
        prompt: eval_case.prompt,
        passed: pass_count,
        total: results.length,
        results,
      });
    }

    const output_dir = path.join(skill_root, 'evals');
    fs.mkdirSync(output_dir, { recursive: true });
    fs.writeFileSync(path.join(output_dir, 'report.json'), JSON.stringify({
      skill_name,
      skill_report,
    }, null, 2));

    report.push({ skill_name, cases: skill_report });
  }

  const summary = {
    skills: report,
    passed,
    total,
    pass_rate: total ? passed / total : 0,
  };

  console.log(JSON.stringify(summary, null, 2));
  if (passed !== total) process.exit(1);
}

main();

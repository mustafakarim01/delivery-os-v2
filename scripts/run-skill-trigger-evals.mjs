#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  load_skill_bundle,
  skill_eval_targets,
} from '../src/lib/eval/score_skill_output.mjs';
import {
  load_skill_description_from_bundle,
  score_trigger_suite,
} from '../src/lib/eval/score_trigger_queries.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plugin_skills_root = path.join(package_root, 'packages/delivery-os-plugin/skills');

const TRIGGER_TARGETS = [
  'delivery-router',
  ...skill_eval_targets(),
];

function main() {
  let total = 0;
  let passed = 0;
  const report = [];

  for (const skill_name of TRIGGER_TARGETS) {
    const trigger_path = path.join(plugin_skills_root, skill_name, 'evals/trigger-queries.json');
    if (!fs.existsSync(trigger_path)) {
      console.error(`missing trigger queries: ${trigger_path}`);
      process.exit(1);
    }

    const trigger_doc = JSON.parse(fs.readFileSync(trigger_path, 'utf8'));
    const bundle = load_skill_bundle(path.join(plugin_skills_root, skill_name));
    const skill_description = load_skill_description_from_bundle(bundle);
    const suite = score_trigger_suite({
      queries: trigger_doc.queries,
      skill_description,
      skill_name,
    });

    total += suite.total;
    passed += suite.passed;

    const output_dir = path.join(plugin_skills_root, skill_name, 'evals');
    fs.mkdirSync(output_dir, { recursive: true });
    fs.writeFileSync(path.join(output_dir, 'trigger-report.json'), JSON.stringify({
      skill_name,
      passed: suite.passed,
      total: suite.total,
      results: suite.results,
    }, null, 2));

    report.push({ skill_name, passed: suite.passed, total: suite.total });
  }

  const summary = { skills: report, passed, total, pass_rate: total ? passed / total : 0 };
  console.log(JSON.stringify(summary, null, 2));
  if (passed !== total) process.exit(1);
}

main();

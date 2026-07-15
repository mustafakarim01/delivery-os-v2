import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { load_skill_bundle } from '../../src/lib/eval/score_skill_output.mjs';
import {
  load_skill_description_from_bundle,
  score_trigger_suite,
} from '../../src/lib/eval/score_trigger_queries.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

test('trigger suite passes for delivery-router golden queries', () => {
  const skill_root = path.join(package_root, 'packages/delivery-os-plugin/skills/delivery-router');
  const trigger_doc = JSON.parse(fs.readFileSync(path.join(skill_root, 'evals/trigger-queries.json'), 'utf8'));
  const bundle = load_skill_bundle(skill_root);
  const suite = score_trigger_suite({
    queries: trigger_doc.queries,
    skill_description: load_skill_description_from_bundle(bundle),
    skill_name: 'delivery-router',
  });
  assert.equal(suite.passed, suite.total);
});

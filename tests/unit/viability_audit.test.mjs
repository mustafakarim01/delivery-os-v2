import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { compute_viability_audit } from '../../src/lib/audit/viability_audit.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

test('compute_viability_audit returns audit skeleton for toolkit repo', () => {
  const result = compute_viability_audit({
    project_root: package_root,
    run_baseline: false,
  });
  const progress = YAML.parse(fs.readFileSync(
    path.join(package_root, 'docs/delivery/progress.yaml'),
    'utf8',
  ));

  assert.equal(result.skill, 'delivery-viability-audit');
  assert.equal(result.claimed_phase, progress.project.current_phase);
  assert.ok(Array.isArray(result.audit_dimensions));
  assert.equal(result.audit_dimensions.length, 8);
  assert.ok(Array.isArray(result.false_pass_patterns));
  assert.ok(result.false_pass_patterns.length >= 6);
  assert.ok(typeof result.mechanical_validate.local === 'boolean');
  assert.ok(Array.isArray(result.validation_errors.local));
  assert.ok(result.phase_2_instructions.output_template.includes('output-template.md'));
  assert.ok(result.phase_3_instructions.remediation_interview.includes('remediation-interview.md'));
});

test('compute_viability_audit includes baseline commands', () => {
  const result = compute_viability_audit({ project_root: package_root });
  assert.ok(result.baseline_commands.some((entry) => entry.id === 'validate_router'));
  assert.ok(result.baseline_commands.some((entry) => entry.id === 'brief'));
});

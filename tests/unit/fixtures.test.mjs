import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { validate_progress_document } from '../../src/lib/schema/validate.mjs';

const fixtures_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../fixtures');

test('valid fixture passes progress validation', () => {
  const progress = YAML.parse(fs.readFileSync(path.join(fixtures_root, 'valid/progress.yaml'), 'utf8'));
  const result = validate_progress_document(progress, { require_interview_complete_for_discovery: true });
  assert.equal(result.valid, true);
});

test('invalid interview fixture fails discovery gate', () => {
  const progress = YAML.parse(fs.readFileSync(path.join(fixtures_root, 'invalid/interview-blocking.yaml'), 'utf8'));
  const result = validate_progress_document(progress, { require_interview_complete_for_discovery: true });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /interview blocked/i.test(error)));
});

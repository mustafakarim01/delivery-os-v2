import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  apply_stack_template,
  detect_stack_kind,
  stack_template_overrides,
} from '../../src/lib/setup/stack_templates.mjs';
import { build_delivery_config } from '../../src/lib/setup/scaffold_config.mjs';

test('detect_stack_kind identifies shopify theme directory', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-stack-shopify-'));
  fs.mkdirSync(path.join(temp_dir, 'config'), { recursive: true });
  fs.writeFileSync(path.join(temp_dir, 'config/shopify.theme.toml'), 'name = "demo"\n');
  assert.equal(detect_stack_kind(temp_dir), 'shopify');
});

test('detect_stack_kind identifies nextjs from package.json', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-stack-next-'));
  fs.writeFileSync(path.join(temp_dir, 'package.json'), JSON.stringify({ dependencies: { next: '^15.0.0' } }));
  assert.equal(detect_stack_kind(temp_dir), 'nextjs');
});

test('build_delivery_config applies detected stack template', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-stack-build-'));
  fs.writeFileSync(path.join(temp_dir, 'package.json'), JSON.stringify({ dependencies: { next: '^15.0.0' } }));
  const config = build_delivery_config({
    project_root: temp_dir,
    project_name: 'demo',
    github_repo: 'org/demo',
    frameio_enabled: false,
  });
  assert.equal(config.project.detected_stack, 'nextjs');
  assert.equal(config.stack.framework.name, 'next');
});

test('stack_template_overrides includes shopify theme-check unit test', () => {
  const overrides = stack_template_overrides('shopify');
  assert.equal(overrides.testing.unit, 'theme-check');
});

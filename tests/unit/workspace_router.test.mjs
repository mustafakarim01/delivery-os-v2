import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  compute_workspace_router,
  format_workspace_router_markdown,
} from '../../src/lib/workspace/workspace_router.mjs';
import { default_registry } from '../../src/lib/workspace/registry.mjs';
import { write_yaml } from '../../src/lib/schema/loader.mjs';

function write_minimal_progress(project_root) {
  const delivery_dir = path.join(project_root, 'docs', 'delivery');
  fs.mkdirSync(delivery_dir, { recursive: true });
  write_yaml(path.join(delivery_dir, 'progress.yaml'), {
    version: 2,
    project: {
      name: path.basename(project_root),
      current_phase: '00_project_setup',
    },
    phases: {
      '00_project_setup': { status: 'in_progress' },
    },
    interview: {
      status: 'not_started',
      domains: [],
      questions: [],
    },
  });
  write_yaml(path.join(project_root, 'delivery.config.yaml'), {
    project: { doc_language: 'en' },
    stack: { primary: 'laravel' },
  });
}

test('compute_workspace_router briefs active projects', () => {
  const temp_root = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-workspace-router-'));
  const project_a = path.join(temp_root, 'project-a');
  const project_b = path.join(temp_root, 'project-b');
  fs.mkdirSync(project_a, { recursive: true });
  fs.mkdirSync(project_b, { recursive: true });
  write_minimal_progress(project_a);
  write_minimal_progress(project_b);

  const registry = default_registry();
  registry.projects = {
    'project-a': {
      path: project_a,
      active: true,
      stack: 'laravel',
      herd_domain: 'project-a.test',
      golden: false,
    },
    'project-b': {
      path: project_b,
      active: false,
      stack: 'laravel',
      herd_domain: 'project-b.test',
      golden: false,
    },
  };

  const result = compute_workspace_router({ registry, active_only: true });
  assert.equal(result.workspace.project_count, 1);
  assert.equal(result.projects.length, 1);
  assert.equal(result.projects[0].name, 'project-a');
  assert.ok(result.projects[0].brief);
  assert.equal(result.projects[0].brief.phase?.id, '00_project_setup');
  assert.ok(result.summary.priority_queue.length === 1);
});

test('format_workspace_router_markdown includes project table', () => {
  const temp_root = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-workspace-router-md-'));
  const project_a = path.join(temp_root, 'project-a');
  fs.mkdirSync(project_a, { recursive: true });
  write_minimal_progress(project_a);

  const registry = default_registry();
  registry.projects = {
    'project-a': {
      path: project_a,
      active: true,
      stack: 'laravel',
      herd_domain: 'project-a.test',
      golden: false,
    },
  };

  const result = compute_workspace_router({ registry });
  const markdown = format_workspace_router_markdown(result);
  assert.match(markdown, /# Delivery OS workspace router/);
  assert.match(markdown, /project-a/);
  assert.match(markdown, /00_project_setup/);
});

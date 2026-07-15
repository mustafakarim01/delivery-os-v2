import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { write_yaml } from '../../src/lib/schema/loader.mjs';
import { qa_walkthrough_content } from '../../src/lib/governance/qa_walkthrough_content.mjs';

function write_file(root, relative_path, content) {
  const absolute_path = path.join(root, relative_path);
  fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
  fs.writeFileSync(absolute_path, content);
}

test('qa_walkthrough_content fails generic stub walkthrough assets', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'walkthrough-qa-'));
  const journey_slug = 'Journey-001-sample-journey';

  write_yaml(path.join(root, 'docs/delivery/machine/registry.yaml'), {
    version: 2,
    journeys: {
      'Journey-001': {
        title: 'Sample journey',
        path: `journeys/${journey_slug}/journey-spec.md`,
      },
    },
  });

  write_yaml(path.join(root, 'docs/delivery/machine/progress.yaml'), {
    version: 2,
    project: { name: 'sample', current_phase: '07_prototype_visual_ux_review' },
    phases: {},
    journeys: {},
  });

  write_yaml(path.join(root, 'delivery.config.yaml'), {
    layout: { mode: 'split' },
  });

  write_file(root, `docs/delivery/review/journeys/${journey_slug}/journey-client.da.md`, `# Sample\n\n## Hvad sker der trin for trin\n\n1. Bruger åbner dashboard\n2. Bruger gemmer indstilling\n`);
  write_file(root, `docs/delivery/machine/journeys/${journey_slug}/walkthrough-script.md`, '# stub\n');
  write_file(root, `docs/delivery/machine/journeys/${journey_slug}/walkthrough-transcript.md`, 'Captured during handoff.\n');
  write_yaml(path.join(root, `docs/delivery/machine/journeys/${journey_slug}/walkthrough-source.yaml`), {
    capture_method: 'playwright_screencast',
    recording_script: 'scripts/visual-verification/record_registry_journeys.mjs',
    shot_list: [
      { shot_id: 'journey_intro', expected_state: 'Stakeholder can identify journey actor and goal.' },
      { shot_id: 'happy_path', expected_state: 'Primary path completes with visible UI state changes.' },
      { shot_id: 'approval_summary', expected_state: 'Final state remains visible for stakeholder review.' },
    ],
    transcript_path: `docs/delivery/machine/journeys/${journey_slug}/walkthrough-transcript.md`,
  });

  write_yaml(path.join(root, 'docs/delivery/review/handoff/client-handoff.yaml'), {
    package_contents: {
      walkthrough_video_paths: [
        'docs/delivery/machine/evidence/production-recordings/Journey-001-sample-journey.webm',
      ],
    },
  });

  const report = qa_walkthrough_content(root, { include_handoff_paths: true });
  assert.equal(report.ok, false);
  assert.ok(report.failures.some((failure) => failure.includes('generic copy-pasted scenes')));
  assert.ok(report.failures.some((failure) => failure.includes('walkthrough-script.md is stub')));
  assert.ok(report.handoff_path_issues.length > 0);
});

test('qa_walkthrough_content passes journey-specific assets', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'walkthrough-qa-pass-'));
  const journey_slug = 'Journey-001-sample-journey';

  write_yaml(path.join(root, 'docs/delivery/machine/registry.yaml'), {
    version: 2,
    journeys: {
      'Journey-001': {
        title: 'Sample journey',
        path: `journeys/${journey_slug}/journey-spec.md`,
      },
    },
  });

  write_yaml(path.join(root, 'docs/delivery/machine/progress.yaml'), {
    version: 2,
    project: { name: 'sample', current_phase: '07_prototype_visual_ux_review' },
    phases: {},
    journeys: {},
  });

  write_yaml(path.join(root, 'delivery.config.yaml'), {
    layout: { mode: 'split' },
  });

  const script = [
    '# Walkthrough script — Journey-001',
    '## Scenes',
    '### step_01',
    '- Bruger åbner dashboard',
    '- Bruger gemmer indstilling',
    'x'.repeat(180),
  ].join('\n');

  const transcript = [
    '# transcript',
    '## journey_intro',
    '## step_01',
    '## step_02',
    '## approval_summary',
  ].join('\n');

  write_file(root, `docs/delivery/review/journeys/${journey_slug}/journey-client.da.md`, `# Sample\n\n## Hvad sker der trin for trin\n\n1. Bruger åbner dashboard\n2. Bruger gemmer indstilling\n`);
  write_file(root, `docs/delivery/review/journeys/${journey_slug}/walkthrough.mp4`, Buffer.alloc(60_000, 1));
  write_file(root, `docs/delivery/machine/journeys/${journey_slug}/walkthrough-script.md`, script);
  write_file(root, `docs/delivery/machine/journeys/${journey_slug}/walkthrough-transcript.md`, transcript);
  write_yaml(path.join(root, `docs/delivery/machine/journeys/${journey_slug}/walkthrough-source.yaml`), {
    capture_method: 'playwright_screencast',
    recording_script: 'scripts/visual-verification/record_registry_journeys.mjs',
    chapters_emitted: true,
    shot_list: [
      { shot_id: 'journey_intro', expected_state: 'Intro' },
      { shot_id: 'step_01', expected_state: 'Bruger åbner dashboard' },
      { shot_id: 'step_02', expected_state: 'Bruger gemmer indstilling' },
      { shot_id: 'approval_summary', expected_state: 'Done' },
    ],
    transcript_path: `docs/delivery/machine/journeys/${journey_slug}/walkthrough-transcript.md`,
  });

  write_yaml(path.join(root, 'docs/delivery/review/handoff/client-handoff.yaml'), {
    package_contents: {
      walkthrough_video_paths: [
        `docs/delivery/review/journeys/${journey_slug}/walkthrough.mp4`,
      ],
    },
  });

  const report = qa_walkthrough_content(root, { include_handoff_paths: true });
  assert.equal(report.ok, true, report.failures.join('; '));
});

import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { write_yaml } from '../../src/lib/schema/loader.mjs';
import {
  ABSOLUTE_MAX_DURATION_SECONDS,
  qa_walkthrough_recording,
} from '../../src/lib/governance/qa_walkthrough_recording.mjs';
import { validate_frameio_manifest_package } from '../../src/lib/governance/media_package.mjs';

function write_file(root, relative_path, content) {
  const absolute_path = path.join(root, relative_path);
  fs.mkdirSync(path.dirname(absolute_path), { recursive: true });
  fs.writeFileSync(absolute_path, content);
}

test('qa_walkthrough_recording fails when recording outcome is blocked for chat journey', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'walkthrough-recording-qa-'));
  const journey_slug = 'Journey-005-timely-connection';

  write_yaml(path.join(root, 'docs/delivery/machine/registry.yaml'), {
    version: 2,
    journeys: {
      'Journey-005': {
        title: 'Timely connection',
        path: `journeys/${journey_slug}/journey-spec.md`,
      },
    },
  });

  write_yaml(path.join(root, 'docs/delivery/machine/progress.yaml'), {
    version: 2,
    project: { name: 'sample', current_phase: '13_client_handoff' },
    phases: { '13_client_handoff': { status: 'in_progress' } },
    journeys: {},
  });

  write_yaml(path.join(root, 'delivery.config.yaml'), {
    layout: { mode: 'split' },
  });

  write_file(root, `docs/delivery/review/journeys/${journey_slug}/walkthrough.mp4`, `${'x'.repeat(60_000)}`);
  write_file(
    root,
    'docs/delivery/machine/evidence/production-recordings/Journey-005-recording-outcome.json',
    JSON.stringify({
      registry_id: 'Journey-005',
      evidence_mode: 'production',
      status: 'blocked',
      error_message: 'timeout',
      emitted_states: ['chat-thread'],
      assistant_reply_observed: false,
      duration_seconds: ABSOLUTE_MAX_DURATION_SECONDS + 10,
    }),
  );

  const report = qa_walkthrough_recording(root);
  assert.equal(report.ok, false);
  assert.match(report.failures.join('\n'), /assistant_reply_observed/);
  assert.match(report.failures.join('\n'), /chat-assistant-reply/);
});

test('frameio manifest validation rejects duplicate walkthrough.mp4 upload names', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'frameio-name-qa-'));
  const manifest_rel = 'docs/delivery/evidence/frameio-manifests/production-da-v1.2-handoff-2026-07-12.json';
  const manifest_path = path.join(root, manifest_rel);
  fs.mkdirSync(path.dirname(manifest_path), { recursive: true });

  const manifest = {
    phase: 'production',
    locale: 'da',
    version: '1.2-handoff',
    folder_id: 'folder-1',
    review_id: 'review-1',
    asset_id: 'asset-1',
    journeys: [
      {
        journey_id: 'Journey-001',
        journey_folder: 'Journey-001-invite-only-registration',
        pdf_path: 'docs/delivery/review/journeys/Journey-001-invite-only-registration/client-brief.pdf',
        recording_path: 'docs/delivery/review/journeys/Journey-001-invite-only-registration/walkthrough.mp4',
        pdf_upload: { file_id: 'pdf-1', name: 'Journey-001-invite-only-registration-production-review.da.pdf' },
        recording_upload: { file_id: 'video-1', name: 'walkthrough.mp4' },
      },
      {
        journey_id: 'Journey-002',
        journey_folder: 'Journey-002-team-workspace-and-switching',
        pdf_path: 'docs/delivery/review/journeys/Journey-002-team-workspace-and-switching/client-brief.pdf',
        recording_path: 'docs/delivery/review/journeys/Journey-002-team-workspace-and-switching/walkthrough.mp4',
        pdf_upload: { file_id: 'pdf-2', name: 'Journey-002-team-workspace-and-switching-production-review.da.pdf' },
        recording_upload: { file_id: 'video-2', name: 'walkthrough.mp4' },
      },
    ],
  };

  fs.writeFileSync(manifest_path, JSON.stringify(manifest));

  const result = validate_frameio_manifest_package(manifest_rel, root, {
    review_scope: {
      frameio_review_id: 'review-1',
      frameio_asset_id: 'asset-1',
      frameio_version_id: '1.2-handoff',
    },
  });

  assert.equal(result.valid, false);
  assert.match(result.errors.join('\n'), /must not be generic walkthrough\.mp4/);
  assert.match(result.errors.join('\n'), /recording_upload\.name .* is reused/);
});

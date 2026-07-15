import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  evidence_file_kind_errors,
  is_placeholder_pdf_file,
  is_placeholder_video_file,
  validate_evidence_file_kinds,
  validate_frameio_manifest_covers_registry,
  validate_frameio_manifest_package,
  validate_journey_media_quality,
} from '../../src/lib/governance/media_package.mjs';

test('placeholder media detectors reject tiny artifacts', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-media-'));
  const pdf_path = path.join(temp_dir, 'client-brief.pdf');
  const video_path = path.join(temp_dir, 'walkthrough.mp4');
  fs.writeFileSync(pdf_path, 'Journey-001 placeholder');
  fs.writeFileSync(video_path, 'tiny');

  assert.equal(is_placeholder_pdf_file(pdf_path), true);
  assert.equal(is_placeholder_video_file(video_path), true);
});

test('journey media quality validation fails on placeholder artifacts', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-media-progress-'));
  const pdf_path = path.join(temp_dir, 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/client-brief.pdf');
  fs.mkdirSync(path.dirname(pdf_path), { recursive: true });
  fs.writeFileSync(pdf_path, 'Journey-001 placeholder');

  const progress = {
    evidence: [
      {
        id: 'EVD-001',
        type: 'journey_pdf',
        path: 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/client-brief.pdf',
      },
    ],
  };

  const result = validate_journey_media_quality(progress, temp_dir);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /placeholder PDF/.test(error)));
});

test('ci validation allows local_only journey media with regeneration metadata', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-media-ci-local-only-'));
  const source_manifest_path = path.join(temp_dir, 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/client-pdf-source.yaml');
  fs.mkdirSync(path.dirname(source_manifest_path), { recursive: true });
  fs.writeFileSync(
    source_manifest_path,
    [
      'source_refs:',
      '  - docs/delivery/journeys/Journey-001-checkout-order-confirmation/journey-spec.md',
      'primary_source: docs/delivery/journeys/Journey-001-checkout-order-confirmation/journey-client.da.md',
      'generated_at: "2026-07-10T00:00:00.000Z"',
      'reviewed_by: product_owner',
      '',
    ].join('\n'),
  );
  const journey_client_da = path.join(
    temp_dir,
    'docs/delivery/journeys/Journey-001-checkout-order-confirmation/journey-client.da.md',
  );
  fs.mkdirSync(path.dirname(journey_client_da), { recursive: true });
  fs.writeFileSync(journey_client_da, '# Journey 001\n\nDansk klientbrief til test.\n', 'utf8');
  const progress = {
    evidence: [
      {
        id: 'EVD-001',
        type: 'journey_pdf',
        path: 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/client-brief.pdf',
        hash: 'sha256:abc123',
        scope: {
          journey_id: 'Journey-001',
          storage_policy: 'local_only',
          regeneration_instructions: 'Regenerate via scripts/render-journey-media.mjs Journey-001',
          binary_source_manifest_path: 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/client-pdf-source.yaml',
        },
      },
    ],
  };

  const ci_kind_result = validate_evidence_file_kinds(progress, temp_dir, { validation_mode: 'ci' });
  assert.equal(ci_kind_result.valid, true, ci_kind_result.errors.join('; '));

  const ci_media_result = validate_journey_media_quality(progress, temp_dir, { validation_mode: 'ci' });
  assert.equal(ci_media_result.valid, true, ci_media_result.errors.join('; '));

  const local_kind_result = validate_evidence_file_kinds(progress, temp_dir, { validation_mode: 'local' });
  assert.equal(local_kind_result.valid, false);
  assert.ok(local_kind_result.errors.some((error) => /missing evidence file/.test(error)));
});

test('walkthrough source manifests reject screenshot slideshow capture methods', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-media-walkthrough-slideshow-'));
  const source_manifest_path = path.join(temp_dir, 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/walkthrough-source.yaml');
  const recording_script_path = path.join(temp_dir, 'scripts/delivery/generate-phase06-walkthroughs.mjs');
  fs.mkdirSync(path.dirname(source_manifest_path), { recursive: true });
  fs.mkdirSync(path.dirname(recording_script_path), { recursive: true });
  fs.writeFileSync(recording_script_path, 'export {};\n');
  fs.writeFileSync(
    source_manifest_path,
    [
      'capture_method: ffmpeg_concat',
      'recording_script: scripts/delivery/generate-phase06-walkthroughs.mjs',
      'source_refs:',
      '  - docs/delivery/evidence/prototype-screenshots/Journey-001/01.png',
      'generated_at: "2026-07-10T00:00:00.000Z"',
      'reviewed_by: product_owner',
      'shot_list:',
      '  - shot_id: intro',
      '    viewport: desktop',
      '    expected_state: Intro screenshot is visible.',
      'transcript_path: docs/delivery/journeys/Journey-001-checkout-order-confirmation/walkthrough-transcript.md',
      '',
    ].join('\n'),
  );

  const progress = {
    evidence: [
      {
        id: 'EVD-001',
        type: 'walkthrough_video',
        path: 'docs/delivery/evidence/Journey-001-checkout-order-confirmation/walkthrough.mp4',
        hash: 'sha256:abc123',
        scope: {
          journey_id: 'Journey-001',
          storage_policy: 'local_only',
          regeneration_instructions: 'node scripts/delivery/generate-phase06-walkthroughs.mjs',
          binary_source_manifest_path: 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/walkthrough-source.yaml',
        },
      },
    ],
  };

  const result = validate_journey_media_quality(progress, temp_dir, { validation_mode: 'ci' });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /capture_method must be playwright_screencast/.test(error)));
  assert.ok(result.errors.some((error) => /must list a screencast source recording/.test(error)));
});

test('walkthrough source manifests accept Playwright screencast metadata', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-media-walkthrough-screencast-'));
  const source_manifest_path = path.join(temp_dir, 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/walkthrough-source.yaml');
  const recording_script_path = path.join(temp_dir, 'scripts/delivery/record-walkthrough.mjs');
  fs.mkdirSync(path.dirname(source_manifest_path), { recursive: true });
  fs.mkdirSync(path.dirname(recording_script_path), { recursive: true });
  fs.writeFileSync(recording_script_path, 'export {};\n');
  fs.writeFileSync(
    source_manifest_path,
    [
      'capture_method: playwright_screencast',
      'recording_script: scripts/delivery/record-walkthrough.mjs',
      'source_recordings:',
      '  - docs/delivery/evidence/prototype-recordings/Journey-001.webm',
      'source_refs:',
      '  - docs/delivery/journeys/Journey-001-checkout-order-confirmation/journey-spec.md',
      'generated_at: "2026-07-10T00:00:00.000Z"',
      'reviewed_by: product_owner',
      'shot_list:',
      '  - shot_id: intro',
      '    viewport: desktop',
      '    expected_state: Intro state is visible.',
      'transcript_path: docs/delivery/journeys/Journey-001-checkout-order-confirmation/walkthrough-transcript.md',
      '',
    ].join('\n'),
  );

  const progress = {
    evidence: [
      {
        id: 'EVD-001',
        type: 'walkthrough_video',
        path: 'docs/delivery/evidence/Journey-001-checkout-order-confirmation/walkthrough.mp4',
        hash: 'sha256:abc123',
        scope: {
          journey_id: 'Journey-001',
          storage_policy: 'local_only',
          regeneration_instructions: 'npm run delivery:record-walkthrough -- --journey=Journey-001 && npm run delivery:sync-walkthroughs -- --journeys=Journey-001',
          binary_source_manifest_path: 'docs/delivery/journeys/Journey-001-checkout-order-confirmation/walkthrough-source.yaml',
        },
      },
    ],
  };

  const result = validate_journey_media_quality(progress, temp_dir, { validation_mode: 'ci' });
  assert.equal(result.valid, true, result.errors.join('; '));
});

test('evidence file-kind validation rejects markdown-as-screenshot spoofing', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-media-spoof-'));
  const screenshot_path = path.join(temp_dir, 'docs/delivery/evidence/desktop.png');
  fs.mkdirSync(path.dirname(screenshot_path), { recursive: true });
  fs.writeFileSync(screenshot_path, '# fake screenshot\n- just markdown\n');

  const errors = evidence_file_kind_errors({
    evidence_type: 'screenshot',
    file_path: 'docs/delivery/evidence/desktop.png',
    absolute_path: screenshot_path,
    scope: { phase: '07_prototype_visual_ux_review' },
  });

  assert.ok(errors.some((error) => /image file signature/.test(error)));
  assert.ok(errors.some((error) => /markdown\/text/.test(error)));
});

test('evidence file-kind validation blocks failed visual browser snapshots', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-media-snapshot-fail-'));
  const snapshot_path = path.join(temp_dir, 'docs/delivery/evidence/desktop.yaml');
  fs.mkdirSync(path.dirname(snapshot_path), { recursive: true });
  fs.writeFileSync(snapshot_path, 'status: failed\nconsole_errors:\n  - "ReferenceError"\n');

  const progress = {
    evidence: [{
      id: 'EVD-001',
      type: 'browser_snapshot',
      path: 'docs/delivery/evidence/desktop.yaml',
      scope: { phase: '07_prototype_visual_ux_review', viewport: 'desktop' },
    }],
  };

  const result = validate_evidence_file_kinds(progress, temp_dir);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /failed visual evidence/.test(error)));
});

test('test result and github check validators reject explicit failures', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-media-result-fail-'));
  const test_result_path = path.join(temp_dir, 'docs/delivery/evidence/unit.xml');
  const github_check_path = path.join(temp_dir, 'docs/delivery/evidence/check.json');
  fs.mkdirSync(path.dirname(test_result_path), { recursive: true });
  fs.writeFileSync(test_result_path, '<testsuite tests="2" failures="1" errors="0"></testsuite>');
  fs.writeFileSync(github_check_path, JSON.stringify({ status: 'completed', conclusion: 'failure' }, null, 2));

  const test_result_errors = evidence_file_kind_errors({
    evidence_type: 'test_result',
    file_path: 'docs/delivery/evidence/unit.xml',
    absolute_path: test_result_path,
    scope: { phase: '10_implementation' },
  });
  const github_errors = evidence_file_kind_errors({
    evidence_type: 'github_check',
    file_path: 'docs/delivery/evidence/check.json',
    absolute_path: github_check_path,
    scope: { phase: '10_implementation' },
  });

  assert.ok(test_result_errors.some((error) => /non-zero|failing/.test(error)));
  assert.ok(github_errors.some((error) => /indicates failure|non-passing/.test(error)));
});

test('frameio manifest validation rejects pending stub packages', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-media-manifest-'));
  const manifest_path = path.join(temp_dir, 'docs/delivery/evidence/frameio-manifests/prototype-da.json');
  fs.mkdirSync(path.dirname(manifest_path), { recursive: true });
  fs.writeFileSync(
    manifest_path,
    JSON.stringify({ version: 'pending', folder_id: null, journeys: [] }, null, 2),
  );

  const result = validate_frameio_manifest_package(
    'docs/delivery/evidence/frameio-manifests/prototype-da.json',
    temp_dir,
  );

  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /not a real upload package/.test(error)));
});

test('frameio manifest validation fails safely on malformed JSON', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-media-manifest-bad-json-'));
  const manifest_path = path.join(temp_dir, 'docs/delivery/evidence/frameio-manifests/prototype-da.json');
  fs.mkdirSync(path.dirname(manifest_path), { recursive: true });
  fs.writeFileSync(manifest_path, '{"version": "0.1",');

  const result = validate_frameio_manifest_package(
    'docs/delivery/evidence/frameio-manifests/prototype-da.json',
    temp_dir,
  );

  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /invalid JSON/i.test(error)));
});

test('frameio manifest validation requires canonical manifest location', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-media-manifest-canonical-'));
  const manifest_path = path.join(temp_dir, 'docs/delivery/evidence/prototype-da.json');
  fs.mkdirSync(path.dirname(manifest_path), { recursive: true });
  fs.writeFileSync(
    manifest_path,
    JSON.stringify({ version: '0.1', folder_id: 'folder-1', journeys: [] }, null, 2),
  );

  const result = validate_frameio_manifest_package(
    'docs/delivery/evidence/prototype-da.json',
    temp_dir,
  );

  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /frameio-manifests/.test(error)));
});

test('frameio manifest validation requires json extension and parsable json', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-media-manifest-kind-'));
  const bad_extension_path = path.join(temp_dir, 'docs/delivery/evidence/frameio-manifests/prototype-da.md');
  const bad_json_path = path.join(temp_dir, 'docs/delivery/evidence/frameio-manifests/prototype-da.json');
  fs.mkdirSync(path.dirname(bad_extension_path), { recursive: true });
  fs.writeFileSync(bad_extension_path, '{}');
  fs.writeFileSync(bad_json_path, '{not-valid-json');

  const extension_result = validate_frameio_manifest_package(
    'docs/delivery/evidence/frameio-manifests/prototype-da.md',
    temp_dir,
  );
  const json_result = validate_frameio_manifest_package(
    'docs/delivery/evidence/frameio-manifests/prototype-da.json',
    temp_dir,
  );

  assert.equal(extension_result.valid, false);
  assert.ok(extension_result.errors.some((error) => /must be under docs\/delivery\/evidence\/frameio-manifests/.test(error)));
  assert.equal(json_result.valid, false);
  assert.ok(json_result.errors.some((error) => /invalid JSON/.test(error)));
});

test('frameio manifest validation requires pdf and video uploads per journey', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-media-manifest-real-'));
  const manifest_path = path.join(temp_dir, 'docs/delivery/evidence/frameio-manifests/prototype-da.json');
  fs.mkdirSync(path.dirname(manifest_path), { recursive: true });
  fs.writeFileSync(
    manifest_path,
    JSON.stringify(
      {
        version: '0.1',
        folder_id: 'folder-1',
        journeys: [{ journey_id: 'Journey-001', title: 'Checkout' }],
      },
      null,
      2,
    ),
  );

  const result = validate_frameio_manifest_package(
    'docs/delivery/evidence/frameio-manifests/prototype-da.json',
    temp_dir,
  );

  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /missing pdf_upload/.test(error)));
  assert.ok(result.errors.some((error) => /missing recording_upload/.test(error)));
});

test('frameio manifest validation requires every non-waived registry journey', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-media-manifest-registry-'));
  const manifest_path = path.join(temp_dir, 'docs/delivery/evidence/frameio-manifests/prototype-da.json');
  fs.mkdirSync(path.dirname(manifest_path), { recursive: true });
  fs.writeFileSync(
    manifest_path,
    JSON.stringify(
      {
        version: '0.1',
        folder_id: 'folder-1',
        journeys: [{ journey_id: 'Journey-001', pdf_upload: { file_id: 'pdf-1' }, recording_upload: { file_id: 'vid-1' } }],
      },
      null,
      2,
    ),
  );

  const registry = {
    journeys: {
      'Journey-001': { title: 'One' },
      'Journey-002': { title: 'Two' },
    },
  };

  const result = validate_frameio_manifest_covers_registry(
    'docs/delivery/evidence/frameio-manifests/prototype-da.json',
    temp_dir,
    registry,
  );

  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /missing journey package for Journey-002/.test(error)));
});

test('frameio manifest validation excludes boundary-waived media journeys', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-media-manifest-boundary-'));
  const manifest_path = path.join(temp_dir, 'docs/delivery/evidence/frameio-manifests/prototype-da.json');
  fs.mkdirSync(path.dirname(manifest_path), { recursive: true });
  fs.writeFileSync(
    manifest_path,
    JSON.stringify(
      {
        version: '0.1',
        folder_id: 'folder-1',
        journeys: [{ journey_id: 'Journey-001', pdf_upload: { file_id: 'pdf-1' }, recording_upload: { file_id: 'vid-1' } }],
      },
      null,
      2,
    ),
  );

  const registry = {
    journeys: {
      'Journey-001': { title: 'One' },
      'Journey-003': { title: 'Boundary' },
    },
  };
  const progress = {
    journeys: {
      'Journey-003': {
        exception_metadata: {
          exception_kind: 'boundary_only',
          waive_required_artifact_types: ['journey_pdf', 'walkthrough_video'],
          fake_media_allowed: false,
        },
      },
    },
  };

  const result = validate_frameio_manifest_covers_registry(
    'docs/delivery/evidence/frameio-manifests/prototype-da.json',
    temp_dir,
    registry,
    { progress },
  );

  assert.equal(result.valid, true, result.errors.join('; '));

  const manifest_with_boundary_path = path.join(temp_dir, 'docs/delivery/evidence/frameio-manifests/prototype-with-boundary.json');
  fs.writeFileSync(
    manifest_with_boundary_path,
    JSON.stringify(
      {
        version: '0.1',
        folder_id: 'folder-1',
        journeys: [
          { journey_id: 'Journey-001', pdf_upload: { file_id: 'pdf-1' }, recording_upload: { file_id: 'vid-1' } },
          { journey_id: 'Journey-003', pdf_upload: { file_id: 'pdf-3' }, recording_upload: { file_id: 'vid-3' } },
        ],
      },
      null,
      2,
    ),
  );

  const boundary_result = validate_frameio_manifest_covers_registry(
    'docs/delivery/evidence/frameio-manifests/prototype-with-boundary.json',
    temp_dir,
    registry,
    { progress },
  );

  assert.equal(boundary_result.valid, false);
  assert.ok(boundary_result.errors.some((error) => /must not include boundary-waived media package for Journey-003/.test(error)));
});

test('frameio manifest validation enforces linked review/version metadata', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-media-manifest-linkage-'));
  const manifest_path = path.join(temp_dir, 'docs/delivery/evidence/frameio-manifests/prototype-da.json');
  fs.mkdirSync(path.dirname(manifest_path), { recursive: true });
  fs.writeFileSync(
    manifest_path,
    JSON.stringify(
      {
        version: 'version-2',
        review_id: 'review-2',
        asset_id: 'asset-2',
        folder_id: 'folder-2',
        journeys: [{ journey_id: 'Journey-001', pdf_upload: { file_id: 'pdf-1' }, recording_upload: { file_id: 'vid-1' } }],
      },
      null,
      2,
    ),
  );

  const result = validate_frameio_manifest_package(
    'docs/delivery/evidence/frameio-manifests/prototype-da.json',
    temp_dir,
    {
      review_scope: {
        review_url: 'https://app.frame.io/reviews/1',
        frameio_review_id: 'review-1',
        frameio_asset_id: 'asset-1',
        frameio_version_id: 'version-1',
      },
    },
  );

  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /does not match linked frameio_asset_id/.test(error)));
  assert.ok(result.errors.some((error) => /does not match linked frameio_review_id/.test(error)));
  assert.ok(result.errors.some((error) => /does not match linked frameio_version_id/.test(error)));
});

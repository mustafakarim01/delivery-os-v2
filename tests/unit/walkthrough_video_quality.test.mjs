import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ffmpeg_webm_to_mp4_args,
  is_stakeholder_walkthrough_path,
  MIN_WALKTHROUGH_BITRATE,
  MIN_WALKTHROUGH_HEIGHT,
  MIN_WALKTHROUGH_WIDTH,
  walkthrough_video_quality_errors,
} from '../../src/lib/governance/media_package.mjs';

test('is_stakeholder_walkthrough_path matches review walkthrough mp4 only', () => {
  assert.equal(
    is_stakeholder_walkthrough_path('docs/delivery/review/journeys/Journey-001-checkout/walkthrough.mp4'),
    true,
  );
  assert.equal(
    is_stakeholder_walkthrough_path('docs/delivery/machine/evidence/prototype-recordings/jrn-001-desktop.webm'),
    false,
  );
});

test('ffmpeg_webm_to_mp4_args enforces high-quality h264 settings', () => {
  const args = ffmpeg_webm_to_mp4_args('/tmp/source.webm', '/tmp/target.mp4');
  assert.deepEqual(args, [
    '-y',
    '-i', '/tmp/source.webm',
    '-c:v', 'libx264',
    '-preset', 'medium',
    '-tune', 'animation',
    '-b:v', '2M',
    '-minrate', '2M',
    '-maxrate', '2M',
    '-bufsize', '4M',
    '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart',
    '/tmp/target.mp4',
  ]);
});

test('walkthrough_video_quality_errors skips non-stakeholder media paths', () => {
  const errors = walkthrough_video_quality_errors(
    'docs/delivery/machine/evidence/prototype-recordings/jrn-001-desktop.webm',
    { validation_mode: 'ci' },
  );
  assert.deepEqual(errors, []);
});

test('walkthrough_video_quality_errors reports ffprobe failure in CI for missing stakeholder file', () => {
  const errors = walkthrough_video_quality_errors(
    'docs/delivery/review/journeys/Journey-001-checkout/walkthrough.mp4',
    { validation_mode: 'ci' },
  );
  assert.equal(errors.length, 1);
  assert.match(errors[0], /unable to probe walkthrough video quality with ffprobe/);
});

test('walkthrough quality constants match documented capture bar', () => {
  assert.equal(MIN_WALKTHROUGH_WIDTH, 1280);
  assert.equal(MIN_WALKTHROUGH_HEIGHT, 720);
  assert.equal(MIN_WALKTHROUGH_BITRATE, 400_000);
});

# Stakeholder Walkthrough Recording Guide

Use this guide when producing `walkthrough_video` evidence for a journey.

## Required Method

Stakeholder videos must be recorded as continuous Playwright screencasts.

```js
await page.screencast.start({ path: 'docs/delivery/evidence/prototype-recordings/Journey-001.webm', size: { width: 1280, height: 800 } });
await page.screencast.showActions({ cursor: 'pointer', duration: 500, position: 'top-right' });

await page.screencast.showChapter('Happy path', {
  description: 'The user completes the main journey at a human pace.',
  duration: 2000,
});

await locator.pressSequentially('Example input', { delay: 60 });

await page.screencast.stop();
```

## Pacing Standard

- Move the mouse to the target before clicking: `page.mouse.move(x, y, { steps: 28 })`.
- Use `locator.pressSequentially(text, { delay: 40 })` to `locator.pressSequentially(text, { delay: 80 })` for typed input.
- Pause briefly before each action and after each UI response.
- Use chapter cards for scene transitions instead of hard cuts.
- Add a Danish `showChapter()` card at each `shot_list` step before the corresponding UI action begins.
- Hold the final outcome for at least 2 seconds.

## Not Allowed

- Do not stitch PNG/JPG screenshots into `walkthrough.mp4`.
- Do not use Cursor browser snapshots as stakeholder video evidence.
- Do not use synthetic videos such as ffmpeg `testsrc2` unless the journey has an explicit boundary exception and no fake media is being used to bypass evidence gates.
- Do not upload internal screenshot folders to Frame.io as the stakeholder package.

## Quality bar

Stakeholder `walkthrough.mp4` files must pass ffprobe checks after sync:

- Resolution: at least **1280×720** (capture desktop at **1280×800**)
- Bitrate: at least **400 kbps** average (encode targets **2 Mbps**; UI screencasts compress lower in practice)

`delivery-os qa walkthrough-recording` and CI validation fail closed when review walkthroughs are below this bar.

## Registration Checklist

Before registering `walkthrough_video`, confirm:

- `walkthrough-source.yaml` sets `capture_method: playwright_screencast`.
- `recording_script` points to the script that produced the WebM source.
- `source_recordings` lists the WebM file that was converted to `walkthrough.mp4`.
- `shot_list` maps the scenes to expected journey states.
- `caption_path` or `transcript_path` exists.
- `regeneration_instructions` rerun the same recording and sync commands.

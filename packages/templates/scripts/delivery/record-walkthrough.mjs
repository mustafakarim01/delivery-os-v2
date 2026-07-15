#!/usr/bin/env node
import { mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repo_root = join(__dirname, '../..');
const recordings_root = join(repo_root, 'docs/delivery/evidence/prototype-recordings');
const default_viewport = { width: 1280, height: 800 };

function parse_args(argv) {
  const args = {};
  for (const arg of argv) {
    if (!arg.startsWith('--')) continue;
    const [key, ...value_parts] = arg.slice(2).split('=');
    args[key] = value_parts.length ? value_parts.join('=') : true;
  }
  return args;
}

async function pause(ms) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

async function move_mouse_to_locator(page, locator, steps = 28) {
  await locator.scrollIntoViewIfNeeded();
  const box = await locator.boundingBox();
  if (!box) {
    throw new Error('Cannot move cursor because the target element has no bounding box.');
  }

  await page.mouse.move(box.x + (box.width / 2), box.y + (box.height / 2), { steps });
  await pause(250);
}

async function stakeholder_click(page, locator) {
  await pause(500);
  await move_mouse_to_locator(page, locator);
  await locator.click();
  await pause(700);
}

async function stakeholder_type(page, locator, text) {
  await pause(500);
  await move_mouse_to_locator(page, locator);
  await locator.click();
  await locator.pressSequentially(text, { delay: 60 });
  await pause(700);
}

async function run_journey(page, { base_url }) {
  await page.goto(base_url, { waitUntil: 'networkidle' });
  await page.screencast.showChapter('Journey context', {
    description: 'Start from a stable screen and explain who is acting.',
    duration: 2000,
  });

  const first_textbox = page.getByRole('textbox').first();
  if (await first_textbox.count()) {
    await page.screencast.showChapter('Happy path', {
      description: 'Move through the primary action path at a human pace.',
      duration: 2000,
    });
    await stakeholder_type(page, first_textbox, 'Stakeholder walkthrough');
  }

  const first_button = page.getByRole('button').first();
  if (await first_button.count()) {
    await stakeholder_click(page, first_button);
  }

  await page.screencast.showChapter('Approval summary', {
    description: 'Hold on the final state for review.',
    duration: 2000,
  });
  await pause(2000);
}

const args = parse_args(process.argv.slice(2));
const journey_id = String(args.journey || 'Journey-001');
const base_url = String(args.url || process.env.APP_URL || 'http://127.0.0.1:8000');
const output_path = join(recordings_root, `${journey_id}.webm`);

await mkdir(recordings_root, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  slowMo: 80,
});
const context = await browser.newContext({ viewport: default_viewport });
const page = await context.newPage();

try {
  await page.screencast.start({ path: output_path, size: default_viewport });
  await page.screencast.showActions({
    cursor: 'pointer',
    duration: 500,
    position: 'top-right',
  });
  await run_journey(page, { base_url, journey_id });
} finally {
  await page.screencast.stop();
  await context.close();
  await browser.close();
}

console.log(`Saved ${output_path}`);

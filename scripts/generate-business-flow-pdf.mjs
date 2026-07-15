#!/usr/bin/env node
import { execSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root_dir = path.resolve(__dirname, '..');
const source_md = path.join(root_dir, 'docs/DELIVERY_OS_BUSINESS_FLOW.da.md');
const stylesheet = path.join(root_dir, 'docs/delivery/business-flow-pdf.css');
const html_path = path.join(root_dir, 'docs/DELIVERY_OS_BUSINESS_FLOW.da.html');
const pdf_path = path.join(root_dir, 'docs/DELIVERY_OS_BUSINESS_FLOW.da.pdf');

const chrome_paths = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
];

function die(message) {
  console.error(message);
  process.exit(1);
}

function markdown_to_html(markdown) {
  const temp_md = path.join(root_dir, 'docs/.tmp-business-flow.da.md');
  const temp_body = path.join(root_dir, 'docs/.tmp-business-flow.da.body.html');
  fs.writeFileSync(temp_md, markdown, 'utf8');

  try {
    execSync('npx --yes marked --gfm < "$MD" > "$OUT"', {
      cwd: root_dir,
      env: { ...process.env, MD: temp_md, OUT: temp_body },
      shell: '/bin/bash',
      stdio: 'pipe',
      maxBuffer: 10 * 1024 * 1024,
    });
    const html = fs.readFileSync(temp_body, 'utf8');
    return html;
  } finally {
    for (const temp_path of [temp_md, temp_body]) {
      if (fs.existsSync(temp_path)) fs.unlinkSync(temp_path);
    }
  }
}

function build_html(body_html, css_text) {
  return `<!DOCTYPE html>
<html lang="da">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Delivery OS v2 — Forretningsguide for ejere</title>
  <style>${css_text}</style>
</head>
<body>
${body_html}
</body>
</html>`;
}

function find_chrome() {
  for (const chrome_path of chrome_paths) {
    if (fs.existsSync(chrome_path)) return chrome_path;
  }
  return null;
}

function main() {
  const markdown = fs.readFileSync(source_md, 'utf8');
  const css_text = fs.readFileSync(stylesheet, 'utf8');
  const body_html = markdown_to_html(markdown);
  const html = build_html(body_html, css_text);
  fs.writeFileSync(html_path, html, 'utf8');

  const chrome = find_chrome();
  if (!chrome) die('Chrome/Chromium not found for PDF export');

  if (fs.existsSync(pdf_path)) fs.unlinkSync(pdf_path);

  const result = spawnSync(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--run-all-compositor-stages-before-draw',
      '--virtual-time-budget=10000',
      `--print-to-pdf=${pdf_path}`,
      html_path,
    ],
    { encoding: 'utf8' },
  );

  if (result.status !== 0 || !fs.existsSync(pdf_path)) {
    die(`Chrome PDF export failed: ${result.stderr || result.stdout || 'unknown error'}`);
  }

  const stats = fs.statSync(pdf_path);
  console.log(`Wrote ${pdf_path} (${Math.round(stats.size / 1024)} KB)`);
}

main();

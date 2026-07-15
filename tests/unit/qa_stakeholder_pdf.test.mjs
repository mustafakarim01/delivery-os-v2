import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  evaluate_pdf_layout_metadata,
  is_full_screenshot_image,
  parse_pdfimages_list_output,
  qa_stakeholder_pdf_content,
  qa_stakeholder_pdf_embedded_evidence,
  qa_stakeholder_pdf_file,
  qa_stakeholder_pdf_freshness,
  qa_stakeholder_pdf_layout,
} from '../../src/lib/governance/qa_stakeholder_pdf.mjs';

const good_da_markdown = `# Abonnementseftersyn og booking

## Hvem er involveret

- **Kunde** — booker besøg og følger status i portalen
- **Kontor/dispatch** — planlægger og tildeler teknikere

## Hvad sker der trin for trin

1. Systemet identificerer at et abonnementsserviceeftersyn er forfaldent.
2. Der oprettes en arbejdsordre med relevante oplysninger.

## Hvis noget går galt

- **Opfølgende arbejde nødvendigt** — Der oprettes opfølgende arbejdsordre.
`;

const legacy_bad_text = `
Customer, office dispatch, technician, finance
IdentifyInspectionDue
Follow-up work needed
2g-proces
planlægningsjudgment
Hvorfor dette design giver mening
std-wcag-22-aa
`;

test('qa_stakeholder_pdf_content rejects legacy stakeholder PDF text', () => {
  const result = qa_stakeholder_pdf_content(legacy_bad_text, 'da');
  assert.equal(result.ok, false);
  assert.ok(result.issues.length >= 4);
});

test('qa_stakeholder_pdf_content accepts human Danish brief text', () => {
  const result = qa_stakeholder_pdf_content(good_da_markdown, 'da');
  assert.equal(result.ok, true, result.issues.join('; '));
});

const pdf_with_embedded_screenshots = `${good_da_markdown}

Visuel dokumentation

Trin 1 — Kundens henvendelse registreres, og kunden får straks en bekræftelse på SMS.
Trin 2 — Kontoret ringer eller skriver til kunden og markerer, at kunden er kontaktet.

Genereret: 2026-07-12 · 2 skærmbilleder vedlagt
`;

const pdf_without_screenshots = `${good_da_markdown}

Visuel dokumentation

Der er ikke vedlagt statiske skærmbilleder for denne rejse. Brug walkthrough-videoen i Frame.io som visuel reference.

Genereret: 2026-07-12 · 0 skærmbilleder vedlagt
`;

test('qa_stakeholder_pdf_embedded_evidence rejects zero-screenshot disclaimer', () => {
  const result = qa_stakeholder_pdf_embedded_evidence(pdf_without_screenshots);
  assert.equal(result.ok, false);
  assert.ok(result.issues.some((issue) => /zero-screenshot disclaimer/.test(issue)));
  assert.ok(result.issues.some((issue) => /desktop screenshot captions/.test(issue)));
});

test('qa_stakeholder_pdf_embedded_evidence accepts Visuel dokumentation with Trin captions', () => {
  const result = qa_stakeholder_pdf_embedded_evidence(pdf_with_embedded_screenshots);
  assert.equal(result.ok, true, result.issues.join('; '));
});

test('qa_stakeholder_pdf_content rejects narrative-only PDF when embedded screenshots required', () => {
  const result = qa_stakeholder_pdf_content(good_da_markdown, 'da', { require_embedded_screenshots: true });
  assert.equal(result.ok, false);
  assert.ok(result.issues.some((issue) => /Visuel dokumentation/.test(issue)));
});

test('qa_stakeholder_pdf_freshness fails when PDF is older than markdown', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-stakeholder-pdf-'));
  const markdown_path = path.join(temp_dir, 'journey-client.da.md');
  const pdf_path = path.join(temp_dir, 'client-brief.pdf');
  fs.writeFileSync(markdown_path, good_da_markdown, 'utf8');
  fs.writeFileSync(pdf_path, '%PDF-1.4\nlegacy', 'utf8');

  const markdown_mtime = Date.now() + 5_000;
  fs.utimesSync(markdown_path, markdown_mtime / 1000, markdown_mtime / 1000);

  const freshness = qa_stakeholder_pdf_freshness(markdown_path, pdf_path);
  assert.equal(freshness.fresh, false);
});

test('qa_stakeholder_pdf_file falls back to markdown QA when pdftotext is unavailable', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-stakeholder-pdf-file-'));
  const markdown_path = path.join(temp_dir, 'journey-client.da.md');
  const pdf_path = path.join(temp_dir, 'client-brief.pdf');
  fs.writeFileSync(markdown_path, legacy_bad_text, 'utf8');
  fs.writeFileSync(pdf_path, '%PDF-1.4\nplaceholder', 'utf8');
  fs.utimesSync(pdf_path, Date.now() / 1000 + 10, Date.now() / 1000 + 10);

  const result = qa_stakeholder_pdf_file(markdown_path, pdf_path, { locale: 'da' });
  assert.equal(result.ok, false);
  assert.ok(result.issues.some((issue) => /markdown:/.test(issue) || /English stakeholder text/.test(issue)));
});

test('parse_pdfimages_list_output groups screenshot dimensions by page', () => {
  const sample = `page   num  type   width height color comp bpc  enc interp  object ID x-ppi y-ppi size ratio
--------------------------------------------------------------------------------------------
   7     0 image    2094  1388  gray    1   8  jpeg   no        52  0   300   300 26.1K 0.9%
   7     1 image    1280   800  icc     3   8  image  no        57  0   204   205  131K 4.4%
   8     2 image    1280   800  icc     3   8  image  no        62  0   204   204  109K 3.6%`;

  const parsed = parse_pdfimages_list_output(sample);
  assert.equal(parsed.length, 3);
  assert.equal(parsed[1].page, 7);
  assert.equal(parsed[1].width, 1280);
  assert.equal(parsed[1].color, 'icc');
  assert.ok(is_full_screenshot_image(parsed[1].width, parsed[1].height, { color: parsed[1].color }));
  assert.equal(is_full_screenshot_image(parsed[0].width, parsed[0].height, { color: parsed[0].color }), false);
});

test('evaluate_pdf_layout_metadata rejects blank pages and multi-screenshot pages', () => {
  const bad = evaluate_pdf_layout_metadata({
    page_count: 4,
    page_text_lengths: [120, 40, 0, 30],
    page_images: [
      { page: 1, width: 1280, height: 800, color: 'icc' },
      { page: 2, width: 1280, height: 800, color: 'icc' },
      { page: 2, width: 1280, height: 800, color: 'icc' },
      { page: 4, width: 200, height: 100, color: 'icc' },
    ],
    expected_screenshot_count: 2,
  });

  assert.equal(bad.ok, false);
  assert.ok(bad.issues.some((issue) => /page 3 is blank/.test(issue)));
  assert.ok(bad.issues.some((issue) => /page 2 contains 2 full screenshots/.test(issue)));
});

test('evaluate_pdf_layout_metadata ignores gray PDF shadow artifacts', () => {
  const good = evaluate_pdf_layout_metadata({
    page_count: 2,
    page_text_lengths: [90, 110],
    page_images: [
      { page: 1, width: 2094, height: 1391, color: 'gray' },
      { page: 1, width: 1280, height: 800, color: 'icc' },
      { page: 2, width: 2094, height: 2691, color: 'gray' },
      { page: 2, width: 390, height: 844, color: 'icc' },
    ],
    expected_screenshot_count: 2,
  });

  assert.equal(good.ok, true, good.issues.join('; '));
});

test('evaluate_pdf_layout_metadata accepts one screenshot per page', () => {
  const good = evaluate_pdf_layout_metadata({
    page_count: 2,
    page_text_lengths: [90, 110],
    page_images: [
      { page: 1, width: 1280, height: 800, color: 'icc' },
      { page: 2, width: 1280, height: 800, color: 'icc' },
    ],
    expected_screenshot_count: 2,
  });

  assert.equal(good.ok, true, good.issues.join('; '));
});

test('qa_stakeholder_pdf_layout passes on Journey-001 golden PDF when present', () => {
  const golden_pdf = '/Users/mustafakarim/Documents/GitHub/app.byenshvidevareservice/docs/delivery/review/journeys/Journey-001-lead-inquiry-to-visit-completion/client-brief.pdf';
  if (!fs.existsSync(golden_pdf)) return;

  const result = qa_stakeholder_pdf_layout(golden_pdf, { expected_screenshot_count: 12 });
  if (!result.tools_available) return;

  assert.equal(result.ok, true, result.issues.join('; '));
});

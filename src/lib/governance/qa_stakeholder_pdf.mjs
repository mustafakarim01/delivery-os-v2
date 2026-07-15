import crypto from 'node:crypto';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';

const ENGLISH_ACTOR_MARKERS_DA = [
  /\bCustomer\b/,
  /\boffice dispatch\b/i,
  /\btechnician\b/i,
  /\bfinance\b/i,
  /\bmanager\b/i,
  /\bFollow-up work needed\b/,
  /\bCustomer self-books\b/,
  /\bDelivery stakeholder\b/i,
  /\bGuest with a valid registration invitation\b/i,
  /\bOffice staff\b/i,
];

const CAMEL_CASE_STEP = /\b[A-Z][a-z]+[A-Z][A-Za-z0-9]+\b/;

const CAMEL_CASE_ALLOWLIST = new Set([
  'OpenAI',
  'GitHub',
  'Frame.io',
  'Ordrestyring',
  'Betalingsservice',
  'JavaScript',
  'YouTube',
  'LinkedIn',
  'iPhone',
  'iPad',
  'MacBook',
]);

const INTERNAL_MARKERS = [
  /\bstd-[a-z0-9-]+\b/i,
  /#[0-9A-Fa-f]{6}\b/,
  /2g-proces/i,
  /planlægningsjudgment/i,
  /alternativ proces aktiveres/i,
  /documented truthfully against the implemented app/i,
  /follows the accepted current\/future-state journey documentation/i,
  /loading and recovery/i,
  /\bJourney-\d{3}\b/,
  /\bexpected_state\b/i,
];

const EMPTY_EVIDENCE_MARKERS = [
  /Der er ikke vedlagt statiske skærmbilleder/i,
  /uden statiske skærmbilleder/i,
  /0 skærmbilleder vedlagt/i,
  /Narrativ godkendelsesbrief uden statiske/i,
];

const STEP_CAPTION_LINE = /Trin\s+\d+\s+[—–-]\s+.+/g;
const MIN_DESKTOP_CAPTION_CHARS = 20;
const BLANK_PAGE_MAX_TEXT_CHARS = 5;
const MEANINGFUL_IMAGE_MIN_WIDTH = 600;
const FULL_SCREENSHOT_MIN_WIDTH = 1000;
const FULL_SCREENSHOT_MIN_HEIGHT = 600;

function command_available(command) {
  const result = spawnSync('which', [command], { encoding: 'utf8' });
  return result.status === 0 && Boolean(result.stdout?.trim());
}

/**
 * @param {string} pdf_path
 * @returns {number}
 */
function get_pdf_page_count(pdf_path) {
  const result = spawnSync('pdfinfo', [pdf_path], { encoding: 'utf8' });
  if (result.status !== 0) return 0;
  const match = result.stdout?.match(/Pages:\s+(\d+)/);
  return match ? Number(match[1]) : 0;
}

/**
 * @param {string} pdf_path
 * @param {number} page_number
 * @returns {string}
 */
function extract_pdf_page_text(pdf_path, page_number) {
  const result = spawnSync('pdftotext', ['-f', String(page_number), '-l', String(page_number), '-layout', pdf_path, '-'], {
    encoding: 'utf8',
  });
  if (result.status !== 0) return '';
  return String(result.stdout || '');
}

/**
 * @param {string} list_output
 * @returns {Array<{ page: number, width: number, height: number, color: string }>}
 */
export function parse_pdfimages_list_output(list_output) {
  const images = [];
  for (const line of String(list_output || '').split('\n')) {
    const match = line.match(/^\s*(\d+)\s+\d+\s+\S+\s+(\d+)\s+(\d+)\s+(\S+)\s+/);
    if (!match) continue;
    images.push({
      page: Number(match[1]),
      width: Number(match[2]),
      height: Number(match[3]),
      color: String(match[4]).toLowerCase(),
    });
  }
  return images;
}

/**
 * @param {string} pdf_path
 * @returns {Array<{ page: number, width: number, height: number }>}
 */
function list_pdf_images(pdf_path) {
  const result = spawnSync('pdfimages', ['-list', pdf_path], { encoding: 'utf8' });
  if (result.status !== 0) return [];
  return parse_pdfimages_list_output(result.stdout);
}

/**
 * @param {number} width
 * @param {number} height
 * @param {{ color?: string }} [options]
 * @returns {boolean}
 */
export function is_full_screenshot_image(width, height, options = {}) {
  if (options.color === 'gray') return false;
  return width >= FULL_SCREENSHOT_MIN_WIDTH && height >= FULL_SCREENSHOT_MIN_HEIGHT;
}

/**
 * @param {{ width: number, height: number, color?: string }} image
 * @returns {boolean}
 */
export function is_journey_screenshot_image(image) {
  if (image.color === 'gray') return false;
  if (image.width >= FULL_SCREENSHOT_MIN_WIDTH && image.height >= FULL_SCREENSHOT_MIN_HEIGHT) {
    return true;
  }
  return image.width >= 350 && image.height >= 600;
}

/**
 * @param {{ width: number, color?: string }} image
 * @returns {boolean}
 */
export function is_meaningful_pdf_image(image) {
  if (image.color === 'gray') return false;
  return image.width >= MEANINGFUL_IMAGE_MIN_WIDTH;
}

/**
 * @param {{
 *   page_count: number,
 *   page_text_lengths: number[],
 *   page_images: Array<{ page: number, width: number, height: number, color?: string }>,
 *   expected_screenshot_count?: number,
 * }} metadata
 * @returns {{ ok: boolean, issues: string[] }}
 */
export function evaluate_pdf_layout_metadata(metadata) {
  const issues = [];
  const images_by_page = new Map();

  for (const image of metadata.page_images || []) {
    if (!images_by_page.has(image.page)) images_by_page.set(image.page, []);
    images_by_page.get(image.page).push(image);
  }

  for (let page_number = 1; page_number <= metadata.page_count; page_number += 1) {
    const text_length = metadata.page_text_lengths[page_number - 1] ?? 0;
    const page_images = images_by_page.get(page_number) || [];
    const meaningful_images = page_images.filter((image) => is_meaningful_pdf_image(image));
    const full_screenshots = page_images.filter((image) => is_journey_screenshot_image(image));

    if (text_length < BLANK_PAGE_MAX_TEXT_CHARS && meaningful_images.length === 0) {
      issues.push(`PDF page ${page_number} is blank (no text and no meaningful embedded images)`);
    }

    if (full_screenshots.length >= 2) {
      issues.push(
        `PDF page ${page_number} contains ${full_screenshots.length} full screenshots; expected one screenshot per page`,
      );
    }
  }

  const full_screenshot_count = (metadata.page_images || []).filter((image) =>
    is_journey_screenshot_image(image),
  ).length;

  if (Number.isFinite(metadata.expected_screenshot_count) && metadata.expected_screenshot_count > 0) {
    if (full_screenshot_count < metadata.expected_screenshot_count) {
      issues.push(
        `PDF embeds ${full_screenshot_count} full screenshot image(s); expected at least ${metadata.expected_screenshot_count}`,
      );
    }
  }

  return { ok: issues.length === 0, issues };
}

/**
 * @param {string} pdf_path
 * @param {{ expected_screenshot_count?: number }} [options]
 * @returns {{ ok: boolean, issues: string[], tools_available: boolean }}
 */
export function qa_stakeholder_pdf_layout(pdf_path, options = {}) {
  if (!fs.existsSync(pdf_path)) {
    return { ok: false, issues: ['missing client-brief.pdf for layout QA'], tools_available: false };
  }

  const tools_available = command_available('pdftotext')
    && command_available('pdfimages')
    && command_available('pdfinfo');

  if (!tools_available) {
    return {
      ok: false,
      issues: ['pdf layout QA requires pdftotext, pdfimages, and pdfinfo'],
      tools_available: false,
    };
  }

  const page_count = get_pdf_page_count(pdf_path);
  if (page_count < 1) {
    return { ok: false, issues: ['pdfinfo could not determine PDF page count'], tools_available: true };
  }

  const page_text_lengths = [];
  for (let page_number = 1; page_number <= page_count; page_number += 1) {
    const page_text = extract_pdf_page_text(pdf_path, page_number).replace(/\s+/g, '').trim();
    page_text_lengths.push(page_text.length);
  }

  const expected_from_text = options.expected_screenshot_count;
  const full_text = extract_pdf_text(pdf_path) || '';
  const inferred_screenshot_count = (full_text.match(STEP_CAPTION_LINE) || []).length;
  const expected_screenshot_count = Number.isFinite(expected_from_text) && expected_from_text > 0
    ? expected_from_text
    : inferred_screenshot_count;

  const layout = evaluate_pdf_layout_metadata({
    page_count,
    page_text_lengths,
    page_images: list_pdf_images(pdf_path),
    expected_screenshot_count,
  });

  return { ...layout, tools_available: true };
}

export function pdf_layout_tools_available() {
  return command_available('pdftotext')
    && command_available('pdfimages')
    && command_available('pdfinfo');
}

function strip_visual_evidence_section(text) {
  let sample = String(text || '');
  const section_markers = [
    /\nVisual evidence\n/i,
    /\nVisuelt bevis\n/i,
    /\fDESKTOP-/i,
    /\nDESKTOP-\d+/i,
    /\nMOBILE-\d+/i,
  ];
  for (const marker of section_markers) {
    const match = sample.match(marker);
    if (match?.index !== undefined) {
      sample = sample.slice(0, match.index);
      break;
    }
  }
  sample = sample.replace(/Genereret:[\s\S]*$/i, '');
  return sample;
}

function has_camel_case_step_leak(text) {
  const matches = String(text || '').match(CAMEL_CASE_STEP) || [];
  return matches.some((match) => !CAMEL_CASE_ALLOWLIST.has(match));
}

/**
 * @param {string} pdf_path
 * @returns {string | null}
 */
export function extract_pdf_text(pdf_path) {
  if (!fs.existsSync(pdf_path)) return null;

  const result = spawnSync('pdftotext', ['-layout', pdf_path, '-'], { encoding: 'utf8' });
  if (result.status === 0 && result.stdout?.trim()) {
    return result.stdout;
  }

  return null;
}

/**
 * @param {string} file_path
 * @returns {string}
 */
export function sha256_file(file_path) {
  const digest = crypto.createHash('sha256').update(fs.readFileSync(file_path)).digest('hex');
  return `sha256:${digest}`;
}

/**
 * @param {string} markdown_path
 * @param {string} pdf_path
 * @returns {{ fresh: boolean, reason?: string }}
 */
export function qa_stakeholder_pdf_freshness(markdown_path, pdf_path) {
  if (!fs.existsSync(markdown_path)) {
    return { fresh: false, reason: 'missing journey-client.da.md' };
  }
  if (!fs.existsSync(pdf_path)) {
    return { fresh: false, reason: 'missing client-brief.pdf' };
  }

  const md_mtime = fs.statSync(markdown_path).mtimeMs;
  const pdf_mtime = fs.statSync(pdf_path).mtimeMs;

  if (pdf_mtime < md_mtime) {
    return { fresh: false, reason: 'client-brief.pdf is older than journey-client.da.md' };
  }

  return { fresh: true };
}

/**
 * @param {string} text
 * @param {{ min_desktop_screenshots?: number }} [options]
 * @returns {{ ok: boolean, issues: string[] }}
 */
export function qa_stakeholder_pdf_embedded_evidence(text, options = {}) {
  const issues = [];
  const full_text = String(text || '');
  const min_desktop = options.min_desktop_screenshots ?? 1;

  for (const pattern of EMPTY_EVIDENCE_MARKERS) {
    if (pattern.test(full_text)) {
      issues.push(`PDF contains zero-screenshot disclaimer (${pattern})`);
    }
  }

  if (!/Visuel dokumentation/i.test(full_text)) {
    issues.push('PDF missing Visuel dokumentation section');
  }

  const caption_lines = full_text.match(STEP_CAPTION_LINE) || [];
  const desktop_captions = caption_lines.filter((line) => !/Mobilvisning:/i.test(line));

  if (desktop_captions.length < min_desktop) {
    issues.push(
      `PDF missing embedded desktop screenshot captions (found ${desktop_captions.length}, need ${min_desktop})`,
    );
  }

  for (const line of desktop_captions) {
    const caption_text = line.replace(/^Trin\s+\d+\s+[—–-]\s+/, '').trim();
    if (caption_text.length < MIN_DESKTOP_CAPTION_CHARS) {
      issues.push(`PDF screenshot caption too short: "${caption_text}"`);
    }
  }

  return { ok: issues.length === 0, issues };
}

/**
 * @param {string} text
 * @param {'da' | 'en'} [locale]
 * @param {{ require_embedded_screenshots?: boolean, min_desktop_screenshots?: number }} [options]
 * @returns {{ ok: boolean, issues: string[] }}
 */
export function qa_stakeholder_pdf_content(text, locale = 'da', options = {}) {
  const issues = [];
  const sample = strip_visual_evidence_section(text);

  if (!sample.trim()) {
    return { ok: false, issues: ['empty PDF text extraction'] };
  }

  if (locale === 'da') {
    for (const pattern of ENGLISH_ACTOR_MARKERS_DA) {
      if (pattern.test(sample)) {
        issues.push(`Danish brief contains English stakeholder text (${pattern})`);
      }
    }
  }

  if (has_camel_case_step_leak(sample)) {
    issues.push('PDF contains camelCase step identifiers (machine labels leaked)');
  }

  for (const pattern of INTERNAL_MARKERS) {
    if (pattern.test(sample)) {
      issues.push(`PDF contains internal/engineering marker (${pattern})`);
    }
  }

  if (options.require_embedded_screenshots) {
    const embedded = qa_stakeholder_pdf_embedded_evidence(text, options);
    if (!embedded.ok) issues.push(...embedded.issues);
  }

  return { ok: issues.length === 0, issues };
}

/**
 * @param {string} markdown_path
 * @param {string} pdf_path
 * @param {{
 *   locale?: 'da' | 'en',
 *   require_text_extraction?: boolean,
 *   require_embedded_screenshots?: boolean,
 *   min_desktop_screenshots?: number,
 *   require_layout_qa?: boolean,
 * }} [options]
 * @returns {{ ok: boolean, issues: string[], extracted: boolean }}
 */
export function qa_stakeholder_pdf_file(markdown_path, pdf_path, options = {}) {
  const locale = options.locale ?? 'da';
  const require_embedded_screenshots = options.require_embedded_screenshots ?? true;
  const require_layout_qa = options.require_layout_qa ?? true;
  const content_options = {
    require_embedded_screenshots,
    min_desktop_screenshots: options.min_desktop_screenshots,
  };
  const issues = [];

  const freshness = qa_stakeholder_pdf_freshness(markdown_path, pdf_path);
  if (!freshness.fresh) {
    issues.push(freshness.reason || 'stale PDF');
  }

  const extracted_text = extract_pdf_text(pdf_path);
  if (extracted_text) {
    const content = qa_stakeholder_pdf_content(extracted_text, locale, content_options);
    if (!content.ok) issues.push(...content.issues);
    if (require_layout_qa) {
      const layout = qa_stakeholder_pdf_layout(pdf_path, {
        expected_screenshot_count: require_embedded_screenshots
          ? (extracted_text.match(STEP_CAPTION_LINE) || []).length
          : undefined,
      });
      if (!layout.tools_available) {
        issues.push('pdf layout QA tools unavailable (pdftotext/pdfimages/pdfinfo)');
      } else if (!layout.ok) {
        issues.push(...layout.issues.map((issue) => `PDF layout QA: ${issue}`));
      }
    }
    return { ok: issues.length === 0, issues, extracted: true };
  }

  if (options.require_text_extraction !== false && fs.existsSync(markdown_path)) {
    const md_content = fs.readFileSync(markdown_path, 'utf8');
    const content = qa_stakeholder_pdf_content(md_content, locale, {
      ...content_options,
      require_embedded_screenshots: false,
    });
    if (!content.ok) issues.push(...content.issues.map((issue) => `markdown: ${issue}`));
    if (require_embedded_screenshots) {
      issues.push('pdftotext unavailable — cannot verify embedded screenshots in PDF');
    }
  } else if (options.require_text_extraction !== false) {
    issues.push('pdftotext unavailable and markdown missing for fallback QA');
  }

  return { ok: issues.length === 0, issues, extracted: false };
}

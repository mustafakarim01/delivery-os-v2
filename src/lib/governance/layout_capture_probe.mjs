import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { resolve_repo_path } from '../utils/paths.mjs';
import { validate_document } from '../schema/loader.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';

export const LAYOUT_CHECK_IDS = [
  'horizontal_overflow',
  'clipped_interactive',
  'offscreen_primary_action',
  'duplicate_table_rows',
  'form_field_width_imbalance',
];

export const FAILING_LAYOUT_SEVERITIES = new Set(['major', 'critical']);

/**
 * Browser-side layout metrics collector. Passed to page.evaluate().
 * @returns {object}
 */
export function collect_layout_metrics_script() {
  window.scrollTo(0, 0);

  const viewport_width = window.innerWidth;
  const viewport_height = window.innerHeight;
  const doc_element = document.documentElement;
  const body = document.body;

  const scroll_width = Math.max(
    doc_element.scrollWidth,
    body?.scrollWidth ?? 0,
  );
  const client_width = doc_element.clientWidth;

  const interactive_selector = 'button, a[href], input, select, textarea, [role="button"]';
  const interactive_elements = [...document.querySelectorAll(interactive_selector)];
  const clipped_interactive = [];
  for (const element of interactive_elements) {
    const style = window.getComputedStyle(element);
    if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') {
      continue;
    }
    const rect = element.getBoundingClientRect();
    const area = rect.width * rect.height;
    const horizontally_clipped = rect.right > viewport_width + 1
      || rect.left + rect.width < 0;
    if (area <= 0 && !horizontally_clipped) {
      continue;
    }
    if (horizontally_clipped) {
      clipped_interactive.push({
        selector: element.id ? `#${element.id}` : element.tagName.toLowerCase(),
        area,
        rect: {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        },
      });
    }
  }

  const offscreen_primary_actions = [];
  for (const element of document.querySelectorAll('[data-testid]')) {
    const test_id = element.getAttribute('data-testid') || '';
    if (!/(button|submit|confirm|cta|action|ack)/i.test(test_id)) {
      continue;
    }
    const rect = element.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      continue;
    }
    const horizontally_offscreen = rect.right <= 0
      || rect.left >= viewport_width;
    if (horizontally_offscreen) {
      offscreen_primary_actions.push({
        test_id,
        rect: {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        },
      });
    }
  }

  const duplicate_table_rows = [];
  for (const table of document.querySelectorAll('table')) {
    const row_hashes = new Map();
    for (const row of table.querySelectorAll('tbody tr')) {
      const cells = [...row.querySelectorAll('td')].map((cell) => cell.textContent?.trim().replace(/\s+/g, ' ') ?? '');
      if (!cells.length) continue;
      const row_hash = cells.join('|');
      const existing = row_hashes.get(row_hash) ?? 0;
      row_hashes.set(row_hash, existing + 1);
    }
    for (const [row_hash, count] of row_hashes.entries()) {
      if (count > 1 && row_hash.length > 0) {
        duplicate_table_rows.push({ row_hash, count });
      }
    }
  }

  const form_field_width_imbalance = [];
  const row_candidates = [
    ...document.querySelectorAll('[class*="grid"]'),
    ...document.querySelectorAll('form > div'),
  ];
  for (const row of row_candidates) {
    const inputs = [...row.querySelectorAll('input, select, textarea')].filter((input) => {
      const style = window.getComputedStyle(input);
      return style.display !== 'none' && style.visibility !== 'hidden';
    });
    if (inputs.length < 2) continue;
    const widths = inputs.map((input) => input.getBoundingClientRect().width);
    const total_width = widths.reduce((sum, value) => sum + value, 0);
    if (total_width <= 0) continue;
    const max_ratio = Math.max(...widths) / total_width;
    const min_ratio = Math.min(...widths) / total_width;
    if (max_ratio > 0.75 && min_ratio < 0.25) {
      form_field_width_imbalance.push({
        max_ratio: Number(max_ratio.toFixed(3)),
        min_ratio: Number(min_ratio.toFixed(3)),
        field_count: inputs.length,
      });
    }
  }

  return {
    viewport_width,
    viewport_height,
    scroll_width,
    client_width,
    clipped_interactive,
    offscreen_primary_actions,
    duplicate_table_rows,
    form_field_width_imbalance,
  };
}

/**
 * @param {object} metrics
 * @param {{ state_id?: string, viewport?: string }} context
 */
export function evaluate_layout_metrics(metrics, context = {}) {
  const issues = [];
  const prefix = context.state_id ? `${context.state_id}/${context.viewport || 'desktop'}: ` : '';

  if (metrics.scroll_width > metrics.client_width + 1) {
    issues.push({
      check_id: 'horizontal_overflow',
      severity: 'major',
      message: `${prefix}horizontal overflow detected (${metrics.scroll_width}px scroll width vs ${metrics.client_width}px client width)`,
      detail: `viewport=${metrics.viewport_width}x${metrics.viewport_height}`,
    });
  }

  for (const clipped of metrics.clipped_interactive || []) {
    issues.push({
      check_id: 'clipped_interactive',
      severity: 'major',
      message: `${prefix}interactive element clipped or zero area (${clipped.selector})`,
      selector: clipped.selector,
      detail: JSON.stringify(clipped.rect),
    });
  }

  for (const offscreen of metrics.offscreen_primary_actions || []) {
    issues.push({
      check_id: 'offscreen_primary_action',
      severity: 'major',
      message: `${prefix}primary action offscreen (${offscreen.test_id})`,
      selector: `[data-testid="${offscreen.test_id}"]`,
      detail: JSON.stringify(offscreen.rect),
    });
  }

  for (const duplicate of metrics.duplicate_table_rows || []) {
    issues.push({
      check_id: 'duplicate_table_rows',
      severity: 'major',
      message: `${prefix}duplicate table rows detected (${duplicate.count} identical rows)`,
      detail: duplicate.row_hash,
    });
  }

  for (const imbalance of metrics.form_field_width_imbalance || []) {
    issues.push({
      check_id: 'form_field_width_imbalance',
      severity: 'minor',
      message: `${prefix}form field width imbalance (max ${imbalance.max_ratio}, min ${imbalance.min_ratio})`,
      detail: `field_count=${imbalance.field_count}`,
    });
  }

  const status = issues.some((issue) => FAILING_LAYOUT_SEVERITIES.has(issue.severity)) ? 'fail' : 'pass';
  return { issues, status, metrics };
}

/**
 * @param {import('playwright').Page} page
 * @param {{ state_id?: string, viewport?: string }} context
 */
export async function probe_page_layout(page, context = {}) {
  const metrics = await page.evaluate(collect_layout_metrics_script);
  return evaluate_layout_metrics(metrics, context);
}

export function layout_capture_report_rel(journey_id, layout = null) {
  const reports_root = layout?.layout_capture_reports_root_rel
    ? layout.layout_capture_reports_root_rel()
    : 'docs/delivery/evidence/layout-capture-reports';
  return `${reports_root}/${journey_id}.yaml`.replaceAll('\\', '/');
}

export function prototype_state_matrix_rel(layout = null) {
  if (layout?.prototype_state_matrix_rel) {
    return layout.prototype_state_matrix_rel();
  }
  if (layout?.is_split) {
    return 'docs/delivery/machine/prototype-state-matrix.yaml';
  }
  return 'docs/delivery/prototype/prototype-state-matrix.yaml';
}

export function load_prototype_state_matrix(root_path, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const matrix_rel = prototype_state_matrix_rel(layout);
  const matrix_abs = resolve_repo_path(root_path, matrix_rel);
  if (!fs.existsSync(matrix_abs)) {
    return { ok: false, error: `missing ${matrix_rel}` };
  }

  let document;
  try {
    document = YAML.parse(fs.readFileSync(matrix_abs, 'utf8'));
  } catch (error) {
    return { ok: false, error: `failed to parse ${matrix_rel}: ${error.message}` };
  }

  const schema_result = validate_document('delivery-prototype-state-matrix.schema.json', document);
  if (!schema_result.valid) {
    return { ok: false, error: `${matrix_rel} failed schema: ${schema_result.errors[0]}` };
  }

  return { ok: true, document, absolute_path: matrix_abs, rel_path: matrix_rel };
}

export function list_state_matrix_pairs(document) {
  const pairs = new Map();
  for (const state of document?.states || []) {
    if (!state.journey_id || !state.state_id || !state.viewport) continue;
    const journey_pairs = pairs.get(state.journey_id) || new Set();
    journey_pairs.add(`${state.state_id}::${state.viewport}`);
    pairs.set(state.journey_id, journey_pairs);
  }
  return pairs;
}

export function load_layout_capture_report(root_path, journey_id, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const report_rel = layout_capture_report_rel(journey_id, layout);
  const report_abs = resolve_repo_path(root_path, report_rel);
  if (!fs.existsSync(report_abs)) {
    return { ok: false, error: `missing ${report_rel}`, rel_path: report_rel };
  }

  let document;
  try {
    document = YAML.parse(fs.readFileSync(report_abs, 'utf8'));
  } catch (error) {
    return { ok: false, error: `failed to parse ${report_rel}: ${error.message}`, rel_path: report_rel };
  }

  const schema_result = validate_document('delivery-layout-capture-report.schema.json', document);
  if (!schema_result.valid) {
    return {
      ok: false,
      error: `${report_rel} failed schema: ${schema_result.errors[0]}`,
      rel_path: report_rel,
    };
  }

  return { ok: true, document, absolute_path: report_abs, rel_path: report_rel };
}

/**
 * @param {string} root_path
 * @param {string} journey_id
 * @param {object} capture_entry
 * @param {{ layout?: object, config?: object }} options
 */
export function append_layout_capture_report(root_path, journey_id, capture_entry, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const report_rel = layout_capture_report_rel(journey_id, layout);
  const report_abs = resolve_repo_path(root_path, report_rel);
  fs.mkdirSync(path.dirname(report_abs), { recursive: true });

  let document = {
    artifact_role: 'layout_capture_report',
    journey_id,
    updated_at: new Date().toISOString(),
    captures: [],
  };

  const existing = load_layout_capture_report(root_path, journey_id, { layout, config: options.config });
  if (existing.ok) {
    document = existing.document;
  }

  const capture_key = `${capture_entry.state_id}::${capture_entry.viewport}`;
  document.captures = (document.captures || []).filter(
    (entry) => `${entry.state_id}::${entry.viewport}` !== capture_key,
  );
  document.captures.push({
    ...capture_entry,
    captured_at: capture_entry.captured_at || new Date().toISOString(),
  });
  document.updated_at = new Date().toISOString();

  const schema_result = validate_document('delivery-layout-capture-report.schema.json', document);
  if (!schema_result.valid) {
    throw new Error(`layout capture report failed schema: ${schema_result.errors[0]}`);
  }

  fs.writeFileSync(report_abs, YAML.stringify(document));
  return { rel_path: report_rel, document };
}

export function find_layout_capture_status(document, state_id, viewport) {
  const capture = (document?.captures || []).find(
    (entry) => entry.state_id === state_id && entry.viewport === viewport,
  );
  return capture?.status ?? null;
}

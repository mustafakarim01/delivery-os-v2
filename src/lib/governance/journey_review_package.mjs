import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import YAML from 'yaml';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { ffmpeg_webm_to_mp4_args } from './media_package.mjs';
import { journey_directory_name, normalize_registry } from './registry.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';

const STUB_MARKERS = [
  'Stakeholder-facing Danish summary for',
  'Stakeholder-facing summary for',
];

function has_renderable_mermaid_html(body) {
  const matches = body.match(/class="mermaid">([\s\S]*?)<\/div>/g) || [];
  return matches.some((block) => {
    const diagram = block.replace(/class="mermaid">/, '').replace(/<\/div>$/, '').trim();
    return diagram.length > 0 && !diagram.includes('{{') && diagram.includes('flowchart');
  });
}

function ensure_dir(dir_path, dry_run) {
  if (!dry_run) fs.mkdirSync(dir_path, { recursive: true });
}

function copy_file(source_abs, target_abs, dry_run) {
  if (!fs.existsSync(source_abs)) return false;
  if (!dry_run) {
    ensure_dir(path.dirname(target_abs), dry_run);
    fs.copyFileSync(source_abs, target_abs);
  }
  return true;
}

function copy_dir_recursive(source_abs, target_abs, dry_run) {
  if (!fs.existsSync(source_abs)) return 0;
  let count = 0;
  for (const entry of fs.readdirSync(source_abs, { withFileTypes: true })) {
    const source_path = path.join(source_abs, entry.name);
    const target_path = path.join(target_abs, entry.name);
    if (entry.isDirectory()) {
      count += copy_dir_recursive(source_path, target_path, dry_run);
      continue;
    }
    if (copy_file(source_path, target_path, dry_run)) count += 1;
  }
  return count;
}

function is_stub_client_markdown(content) {
  const trimmed = String(content || '').trim();
  if (!trimmed) return true;
  if (trimmed.includes('## Hvem er involveret') || trimmed.includes('## Who is involved')) {
    return false;
  }
  const lines = trimmed.split('\n').filter((line) => line.trim().length > 0);
  if (lines.length > 10 && !STUB_MARKERS.some((marker) => trimmed.includes(marker))) {
    return false;
  }
  if (lines.length <= 3) return true;
  return STUB_MARKERS.some((marker) => trimmed.includes(marker));
}

function resolve_pdf_helper_path(root_path) {
  const candidates = [
    path.join(root_path, 'scripts/delivery/lib/stakeholder_journey_pdf.mjs'),
    path.join(root_path, 'scripts/delivery-legacy/lib/stakeholder_journey_pdf.mjs'),
    path.join(root_path, 'scripts/delivery-archive/delivery/lib/stakeholder_journey_pdf.mjs'),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

function list_matching_dirs(parent_abs, prefix) {
  if (!fs.existsSync(parent_abs)) return [];
  return fs.readdirSync(parent_abs, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name.startsWith(prefix))
    .map((entry) => path.join(parent_abs, entry.name));
}

function dir_has_png_files(dir_abs) {
  if (!fs.existsSync(dir_abs)) return false;
  return fs.readdirSync(dir_abs).some((name) => name.endsWith('.png'));
}

function dir_has_viewport_subdirs(dir_abs) {
  if (!fs.existsSync(dir_abs)) return false;
  return ['desktop', 'mobile'].some((name) => {
    const subdir = path.join(dir_abs, name);
    return fs.existsSync(subdir) && dir_has_png_files(subdir);
  });
}

function screenshot_viewport_subdir(filename) {
  const lower = filename.toLowerCase();
  if (lower.startsWith('mobile-') || lower.includes('-mobile.')) return 'mobile';
  if (lower.startsWith('desktop-')) return 'desktop';
  if (lower.includes('mobile')) return 'mobile';
  return 'desktop';
}

function copy_flat_evidence_screenshots(source_abs, target_abs, dry_run) {
  if (!fs.existsSync(source_abs)) return 0;
  let count = 0;
  for (const entry of fs.readdirSync(source_abs, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.png')) continue;
    const viewport = screenshot_viewport_subdir(entry.name);
    const target_path = path.join(target_abs, viewport, entry.name);
    if (copy_file(path.join(source_abs, entry.name), target_path, dry_run)) count += 1;
  }
  return count;
}

function copy_screenshots_to_review(source_abs, target_abs, dry_run) {
  if (!fs.existsSync(source_abs)) return 0;
  if (dir_has_viewport_subdirs(source_abs)) {
    return copy_dir_recursive(source_abs, target_abs, dry_run);
  }
  if (dir_has_png_files(source_abs)) {
    return copy_flat_evidence_screenshots(source_abs, target_abs, dry_run);
  }
  return copy_dir_recursive(source_abs, target_abs, dry_run);
}

function find_screenshot_source(root_path, layout, journey_id, journey_title) {
  const screenshots_root = resolve_repo_path(root_path, layout.prototype_screenshots_root_rel());
  const prototype_candidates = [
    path.join(screenshots_root, journey_id),
    ...list_matching_dirs(screenshots_root, `${journey_id}-`),
    ...list_matching_dirs(screenshots_root, journey_id),
  ];
  for (const candidate of prototype_candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }

  const evidence_root = resolve_repo_path(root_path, layout.evidence_root_rel);
  const slug = journey_directory_name(journey_id, journey_title);
  const evidence_candidates = [
    path.join(evidence_root, slug),
    path.join(evidence_root, journey_id),
    ...list_matching_dirs(evidence_root, `${journey_id}-`),
  ];
  for (const candidate of evidence_candidates) {
    if (dir_has_viewport_subdirs(candidate) || dir_has_png_files(candidate)) {
      return candidate;
    }
  }
  return null;
}

function walkthrough_recordings_roots(root_path, layout, config = null) {
  const relative_roots = [];
  const capture_root = config?.adapters?.browser_evidence?.capture_root;
  if (typeof capture_root === 'string' && capture_root.trim()) {
    relative_roots.push(path.posix.join(capture_root.trim(), 'prototype-recordings'));
    relative_roots.push(path.posix.join(capture_root.trim(), 'production-recordings'));
  }
  relative_roots.push(path.posix.join(layout.evidence_root_rel, 'production-recordings'));
  relative_roots.push(layout.prototype_recordings_root_rel());

  return [...new Set(relative_roots)].map((rel) => resolve_repo_path(root_path, rel));
}

function find_walkthrough_source(root_path, layout, journey_id, journey_title, config = null) {
  const recordings_roots = walkthrough_recordings_roots(root_path, layout, config);

  for (const recordings_root of recordings_roots) {
    if (!fs.existsSync(recordings_root)) continue;
    const outcome_path = path.join(recordings_root, `${journey_id}-recording-outcome.json`);
    if (fs.existsSync(outcome_path)) {
      try {
        const outcome = JSON.parse(fs.readFileSync(outcome_path, 'utf8'));
        if (typeof outcome.webm_path === 'string' && fs.existsSync(outcome.webm_path)) {
          return outcome.webm_path;
        }
      } catch {
        // Fall through to filename discovery.
      }
    }
  }

  const jrn_prefix = journey_id.replace(/^Journey-/i, 'jrn-');
  for (const recordings_root of recordings_roots) {
    if (!fs.existsSync(recordings_root)) continue;
    const desktop_webm = path.join(recordings_root, `${jrn_prefix}-desktop.webm`);
    if (fs.existsSync(desktop_webm)) return desktop_webm;
    const desktop_mp4 = path.join(recordings_root, `${jrn_prefix}-desktop.mp4`);
    if (fs.existsSync(desktop_mp4)) return desktop_mp4;
  }

  const slug = journey_directory_name(journey_id, journey_title);
  const evidence_root = resolve_repo_path(root_path, layout.evidence_root_rel);
  const evidence_dirs = [
    path.join(evidence_root, slug),
    path.join(evidence_root, journey_id),
    ...list_matching_dirs(evidence_root, `${journey_id}-`),
  ];
  const recording_names = ['walkthrough.mp4', 'walkthrough.webm', 'walkthrough-discovery.mp4', 'walkthrough-discovery.webm'];
  for (const evidence_dir of evidence_dirs) {
    for (const recording_name of recording_names) {
      const candidate = path.join(evidence_dir, recording_name);
      if (fs.existsSync(candidate)) return candidate;
    }
  }

  for (const recordings_root of recordings_roots) {
    if (!fs.existsSync(recordings_root)) continue;
    const recording_matches = fs.readdirSync(recordings_root)
      .filter((name) => (
        (name.startsWith(`${journey_id}-`) || name.startsWith(`${jrn_prefix}-`))
        && /\.(webm|mp4)$/i.test(name)
      ))
      .sort();
    if (recording_matches.length) {
      return path.join(recordings_root, recording_matches[0]);
    }
  }
  return null;
}

function ffmpeg_available() {
  const result = spawnSync('ffmpeg', ['-version'], { encoding: 'utf8' });
  return result.status === 0;
}

function convert_webm_to_mp4(source_abs, target_abs, dry_run) {
  if (dry_run) return true;
  ensure_dir(path.dirname(target_abs), dry_run);
  const result = spawnSync('ffmpeg', ffmpeg_webm_to_mp4_args(source_abs, target_abs), { encoding: 'utf8' });
  return result.status === 0 && fs.existsSync(target_abs);
}

function write_media_status(target_abs, journey_id, details, dry_run) {
  const lines = [
    '# Media status',
    '',
    `**Journey:** ${journey_id}`,
    '',
    details.trim(),
    '',
  ];
  if (!dry_run) {
    ensure_dir(path.dirname(target_abs), dry_run);
    fs.writeFileSync(target_abs, lines.join('\n'), 'utf8');
  }
  return true;
}

function boundary_waiver_message(progress, journey_id) {
  const metadata = progress?.journeys?.[journey_id]?.exception_metadata;
  if (!metadata || metadata.exception_kind !== 'boundary_only') return null;
  const waived = Array.isArray(metadata.waive_required_artifact_types)
    ? metadata.waive_required_artifact_types
    : [];
  if (!waived.length) return null;
  const rationale = metadata.rationale || 'Boundary journey exception applies.';
  return `${rationale}\n\nWaived artifact types: ${waived.join(', ')}.`;
}

function has_journey_pdf_waiver(progress, journey_id) {
  const metadata = progress?.journeys?.[journey_id]?.exception_metadata;
  if (!metadata || metadata.exception_kind !== 'boundary_only') return false;
  const waived = Array.isArray(metadata.waive_required_artifact_types)
    ? metadata.waive_required_artifact_types
    : [];
  return waived.includes('journey_pdf');
}

/**
 * @param {Array<{ variant?: string }>} screenshots
 */
function screenshot_embed_counts(screenshots) {
  const desktop = screenshots.filter((entry) => entry.variant === 'desktop').length;
  const mobile = screenshots.filter((entry) => entry.variant === 'mobile').length;
  return {
    embedded_screenshot_count: screenshots.length,
    embedded_desktop_count: desktop,
    embedded_mobile_count: mobile,
  };
}

function sha256_file(file_path) {
  const digest = crypto.createHash('sha256').update(fs.readFileSync(file_path)).digest('hex');
  return `sha256:${digest}`;
}

function read_delivery_config(root_path, options_config = null) {
  if (options_config?.project?.name) return options_config;
  const config_path = path.join(root_path, 'delivery.config.yaml');
  if (!fs.existsSync(config_path)) return {};
  try {
    return YAML.parse(fs.readFileSync(config_path, 'utf8')) || {};
  } catch {
    return {};
  }
}

function resolve_delivery_project(root_path, options_config = null) {
  const config = read_delivery_config(root_path, options_config);
  return String(config?.project?.name || path.basename(root_path));
}

function screenshot_label_from_filename(filename) {
  const token_map = {
    'office staff': 'kontor',
    technician: 'tekniker',
    customer: 'kunde',
    dispatch: 'dispatch',
    sidebar: 'sidemenu',
    mobile: 'mobil',
    desktop: 'desktop',
    tasks: 'opgaver',
    lead: 'lead',
    detail: 'detalje',
    schedule: 'planlægning',
    field: 'felt',
    outcome: 'udfald',
    kanaler: 'kanaler',
    admin: 'admin',
  };
  const raw = filename
    .replace(/\.png$/i, '')
    .replace(/^(desktop|mobile)-/i, '')
    .replace(/-/g, ' ')
    .trim();
  return raw.replace(/\b[a-z]+(?: [a-z]+)?\b/g, (token) => token_map[token.toLowerCase()] || token);
}

function extract_step_lines_from_client_markdown(markdown) {
  const section = String(markdown || '').match(/## Hvad sker der trin for trin\s+([\s\S]*?)(?:\n## |\n$)/);
  if (!section) return [];
  return section[1]
    .split('\n')
    .map((line) => line.replace(/^\d+\.\s+/, '').trim())
    .filter(Boolean);
}

function parse_review_screenshot_filename(filename) {
  const match = filename.match(/^Journey-\d{3}[a-z]?-(\d{2})-(.+)\.png$/i);
  if (!match) return null;
  return {
    sequence: Number.parseInt(match[1], 10),
    label: match[2].replace(/-mobile$/i, '').replace(/-/g, ' ').trim(),
  };
}

function collect_review_screenshot_entries(screenshots_root_abs, client_markdown = '') {
  const step_lines = extract_step_lines_from_client_markdown(client_markdown);
  const markdown_image_paths = [...String(client_markdown || '').matchAll(/!\[[^\]]*]\(([^)]+)\)/g)]
    .map((match) => match[1].trim())
    .filter((value) => value.endsWith('.png'));
  const entries = [];
  for (const viewport of ['desktop', 'mobile']) {
    const viewport_dir = path.join(screenshots_root_abs, viewport);
    if (!fs.existsSync(viewport_dir)) continue;
    const files = fs.readdirSync(viewport_dir)
      .filter((name) => name.endsWith('.png'))
      .sort();
    for (const filename of files) {
      const absolute_path = path.join(viewport_dir, filename);
      const relative_candidates = [
        path.posix.join('screenshots', viewport, filename),
        path.posix.join('client-screenshots', viewport, filename),
        filename,
      ];
      if (markdown_image_paths.length
        && !markdown_image_paths.some((image_path) => relative_candidates.some((candidate) => (
          image_path === candidate || image_path.endsWith(`/${candidate}`)
        )))) {
        continue;
      }
      const parsed = parse_review_screenshot_filename(filename);
      const sequence = parsed?.sequence ?? entries.length + 1;
      const step_caption = step_lines[sequence - 1] || null;
      const viewport_label = viewport === 'mobile' ? 'Mobilvisning' : 'Desktopvisning';
      entries.push({
        path: absolute_path,
        evidence_id: filename.replace(/\.png$/i, ''),
        sequence,
        variant: viewport,
        label: parsed?.label || screenshot_label_from_filename(filename),
        step_caption: step_caption
          ? (viewport === 'mobile' ? `${viewport_label}: ${step_caption}` : step_caption)
          : `${viewport_label} for trin ${sequence}`,
      });
    }
  }
  return entries;
}

function write_client_pdf_source_manifest({
  manifest_abs,
  journey_id,
  client_md_rel,
  client_md_abs,
  pdf_rel,
  source_refs,
  dry_run,
  screenshot_counts = null,
}) {
  const manifest_doc = {
    artifact_role: 'client_pdf_source_manifest',
    journey_id,
    primary_source: client_md_rel,
    source_md_sha256: sha256_file(client_md_abs),
    source_refs,
    output_path: pdf_rel,
    generated_at: new Date().toISOString(),
    reviewed_by: 'delivery_os_sync',
  };
  if (screenshot_counts) {
    Object.assign(manifest_doc, screenshot_counts);
  }
  if (!dry_run) {
    ensure_dir(path.dirname(manifest_abs), dry_run);
    fs.writeFileSync(manifest_abs, YAML.stringify(manifest_doc), 'utf8');
  }
  return manifest_doc.source_md_sha256;
}

function title_from_markdown(markdown) {
  const match = String(markdown || '').match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : null;
}

async function try_render_pdf(root_path, render_context, dry_run) {
  const {
    markdown_abs,
    pdf_abs,
    screenshots_abs,
    journey_id,
    journey_title,
    delivery_project,
    pdf_source_manifest_abs,
    client_md_rel,
    pdf_rel,
    source_refs,
  } = render_context;

  if (dry_run) {
    write_client_pdf_source_manifest({
      manifest_abs: pdf_source_manifest_abs,
      journey_id,
      client_md_rel,
      client_md_abs: markdown_abs,
      pdf_rel,
      source_refs,
      dry_run,
    });
    return { ok: true, skipped: false };
  }

  const markdown = fs.readFileSync(markdown_abs, 'utf8');
  if (is_stub_client_markdown(markdown)) {
    return { ok: false, skipped: true, reason: 'stub journey-client markdown' };
  }

  const screenshots = collect_review_screenshot_entries(screenshots_abs, markdown);
  const desktop_count = screenshots.filter((entry) => entry.variant === 'desktop').length;
  if (desktop_count < 1) {
    return { ok: false, skipped: true, reason: 'no desktop screenshots for PDF embed' };
  }

  const pdf_helper = resolve_pdf_helper_path(root_path);
  if (!pdf_helper) {
    return { ok: false, skipped: true, reason: 'missing stakeholder_journey_pdf.mjs' };
  }

  try {
    const helper = await import(pathToFileURL(pdf_helper).href);
    const { chromium } = await import(pathToFileURL(path.join(root_path, 'node_modules/playwright/index.mjs')).href);
    const browser = await chromium.launch({ headless: true });

    if (typeof helper.export_stakeholder_journey_pdf === 'function') {
      await helper.export_stakeholder_journey_pdf(browser, {
        markdown,
        screenshots,
        output_path: pdf_abs,
        locale: 'da',
        phase: 'prototype',
        delivery_project,
        journey_id,
        journey_title: title_from_markdown(markdown) || journey_title,
        version: '0.1',
        date: new Date().toISOString().slice(0, 10),
      });
    } else {
      const body = helper.markdown_to_html_body(markdown);
      const has_mermaid = has_renderable_mermaid_html(body);
      const mermaid_script = has_mermaid
        ? `<script type="module">
import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';
mermaid.initialize({ startOnLoad: false, securityLevel: 'loose', theme: 'neutral' });
window.__mermaid_ready__ = mermaid;
</script>`
        : '';
      const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Client brief</title>
<style>body{font-family:Helvetica,Arial,sans-serif;margin:40px;line-height:1.5;color:#111}h1{font-size:24px}h2{font-size:18px;margin-top:24px}h3{font-size:16px}ul{padding-left:20px}table{border-collapse:collapse;width:100%;margin:16px 0}th,td{border:1px solid #ccc;padding:8px;text-align:left}.mermaid{margin:24px 0}</style>
${mermaid_script}
</head><body>${body}</body></html>`;
      if (has_mermaid) {
        await helper.export_html_pdf(browser, html, pdf_abs);
      } else {
        const page = await browser.newPage();
        await page.setContent(html, { waitUntil: 'domcontentloaded' });
        await page.pdf({ path: pdf_abs, format: 'A4', printBackground: true });
        await page.close();
      }
    }

    await browser.close();
    write_client_pdf_source_manifest({
      manifest_abs: pdf_source_manifest_abs,
      journey_id,
      client_md_rel,
      client_md_abs: markdown_abs,
      pdf_rel,
      source_refs,
      dry_run,
      screenshot_counts: screenshot_embed_counts(screenshots),
    });
    return { ok: fs.existsSync(pdf_abs), skipped: false };
  } catch (error) {
    return { ok: false, skipped: true, reason: error.message };
  }
}

function read_yaml_file(absolute_path) {
  if (!fs.existsSync(absolute_path)) return null;
  try {
    return YAML.parse(fs.readFileSync(absolute_path, 'utf8'));
  } catch {
    return null;
  }
}

/**
 * @param {string} root_path
 * @param {{ config?: object | null, dry_run?: boolean, journey_id?: string | null, render_pdf?: boolean }} options
 */
export async function sync_journey_review_package(root_path, options = {}) {
  const dry_run = Boolean(options.dry_run);
  const render_pdf = options.render_pdf !== false;
  const layout = detect_layout_from_disk(root_path, options.config ?? null);
  const registry = normalize_registry(read_yaml_file(layout.registry_abs()) || { journeys: {} });
  const progress = read_yaml_file(layout.progress_abs()) || { journeys: {} };
  const report = {
    ok: true,
    dry_run,
    journeys: [],
    errors: [],
  };

  const journey_entries = Object.entries(registry.journeys || {})
    .filter(([journey_id]) => !options.journey_id || options.journey_id === journey_id);

  for (const [journey_id, journey] of journey_entries) {
    const journey_report = {
      journey_id,
      screenshots_copied: 0,
      walkthrough_written: false,
      pdf_written: false,
      media_status_written: false,
      warnings: [],
    };

    const review_screenshots_abs = resolve_repo_path(
      root_path,
      layout.journey_review_screenshots_rel(journey_id, journey?.title),
    );
    const screenshot_source = find_screenshot_source(root_path, layout, journey_id, journey?.title);
    if (screenshot_source && !options.preserve_review_screenshots) {
      journey_report.screenshots_copied = copy_screenshots_to_review(
        screenshot_source,
        review_screenshots_abs,
        dry_run,
      );
    } else {
      journey_report.warnings.push('no prototype screenshots found');
    }

    const walkthrough_target_abs = resolve_repo_path(
      root_path,
      layout.journey_review_walkthrough_rel(journey_id, journey?.title),
    );
    const walkthrough_source = find_walkthrough_source(root_path, layout, journey_id, journey?.title, options.config ?? null);
    const waiver_message = boundary_waiver_message(progress, journey_id);

    if (walkthrough_source && fs.statSync(walkthrough_source).size > 1024) {
      if (walkthrough_source.endsWith('.mp4')) {
        journey_report.walkthrough_written = copy_file(walkthrough_source, walkthrough_target_abs, dry_run);
      } else if (ffmpeg_available()) {
        journey_report.walkthrough_written = dry_run
          || convert_webm_to_mp4(walkthrough_source, walkthrough_target_abs, dry_run);
      } else {
        journey_report.walkthrough_written = copy_file(
          walkthrough_source,
          walkthrough_target_abs.replace(/\.mp4$/, '.webm'),
          dry_run,
        );
        journey_report.warnings.push('ffmpeg unavailable; copied webm instead of mp4');
      }
    } else {
      if (walkthrough_source) {
        journey_report.warnings.push('walkthrough source missing or too small; using media-status instead');
      }
      const media_status_abs = resolve_repo_path(
        root_path,
        layout.journey_review_media_status_rel(journey_id, journey?.title),
      );
      const status_text = waiver_message
        || 'No walkthrough recording is available yet. Run the visual recording pipeline to generate one.';
      journey_report.media_status_written = write_media_status(
        media_status_abs,
        journey_id,
        status_text,
        dry_run,
      );
    }

    if (render_pdf) {
      const client_md_rel = layout.journey_review_client_da_rel(journey_id, journey?.title);
      const pdf_rel = layout.journey_review_pdf_rel(journey_id, journey?.title);
      const client_md_abs = resolve_repo_path(root_path, client_md_rel);
      const pdf_abs = resolve_repo_path(root_path, pdf_rel);
      const machine_dir_rel = layout.journey_machine_dir_rel(journey_id, journey?.title);
      const pdf_source_manifest_rel = path.posix.join(machine_dir_rel, 'internal/client-pdf-source.yaml');
      const pdf_source_manifest_abs = resolve_repo_path(root_path, pdf_source_manifest_rel);
      const source_refs = [
        client_md_rel,
        path.posix.join(machine_dir_rel, 'internal/future-state.md'),
        path.posix.join(machine_dir_rel, 'visual-flow.mmd'),
      ].filter((source_ref) => fs.existsSync(resolve_repo_path(root_path, source_ref)));

      if (fs.existsSync(client_md_abs)) {
        if (has_journey_pdf_waiver(progress, journey_id)) {
          journey_report.warnings.push('pdf skipped: journey_pdf waived for boundary journey');
        } else {
          const pdf_result = await try_render_pdf(root_path, {
            markdown_abs: client_md_abs,
            pdf_abs,
            screenshots_abs: review_screenshots_abs,
            journey_id,
            journey_title: journey?.title || journey_id,
            delivery_project: resolve_delivery_project(root_path, options.config ?? null),
            pdf_source_manifest_abs,
            client_md_rel,
            pdf_rel,
            source_refs,
          }, dry_run);
          journey_report.pdf_written = Boolean(pdf_result.ok);
          if (pdf_result.skipped && pdf_result.reason) {
            journey_report.warnings.push(`pdf skipped: ${pdf_result.reason}`);
          }
        }
      } else {
        journey_report.warnings.push('missing journey-client.da.md');
      }
    }

    if (waiver_message && walkthrough_source) {
      const media_status_abs = resolve_repo_path(
        root_path,
        layout.journey_review_media_status_rel(journey_id, journey?.title),
      );
      write_media_status(media_status_abs, journey_id, `${waiver_message}\n\nA prototype recording is mirrored here for review.`, dry_run);
      journey_report.media_status_written = true;
    }

    report.journeys.push(journey_report);
  }

  return report;
}

export {
  is_stub_client_markdown,
  find_screenshot_source,
  find_walkthrough_source,
};

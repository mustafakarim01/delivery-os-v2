import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import YAML from 'yaml';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';

const SCAN_OUTPUT_REL = 'docs/delivery/machine/app-surfaces-scan.yaml';
const SCAN_OUTPUT_LEGACY_REL = 'docs/delivery/app-surfaces-scan.yaml';

function normalize_posix(relative_path) {
  return String(relative_path || '').replaceAll('\\', '/').replace(/^\.\/+/, '');
}

function hash_records(records) {
  const payload = records
    .map((record) => `${record.type}|${record.source_ref}`)
    .sort()
    .join('\n');
  return crypto.createHash('sha256').update(payload).digest('hex');
}

function scan_laravel_routes(root_path) {
  const routes_path = path.join(root_path, 'routes/web.php');
  if (!fs.existsSync(routes_path)) return [];

  const content = fs.readFileSync(routes_path, 'utf8');
  const records = [];
  const route_pattern = /Route::(get|post|put|patch|delete)\(\s*['"]([^'"]+)['"]/g;
  let match = route_pattern.exec(content);
  while (match) {
    const route_path = match[2];
    if (route_path.startsWith('api/')) {
      match = route_pattern.exec(content);
      continue;
    }
    records.push({
      type: 'route',
      name: `Route ${route_path}`,
      source_ref: `routes/web.php:${route_path}`,
    });
    match = route_pattern.exec(content);
  }
  return records;
}

function scan_laravel_pages(root_path) {
  const pages_dir = path.join(root_path, 'resources/js/pages');
  if (!fs.existsSync(pages_dir)) return [];

  const records = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const abs = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(abs);
        continue;
      }
      if (!entry.name.endsWith('.vue')) continue;
      const rel = normalize_posix(path.relative(root_path, abs));
      records.push({
        type: 'page',
        name: path.basename(entry.name, '.vue'),
        source_ref: rel,
      });
    }
  }
  walk(pages_dir);
  return records;
}

function scan_laravel_controllers(root_path) {
  const controllers_dir = path.join(root_path, 'app/Http/Controllers');
  if (!fs.existsSync(controllers_dir)) return [];

  const records = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const abs = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(abs);
        continue;
      }
      if (!entry.name.endsWith('.php')) continue;
      const rel = normalize_posix(path.relative(root_path, abs));
      records.push({
        type: 'controller_action',
        name: path.basename(entry.name, '.php'),
        source_ref: rel,
      });
    }
  }
  walk(controllers_dir);
  return records;
}

function dedupe_records(records) {
  const seen = new Set();
  const deduped = [];
  for (const record of records) {
    const key = `${record.type}|${record.source_ref}`;
    if (seen.has(key)) continue;
    seen.add(key);
    deduped.push(record);
  }
  return deduped.sort((a, b) => a.source_ref.localeCompare(b.source_ref));
}

export function detect_project_adapter(root_path) {
  if (fs.existsSync(path.join(root_path, 'artisan'))
    && fs.existsSync(path.join(root_path, 'routes/web.php'))) {
    return 'laravel';
  }
  return null;
}

export function scan_app_surfaces(root_path, options = {}) {
  const adapter = options.adapter || detect_project_adapter(root_path);
  if (!adapter) {
    return { ok: false, errors: ['no supported app-surface adapter detected for this repository'] };
  }

  let records = [];
  if (adapter === 'laravel') {
    records = dedupe_records([
      ...scan_laravel_routes(root_path),
      ...scan_laravel_pages(root_path),
      ...scan_laravel_controllers(root_path),
    ]);
  }

  const scan_manifest_hash = hash_records(records);
  const document = {
    version: 1,
    artifact_role: 'app_surface_scan',
    adapter,
    scanned_at: new Date().toISOString(),
    scan_manifest_hash,
    records,
  };

  return { ok: true, document, adapter, records };
}

export function resolve_scan_output_rel(root_path, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config);
  if (layout?.is_split) {
    return normalize_posix(path.posix.join(layout.machine_root, 'app-surfaces-scan.yaml'));
  }
  return SCAN_OUTPUT_LEGACY_REL;
}

export function write_app_surface_scan(root_path, options = {}) {
  const scan_result = scan_app_surfaces(root_path, options);
  if (!scan_result.ok) return scan_result;

  const output_rel = resolve_scan_output_rel(root_path, options);
  const output_abs = resolve_repo_path(root_path, output_rel);
  fs.mkdirSync(path.dirname(output_abs), { recursive: true });
  fs.writeFileSync(output_abs, YAML.stringify(scan_result.document));
  return { ...scan_result, output_rel, output_abs };
}

export function load_app_surface_scan(root_path, options = {}) {
  const output_rel = resolve_scan_output_rel(root_path, options);
  const output_abs = resolve_repo_path(root_path, output_rel);
  if (!fs.existsSync(output_abs)) return null;
  try {
    return YAML.parse(fs.readFileSync(output_abs, 'utf8'));
  } catch {
    return null;
  }
}

function inventory_source_refs(progress) {
  return new Set(
    (progress?.app_surfaces?.records || [])
      .map((record) => `${record.type}|${record.source_ref}`),
  );
}

function scan_source_refs(scan_document) {
  return new Set(
    (scan_document?.records || [])
      .map((record) => `${record.type}|${record.source_ref}`),
  );
}

export function validate_app_surface_scan(progress, root_path, registry = null, options = {}) {
  const errors = [];
  const adapter = options.adapter || detect_project_adapter(root_path);
  if (!adapter) {
    return { valid: true, errors };
  }

  const scan_document = options.scan_document || load_app_surface_scan(root_path, options);
  if (!scan_document) {
    errors.push('missing app-surfaces-scan.yaml; run delivery-os app-surface scan');
    return { valid: false, errors };
  }

  const fresh_scan = scan_app_surfaces(root_path, options);
  if (!fresh_scan.ok) {
    errors.push(...fresh_scan.errors);
    return { valid: false, errors };
  }

  if (scan_document.scan_manifest_hash !== fresh_scan.document.scan_manifest_hash) {
    errors.push('app surface scan drift detected; committed scan hash does not match current codebase');
  }

  const inventory_refs = inventory_source_refs(progress);
  const scanned_refs = scan_source_refs(scan_document);
  const missing_refs = [...scanned_refs].filter((ref) => {
    const [type, source_ref] = ref.split('|');
    if (!['route', 'page'].includes(type)) return false;
    return !inventory_refs.has(ref);
  });

  if (missing_refs.length) {
    errors.push(
      `app surface inventory missing ${missing_refs.length} scanned route/page record(s); reconcile progress.yaml app_surfaces`,
    );
  }

  const journey_surface_counts = new Map();
  for (const record of progress?.app_surfaces?.records || []) {
    if (record.disposition !== 'journey' || !record.journey_id) continue;
    journey_surface_counts.set(
      record.journey_id,
      (journey_surface_counts.get(record.journey_id) || 0) + 1,
    );
  }

  if (journey_surface_counts.size === 1) {
    const [[journey_id, count]] = [...journey_surface_counts.entries()];
    const registry_journey_count = Object.keys(registry?.journeys || {}).length;
    if (count >= 3 && registry_journey_count === 1) {
      errors.push(
        `app surface cardinality heuristic: ${count} surfaces map to lone journey ${journey_id}; expand registry or add PO scope_reduction_waiver`,
      );
    }
  }

  return { valid: errors.length === 0, errors };
}

#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import {
  CRITICAL_JOURNEYS_PATH,
  EXISTING_SYSTEMS_MAP_PATH,
  load_critical_journeys,
  load_existing_systems_map,
} from '../src/lib/governance/discovery_validation.mjs';
import { detect_layout_from_disk } from '../src/lib/governance/delivery_layout.mjs';
import {
  feature_directory_name,
  journey_directory_name,
  parse_trace_numeric_id,
} from '../src/lib/governance/registry.mjs';
import { WORKPLACE_VALIDATION_PATH } from '../src/lib/governance/workplace_validation.mjs';
import { read_yaml, write_yaml } from '../src/lib/schema/loader.mjs';

const TEXT_EXTENSIONS = new Set([
  '.yaml',
  '.yml',
  '.json',
  '.jsonl',
  '.md',
  '.mjs',
  '.js',
  '.ts',
  '.vue',
  '.mmd',
  '.txt',
  '.html',
  '.css',
  '.scss',
]);

function parse_args(argv) {
  const options = {
    repo_root: process.cwd(),
    dry_run: false,
    date: new Date().toISOString().slice(0, 10),
  };

  for (const arg of argv) {
    if (arg === '--dry-run') {
      options.dry_run = true;
      continue;
    }
    if (arg.startsWith('--date=')) {
      options.date = arg.slice('--date='.length);
      continue;
    }
    if (!arg.startsWith('-')) {
      options.repo_root = path.resolve(arg);
    }
  }

  return options;
}

/**
 * @param {string[]} ids
 * @param {string} prefix
 * @returns {Map<string, string>}
 */
export function build_contiguity_remap(ids, prefix) {
  const sorted = [...ids]
    .map((id) => ({ id, numeric: parse_trace_numeric_id(id, prefix) }))
    .filter((entry) => entry.numeric !== null)
    .sort((left, right) => left.numeric - right.numeric);

  const remap = new Map();
  sorted.forEach((entry, index) => {
    const target_numeric = index + 1;
    if (entry.numeric !== target_numeric) {
      remap.set(entry.id, `${prefix}-${String(target_numeric).padStart(3, '0')}`);
    }
  });
  return remap;
}

function remap_value(value, journey_remap, feature_remap, cj_remap) {
  if (typeof value === 'string') {
    return apply_text_remap(value, journey_remap, feature_remap, cj_remap);
  }
  if (Array.isArray(value)) {
    return value.map((item) => remap_value(item, journey_remap, feature_remap, cj_remap));
  }
  if (value && typeof value === 'object') {
    const next = {};
    for (const [key, nested] of Object.entries(value)) {
      next[key] = remap_value(nested, journey_remap, feature_remap, cj_remap);
    }
    return next;
  }
  return value;
}

function apply_text_remap(text, journey_remap, feature_remap, cj_remap) {
  const combined = new Map([
    ...journey_remap.entries(),
    ...feature_remap.entries(),
    ...cj_remap.entries(),
  ]);
  if (!combined.size) return text;

  let result = text;
  for (const [old_id] of combined) {
    result = result.split(old_id).join(`__TRACE_COMPACT_${old_id}__`);
  }
  for (const [old_id, new_id] of combined) {
    result = result.split(`__TRACE_COMPACT_${old_id}__`).join(new_id);
  }
  return result;
}

function remap_keyed_section(section, remap, value_mapper) {
  const temp = {};
  for (const [old_id, value] of Object.entries(section || {})) {
    const temp_key = remap.has(old_id) ? `__TRACE_KEY_${old_id}__` : old_id;
    temp[temp_key] = value_mapper ? value_mapper(value, old_id) : value;
  }

  const final = {};
  for (const [key, value] of Object.entries(temp)) {
    if (key.startsWith('__TRACE_KEY_') && key.endsWith('__')) {
      const old_id = key.slice('__TRACE_KEY_'.length, -2);
      final[remap.get(old_id)] = value;
      continue;
    }
    final[key] = value;
  }
  return final;
}

function remap_registry(registry, journey_remap, feature_remap) {
  const journeys = remap_keyed_section(registry.journeys, journey_remap, (journey) => ({
    ...journey,
    feature_ids: (journey.feature_ids || []).map((feature_id) => feature_remap.get(feature_id) || feature_id),
  }));

  const features = remap_keyed_section(registry.features, feature_remap, (feature) => ({
    ...feature,
    journey_id: journey_remap.get(feature.journey_id) || feature.journey_id,
  }));

  return { ...registry, journeys, features };
}

function remap_critical_journeys(document, journey_remap, cj_remap) {
  const critical_journeys = (document.critical_journeys || []).map((journey) => ({
    ...journey,
    id: cj_remap.get(journey.id) || journey.id,
    maps_to_journey_id: journey_remap.get(journey.maps_to_journey_id) || journey.maps_to_journey_id,
  }));
  return { ...document, critical_journeys };
}

function remap_progress_keys(progress, journey_remap, feature_remap) {
  const next = { ...progress };
  if (progress.journeys && typeof progress.journeys === 'object') {
    next.journeys = remap_keyed_section(progress.journeys, journey_remap);
  }
  if (progress.features && typeof progress.features === 'object') {
    next.features = remap_keyed_section(progress.features, feature_remap);
  }
  return next;
}

function collect_files(root_dir) {
  const files = [];
  if (!fs.existsSync(root_dir)) return files;

  const stack = [root_dir];
  while (stack.length) {
    const current = stack.pop();
    const entries = fs.readdirSync(current, { withFileTypes: true });
    for (const entry of entries) {
      const absolute = path.join(current, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === 'node_modules' || entry.name === '.git') continue;
        stack.push(absolute);
        continue;
      }
      const extension = path.extname(entry.name).toLowerCase();
      if (TEXT_EXTENSIONS.has(extension)) {
        files.push(absolute);
      }
    }
  }
  return files;
}

function trace_id_in_basename(basename) {
  const match = basename.match(/^(Journey|Feature|CJ)-\d{3}/);
  return match ? match[0] : null;
}

function replace_basename_prefix(basename, old_id, new_id) {
  if (basename === old_id) return new_id;
  if (basename.startsWith(`${old_id}-`)) {
    return `${new_id}${basename.slice(old_id.length)}`;
  }
  return null;
}

function collect_trace_paths(root_dir) {
  const paths = [];
  if (!fs.existsSync(root_dir)) return paths;

  const stack = [root_dir];
  while (stack.length) {
    const current = stack.pop();
    const entries = fs.readdirSync(current, { withFileTypes: true });
    for (const entry of entries) {
      const absolute = path.join(current, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === 'node_modules' || entry.name === '.git') continue;
        stack.push(absolute);
      }
      const trace_id = trace_id_in_basename(entry.name);
      if (trace_id) {
        paths.push({ absolute, basename: entry.name, trace_id, is_directory: entry.isDirectory() });
      }
    }
  }
  return paths;
}

function build_id_remap(journey_remap, feature_remap, cj_remap) {
  return new Map([
    ...journey_remap.entries(),
    ...feature_remap.entries(),
    ...cj_remap.entries(),
  ]);
}

function rename_trace_paths(repo_root, scan_roots, id_remap, dry_run) {
  const renames = [];
  for (const scan_root of scan_roots) {
    for (const entry of collect_trace_paths(scan_root)) {
      const new_id = id_remap.get(entry.trace_id);
      if (!new_id) continue;
      const next_basename = replace_basename_prefix(entry.basename, entry.trace_id, new_id);
      if (!next_basename || next_basename === entry.basename) continue;
      renames.push({
        from: entry.absolute,
        to: path.join(path.dirname(entry.absolute), next_basename),
        old_id: entry.trace_id,
        new_id,
        is_directory: entry.is_directory,
      });
    }
  }

  const unique_renames = [];
  const seen_from = new Set();
  for (const rename of renames.sort((left, right) => {
    if (left.is_directory !== right.is_directory) {
      return left.is_directory ? 1 : -1;
    }
    if (left.is_directory && right.is_directory) {
      return right.from.split(path.sep).length - left.from.split(path.sep).length;
    }
    return right.old_id.localeCompare(left.old_id);
  })) {
    if (seen_from.has(rename.from)) continue;
    if (!fs.existsSync(rename.from)) continue;
    seen_from.add(rename.from);
    unique_renames.push(rename);
  }

  const staging_root = path.join(repo_root, '.__trace_compact_staging__');
  const staged_renames = unique_renames.map((rename, index) => ({
    from: rename.from,
    staging: path.join(staging_root, String(index)),
    to: rename.to,
    is_directory: rename.is_directory,
  }));

  for (const rename of staged_renames) {
    if (dry_run) {
      console.log(`[dry-run] rename ${path.relative(repo_root, rename.from)} -> ${path.relative(repo_root, rename.to)}`);
      continue;
    }
    if (!fs.existsSync(rename.from)) continue;
    fs.mkdirSync(staging_root, { recursive: true });
    fs.renameSync(rename.from, rename.staging);
    if (rename.is_directory) {
      fs.mkdirSync(path.dirname(rename.to), { recursive: true });
    }
    fs.renameSync(rename.staging, rename.to);
  }

  if (!dry_run && fs.existsSync(staging_root)) {
    fs.rmSync(staging_root, { recursive: true, force: true });
  }

  return unique_renames.map(({ from, to, old_id, new_id }) => ({
    from: path.relative(repo_root, from),
    to: path.relative(repo_root, to),
    old_id,
    new_id,
  }));
}

function write_audit_manifest(repo_root, layout, date, journey_remap, feature_remap, cj_remap, directory_renames, dry_run) {
  const manifest = {
    version: 1,
    artifact_role: 'trace_id_compaction',
    compacted_at: new Date().toISOString(),
    compaction_date: date,
    remaps: {
      journeys: Object.fromEntries(journey_remap),
      features: Object.fromEntries(feature_remap),
      critical_journeys: Object.fromEntries(cj_remap),
    },
    directory_renames,
  };

  const manifest_rel = path.posix.join(layout.evidence_root_rel, `trace-id-compaction-${date}.yaml`);
  const manifest_abs = path.join(repo_root, manifest_rel);
  if (dry_run) {
    console.log(`[dry-run] write ${manifest_rel}`);
    return manifest_rel;
  }
  fs.mkdirSync(path.dirname(manifest_abs), { recursive: true });
  write_yaml(manifest_abs, manifest);
  return manifest_rel;
}

function main() {
  const options = parse_args(process.argv.slice(2));
  const repo_root = options.repo_root;
  const layout = detect_layout_from_disk(repo_root);
  const registry_path = layout.registry_abs();
  const progress_path = layout.progress_abs();

  const registry = read_yaml(registry_path);
  const critical_journeys = load_critical_journeys(repo_root);
  const existing_systems_map = load_existing_systems_map(repo_root);
  const workplace_validation_path = path.join(repo_root, WORKPLACE_VALIDATION_PATH);
  const workplace_validation = fs.existsSync(workplace_validation_path)
    ? read_yaml(workplace_validation_path)
    : null;

  const journey_remap = build_contiguity_remap(Object.keys(registry.journeys || {}), 'Journey');
  const feature_remap = build_contiguity_remap(Object.keys(registry.features || {}), 'Feature');
  const cj_remap = build_contiguity_remap(
    (critical_journeys?.critical_journeys || []).map((journey) => journey.id),
    'CJ',
  );

  const total_remaps = journey_remap.size + feature_remap.size + cj_remap.size;
  if (total_remaps === 0) {
    console.log('trace IDs already contiguous; nothing to compact');
    return;
  }

  console.log(`journey remaps: ${journey_remap.size}, feature remaps: ${feature_remap.size}, CJ remaps: ${cj_remap.size}`);

  const remapped_registry = remap_registry(registry, journey_remap, feature_remap);
  const remapped_critical_journeys = remap_critical_journeys(critical_journeys, journey_remap, cj_remap);
  const remapped_systems_map = existing_systems_map
    ? remap_value(existing_systems_map, journey_remap, feature_remap, cj_remap)
    : null;
  const remapped_workplace = workplace_validation
    ? remap_value(workplace_validation, journey_remap, feature_remap, cj_remap)
    : null;

  let progress = read_yaml(progress_path);
  progress = remap_progress_keys(progress, journey_remap, feature_remap);
  progress = remap_value(progress, journey_remap, feature_remap, cj_remap);

  const scan_roots = [
    path.join(repo_root, 'docs/delivery'),
    path.join(repo_root, 'scripts/delivery'),
  ];

  const structured_paths = new Set([
    registry_path,
    progress_path,
    path.join(repo_root, CRITICAL_JOURNEYS_PATH),
    path.join(repo_root, EXISTING_SYSTEMS_MAP_PATH),
    workplace_validation_path,
  ]);

  const text_files = collect_files(path.join(repo_root, 'docs/delivery'))
    .concat(collect_files(path.join(repo_root, 'scripts/delivery')))
    .filter((file_path) => !structured_paths.has(file_path));

  if (options.dry_run) {
    console.log('[dry-run] would update registry, progress, discovery artifacts, and bulk text files');
    for (const [old_id, new_id] of journey_remap) console.log(`  Journey ${old_id} -> ${new_id}`);
    for (const [old_id, new_id] of feature_remap) console.log(`  Feature ${old_id} -> ${new_id}`);
    for (const [old_id, new_id] of cj_remap) console.log(`  CJ ${old_id} -> ${new_id}`);
  } else {
    write_yaml(registry_path, remapped_registry);
    write_yaml(path.join(repo_root, CRITICAL_JOURNEYS_PATH), remapped_critical_journeys);
    if (remapped_systems_map) {
      write_yaml(path.join(repo_root, EXISTING_SYSTEMS_MAP_PATH), remapped_systems_map);
    }
    if (remapped_workplace) {
      write_yaml(workplace_validation_path, remapped_workplace);
    }
    write_yaml(progress_path, progress);

    for (const file_path of text_files) {
      const original = fs.readFileSync(file_path, 'utf8');
      const updated = apply_text_remap(original, journey_remap, feature_remap, cj_remap);
      if (updated !== original) {
        fs.writeFileSync(file_path, updated);
      }
    }
  }

  const directory_renames = rename_trace_paths(
    repo_root,
    scan_roots,
    build_id_remap(journey_remap, feature_remap, cj_remap),
    options.dry_run,
  );

  const manifest_rel = write_audit_manifest(
    repo_root,
    layout,
    options.date,
    journey_remap,
    feature_remap,
    cj_remap,
    directory_renames,
    options.dry_run,
  );

  console.log(options.dry_run ? 'dry-run complete' : `compaction complete; audit manifest: ${manifest_rel}`);
}

if (import.meta.url === new URL(process.argv[1], 'file:').href) {
  main();
}

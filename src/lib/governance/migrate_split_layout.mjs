import fs from 'node:fs';
import path from 'node:path';
import { read_yaml, write_yaml } from '../schema/loader.mjs';
import { mkdirp } from '../utils/fs.mjs';
import { resolve_delivery_layout, LAYOUT_MODES } from './delivery_layout.mjs';

const OWNER_ROOT_FILES = [
  'current-state-discovery.md',
  'gap-analysis.md',
  'prototype-plan.md',
  'external-prototype-approval.md',
  'implementation-plan.md',
];

const MACHINE_ROOT_FILES = [
  'progress.yaml',
  'registry.yaml',
  'legacy-source-map.yaml',
  'prototype-plan.yaml',
];

const MACHINE_DIRS = [
  'evidence',
  'future-state',
  'implementation',
  'research',
  'reviews',
  'audit',
  'approvals',
  'education',
  'issues',
  'decisions',
];

const REMOVE_FILES = [
  'REVIEW-INDEX.md',
  'folder-map.md',
  'README.md',
  'process-map.md',
];

const TEXT_EXTENSIONS = new Set(['.md', '.yaml', '.yml', '.json', '.mjs', '.js', '.ts', '.php', '.mdc', '.sh', '.txt']);

function list_files_recursive(dir_path) {
  if (!fs.existsSync(dir_path)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir_path, { withFileTypes: true })) {
    const absolute = path.join(dir_path, entry.name);
    if (entry.isDirectory()) {
      results.push(...list_files_recursive(absolute));
    } else {
      results.push(absolute);
    }
  }
  return results;
}

function ensure_parent(target_path, dry_run) {
  if (dry_run) return;
  mkdirp(path.dirname(target_path));
}

function move_path(source_path, target_path, moves, dry_run) {
  if (!fs.existsSync(source_path)) return;
  if (fs.existsSync(target_path)) return;
  ensure_parent(target_path, dry_run);
  moves.push({ from: source_path, to: target_path });
  if (!dry_run) fs.renameSync(source_path, target_path);
}

function remove_path(target_path, removed, dry_run) {
  if (!fs.existsSync(target_path)) return;
  removed.push(target_path);
  if (!dry_run) fs.rmSync(target_path, { recursive: true, force: true });
}

function rewrite_text_paths(content, layout) {
  const lines = content.split('\n');
  const rewritten = lines.map((line) => {
    const matches = line.match(/docs\/delivery\/[A-Za-z0-9_./-]+/g);
    if (!matches) return line;
    let next = line;
    for (const match of matches) {
      const updated = layout.rewrite_legacy_path(match);
      if (updated !== match) next = next.split(match).join(updated);
    }
    return next;
  });
  return rewritten.join('\n');
}

function rewrite_file_paths(file_path, layout, dry_run, report) {
  const extension = path.extname(file_path).toLowerCase();
  if (!TEXT_EXTENSIONS.has(extension)) return;
  const original = fs.readFileSync(file_path, 'utf8');
  const rewritten = rewrite_text_paths(original, layout);
  if (rewritten === original) return;
  report.rewritten_files.push(file_path);
  if (!dry_run) fs.writeFileSync(file_path, rewritten, 'utf8');
}

/**
 * @param {string} root_path
 * @param {{ dry_run?: boolean }} options
 */
export function migrate_split_layout(root_path, options = {}) {
  const dry_run = Boolean(options.dry_run);
  const delivery_dir = path.join(root_path, 'docs/delivery');
  const config_path = path.join(root_path, 'delivery.config.yaml');
  const config = fs.existsSync(config_path) ? read_yaml(config_path) : {};
  const layout = resolve_delivery_layout(root_path, {
    layout: { mode: LAYOUT_MODES.SPLIT },
  });

  const report = {
    ok: true,
    dry_run,
    moves: [],
    removed: [],
    rewritten_files: [],
    errors: [],
  };

  if (!fs.existsSync(delivery_dir)) {
    report.ok = false;
    report.errors.push('missing docs/delivery/');
    return report;
  }

  if (!dry_run) {
    mkdirp(layout.review_root_abs);
    mkdirp(layout.machine_root_abs);
    mkdirp(path.join(layout.machine_root_abs, 'policy'));
    mkdirp(path.join(layout.review_root_abs, 'journeys'));
    mkdirp(path.join(layout.review_root_abs, 'features'));
    mkdirp(path.join(layout.machine_root_abs, 'journeys'));
    mkdirp(path.join(layout.machine_root_abs, 'features'));
  }

  for (const file_name of OWNER_ROOT_FILES) {
    move_path(
      path.join(delivery_dir, file_name),
      path.join(layout.review_root_abs, file_name),
      report.moves,
      dry_run,
    );
  }

  for (const file_name of MACHINE_ROOT_FILES) {
    move_path(
      path.join(delivery_dir, file_name),
      path.join(layout.machine_root_abs, file_name),
      report.moves,
      dry_run,
    );
  }

  move_path(
    path.join(delivery_dir, 'documentation-first-policy.md'),
    path.join(layout.machine_root_abs, 'policy/documentation-first-policy.md'),
    report.moves,
    dry_run,
  );

  move_path(
    path.join(delivery_dir, 'handoff'),
    path.join(layout.review_root_abs, 'handoff'),
    report.moves,
    dry_run,
  );

  for (const dir_name of MACHINE_DIRS) {
    move_path(
      path.join(delivery_dir, dir_name),
      path.join(layout.machine_root_abs, dir_name),
      report.moves,
      dry_run,
    );
  }

  const journeys_root = path.join(delivery_dir, 'journeys');
  if (fs.existsSync(journeys_root)) {
    for (const entry of fs.readdirSync(journeys_root, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const journey_dir = path.join(journeys_root, entry.name);
      const review_source = path.join(journey_dir, 'review');
      const internal_source = path.join(journey_dir, 'internal');
      const review_target = path.join(layout.review_root_abs, 'journeys', entry.name);
      const machine_target = path.join(layout.machine_root_abs, 'journeys', entry.name);

      if (fs.existsSync(review_source)) {
        if (!dry_run) mkdirp(review_target);
        for (const file_name of fs.readdirSync(review_source)) {
          move_path(
            path.join(review_source, file_name),
            path.join(review_target, file_name),
            report.moves,
            dry_run,
          );
        }
      }

      if (fs.existsSync(internal_source)) {
        if (!dry_run) mkdirp(machine_target);
        for (const file_name of fs.readdirSync(internal_source)) {
          move_path(
            path.join(internal_source, file_name),
            path.join(machine_target, file_name),
            report.moves,
            dry_run,
          );
        }
      }

      const boundary_source = path.join(journey_dir, 'boundary-journey-exception.yaml');
      if (fs.existsSync(boundary_source)) {
        if (!dry_run) mkdirp(machine_target);
        move_path(
          boundary_source,
          path.join(machine_target, 'boundary-journey-exception.yaml'),
          report.moves,
          dry_run,
        );
      }
    }
  }

  const features_root = path.join(delivery_dir, 'features');
  if (fs.existsSync(features_root)) {
    for (const entry of fs.readdirSync(features_root, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const feature_dir = path.join(features_root, entry.name);
      const review_source = path.join(feature_dir, 'review');
      const internal_source = path.join(feature_dir, 'internal');
      const review_target = path.join(layout.review_root_abs, 'features', entry.name);
      const machine_target = path.join(layout.machine_root_abs, 'features', entry.name);

      if (fs.existsSync(review_source)) {
        if (!dry_run) mkdirp(review_target);
        for (const file_name of fs.readdirSync(review_source)) {
          move_path(
            path.join(review_source, file_name),
            path.join(review_target, file_name),
            report.moves,
            dry_run,
          );
        }
      }

      if (fs.existsSync(internal_source)) {
        if (!dry_run) mkdirp(machine_target);
        for (const file_name of fs.readdirSync(internal_source)) {
          move_path(
            path.join(internal_source, file_name),
            path.join(machine_target, file_name),
            report.moves,
            dry_run,
          );
        }
      }
    }
  }

  for (const file_name of REMOVE_FILES) {
    remove_path(path.join(delivery_dir, file_name), report.removed, dry_run);
  }

  if (!dry_run) {
    for (const dir_name of ['journeys', 'features', ...MACHINE_DIRS, 'handoff', 'approvals']) {
      const legacy_dir = path.join(delivery_dir, dir_name);
      if (fs.existsSync(legacy_dir)) {
        fs.rmSync(legacy_dir, { recursive: true, force: true });
        report.removed.push(legacy_dir);
      }
    }
  }

  const rewrite_roots = [
    delivery_dir,
    layout.review_root_abs,
    layout.machine_root_abs,
    path.join(root_path, 'scripts'),
    path.join(root_path, '.cursor'),
    path.join(root_path, 'app'),
    path.join(root_path, 'tests'),
  ];

  for (const rewrite_root of rewrite_roots) {
    for (const file_path of list_files_recursive(rewrite_root)) {
      rewrite_file_paths(file_path, layout, dry_run, report);
    }
  }

  if (fs.existsSync(config_path)) {
    rewrite_file_paths(config_path, layout, dry_run, report);
  }

  if (fs.existsSync(config_path)) {
    const next_config = {
      ...config,
      layout: {
        mode: LAYOUT_MODES.SPLIT,
        review_root: layout.review_root,
        machine_root: layout.machine_root,
      },
    };
    if (next_config.adapters?.browser_evidence) {
      next_config.adapters.browser_evidence.capture_root = layout.evidence_root_rel;
    }
    if (next_config.adapters?.approval_files) {
      next_config.adapters.approval_files.root_path = path.posix.join(layout.machine_root, 'approvals');
    }
    if (!dry_run) write_yaml(config_path, next_config);
  }

  return report;
}

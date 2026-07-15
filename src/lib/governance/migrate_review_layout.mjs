import fs from 'node:fs';
import path from 'node:path';

const JOURNEY_INTERNAL_FILES = [
  'journey-spec.md',
  'visual-flow.mmd',
  'client-pdf-source.yaml',
  'client-pdf-manifest.md',
  'walkthrough-source.yaml',
  'walkthrough-script.md',
  'walkthrough-transcript.md',
];

const JOURNEY_REVIEW_FILES = [
  'journey-client.da.md',
  'journey-client.en.md',
  'client-brief.pdf',
  'walkthrough.mp4',
  'media-status.md',
  'official-doc-refs.md',
];

const FEATURE_INTERNAL_FILES = [
  'feature-spec.md',
  'official-doc-refs.yaml',
];

const FEATURE_REVIEW_FILES = [
  'feature-summary.md',
];

function ensure_dir(dir_path) {
  fs.mkdirSync(dir_path, { recursive: true });
}

function move_if_exists(source_path, target_path, moves) {
  if (!fs.existsSync(source_path)) return;
  if (fs.existsSync(target_path)) return;
  ensure_dir(path.dirname(target_path));
  fs.renameSync(source_path, target_path);
  moves.push({ from: source_path, to: target_path });
}

function list_journey_directories(journeys_root) {
  if (!fs.existsSync(journeys_root)) return [];
  return fs.readdirSync(journeys_root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^Journey-[0-9]{3,}/.test(entry.name))
    .map((entry) => path.join(journeys_root, entry.name));
}

function list_feature_directories(features_root) {
  if (!fs.existsSync(features_root)) return [];
  return fs.readdirSync(features_root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^Feature-[0-9]{3,}/.test(entry.name))
    .map((entry) => path.join(features_root, entry.name));
}

export function migrate_review_layout(root_path, options = {}) {
  const dry_run = Boolean(options.dry_run);
  const moves = [];
  const warnings = [];
  const delivery_dir = path.join(root_path, 'docs', 'delivery');
  const journeys_root = path.join(delivery_dir, 'journeys');
  const features_root = path.join(delivery_dir, 'features');

  for (const journey_dir of list_journey_directories(journeys_root)) {
    const review_dir = path.join(journey_dir, 'review');
    const internal_dir = path.join(journey_dir, 'internal');
    if (!dry_run) {
      ensure_dir(review_dir);
      ensure_dir(internal_dir);
    }

    for (const file_name of JOURNEY_INTERNAL_FILES) {
      const source_path = path.join(journey_dir, file_name);
      const target_path = path.join(internal_dir, file_name);
      if (dry_run && fs.existsSync(source_path) && !fs.existsSync(target_path)) {
        moves.push({ from: source_path, to: target_path });
      } else if (!dry_run) {
        move_if_exists(source_path, target_path, moves);
      }
    }

    for (const file_name of JOURNEY_REVIEW_FILES) {
      const source_path = path.join(journey_dir, file_name);
      const target_path = path.join(review_dir, file_name);
      if (dry_run && fs.existsSync(source_path) && !fs.existsSync(target_path)) {
        moves.push({ from: source_path, to: target_path });
      } else if (!dry_run) {
        move_if_exists(source_path, target_path, moves);
      }
    }

    if (!dry_run) {
      const flat_spec = path.join(journey_dir, 'journey-spec.md');
      const internal_spec = path.join(internal_dir, 'journey-spec.md');
      if (fs.existsSync(flat_spec) && !fs.existsSync(internal_spec)) {
        move_if_exists(flat_spec, internal_spec, moves);
      }
    }
  }

  for (const feature_dir of list_feature_directories(features_root)) {
    const review_dir = path.join(feature_dir, 'review');
    const internal_dir = path.join(feature_dir, 'internal');
    if (!dry_run) {
      ensure_dir(review_dir);
      ensure_dir(internal_dir);
    }

    for (const file_name of FEATURE_INTERNAL_FILES) {
      const source_path = path.join(feature_dir, file_name);
      const target_path = path.join(internal_dir, file_name);
      if (dry_run && fs.existsSync(source_path) && !fs.existsSync(target_path)) {
        moves.push({ from: source_path, to: target_path });
      } else if (!dry_run) {
        move_if_exists(source_path, target_path, moves);
      }
    }

    for (const file_name of FEATURE_REVIEW_FILES) {
      const source_path = path.join(feature_dir, file_name);
      const target_path = path.join(review_dir, file_name);
      if (dry_run && fs.existsSync(source_path) && !fs.existsSync(target_path)) {
        moves.push({ from: source_path, to: target_path });
      } else if (!dry_run) {
        move_if_exists(source_path, target_path, moves);
      }
    }
  }

  const policy_path = path.join(delivery_dir, 'documentation-first-policy.md');
  const review_index_path = path.join(delivery_dir, 'REVIEW-INDEX.md');
  if (!fs.existsSync(policy_path)) {
    warnings.push(`missing ${path.relative(root_path, policy_path)} — copy from toolkit templates`);
  }
  if (!fs.existsSync(review_index_path)) {
    warnings.push(`missing ${path.relative(root_path, review_index_path)} — copy from toolkit templates`);
  }

  return {
    ok: true,
    dry_run,
    moves,
    warnings,
    moved_count: moves.length,
  };
}

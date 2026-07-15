import fs from 'node:fs';
import path from 'node:path';
import { read_yaml } from '../schema/loader.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';
import { is_stub_client_markdown } from './journey_review_package.mjs';
import {
  build_journey_client_da,
  build_journey_client_en,
} from './journey_client_markdown_builder.mjs';
import { load_role_registry } from './visual_identity.mjs';

function load_da_locales(root_path) {
  const candidates = [
    path.join(root_path, 'scripts/delivery/da-locales.json'),
    path.join(root_path, 'scripts/delivery-legacy/da-locales.json'),
    path.join(root_path, 'scripts/delivery-archive/delivery/da-locales.json'),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return JSON.parse(fs.readFileSync(candidate, 'utf8'));
    }
  }
  return {};
}

function list_machine_journey_dirs(root_path, layout) {
  const machine_parent = resolve_repo_path(root_path, layout.journeys_machine_parent_rel);
  if (!fs.existsSync(machine_parent)) return [];
  return fs.readdirSync(machine_parent, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^Journey-[0-9]{3,}/.test(entry.name))
    .map((entry) => path.join(machine_parent, entry.name));
}

/**
 * @param {string} root_path
 * @param {{ config?: object | null, dry_run?: boolean, overwrite_existing?: boolean }} options
 */
export function generate_journey_client_locales(root_path, options = {}) {
  const dry_run = Boolean(options.dry_run);
  const overwrite_existing = options.overwrite_existing === true;
  const layout = detect_layout_from_disk(root_path, options.config ?? null);
  const da_locales = load_da_locales(root_path);
  const role_registry_result = load_role_registry(root_path, { layout, config: options.config ?? null });
  const report = { ok: true, dry_run, written: 0, skipped: 0, journeys: [], errors: [] };

  for (const machine_dir of list_machine_journey_dirs(root_path, layout)) {
    const journey_yaml_path = path.join(machine_dir, 'journey.yaml');
    if (!fs.existsSync(journey_yaml_path)) continue;

    const journey = read_yaml(journey_yaml_path);
    const journey_id = String(journey.id || '');
    const slug = path.basename(machine_dir);
    const review_dir = resolve_repo_path(root_path, layout.journey_review_dir_rel(journey_id, journey.title));
    const en_path = path.join(review_dir, 'journey-client.en.md');
    const da_path = path.join(review_dir, 'journey-client.da.md');

    const existing_da = fs.existsSync(da_path) ? fs.readFileSync(da_path, 'utf8') : '';
    const existing_en = fs.existsSync(en_path) ? fs.readFileSync(en_path, 'utf8') : '';
    const preserve_da = !overwrite_existing && existing_da && !is_stub_client_markdown(existing_da);
    const preserve_en = !overwrite_existing && existing_en && !is_stub_client_markdown(existing_en);

    const journey_report = { journey_id, en_path, da_path, preserved_da: preserve_da, preserved_en: preserve_en };
    const markdown_options = {
      role_registry_doc: role_registry_result.document,
    };

    if (!dry_run) {
      fs.mkdirSync(review_dir, { recursive: true });
      if (!preserve_en) {
        fs.writeFileSync(en_path, build_journey_client_en(journey, da_locales, markdown_options), 'utf8');
        report.written += 1;
      } else {
        report.skipped += 1;
      }
      if (!preserve_da) {
        fs.writeFileSync(da_path, build_journey_client_da(journey, da_locales, markdown_options), 'utf8');
        report.written += 1;
      } else {
        report.skipped += 1;
      }
    }

    report.journeys.push(journey_report);
  }

  return report;
}

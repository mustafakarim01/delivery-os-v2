#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { read_yaml } from '../src/lib/schema/loader.mjs';
import { journey_directory_name } from '../src/lib/governance/registry.mjs';
import { detect_layout_from_disk } from '../src/lib/governance/delivery_layout.mjs';

const repo_root = path.resolve(process.argv[2] || process.cwd());
const layout = detect_layout_from_disk(repo_root);
const registry = read_yaml(layout.registry_abs());
const progress_path = layout.progress_abs();
let text = fs.readFileSync(progress_path, 'utf8');

for (const [journey_id, journey] of Object.entries(registry.journeys || {})) {
  const slug = journey_directory_name(journey_id, journey.title);
  if (slug === journey_id) continue;
  const replacements = [
    [`docs/delivery/machine/journeys/${journey_id}/`, `docs/delivery/machine/journeys/${slug}/`],
    [`docs/delivery/review/journeys/${journey_id}/`, `docs/delivery/review/journeys/${slug}/`],
    [`docs/delivery/journeys/${journey_id}/`, `docs/delivery/machine/journeys/${slug}/`],
    [`docs/delivery/evidence/${journey_id}/`, `docs/delivery/machine/evidence/${slug}/`],
  ];
  for (const [from, to] of replacements) {
    text = text.split(from).join(to);
  }
}

fs.writeFileSync(progress_path, text);
console.log(`rewrote journey slug paths in ${progress_path}`);

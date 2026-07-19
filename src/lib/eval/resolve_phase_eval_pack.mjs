import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { read_yaml } from '../schema/loader.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const phase_packs_root = path.join(
  package_root,
  'packages/delivery-os-plugin/skills/delivery-router/evals/phase-packs',
);

export const phase_specialist_skills = {
  '01_discovery_current_state': ['delivery-discovery'],
  '03_future_state_journeys_features': ['delivery-future-state'],
  '04_workplace_journey_validation': ['delivery-workplace-validation'],
  '07_prototype_visual_ux_review': [
    'delivery-approval',
    'delivery-ui-ux-review',
    'delivery-journey-artifacts',
    'delivery-implementation',
  ],
};

export function resolve_current_phase(project_root) {
  const progress_path = path.join(project_root, 'docs', 'delivery', 'progress.yaml');
  if (!fs.existsSync(progress_path)) return null;
  const progress = read_yaml(progress_path);
  return progress?.project?.current_phase || null;
}

export function load_phase_eval_pack(phase_id) {
  const pack_path = path.join(phase_packs_root, `${phase_id}.json`);
  if (fs.existsSync(pack_path)) {
    return JSON.parse(fs.readFileSync(pack_path, 'utf8'));
  }
  if (!fs.existsSync(phase_packs_root)) return null;
  for (const file_name of fs.readdirSync(phase_packs_root).filter((name) => name.endsWith('.json'))) {
    const candidate = JSON.parse(
      fs.readFileSync(path.join(phase_packs_root, file_name), 'utf8'),
    );
    if (candidate.phase_id === phase_id) return candidate;
  }
  return null;
}

export function resolve_phase_eval_config(project_root) {
  const phase_id = process.env.EVAL_PHASE_PACK || resolve_current_phase(project_root);
  const pack = phase_id ? load_phase_eval_pack(phase_id) : null;

  if (!pack) {
    throw new Error(`no eval pack found for phase ${phase_id || '(unknown)'}`);
  }

  const resolved_phase_id = pack.phase_id || phase_id;
  const specialist_skills = process.env.EVAL_SPECIALIST_SKILLS
    ? process.env.EVAL_SPECIALIST_SKILLS.split(',').map((item) => item.trim()).filter(Boolean)
    : (pack.specialist_skills || phase_specialist_skills[resolved_phase_id] || []);

  return {
    phase_id: resolved_phase_id,
    evals: pack.evals || [],
    specialist_skills,
    pack_path: path.join(phase_packs_root, `${resolved_phase_id}.json`),
  };
}

export function list_phase_pack_ids() {
  if (!fs.existsSync(phase_packs_root)) return [];
  return fs.readdirSync(phase_packs_root)
    .filter((name) => name.endsWith('.json'))
    .map((name) => name.replace(/\.json$/, ''))
    .sort();
}

import fs from 'node:fs';
import path from 'node:path';
import { read_yaml } from '../schema/loader.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';
import { load_role_registry } from './visual_identity.mjs';

const DA_LOCALES_CANDIDATES = [
  'scripts/delivery/da-locales.json',
  'scripts/delivery-legacy/da-locales.json',
  'scripts/delivery-archive/delivery/da-locales.json',
];

function load_da_locales_path(root_path) {
  for (const candidate of DA_LOCALES_CANDIDATES) {
    const absolute = path.join(root_path, candidate);
    if (fs.existsSync(absolute)) return absolute;
  }
  return path.join(root_path, DA_LOCALES_CANDIDATES[0]);
}

function list_machine_journey_dirs(root_path, layout) {
  const machine_parent = resolve_repo_path(root_path, layout.journeys_machine_parent_rel);
  if (!fs.existsSync(machine_parent)) return [];
  return fs.readdirSync(machine_parent, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^Journey-[0-9]{3,}/.test(entry.name))
    .map((entry) => path.join(machine_parent, entry.name));
}

function role_label_from_registry(role_registry_doc, role_id) {
  if (!role_id || !role_registry_doc?.roles) return null;
  const role = role_registry_doc.roles.find((entry) => entry.role_id === role_id);
  return role?.label_da || role?.label_en || null;
}

function normalize_legacy_keys(da_locales) {
  const normalized = { ...da_locales };
  for (const [key, value] of Object.entries(da_locales)) {
    const match = key.match(/^JRN-(\d{3})$/);
    if (!match) continue;
    const journey_id = `Journey-${match[1]}`;
    if (!normalized[journey_id]) {
      normalized[journey_id] = value;
    }
  }
  return normalized;
}

function infer_actor_label_da(actor, index, journey_id) {
  if (actor?.label) return actor.label;
  const role_text = String(actor?.role || '').toLowerCase();
  if (/gæst|invitation/.test(role_text)) return 'Inviteret gæst';
  if (/super-admin|landlord/.test(role_text)) return 'Super-admin';
  if (/admin/.test(role_text)) return 'Administrator';
  if (/ejer/.test(role_text)) return 'Ejer';
  if (/tekniker|felt/.test(role_text)) return 'Tekniker';
  if (/kontor|personale|staff/.test(role_text)) return 'Kontor';
  if (/kunde|customer/.test(role_text)) return 'Kunde';
  if (/medlem|member/.test(role_text)) return 'Medlem';
  if (/system/.test(role_text)) return 'System';
  if (/bruger|user/.test(role_text)) return 'Bruger';
  return index === 0 ? 'Primær aktør' : `Aktør ${index + 1}`;
}

function infer_title_da(journey) {
  const title = String(journey.title || '').trim();
  const title_map = {
    'Invite-only registration': 'Kun-invitation registrering',
    'Team workspace and switching': 'Team-arbejdsområde og skift',
    'Team invitations and roles': 'Teaminvitationer og roller',
    'AI provider setup': 'AI-udbyderopsætning',
    'Timely connection': 'Timely-forbindelse',
    'Lead inquiry to visit completion': 'Forespørgsel til afsluttet besøg',
    'Awaiting parts and return visit': 'Afventer dele og genbesøg',
    'Post-close billing and invoice approval': 'Afslutning, fakturering og godkendelse',
    'Formal offer via Kalkia': 'Formelt tilbud via Kalkia',
    'Informal manual offer by email': 'Uformelt manuelt tilbud via e-mail',
    'Multi-visit phased execution': 'Faseopdelt udførelse over flere besøg',
    'Warranty and garanti rework': 'Garanti og garantiarbejde',
    'Production catering order': 'Produktionsordre for catering',
    'Tenant Onboarding': 'Tenant-onboarding',
    'Workspace Enrollment Fields': 'Tilmeldingsfelter i arbejdsområde',
    'Workspace Payment Settings': 'Betalingsindstillinger i arbejdsområde',
    'Member Approval': 'Godkendelse af medlemmer',
    'Member Enrollment': 'Medlemstilmelding',
    'Member Profile Completion': 'Udfyldelse af medlemsprofil',
    'Member Payment Stripe': 'Medlemsbetaling via Stripe',
    'Member Payment Manual': 'Manuel medlemsbetaling',
    'Member Portal Dashboard': 'Medlemsportal dashboard',
    'Tenant Module Directory': 'Tenant-modulkatalog',
  };
  return title_map[title] || title;
}

/**
 * @param {string} root_path
 * @param {{ config?: object | null, dry_run?: boolean, overwrite_existing?: boolean }} options
 */
export function enrich_da_locales(root_path, options = {}) {
  const dry_run = Boolean(options.dry_run);
  const overwrite_existing = options.overwrite_existing === true;
  const layout = detect_layout_from_disk(root_path, options.config ?? null);
  const da_locales_path = load_da_locales_path(root_path);
  const da_locales = normalize_legacy_keys(
    fs.existsSync(da_locales_path)
      ? JSON.parse(fs.readFileSync(da_locales_path, 'utf8'))
      : {},
  );
  const role_registry_result = load_role_registry(root_path, { layout, config: options.config ?? null });
  const report = { ok: true, dry_run, updated: 0, journeys: [], path: da_locales_path };

  for (const machine_dir of list_machine_journey_dirs(root_path, layout)) {
    const journey_yaml_path = path.join(machine_dir, 'journey.yaml');
    if (!fs.existsSync(journey_yaml_path)) continue;

    const journey = read_yaml(journey_yaml_path);
    const journey_id = String(journey.id || '');
    const existing = da_locales[journey_id] || {};
    const next = { ...existing };

    if (!next.title_da || overwrite_existing) {
      next.title_da = infer_title_da(journey);
    }

    const journey_actors = Array.isArray(journey.actors) ? journey.actors : [];
    const copy_actors = Array.isArray(existing.actors) ? existing.actors : [];
    const actor_count = Math.max(journey_actors.length, copy_actors.length, 1);
    const actors = [];

    for (let index = 0; index < actor_count; index += 1) {
      const journey_actor = journey_actors[index] || {};
      const copy_actor = copy_actors[index] || {};
      const registry_label = role_label_from_registry(
        role_registry_result.document,
        journey_actor.role_id,
      );
      const label = (overwrite_existing ? null : copy_actor.label)
        || registry_label
        || infer_actor_label_da(copy_actor, index, journey_id)
        || infer_actor_label_da(journey_actor, index, journey_id);
      actors.push({
        label,
        role: String(copy_actor.role || default_actor_role_da(journey_actor, index)),
      });
    }

    next.actors = actors;
    da_locales[journey_id] = next;
    report.updated += 1;
    report.journeys.push({ journey_id, title_da: next.title_da, actors: actors.map((a) => a.label) });
  }

  if (!dry_run) {
    fs.mkdirSync(path.dirname(da_locales_path), { recursive: true });
    fs.writeFileSync(da_locales_path, `${JSON.stringify(da_locales, null, 2)}\n`, 'utf8');
  }

  return report;
}

function default_actor_role_da(journey_actor, index) {
  if (journey_actor?.role) return String(journey_actor.role);
  if (index === 0) return 'deltager i denne rejse';
  return 'støtter processen';
}

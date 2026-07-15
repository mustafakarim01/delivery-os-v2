#!/usr/bin/env node
/**
 * Apply design rationale package to a split-layout customer repo:
 * role-registry, visual-identity-spec, design-tokens, standards extensions,
 * per-journey/feature design-rationale.yaml, and progress evidence registration.
 *
 * Usage:
 *   node scripts/apply-design-rationale-package.mjs <repo_root> [--profile <key>] [--skip-existing]
 *
 * Profiles live in scripts/design-rationale-profiles.yaml (key = repo folder name without app. prefix).
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import YAML from 'yaml';
import { fileURLToPath } from 'node:url';
import { detect_layout_from_disk } from '../src/lib/governance/delivery_layout.mjs';
import { normalize_registry } from '../src/lib/governance/registry.mjs';
import { resolve_repo_path } from '../src/lib/utils/paths.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function read_yaml(file_path) {
  return YAML.parse(fs.readFileSync(file_path, 'utf8'));
}

function write_yaml(file_path, doc) {
  fs.mkdirSync(path.dirname(file_path), { recursive: true });
  fs.writeFileSync(file_path, YAML.stringify(doc), 'utf8');
}

function sha256_file(file_path) {
  const hash = crypto.createHash('sha256');
  hash.update(fs.readFileSync(file_path));
  return `sha256:${hash.digest('hex')}`;
}

function next_evidence_id(records) {
  const numbers = (records || [])
    .map((record) => Number(String(record.id || '').replace('EVD-', '')))
    .filter((value) => Number.isFinite(value));
  const next = (numbers.length ? Math.max(...numbers) : 0) + 1;
  return `EVD-${String(next).padStart(3, '0')}`;
}

function parse_args(argv) {
  const repo_root = argv[2];
  let profile_key = null;
  let skip_existing = false;
  for (let index = 3; index < argv.length; index += 1) {
    if (argv[index] === '--profile' && argv[index + 1]) {
      profile_key = argv[index + 1];
      index += 1;
    } else if (argv[index] === '--skip-existing') {
      skip_existing = true;
    }
  }
  return { repo_root, profile_key, skip_existing };
}

function infer_profile_key(repo_root) {
  const folder = path.basename(repo_root);
  if (folder.startsWith('app.')) return folder.slice(4);
  return folder;
}

function load_profile(profile_key) {
  const profiles_path = path.join(__dirname, 'design-rationale-profiles.yaml');
  const profiles = read_yaml(profiles_path);
  const profile = profiles[profile_key];
  if (!profile) {
    throw new Error(`unknown profile ${profile_key}; add it to scripts/design-rationale-profiles.yaml`);
  }
  return profile;
}

function hex_to_srgb_components(hex) {
  const normalized = hex.replace('#', '');
  const r = parseInt(normalized.slice(0, 2), 16) / 255;
  const g = parseInt(normalized.slice(2, 4), 16) / 255;
  const b = parseInt(normalized.slice(4, 6), 16) / 255;
  return [r, g, b];
}

function build_color_token(hex, description) {
  if (hex.startsWith('hsl')) {
    return {
      $type: 'color',
      $value: hex,
      $description: description,
    };
  }
  return {
    $type: 'color',
    $value: { colorSpace: 'srgb', components: hex_to_srgb_components(hex), alpha: 1 },
    $description: description,
  };
}

function journey_primary_role(journey_yaml, profile_roles) {
  const actor = (journey_yaml?.actors || [])[0];
  if (actor?.id) return actor.id;
  const label = String(actor?.label || '').toLowerCase();
  const role_ids = (profile_roles || []).map((role) => role.role_id);
  if (label.includes('technician') || label.includes('tekniker')) return role_ids.includes('technician') ? 'technician' : role_ids[0];
  if (label.includes('billing')) return role_ids.includes('billing_admin') ? 'billing_admin' : role_ids[0];
  if (label.includes('customer') || label.includes('kunde')) return role_ids.includes('customer') ? 'customer' : role_ids[0];
  if (label.includes('member') || label.includes('medlem')) return role_ids.includes('member') ? 'member' : role_ids[0];
  if (label.includes('admin')) return role_ids.includes('tenant_admin') ? 'tenant_admin' : role_ids[0];
  return role_ids[0] || 'office_staff';
}

function role_statement_da(role_id, journey_title, profile) {
  const role = (profile.roles || []).find((entry) => entry.role_id === role_id);
  const goal = Array.isArray(role?.goals) ? role.goals[0] : role?.goals;
  if (goal) {
    return `${role.label_da || role_id} skal kunne gennemføre ${journey_title} — ${goal}.`;
  }
  return `Rollen ${role?.label_da || role_id} skal kunne gennemføre ${journey_title} med tydelige status- og fejltilstande.`;
}

function journey_statement_da(journey_title, profile) {
  return `${profile.project_label}: ${journey_title} skal følge dokumenterede flows og dansk stakeholder-copy.`;
}

function feature_statement_da(feature_title, profile) {
  return `${profile.project_label}: ${feature_title} skal bevare permissions, audit og ${profile.ai_context}.`;
}

function build_design_rationale({
  scope_type,
  scope_id,
  journey_id,
  title,
  primary_role_id,
  official_doc_refs,
  profile,
}) {
  const first_ref = official_doc_refs[0] || {
    source_type: 'industry_standard',
    source_url: 'https://www.w3.org/TR/WCAG22/',
    standard_id: profile.default_standard_id || 'std-wcag-22-aa',
    implementation_rule: 'Prototype og produktion skal bestå WCAG-checklisten.',
  };
  const role_statement = scope_type === 'feature'
    ? feature_statement_da(title, profile)
    : role_statement_da(primary_role_id, title, profile);
  return {
    artifact_role: 'design_rationale',
    scope_type,
    scope_id,
    ...(journey_id ? { journey_id } : {}),
    status: 'accepted',
    primary_role_ids: [primary_role_id],
    interview_refs: ['interview:users_roles:Q-001'],
    visual_identity_standard_id: 'std-brand-colors',
    because: [
      {
        pillar: 'official_documentation',
        standard_id: first_ref.standard_id,
        statement_da: first_ref.implementation_rule,
        statement_en: first_ref.implementation_rule,
      },
      {
        pillar: 'user_role',
        role_id: primary_role_id,
        statement_da: role_statement,
        statement_en: role_statement,
      },
      {
        pillar: 'visual_identity',
        standard_id: 'std-brand-colors',
        statement_da: profile.visual_statement_da,
        statement_en: profile.visual_statement_da,
      },
    ],
    ai_guidance: `Preserve documented flow for ${title}; ${profile.ai_context}.`,
    official_doc_refs,
    updated_at: new Date().toISOString(),
  };
}

function register_evidence(progress, { type, rel_path, root_path, scope }) {
  const absolute_path = resolve_repo_path(root_path, rel_path);
  const existing = (progress.evidence || []).find(
    (record) => record.type === type
      && record.path === rel_path
      && record.scope?.journey_id === scope.journey_id
      && record.scope?.feature_id === scope.feature_id,
  );
  if (existing) {
    existing.hash = sha256_file(absolute_path);
    existing.captured_at = new Date().toISOString();
    return existing;
  }
  const record = {
    id: next_evidence_id(progress.evidence),
    type,
    path: rel_path,
    hash: sha256_file(absolute_path),
    captured_at: new Date().toISOString(),
    scope,
  };
  progress.evidence.push(record);
  return record;
}

function resolve_official_doc_refs(root_path, layout, feature_id, feature, profile) {
  const refs_path = resolve_repo_path(root_path, layout.feature_official_doc_refs_rel(feature_id, feature?.title));
  const internal_refs_path = path.join(path.dirname(refs_path), 'internal', 'official-doc-refs.yaml');
  const resolved_refs_path = fs.existsSync(refs_path)
    ? refs_path
    : (fs.existsSync(internal_refs_path) ? internal_refs_path : null);
  if (resolved_refs_path) {
    const refs = read_yaml(resolved_refs_path).official_doc_refs || [];
    return refs.map((ref) => ({
      ...ref,
      standard_id: ref.standard_id || profile.default_standard_id || 'std-wcag-22-aa',
    }));
  }
  return [{
    source_type: 'industry_standard',
    source_url: 'https://www.w3.org/TR/WCAG22/',
    standard_id: profile.default_standard_id || 'std-wcag-22-aa',
    implementation_rule: 'Prototype og produktion skal bestå WCAG-checklisten.',
  }];
}

function write_foundation_files({ repo_root, layout, research_dir, profile, skip_existing }) {
  const role_registry_path = path.join(research_dir, 'role-registry.yaml');
  if (!skip_existing || !fs.existsSync(role_registry_path)) {
    const role_registry = {
      artifact_role: 'role_registry',
      phase_id: '02_research_and_standards',
      generated_at: new Date().toISOString(),
      context_of_use_standard_id: 'std-iso-9241-210',
      interview_refs: ['interview:users_roles:Q-001', 'interview:users_roles:Q-002'],
      roles: (profile.roles || []).map((role) => ({
        role_id: role.role_id,
        label_da: role.label_da,
        label_en: role.label_en,
        goals: role.goals,
        constraints: role.constraints,
        interview_refs: ['interview:users_roles:Q-001'],
      })),
    };
    write_yaml(role_registry_path, role_registry);
  }

  const tokens_path = path.join(research_dir, 'design-tokens.json');
  if (!skip_existing || !fs.existsSync(tokens_path)) {
    const design_tokens = {
      brand: {
        primary: build_color_token(
          profile.brand_primary,
          `Primary brand color (${profile.brand_primary})`,
        ),
        surface: build_color_token(
          profile.brand_secondary,
          `Surface / accent color (${profile.brand_secondary})`,
        ),
      },
      font: {
        family: {
          sans: {
            $type: 'fontFamily',
            $value: [profile.font_stack, 'ui-sans-serif', 'system-ui', 'sans-serif'],
            $description: `Primary sans stack (${profile.font_stack})`,
          },
        },
      },
    };
    fs.writeFileSync(tokens_path, `${JSON.stringify(design_tokens, null, 2)}\n`, 'utf8');
  }

  const visual_path = path.join(research_dir, 'visual-identity-spec.yaml');
  if (!skip_existing || !fs.existsSync(visual_path)) {
    const visual_identity_spec = {
      artifact_role: 'visual_identity_spec',
      phase_id: '02_research_and_standards',
      generated_at: new Date().toISOString(),
      source_type: profile.source_type || 'extracted',
      design_tokens_path: layout.is_split
        ? 'docs/delivery/machine/research/design-tokens.json'
        : 'docs/delivery/research/design-tokens.json',
      summary_da: profile.summary_da,
      summary_en: profile.summary_da,
      tone: 'neutral',
      approved_by_role: 'product_owner',
      approved_at: new Date().toISOString(),
      interview_refs: ['interview:design_standards:Q-013'],
      brand_standards: [
        {
          standard_id: 'std-brand-colors',
          topic: `${profile.project_label} brandfarver`,
          implementation_rule: profile.visual_statement_da,
          design_token_refs: ['brand.primary', 'brand.surface'],
        },
        {
          standard_id: 'std-brand-typography',
          topic: `${profile.project_label} typografi`,
          implementation_rule: `Brødtekst og overskrifter bruger font.family.sans (${profile.font_stack}).`,
          design_token_refs: ['font.family.sans'],
        },
      ],
      notes: 'Interview-generated or extracted where no formal PDF brand guide exists; format follows W3C DTCG 2025.10.',
    };
    write_yaml(visual_path, visual_identity_spec);
  }

  const standards_path = resolve_repo_path(repo_root, layout.standards_snapshot_rel);
  const standards_doc = read_yaml(standards_path);
  const snapshot_id = (entry) => entry.standard_id || entry.id;
  const extra_standards = [
    {
      standard_id: 'std-iso-9241-210',
      topic: 'ISO 9241-210 human-centred design — context of use',
      category: 'interaction',
      source_type: 'industry_standard',
      source_url: 'https://www.iso.org/standard/77520.html',
      toolkit_cache_path: 'packages/official-docs/sources/iso/iso-9241-210-context-of-use.md',
      retrieved_on: '2026-07-12',
      version_scope: 'ISO 9241-210:2019',
      implementation_rule: 'Role registry and design rationale must document users, goals, and constraints per context of use.',
      impacted_scope: ['all_journeys'],
      refresh_trigger: 'Role model change or new stakeholder group.',
    },
    {
      standard_id: 'std-w3c-dtcg-format',
      topic: 'W3C Design Tokens Format 2025.10',
      category: 'visual',
      source_type: 'industry_standard',
      source_url: 'https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/',
      toolkit_cache_path: 'packages/official-docs/sources/design-tokens/w3c-dtcg-format-2025.10.md',
      retrieved_on: '2026-07-12',
      version_scope: 'DTCG 2025.10',
      implementation_rule: 'Visual identity is expressed in design-tokens.json using DTCG $type and $value fields.',
      impacted_scope: ['all_journeys'],
      refresh_trigger: 'Brand guide update or DTCG revision.',
    },
    {
      standard_id: 'std-brand-colors',
      topic: `${profile.project_label} brandfarver`,
      category: 'visual',
      source_type: 'internal_policy',
      source_url: 'https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/',
      retrieved_on: '2026-07-12',
      version_scope: 'Project visual identity',
      implementation_rule: profile.visual_statement_da,
      impacted_scope: ['all_journeys'],
      refresh_trigger: 'Client brand guide or site theme change.',
      design_token_refs: ['brand.primary', 'brand.surface'],
    },
    {
      standard_id: 'std-brand-typography',
      topic: `${profile.project_label} typografi`,
      category: 'visual',
      source_type: 'internal_policy',
      source_url: 'https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/',
      retrieved_on: '2026-07-12',
      version_scope: 'Project visual identity',
      implementation_rule: `Brødtekst og overskrifter bruger font.family.sans (${profile.font_stack}).`,
      impacted_scope: ['all_journeys'],
      refresh_trigger: 'Font stack change.',
      design_token_refs: ['font.family.sans'],
    },
  ];
  const existing_ids = new Set((standards_doc.standards || []).map((entry) => snapshot_id(entry)));
  for (const standard of extra_standards) {
    if (!existing_ids.has(standard.standard_id)) {
      standards_doc.standards.push(standard);
    }
  }
  write_yaml(standards_path, standards_doc);
}

function rationale_output_path(root_path, layout_rel) {
  const primary = resolve_repo_path(root_path, layout_rel);
  if (fs.existsSync(primary)) return primary;
  const internal = path.join(path.dirname(primary), 'internal', 'design-rationale.yaml');
  if (fs.existsSync(internal)) return internal;
  return primary;
}

function main() {
  const { repo_root, profile_key: cli_profile, skip_existing } = parse_args(process.argv);
  if (!repo_root) {
    console.error('usage: node scripts/apply-design-rationale-package.mjs <repo_root> [--profile <key>] [--skip-existing]');
    process.exit(1);
  }

  const profile_key = cli_profile || infer_profile_key(repo_root);
  const profile = load_profile(profile_key);

  const layout = detect_layout_from_disk(repo_root);
  const registry = normalize_registry(read_yaml(layout.registry_abs()));
  const progress_path = layout.progress_abs();
  const progress = read_yaml(progress_path);

  const research_dir = resolve_repo_path(repo_root, layout.is_split
    ? 'docs/delivery/machine/research'
    : 'docs/delivery/research');

  write_foundation_files({ repo_root, layout, research_dir, profile, skip_existing });

  register_evidence(progress, {
    type: 'visual_identity_spec',
    rel_path: layout.is_split
      ? 'docs/delivery/machine/research/visual-identity-spec.yaml'
      : 'docs/delivery/research/visual-identity-spec.yaml',
    root_path: repo_root,
    scope: { phase: '02_research_and_standards', artifact_role: 'visual_identity_spec' },
  });

  for (const [journey_id, journey] of Object.entries(registry.journeys || {})) {
    const machine_dir = resolve_repo_path(repo_root, layout.journey_machine_dir_rel(journey_id, journey.title));
    const journey_yaml_path = path.join(machine_dir, 'journey.yaml');
    const journey_yaml = fs.existsSync(journey_yaml_path) ? read_yaml(journey_yaml_path) : {};
    const primary_role_id = journey_primary_role(journey_yaml, profile.roles);
    const feature_id = (journey.feature_ids || [])[0];
    const feature = registry.features?.[feature_id];
    const official_doc_refs = feature
      ? resolve_official_doc_refs(repo_root, layout, feature_id, feature, profile)
      : [{
        source_type: 'industry_standard',
        source_url: 'https://www.w3.org/TR/WCAG22/',
        standard_id: profile.default_standard_id || 'std-wcag-22-aa',
        implementation_rule: 'Prototype og produktion skal bestå WCAG-checklisten.',
      }];
    const rationale_rel = layout.journey_design_rationale_rel(journey_id, journey.title);
    const rationale_abs = rationale_output_path(repo_root, rationale_rel);
    if (skip_existing && fs.existsSync(rationale_abs)) {
      register_evidence(progress, {
        type: 'journey_design_rationale',
        rel_path: rationale_rel,
        root_path: repo_root,
        scope: {
          journey_id,
          phase: '03_future_state_journeys_features',
          artifact_role: 'design_rationale',
        },
      });
      continue;
    }
    const rationale = build_design_rationale({
      scope_type: 'journey',
      scope_id: journey_id,
      title: journey.title,
      primary_role_id,
      official_doc_refs,
      profile,
    });
    write_yaml(rationale_abs, rationale);
    register_evidence(progress, {
      type: 'journey_design_rationale',
      rel_path: rationale_rel,
      root_path: repo_root,
      scope: {
        journey_id,
        phase: '03_future_state_journeys_features',
        artifact_role: 'design_rationale',
      },
    });
  }

  for (const [feature_id, feature] of Object.entries(registry.features || {})) {
    const official_doc_refs = resolve_official_doc_refs(repo_root, layout, feature_id, feature, profile);
    const journey = registry.journeys?.[feature.journey_id];
    const machine_dir = resolve_repo_path(repo_root, layout.journey_machine_dir_rel(feature.journey_id, journey?.title));
    const journey_yaml_path = path.join(machine_dir, 'journey.yaml');
    const journey_yaml = fs.existsSync(journey_yaml_path) ? read_yaml(journey_yaml_path) : {};
    const primary_role_id = journey_primary_role(journey_yaml, profile.roles);
    const rationale_rel = layout.feature_design_rationale_rel(feature_id, feature.title);
    const rationale_abs = rationale_output_path(repo_root, rationale_rel);
    if (skip_existing && fs.existsSync(rationale_abs)) {
      register_evidence(progress, {
        type: 'feature_design_rationale',
        rel_path: rationale_rel,
        root_path: repo_root,
        scope: {
          feature_id,
          journey_id: feature.journey_id,
          phase: '03_future_state_journeys_features',
          artifact_role: 'design_rationale',
        },
      });
      continue;
    }
    const rationale = build_design_rationale({
      scope_type: 'feature',
      scope_id: feature_id,
      journey_id: feature.journey_id,
      title: feature.title,
      primary_role_id,
      official_doc_refs,
      profile,
    });
    write_yaml(rationale_abs, rationale);
    register_evidence(progress, {
      type: 'feature_design_rationale',
      rel_path: rationale_rel,
      root_path: repo_root,
      scope: {
        feature_id,
        journey_id: feature.journey_id,
        phase: '03_future_state_journeys_features',
        artifact_role: 'design_rationale',
      },
    });
  }

  write_yaml(progress_path, progress);
  console.log(JSON.stringify({ ok: true, repo_root, profile_key }, null, 2));
}

main();

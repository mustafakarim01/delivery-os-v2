#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plugin_skills_root = path.join(package_root, 'packages', 'delivery-os-plugin', 'skills');
const cursor_skills_root = path.join(package_root, 'packages', 'cursor-skills');

const OFFICIAL_DOC_INDEX = `# Official documentation index

See toolkit path \`packages/official-docs/sources/\` for snapshotted official docs cited by \`delivery-os brief\`.
`;

const OUTPUT_TEMPLATE = `# Output template

Use the structure defined in the phase output contract and \`delivery-os brief\` work plan.
`;

const SKILL_EXTRAS = {
  'delivery-ui-ux-review': {
    references: {
      'wcag-aa-checklist.md': `# WCAG 2.2 AA checklist (summary)

Review against official spec at packages/official-docs/sources/wcag/wcag-22-spec.md.

- [ ] Text alternatives for non-text content
- [ ] Color contrast minimum 4.5:1 for normal text
- [ ] Keyboard accessible controls
- [ ] Focus visible
- [ ] Responsive reflow without horizontal scroll at 320px
- [ ] Form labels and error identification
`,
    },
  },
  'delivery-journey-artifacts': {
    assets: {
      'journey-client-template.md': `# Journey client brief

## Audience
Stakeholder-facing summary in project doc_language.

## Journey
[Journey ID and name]

## Actor goal
[What the user needs to accomplish]

## Steps
1.
2.
3.

## Acceptance criteria
-
`,
    },
  },
  'delivery-discovery': {
    assets: {
      'stakeholder-narrative-template.md': `# Discovery narrative

Transform confirmed interview answers into stakeholder-readable current-state documentation.
`,
    },
  },
  'delivery-future-state': {
    assets: {
      'stakeholder-narrative-template.md': `# Future state narrative

Describe journeys and features in plain language aligned with doc_language from delivery.config.yaml.
`,
    },
  },
};

function ensure_dir(dir_path) {
  fs.mkdirSync(dir_path, { recursive: true });
}

function write_if_missing(file_path, content) {
  if (fs.existsSync(file_path)) return;
  ensure_dir(path.dirname(file_path));
  fs.writeFileSync(file_path, content);
}

function enrich_skill(skill_dir, skill_name) {
  write_if_missing(path.join(skill_dir, 'references', 'official-doc-index.md'), OFFICIAL_DOC_INDEX);
  write_if_missing(path.join(skill_dir, 'assets', 'output-template.md'), OUTPUT_TEMPLATE);

  const extras = SKILL_EXTRAS[skill_name];
  if (!extras) return;

  for (const [name, content] of Object.entries(extras.references || {})) {
    write_if_missing(path.join(skill_dir, 'references', name), content);
  }
  for (const [name, content] of Object.entries(extras.scripts || {})) {
    const script_path = path.join(skill_dir, 'scripts', name);
    write_if_missing(script_path, content);
    if (name.endsWith('.sh') || name.endsWith('.mjs')) {
      try {
        fs.chmodSync(script_path, 0o755);
      } catch {
        // ignore on windows
      }
    }
  }
  for (const [name, content] of Object.entries(extras.assets || {})) {
    write_if_missing(path.join(skill_dir, 'assets', name), content);
  }
}

function is_distributable_skill_path(relative_path) {
  if (!/(^|\/)evals\//.test(relative_path)) return true;
  if (/(^|\/)evals\/(sdk|with_skill|without_skill)(\/|$)/.test(relative_path)) return false;
  return !/(^|\/)(output|progress|report|trigger-report)\.json$/.test(relative_path);
}

function copy_dir(src, dest, relative_root = '') {
  ensure_dir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const relative_path = relative_root ? `${relative_root}/${entry.name}` : entry.name;
    if (!is_distributable_skill_path(relative_path)) continue;
    const src_path = path.join(src, entry.name);
    const dest_path = path.join(dest, entry.name);
    if (entry.isDirectory()) copy_dir(src_path, dest_path, relative_path);
    else fs.copyFileSync(src_path, dest_path);
  }
}

fs.rmSync(cursor_skills_root, { recursive: true, force: true });
ensure_dir(cursor_skills_root);

for (const skill_name of fs.readdirSync(plugin_skills_root, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name)) {
  const skill_dir = path.join(plugin_skills_root, skill_name);
  enrich_skill(skill_dir, skill_name);
  const cursor_target = path.join(cursor_skills_root, skill_name);
  copy_dir(skill_dir, cursor_target);
}

console.log('synced enriched plugin skills to packages/cursor-skills');

import fs from 'node:fs';
import path from 'node:path';

const catalog_roots = [
  '.delivery-os',
  '.cursor',
  '.cursor-plugin',
  '.github/workflows',
  'docs/delivery/architecture/v3',
  'docs/delivery/documentation-first-policy.md',
  'packages',
  'phases',
  'scripts',
  'src',
  'tests',
  '.gitignore',
  '.npmignore',
  'CHANGELOG.md',
  'LICENSE',
  'MIGRATION.md',
  'README.md',
  'SETUP_GUIDE.md',
  'delivery.config.yaml',
  'package-lock.json',
  'package.json',
];

const ignored_segments = new Set(['node_modules', '.git', '.DS_Store']);

const quarantine_paths = new Set([
  '.cursor/hooks/delegation-gate.mjs',
  'packages/delivery-os-plugin/hooks/delegation-gate.mjs',
  'packages/schemas/execution-lease.schema.json',
  'src/lib/governance/delegation_audit.mjs',
  'src/lib/governance/execution_lease.mjs',
  'src/lib/governance/migrate_agent_mutation_enforcement.mjs',
  'src/lib/governance/mutation_authorize.mjs',
  'src/lib/governance/task_envelope.mjs',
  'src/lib/governance/verifier_receipt.mjs',
  'tests/integration/delegation_hook_handshake.test.mjs',
  'tests/unit/execution_lease.test.mjs',
]);

function walk_files(root_path, relative_path) {
  const absolute_path = path.join(root_path, relative_path);
  if (!fs.existsSync(absolute_path)) return [];
  const stat = fs.lstatSync(absolute_path);
  if (stat.isSymbolicLink()) return [relative_path];
  if (stat.isFile()) return [relative_path];
  return fs.readdirSync(absolute_path)
    .sort()
    .filter((name) => !ignored_segments.has(name))
    .flatMap((name) => walk_files(root_path, path.join(relative_path, name)));
}

function surface_kind(relative_path) {
  if (relative_path.startsWith('.github/workflows/')) return 'workflow';
  if (relative_path.startsWith('.cursor/agents/')
    || relative_path.startsWith('packages/delivery-os-plugin/agents/')) return 'subagent';
  if (relative_path.includes('/skills/')) return 'skill';
  if (relative_path.includes('/rules/')) return 'rule';
  if (relative_path.includes('/hooks/')) return 'hook';
  if (relative_path.includes('/prompt-cards/')) return 'prompt_card';
  if (relative_path.startsWith('tests/')) return 'test';
  if (relative_path.startsWith('scripts/')) return 'script';
  if (relative_path.startsWith('packages/schemas/')) return 'schema';
  if (relative_path.startsWith('packages/templates/')) return 'template';
  if (relative_path.startsWith('docs/') || relative_path.startsWith('phases/')) return 'documentation';
  if (relative_path.includes('.cursor-plugin/') || relative_path.endsWith('plugin.json')) return 'distribution';
  if (relative_path === 'src/cli/delivery-os.mjs') return 'cli';
  if (relative_path.includes('/adapters/') || relative_path.includes('/frameio/')) return 'integration';
  return 'source';
}

function generated_source(relative_path) {
  if (relative_path.startsWith('.cursor/')) return 'packages/delivery-os-plugin/';
  if (relative_path.startsWith('packages/cursor-skills/')) {
    return 'packages/delivery-os-plugin/skills/';
  }
  if (relative_path.startsWith('phases/')) return 'packages/templates/phases/';
  return null;
}

function disposition(relative_path) {
  if (quarantine_paths.has(relative_path)) return 'quarantine';
  if (relative_path === 'docs/delivery/runtime/execution-leases.jsonl'
    || relative_path === 'docs/delivery/runtime/active-lease.yaml'
    || relative_path.startsWith('docs/delivery/runtime/active-leases/')
    || relative_path.startsWith('docs/delivery/runtime/lease-reservations/')) {
    return 'quarantine';
  }
  if (relative_path.startsWith('packages/official-docs/fetch-report')
    || relative_path === 'packages/official-docs/compliance-report.json'
    || relative_path.startsWith('docs/delivery/runtime/cursor-audit/')
    || relative_path.startsWith('docs/delivery/audit/cursor-sessions/')
    || relative_path === 'docs/delivery/audit/events.jsonl'
    || relative_path === 'docs/delivery/audit/delegation-audit-latest.yaml'
    || /\/evals\/(sdk|with_skill|without_skill)\//.test(relative_path)
    || /\/evals\/(output|progress|report|trigger-report)\.json$/.test(relative_path)) {
    return 'archive';
  }
  if (relative_path.startsWith('.delivery-os/migrations/')) return 'archive';
  if (relative_path.startsWith('docs/delivery/audit/immutable/')) return 'archive';
  if (relative_path.startsWith('.cursor/')
    || relative_path.startsWith('packages/cursor-skills/')
    || relative_path.startsWith('phases/')) return 'rewrite';
  return 'retain';
}

function support_status(relative_path, surface_disposition) {
  if (surface_disposition === 'quarantine') return 'deprecated';
  if (surface_disposition === 'archive') return 'historical';
  if (relative_path.includes('/frameio/') || relative_path.includes('browser')) return 'conditional';
  return 'supported';
}

function surface_id(relative_path) {
  const normalized = relative_path
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return `SURFACE-${normalized}`;
}

export function build_capability_catalog(root_path, options = {}) {
  const files = catalog_roots
    .flatMap((catalog_root) => walk_files(root_path, catalog_root))
    .filter((relative_path) => (
      !relative_path.startsWith('.cursor/delivery-os-backup/')
      && relative_path !== '.cursor/delivery-os-manifest.json'
    ))
    .sort();
  const surfaces = files.map((relative_path) => {
    const surface_disposition = disposition(relative_path);
    const generated_from = generated_source(relative_path);
    return {
      surface_id: surface_id(relative_path),
      kind: surface_kind(relative_path),
      source_path: relative_path,
      ...(generated_from ? { generated_from } : {}),
      disposition: surface_disposition,
      support_status: support_status(relative_path, surface_disposition),
      owner: 'delivery_os_maintainer',
      lifecycle: surface_disposition === 'quarantine'
        ? '2.x compatibility window; remove after migration and rollback verification'
        : 'active 3.x inventory; re-evaluate on source or support change',
      claim_ids: [],
    };
  });

  return {
    schema_version: 1,
    generated_at: options.generated_at || new Date().toISOString(),
    catalog_id: 'delivery-os-v3',
    surfaces,
  };
}

export function catalog_coverage_errors(catalog) {
  const errors = [];
  const seen_ids = new Set();
  const seen_paths = new Set();
  for (const surface of catalog.surfaces || []) {
    if (seen_ids.has(surface.surface_id)) errors.push(`duplicate surface_id ${surface.surface_id}`);
    if (seen_paths.has(surface.source_path)) errors.push(`duplicate source_path ${surface.source_path}`);
    seen_ids.add(surface.surface_id);
    seen_paths.add(surface.source_path);
    if (surface.disposition === 'retain'
      && surface.support_status === 'supported'
      && (!surface.owner || !surface.lifecycle)) {
      errors.push(`active surface missing owner or lifecycle ${surface.source_path}`);
    }
  }
  return errors;
}

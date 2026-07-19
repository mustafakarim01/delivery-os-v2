/**
 * Migration: seed agent_mutation_enforcement for DEC-007.
 * Defaults existing projects to report_only; never flips to enforce silently.
 */
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

export function migrate_agent_mutation_enforcement(root_path, options = {}) {
  const config_path = options.config_path || path.join(root_path, 'delivery.config.yaml');
  if (!fs.existsSync(config_path)) {
    return {
      ok: false,
      changed: false,
      error: `missing ${config_path}`,
    };
  }
  const raw = fs.readFileSync(config_path, 'utf8');
  const document = YAML.parse(raw) || {};
  document.standards = document.standards || {};
  const previous = document.standards.agent_mutation_enforcement || null;
  if (previous === 'report_only' || previous === 'enforce') {
    return {
      ok: true,
      changed: false,
      previous,
      current: previous,
      message: 'agent_mutation_enforcement already set',
    };
  }
  document.standards.agent_mutation_enforcement = 'report_only';
  if (!options.dry_run) {
    fs.writeFileSync(config_path, YAML.stringify(document));
  }
  return {
    ok: true,
    changed: true,
    previous,
    current: 'report_only',
    message: 'Seeded standards.agent_mutation_enforcement=report_only (DEC-007); flip to enforce only after capability probes pass and PO activation',
  };
}

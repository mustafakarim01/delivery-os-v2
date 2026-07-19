import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import YAML from 'yaml';
import {
  apply_v3_migration,
  inspect_v3_migration,
  plan_v3_migration,
  resume_v3_migration,
  rollback_v3_migration,
  verify_v3_migration,
  verify_v3_migration_journal,
} from '../../src/lib/governance/migrate_v3.mjs';

function create_fixture() {
  const root_path = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-v3-migration-'));
  fs.mkdirSync(path.join(root_path, '.cursor'), { recursive: true });
  fs.mkdirSync(path.join(root_path, '.cursor-plugin'), { recursive: true });
  fs.mkdirSync(path.join(root_path, 'packages/delivery-os-plugin/.cursor-plugin'), { recursive: true });
  fs.writeFileSync(path.join(root_path, 'package.json'), JSON.stringify({
    name: 'fixture',
    version: '2.10.0',
    description: 'legacy',
  }, null, 2));
  fs.writeFileSync(path.join(root_path, 'delivery.config.yaml'), YAML.stringify({
    standards: { agent_mutation_enforcement: 'enforce' },
  }));
  fs.writeFileSync(path.join(root_path, '.cursor/hooks.json'), JSON.stringify({
    hooks: {
      preToolUse: [{ command: 'node .cursor/hooks/delegation-gate.mjs' }],
      sessionStart: [{ command: 'node .cursor/hooks/session-brief.mjs' }],
    },
  }, null, 2));
  for (const relative_path of [
    '.cursor-plugin/plugin.json',
    'packages/delivery-os-plugin/.cursor-plugin/plugin.json',
  ]) {
    fs.writeFileSync(path.join(root_path, relative_path), JSON.stringify({
      name: 'delivery-os',
      version: '2.10.0',
    }, null, 2));
  }
  return root_path;
}

test('v3 migrator supports inspect, plan, apply, verify, and rollback', () => {
  const root_path = create_fixture();
  const inspection = inspect_v3_migration(root_path);
  const plan = plan_v3_migration(root_path);
  assert.equal(inspection.source_version, '2.10.0');
  assert.equal(plan.actions.length, 5);

  const result = apply_v3_migration(root_path, { allow_dirty: true });
  assert.equal(result.ok, true, result.error);
  assert.equal(verify_v3_migration(root_path).valid, true);
  assert.equal(JSON.parse(fs.readFileSync(path.join(root_path, 'package.json'))).version, '3.0.0');
  const updated_package = JSON.parse(fs.readFileSync(path.join(root_path, 'package.json')));
  updated_package.description = 'intentional post-migration change';
  fs.writeFileSync(path.join(root_path, 'package.json'), JSON.stringify(updated_package, null, 2));
  const resumed = resume_v3_migration(root_path, { allow_dirty: true });
  assert.ok(resumed.checkpoints.some((entry) => entry.relative_path === 'package.json'));

  const rollback = rollback_v3_migration(root_path);
  assert.equal(rollback.ok, true, rollback.error);
  assert.equal(JSON.parse(fs.readFileSync(path.join(root_path, 'package.json'))).version, '2.10.0');
  assert.match(
    fs.readFileSync(path.join(root_path, '.cursor/hooks.json'), 'utf8'),
    /delegation-gate/,
  );
});

test('v3 migrator rejects managed symlinks', () => {
  const root_path = create_fixture();
  fs.rmSync(path.join(root_path, 'delivery.config.yaml'));
  fs.symlinkSync(path.join(root_path, 'package.json'), path.join(root_path, 'delivery.config.yaml'));
  assert.throws(() => plan_v3_migration(root_path), /refuses symbolic link/);
});

test('v3 migration journal verification rejects tampering and incomplete journals', () => {
  const root_path = create_fixture();
  const result = apply_v3_migration(root_path, { allow_dirty: true });
  const journal_path = path.join(root_path, result.journal_path);
  assert.equal(verify_v3_migration_journal(journal_path).valid, true);
  const events = fs.readFileSync(journal_path, 'utf8').trim().split('\n');
  const first_event = JSON.parse(events[0]);
  first_event.target_version = 'tampered';
  events[0] = JSON.stringify(first_event);
  fs.writeFileSync(journal_path, `${events.join('\n')}\n`);
  assert.equal(verify_v3_migration_journal(journal_path).valid, false);
  assert.throws(
    () => resume_v3_migration(root_path, { allow_dirty: true }),
    /refusing to resume invalid migration journal/,
  );
  const stripped_events = events.map((line) => {
    const { event_sha256: _event_sha256, previous_event_sha256: _previous, ...event } = JSON.parse(line);
    return JSON.stringify(event);
  });
  fs.writeFileSync(journal_path, `${stripped_events.join('\n')}\n`);
  assert.throws(
    () => resume_v3_migration(root_path, { allow_dirty: true }),
    /refusing to resume invalid migration journal/,
  );

  const incomplete_path = path.join(root_path, '.delivery-os/migrations/incomplete/journal.jsonl');
  fs.mkdirSync(path.dirname(incomplete_path), { recursive: true });
  fs.writeFileSync(incomplete_path, '');
  assert.equal(verify_v3_migration_journal(incomplete_path).valid, false);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {
  is_stub_client_markdown,
  sync_journey_review_package,
} from '../../src/lib/governance/journey_review_package.mjs';

test('is_stub_client_markdown detects placeholder journey client docs', () => {
  assert.equal(
    is_stub_client_markdown('# Invite-only registration\n\nStakeholder-facing Danish summary for Invite-only registration.\n'),
    true,
  );
  assert.equal(
    is_stub_client_markdown('# Invite-only registration\n\n## Hvem er involveret\n\n- **Guest** — deltager\n'),
    false,
  );
  const custom_format = [
    '# Forespørgsel til afsluttet besøg',
    '',
    '## Kort fortalt',
    '',
    'Denne rejse viser hvordan kunder får hjælp.',
    '',
    '## Hvem bruger løsningen?',
    '',
    '| Rolle | Mål |',
    '| --- | --- |',
    '| Ejer | Styre sagen |',
    '',
    '## Hvad løser vi?',
    '',
    '- Henvendelser samles',
    '- Besøg planlægges',
    '- Afslutning registreres',
    '',
    '## Hovedforløb',
    '',
    '1. Lead oprettes',
    '2. Kunden kontaktes',
  ].join('\n');
  assert.equal(is_stub_client_markdown(custom_format), false);
});

test('sync_journey_review_package copies screenshots into review journey folder', async () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'journey-review-package-'));
  const review_journey_dir = path.join(
    temp_dir,
    'docs/delivery/review/journeys/Journey-001-invite-only-registration',
  );
  const machine_evidence = path.join(temp_dir, 'docs/delivery/machine/evidence/prototype-screenshots/Journey-001/desktop');
  fs.mkdirSync(review_journey_dir, { recursive: true });
  fs.mkdirSync(machine_evidence, { recursive: true });
  fs.writeFileSync(path.join(review_journey_dir, 'journey-client.da.md'), '# Test\n\n## Hvem er involveret\n\n- **Guest** — test\n', 'utf8');
  fs.writeFileSync(path.join(machine_evidence, 'Journey-001-01-register-form.png'), 'png', 'utf8');

  fs.mkdirSync(path.join(temp_dir, 'docs/delivery/machine'), { recursive: true });
  fs.writeFileSync(path.join(temp_dir, 'delivery.config.yaml'), `layout:
  mode: split
`, 'utf8');
  fs.writeFileSync(path.join(temp_dir, 'docs/delivery/machine/registry.yaml'), `version: 2
journeys:
  Journey-001:
    title: Invite-only registration
    status: in_progress
    feature_ids:
      - Feature-001
    path: journeys/Journey-001-invite-only-registration/journey-spec.md
features: {}
`, 'utf8');
  fs.writeFileSync(path.join(temp_dir, 'docs/delivery/machine/progress.yaml'), `journeys: {}
evidence: []
approvals: []
`, 'utf8');

  const report = await sync_journey_review_package(temp_dir, {
    config: { layout: { mode: 'split' } },
    render_pdf: false,
  });

  const copied = path.join(review_journey_dir, 'screenshots/desktop/Journey-001-01-register-form.png');
  assert.equal(report.ok, true);
  assert.equal(fs.existsSync(copied), true);
  assert.equal(report.journeys[0].screenshots_copied, 1);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { PHASES } from '../../src/lib/governance/phases.mjs';
import { PHASE_SPECIALIST_SKILLS } from '../../src/lib/governance/phase_registry.mjs';
import { validate_phase_doc_cache } from '../../scripts/validate-phase-doc-cache.mjs';
import { validate_verified_sources } from '../../scripts/validate-verified-sources.mjs';
import { validate_phase_doc_prose } from '../../scripts/validate-phase-doc-prose.mjs';
import { validate_interview_domain_catalog } from '../../scripts/lib/interview-domains.mjs';
import { VERIFIED_SOURCE_SPECS } from '../../scripts/lib/verified-source-fetch.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const phases_root = path.join(package_root, 'phases');

test('each phase has subagents folder with specialist and verifier human docs', () => {
  for (const phase_id of PHASES) {
    const subagents_dir = path.join(phases_root, phase_id, 'subagents');
    const specialist = PHASE_SPECIALIST_SKILLS[phase_id];
    const index_path = path.join(subagents_dir, 'README.md');
    const specialist_path = path.join(subagents_dir, `${specialist}.md`);
    const verifier_path = path.join(subagents_dir, 'delivery-verifier.md');

    assert.ok(fs.existsSync(index_path), `${phase_id} missing subagents/README.md`);
    assert.ok(fs.existsSync(specialist_path), `${phase_id} missing subagents/${specialist}.md`);
    assert.ok(fs.existsSync(verifier_path), `${phase_id} missing subagents/delivery-verifier.md`);

    const md_files = fs.readdirSync(subagents_dir).filter((entry) => entry.endsWith('.md') && entry !== 'README.md');
    assert.equal(md_files.length, 2, `${phase_id} should have exactly two subagent docs`);

    for (const doc_path of [specialist_path, verifier_path]) {
      const content = fs.readFileSync(doc_path, 'utf8');
      assert.match(content, /> Audience: review/, `${doc_path} missing audience badge`);
      assert.match(content, /## Instructions \(human language\)/, `${doc_path} missing instructions section`);
    }
  }
});

test('phases 01–13 have generated product-owner guides linking subagents', () => {
  for (const phase_id of PHASES) {
    if (phase_id === '00_project_setup') continue;

    const po_guide_path = path.join(phases_root, phase_id, 'product-owner-guide.md');
    assert.ok(fs.existsSync(po_guide_path), `${phase_id} missing product-owner-guide.md`);

    const content = fs.readFileSync(po_guide_path, 'utf8');
    assert.match(content, /> Audience: review/, `${po_guide_path} missing audience badge`);
    assert.match(content, /\.\/subagents\/README\.md/, `${po_guide_path} missing subagents index link`);
    assert.match(content, /## What happens \(summary\)/, `${po_guide_path} missing summary section`);
  }
});

test('phase 00 product-owner guide remains hand-authored', () => {
  const po_guide_path = path.join(phases_root, '00_project_setup', 'product-owner-guide.md');
  const content = fs.readFileSync(po_guide_path, 'utf8');
  assert.match(content, /Bootstrap — install governance assets/);
  assert.ok(content.length > 500);
});

test('phase 01 discovery product-owner guide uses fetched source citations', () => {
  const po_guide_path = path.join(phases_root, '01_discovery_current_state', 'product-owner-guide.md');
  const content = fs.readFileSync(po_guide_path, 'utf8');
  assert.match(content, /context of use/i);
  assert.match(content, /Why \(industry standard\)/);
  assert.match(content, /The fetched source states:/);
  assert.match(content, /iso\.org\/standard\/77520/);
  assert.match(content, /iso\.org\/standard\/72089/);
  assert.match(content, /iso\.org\/standard\/81702/);
  assert.match(content, /iso-9241-11-context-of-use\.md/);
  assert.match(content, /operational concept/i);
  assert.match(content, /Fetched public source/i);
  assert.doesNotMatch(content, /iso\.org\/standard\/45171/);
  assert.doesNotMatch(content, /Source summary:/);
  assert.match(content, /delivery-discovery/);
  assert.ok(content.length > 1500);
});

test('phase 01 discovery manifest includes ISO-backed current-system rules', () => {
  const manifest_path = path.join(phases_root, '01_discovery_current_state', 'official-doc-manifest.yaml');
  const content = fs.readFileSync(manifest_path, 'utf8');
  assert.match(content, /rule_id: context_of_use/);
  assert.match(content, /rule_id: legacy_intake/);
  assert.match(content, /rule_id: operational_concept/);
  assert.match(content, /authority: industry_standard/);
  assert.match(content, /iso-9241-210-context-of-use\.md/);
  assert.match(content, /iso-9241-11-context-of-use\.md/);
  assert.match(content, /iso-29148-requirements\.md/);
  assert.match(content, /iso-15288-current-system\.md/);
  assert.match(content, /72089\.html/);
  assert.doesNotMatch(content, /45171\.html/);
});

test('validate_verified_sources passes offline for all manifest-referenced caches', async () => {
  const result = await validate_verified_sources({ skip_network: true });
  assert.equal(result.valid, true, result.errors.join('\n'));
  assert.equal(VERIFIED_SOURCE_SPECS.length, 15);
});

test('all verified external caches use fetched format without raw HTML dumps', () => {
  for (const spec of VERIFIED_SOURCE_SPECS) {
    const content = fs.readFileSync(path.join(package_root, spec.cache_path), 'utf8');
    assert.match(content, /fetch_method: http/);
    assert.match(content, /## Delivery OS interpretation/);
    assert.doesNotMatch(content, /<!DOCTYPE html>/i, `${spec.source_id} contains raw HTML dump`);
    if (spec.extractor === 'iso') {
      assert.match(content, /## Fetched public source — ISO abstract/);
    } else {
      assert.match(content, /## Fetched public source/);
    }
  }
});

test('ISO verified caches include fetched abstract sections', () => {
  const iso_dir = path.join(package_root, 'packages/official-docs/sources/iso');
  for (const file of ['iso-29148-requirements.md', 'iso-15288-current-system.md', 'iso-9241-210-context-of-use.md', 'iso-9241-11-context-of-use.md']) {
    const content = fs.readFileSync(path.join(iso_dir, file), 'utf8');
    assert.match(content, /fetch_method: http/);
    assert.match(content, /## Fetched public source — ISO abstract/);
    assert.match(content, /## Delivery OS interpretation/);
    assert.doesNotMatch(content, /45171\.html/);
  }
});

test('phase 02 research product-owner guide is generated with official-doc proof', () => {
  const po_guide_path = path.join(phases_root, '02_research_and_standards', 'product-owner-guide.md');
  const content = fs.readFileSync(po_guide_path, 'utf8');
  assert.match(content, /human_centred_design_authority|human centred design authority/i);
  assert.match(content, /Why \(industry standard\)/);
  assert.match(content, /Why \(official documentation\)/);
  assert.match(content, /The fetched source states:/);
  assert.match(content, /w3\.org\/TR\/WCAG22/);
  assert.match(content, /iso\.org\/standard\/77520/);
  assert.match(content, /Fetched public source/i);
  assert.match(content, /laravel_release_and_support_policy/);
  assert.match(content, /software_lifecycle_process_flexibility/);
  assert.doesNotMatch(content, /Source summary:/);
  assert.ok(content.length > 2000);
});

test('phase 07 prototype UX PO guide cites fetched WCAG content not paraphrase', () => {
  const po_guide_path = path.join(phases_root, '07_prototype_visual_ux_review', 'product-owner-guide.md');
  const content = fs.readFileSync(po_guide_path, 'utf8');
  assert.match(content, /The fetched source states:/);
  assert.match(content, /WCAG 2\.2/);
  assert.doesNotMatch(content, /Source summary:/);
});

test('phase 03 PO guide references ISO 29148 verified cache', () => {
  const po_guide_path = path.join(phases_root, '03_future_state_journeys_features', 'product-owner-guide.md');
  const content = fs.readFileSync(po_guide_path, 'utf8');
  assert.match(content, /72089\.html/);
  assert.match(content, /The fetched source states:/);
  assert.doesNotMatch(content, /45171\.html/);
});

test('phase 02 research manifest includes expanded rules and subagent delegation', () => {
  const manifest_path = path.join(phases_root, '02_research_and_standards', 'official-doc-manifest.yaml');
  const content = fs.readFileSync(manifest_path, 'utf8');
  assert.match(content, /rule_id: stack_standards_mirror/);
  assert.match(content, /rule_id: human_centred_design_authority/);
  assert.match(content, /rule_id: wai_aria_interaction_patterns/);
  assert.match(content, /rule_id: cursor_subagents_delegation/);
  assert.match(content, /research_notes:/);
  const official_or_industry = (content.match(/authority: (official_docs|industry_standard)/g) || []).length;
  assert.ok(official_or_industry >= 2, 'phase 02 research manifest should have at least 2 official_docs or industry_standard rules');
});

test('phase 02 manifest and README cover every external authority used by the standards snapshot', () => {
  const phase_dir = path.join(phases_root, '02_research_and_standards');
  const manifest = YAML.parse(fs.readFileSync(path.join(phase_dir, 'official-doc-manifest.yaml'), 'utf8'));
  const readme = fs.readFileSync(path.join(phase_dir, 'README.md'), 'utf8');
  const snapshot = YAML.parse(fs.readFileSync(
    path.join(package_root, 'docs/delivery/research/standards-snapshot.yaml'),
    'utf8',
  ));
  const manifest_cache_paths = new Set(
    (manifest.rules || []).flatMap((rule) => [
      ...(rule.toolkit_cache_path ? [rule.toolkit_cache_path] : []),
      ...(rule.toolkit_cache_paths || []),
    ]),
  );
  const external_standards = (snapshot.standards || []).filter(
    (standard) => ['official_docs', 'industry_standard'].includes(standard.source_type),
  );

  assert.equal(external_standards.length, 20);
  for (const standard of external_standards) {
    assert.ok(
      manifest_cache_paths.has(standard.toolkit_cache_path),
      `${standard.standard_id} cache is absent from the canonical phase 02 manifest`,
    );
    assert.ok(
      readme.includes(standard.toolkit_cache_path),
      `${standard.standard_id} cache is absent from the generated phase 02 README`,
    );
  }
});

test('generated phase contracts leave managed header insertion to the installer', () => {
  const contracts_root = path.join(
    package_root,
    'packages/delivery-os-plugin/skills/delivery-router/references/phase-output-contracts',
  );
  for (const phase_id of PHASES) {
    const content = fs.readFileSync(path.join(contracts_root, `${phase_id}.md`), 'utf8');
    assert.doesNotMatch(content, /@delivery-os\/managed/);
    assert.match(content, /^# Phase /);
  }
});

test('phase 03 manifest includes ISO 29148 requirements cache', () => {
  const manifest_path = path.join(phases_root, '03_future_state_journeys_features', 'official-doc-manifest.yaml');
  const content = fs.readFileSync(manifest_path, 'utf8');
  assert.match(content, /rule_id: requirements_traceability/);
  assert.match(content, /iso-29148-requirements\.md/);
});

test('PHASES array places discovery before research per ISO 9241-210 order', () => {
  const discovery_index = PHASES.indexOf('01_discovery_current_state');
  const research_index = PHASES.indexOf('02_research_and_standards');
  assert.ok(discovery_index >= 0 && research_index >= 0);
  assert.ok(discovery_index < research_index, 'discovery must precede research in PHASES');
});
test('phases 01–13 manifests include cursor_subagents_delegation', () => {
  for (const phase_id of PHASES) {
    if (phase_id === '00_project_setup') continue;
    const manifest_path = path.join(phases_root, phase_id, 'official-doc-manifest.yaml');
    const content = fs.readFileSync(manifest_path, 'utf8');
    assert.match(content, /rule_id: cursor_subagents_delegation/, `${phase_id} manifest missing cursor_subagents_delegation`);
  }
});

test('interview domain catalog documents why for every question', () => {
  const result = validate_interview_domain_catalog(package_root);
  assert.equal(result.valid, true, result.errors.join('\n'));
});

test('phase PO guides with interviews include Why we ask for each domain', () => {
  for (const phase_id of PHASES) {
    const interview_path = path.join(phases_root, phase_id, 'interview-gate.yaml');
    if (!fs.existsSync(interview_path)) continue;
    const interview = fs.readFileSync(interview_path, 'utf8');
    if (!interview.includes('seed_questions:')) continue;

    const po_guide_path = path.join(phases_root, phase_id, 'product-owner-guide.md');
    const content = fs.readFileSync(po_guide_path, 'utf8');
    assert.match(content, /## Interview gate/, `${phase_id} PO guide missing interview gate section`);
    assert.match(content, /\*\*Why we ask:\*\*/, `${phase_id} PO guide missing per-question Why we ask`);
    assert.doesNotMatch(content, /Why we ask:\*\* Confirmed answer required before phase work proceeds\./, `${phase_id} PO guide has fallback why without catalog entry`);
  }
});

test('validate_phase_doc_prose passes offline for all phase docs', () => {
  const result = validate_phase_doc_prose();
  assert.equal(result.valid, true, result.errors.join('\n'));
});

test('phase README official-doc sections cite manifest rules with cache paths', () => {
  for (const phase_id of PHASES) {
    const readme_path = path.join(phases_root, phase_id, 'README.md');
    const content = fs.readFileSync(readme_path, 'utf8');
    assert.doesNotMatch(content, /Industry standards — WCAG 2\.2, ISO 9241-210/);
    assert.match(content, /Per-rule fetched excerpts/);
  }
});

test('validate_phase_doc_cache passes for all external manifest rules', () => {
  const result = validate_phase_doc_cache();
  assert.equal(result.valid, true, result.errors.join('\n'));
  assert.ok(result.external_rules >= 20);
});

test('each phase README links subagents and product owner guide', () => {
  for (const phase_id of PHASES) {
    const readme_path = path.join(phases_root, phase_id, 'README.md');
    const content = fs.readFileSync(readme_path, 'utf8');
    assert.match(content, /subagents\//, `${phase_id} README missing subagents link`);
    assert.match(content, /product-owner-guide\.md/, `${phase_id} README missing PO guide link`);
    assert.match(content, /[`']phases\/[^`']+\/subagents\/[`']/, `${phase_id} README missing subagents artifact`);
  }
});

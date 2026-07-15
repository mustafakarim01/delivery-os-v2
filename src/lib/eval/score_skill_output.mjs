import fs from 'node:fs';
import path from 'node:path';

const SKILL_EVAL_TARGETS = [
  'delivery-approval',
  'delivery-ui-ux-review',
  'delivery-journey-artifacts',
  'delivery-implementation',
  'delivery-viability-audit',
];

export function load_skill_bundle(skill_root) {
  const skill_md_path = path.join(skill_root, 'SKILL.md');
  const skill_md = fs.existsSync(skill_md_path) ? fs.readFileSync(skill_md_path, 'utf8') : '';
  const references = {};
  const scripts = {};
  const assets = {};
  const references_root = path.join(skill_root, 'references');
  const scripts_root = path.join(skill_root, 'scripts');
  const assets_root = path.join(skill_root, 'assets');

  if (fs.existsSync(references_root)) {
    for (const entry of fs.readdirSync(references_root)) {
      const absolute = path.join(references_root, entry);
      if (fs.statSync(absolute).isFile()) {
        references[entry] = fs.readFileSync(absolute, 'utf8');
      }
    }
  }

  if (fs.existsSync(scripts_root)) {
    for (const entry of fs.readdirSync(scripts_root)) {
      const absolute = path.join(scripts_root, entry);
      if (fs.statSync(absolute).isFile()) {
        scripts[entry] = fs.readFileSync(absolute, 'utf8');
      }
    }
  }

  if (fs.existsSync(assets_root)) {
    for (const entry of fs.readdirSync(assets_root)) {
      const absolute = path.join(assets_root, entry);
      if (fs.statSync(absolute).isFile()) {
        assets[entry] = fs.readFileSync(absolute, 'utf8');
      }
    }
  }

  return { skill_md, references, scripts, assets };
}

export function score_skill_structural(bundle, eval_case) {
  const combined = [
    bundle.skill_md,
    ...Object.values(bundle.references),
    ...Object.values(bundle.scripts),
    ...Object.keys(bundle.references).map((name) => `references/${name}`),
    ...Object.keys(bundle.scripts).map((name) => `scripts/${name}`),
    ...Object.keys(bundle.assets || {}).map((name) => `assets/${name}`),
  ].join('\n').toLowerCase();

  const results = [];
  for (const assertion of eval_case.assertions) {
    const normalized = assertion.toLowerCase();
    let passed = false;
    let evidence = '';

    if (normalized.includes('skill.md documents frame.io review loop')) {
      passed = combined.includes('frame.io review loop') || /frame\.io review loop/i.test(bundle.skill_md);
      evidence = passed ? 'frame.io loop documented' : 'missing loop section';
    } else if (normalized.includes('skill bundle mentions fetch_frameio_comments') || normalized.includes('fetch_frameio_comments.mjs')) {
      passed = combined.includes('fetch_frameio_comments.mjs');
      evidence = passed ? 'fetch script referenced in bundle' : 'missing fetch script reference';
    } else if (normalized.includes('forbids folder-as-review-id') || normalized.includes('placeholder reconciliation')) {
      passed = combined.includes('do not substitute a folder id')
        || combined.includes('folder id')
        || combined.includes('pending_manual_reconciliation');
      evidence = passed ? 'folder-id guardrails documented' : 'missing folder-id guardrails';
    } else if (normalized.includes('skill.md requires yaml reconciliation')) {
      passed = combined.includes('.yaml') && (combined.includes('yaml required') || combined.includes('<manifest-basename>.yaml'));
      evidence = passed ? 'YAML reconciliation required' : 'missing YAML requirement';
    } else if (normalized.includes('orders fix and re-record before frame.io re-upload')
      || normalized.includes('fix and re-record before')) {
      passed = combined.includes('recording_sha256') && combined.includes('upload a new frame.io version');
      evidence = passed ? 'fix/re-record before re-upload documented' : 'missing ordering rule';
    } else if (normalized.includes('grade-all before implemented')) {
      passed = combined.includes('grade-all') && combined.includes('implemented');
      evidence = passed ? 'grade-all before implemented documented' : 'missing grade-all gate';
    } else if (normalized.includes('push_frameio_package.mjs')) {
      passed = Boolean(bundle.scripts['push_frameio_package.mjs']);
      evidence = passed ? 'push script exists' : 'missing push script';
    } else if (normalized.includes('wcag') || normalized.includes('accessibility')) {
      passed = combined.includes('wcag') || combined.includes('accessibility');
      evidence = passed ? 'accessibility referenced' : 'missing accessibility';
    } else if (normalized.includes('desktop and mobile')) {
      passed = combined.includes('desktop') && combined.includes('mobile');
      evidence = passed ? 'viewport coverage documented' : 'missing viewport coverage';
    } else if (normalized.includes('wcag-aa-checklist.md exists')) {
      passed = Boolean(bundle.references['wcag-aa-checklist.md']);
      evidence = passed ? 'checklist reference exists' : 'missing checklist reference';
    } else if (normalized.includes('validate_wcag_aa.mjs exists')) {
      passed = Boolean(bundle.scripts['validate_wcag_aa.mjs']);
      evidence = passed ? 'wcag validator exists' : 'missing wcag validator';
    } else if (normalized.includes('visual-review-rubric.yaml')) {
      passed = combined.includes('visual-review-rubric.yaml');
      evidence = passed ? 'rubric referenced' : 'missing rubric reference';
    } else if (normalized.includes('four journey artifact types')) {
      passed = ['journey_markdown', 'journey_visual_flow', 'journey_pdf', 'walkthrough_video']
        .every((type) => combined.includes(type));
      evidence = passed ? 'four artifact types listed' : 'missing artifact type';
    } else if (normalized.includes('validate_pdf_semantics.mjs exists')) {
      passed = Boolean(bundle.scripts['validate_pdf_semantics.mjs']);
      evidence = passed ? 'pdf validator exists' : 'missing pdf validator';
    } else if (normalized.includes('forbids raw pipe-table')) {
      passed = combined.includes('pipe-table') || combined.includes('pipe table');
      evidence = passed ? 'pipe-table rule documented' : 'missing pipe-table rule';
    } else if (normalized.includes('walkthrough_video screencast')) {
      passed = combined.includes('walkthrough_video') && combined.includes('screencast');
      evidence = passed ? 'screencast standard documented' : 'missing screencast standard';
    } else if (normalized.includes('implementation-trace.yaml')) {
      passed = combined.includes('implementation-trace.yaml');
      evidence = passed ? 'trace artifact referenced' : 'missing trace artifact';
    } else if (normalized.includes('run_theme_check.mjs exists')) {
      passed = Boolean(bundle.scripts['run_theme_check.mjs']);
      evidence = passed ? 'theme check script exists' : 'missing theme check script';
    } else if (normalized.includes('theme check for shopify')) {
      passed = combined.includes('theme check') || combined.includes('theme_check');
      evidence = passed ? 'theme check documented' : 'missing theme check doc';
    } else if (normalized.includes('delivery-os validate')) {
      passed = combined.includes('delivery-os validate') || combined.includes('delivery-os iteration-close');
      evidence = passed ? 'validate loop documented' : 'missing validate loop';
    } else if (normalized.includes('read-only until phase 3')) {
      passed = combined.includes('read-only until phase 3');
      evidence = passed ? 'read-only gate documented' : 'missing read-only gate';
    } else if (normalized.includes('assets/paste-prompt.md exists')) {
      passed = Boolean(bundle.assets?.['paste-prompt.md']);
      evidence = passed ? 'paste prompt asset exists' : 'missing paste prompt asset';
    } else if (normalized.includes('delivery-os audit viability')) {
      passed = combined.includes('delivery-os audit viability');
      evidence = passed ? 'audit viability CLI documented' : 'missing audit viability CLI';
    } else if (normalized.includes('forbids zero comments as frame.io signoff') || normalized.includes('zero comments')) {
      passed = combined.includes('zero comments') && (combined.includes('signoff') || combined.includes('sign-off'));
      evidence = passed ? 'zero-comment signoff guard documented' : 'missing zero-comment guard';
    } else if (normalized.includes('validator_gap') || normalized.includes('viability_gap') || normalized.includes('false_pass')) {
      passed = combined.includes('validator_gap') && combined.includes('viability_gap') && combined.includes('false_pass');
      evidence = passed ? 'finding types documented' : 'missing finding type taxonomy';
    } else if (normalized.includes('validation-mode router')) {
      passed = combined.includes('validation-mode router') || combined.includes('--validation-mode router');
      evidence = passed ? 'router validation mode documented' : 'missing router validation mode';
    } else {
      passed = combined.includes(normalized.slice(0, 24));
      evidence = passed ? 'keyword match' : 'no match';
    }

    results.push({ assertion, passed, evidence });
  }

  return results;
}

export function skill_eval_targets() {
  return SKILL_EVAL_TARGETS;
}

export function count_passed(results) {
  return results.filter((item) => item.passed).length;
}

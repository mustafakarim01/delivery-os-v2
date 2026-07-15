#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PHASES, PHASE_LABELS } from '../src/lib/governance/phases.mjs';
import { PHASE_REQUIRED_EVIDENCE } from '../src/lib/governance/phase_evidence.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contracts_dir = path.join(
  package_root,
  'packages',
  'delivery-os-plugin',
  'skills',
  'delivery-router',
  'references',
  'phase-output-contracts',
);

const PHASE_NOTES = {
  '00_project_setup': {
    done: [
      'delivery.config.yaml scaffolded and validated',
      'progress.yaml and registry.yaml initialized',
      'Cursor plugin installed via delivery-os install-plugin',
      'Adapter locked after setup wizard completes',
    ],
    validation: ['delivery-os validate', 'delivery-os doctor'],
  },
  '02_research_and_standards': {
    done: [
      'Stack standards documented with official doc citations',
      'Research artifacts registered in progress.yaml evidence',
    ],
    validation: ['delivery-os validate'],
  },
  '01_discovery_current_state': {
    done: [
      'Existing systems map and critical journeys catalog approved',
      'Customer flow gap report closed (no unregistered operational flows)',
      'Current-state journey docs approved per registry journey',
      'Interview blocking questions resolved',
    ],
    validation: [
      'delivery-os validate --validation-mode ci',
      'delivery-os approve --phase 01_discovery_current_state',
    ],
  },
  '03_future_state_journeys_features': {
    done: [
      'Future-state journey docs and visual flows drafted',
      'Registry journeys/features aligned with internal narrative',
      'future-state-spec.yaml has non-empty journey_specs and feature_specs for every registry entry',
      'Registry journey count matches critical-journeys catalog',
      'Stakeholder confirmation deferred to workplace validation phase',
    ],
    validation: ['delivery-os app-surface validate', 'delivery-os validate --validation-mode ci'],
  },
  '04_workplace_journey_validation': {
    done: [
      'On-site workplace meeting completed at client location',
      'Every registry journey validated for business flow and physical flow',
      'Critical journeys catalog fully mapped with no orphans',
    ],
    validation: [
      'delivery-os workplace-validation status',
      'delivery-os validate',
      'delivery-os approve --phase 04_workplace_journey_validation',
    ],
  },
  '05_prototype_planning': {
    done: [
      'Prototype scope and route plan documented',
      'Journey artifact plan covers non-waived registry journeys',
    ],
    validation: ['delivery-os validate'],
  },
  '06_prototype_build': {
    done: [
      'Prototype routes implemented on Herd .test domain',
      'Journey markdown and walkthrough artifacts registered where required',
    ],
    validation: ['delivery-os validate'],
  },
  '07_prototype_visual_ux_review': {
    done: [
      'Desktop and mobile prototype screenshots registered for every registry journey that requires media (boundary journeys use boundary_review in the rubric)',
      'Accessibility report registered (accessibility_report)',
      'Visual review rubric completed at docs/delivery/reviews/visual-review-rubric.yaml',
      'Frame.io package uploaded when Frame.io is enabled',
    ],
    mcp: [
      'Open Herd URL from brief (browser_navigate)',
      'Capture desktop and mobile screenshots per journey',
    ],
    frameio: true,
    validation: ['delivery-os validate', 'delivery-os frameio doctor'],
    extra_validation_commands: [
      'node .cursor/skills/delivery-ui-ux-review/scripts/validate_wcag_aa.mjs --project-root .',
    ],
  },
  '08_prototype_approval': {
    done: [
      'frameio_review evidence with live-verified IDs',
      'feedback_reconciliation with reconciled: true and review_closed: true',
      'Client and product-owner signoff booleans set on final reconciliation',
    ],
    frameio: true,
    validation: ['delivery-os validate', 'delivery-os frameio doctor'],
  },
  '09_implementation_planning': {
    done: [
      'Implementation plan artifacts approved',
      'Upstream prototype approval verified',
    ],
    validation: ['delivery-os validate'],
  },
  '10_implementation': {
    done: [
      'Implementation evidence registered (tests, github checks)',
      'Journey coverage matches approved future state',
    ],
    validation: ['delivery-os validate'],
  },
  '11_refactor_and_code_quality_review': {
    done: [
      'Refactor review artifacts and quality gates documented',
      'No unresolved blocking issues for production review',
    ],
    validation: ['delivery-os validate'],
  },
  '12_production_visual_ux_review': {
    done: [
      'Production desktop and mobile evidence captured',
      'Visual rubric and accessibility review complete on production Herd URL',
    ],
    mcp: ['browser_navigate to production Herd URL', 'Capture desktop and mobile screenshots'],
    frameio: true,
    validation: ['delivery-os validate', 'delivery-os frameio doctor'],
    extra_validation_commands: [
      'node .cursor/skills/delivery-ui-ux-review/scripts/validate_wcag_aa.mjs --project-root . --phase 12_production_visual_ux_review',
    ],
  },
  '13_client_handoff': {
    done: [
      'client-handoff.yaml package complete with all non-waived journeys',
      'Final approvals and unresolved issues documented',
    ],
    validation: ['delivery-os validate'],
  },
};

function build_contract(phase_id) {
  const label = PHASE_LABELS[phase_id] || phase_id;
  const notes = PHASE_NOTES[phase_id] || { done: ['Phase artifacts and evidence registered'], validation: ['delivery-os validate'] };
  const requirements = PHASE_REQUIRED_EVIDENCE[phase_id];
  const lines = [
    `# Phase ${phase_id.replace(/^\d+_/, '').replace(/_/g, ' ')} — ${label} output contract`,
    '',
    `Canonical human guide: \`phases/${phase_id}/README.md\``,
    '',
    '## Done looks like',
    '',
    ...notes.done.map((item) => `- ${item}`),
  ];

  if (requirements?.evidence_requirements?.length) {
    lines.push('', '## Required evidence types');
    for (const requirement of requirements.evidence_requirements) {
      lines.push(`- ${requirement.requirement_id}: ${requirement.types.join(', ')}`);
    }
  }

  if (requirements?.required_journey_artifact_types?.length) {
    lines.push('', '## Required journey artifacts');
    for (const artifact_type of requirements.required_journey_artifact_types) {
      lines.push(`- ${artifact_type}`);
    }
  }

  if (notes.mcp?.length) {
    lines.push('', '## Required MCP actions', '');
    notes.mcp.forEach((item, index) => lines.push(`${index + 1}. ${item}`));
  }

  if (notes.frameio) {
    lines.push(
      '',
      '## Frame.io workflow',
      '',
      '1. Build stakeholder package locally (PDF + walkthrough per non-waived journey)',
      '2. Upload current package to Frame.io and register `frameio_review` evidence with live-verified IDs',
      '3. Ask user to review and add comments in Frame.io',
      '4. Fetch live comments via Frame.io V4 API or official MCP',
      '5. Scaffold eval cases: `delivery-os frameio scaffold-eval --reconciliation <path>.yaml`',
      '6. Resolve pin context for every comment: `delivery-os frameio pin-context --reconciliation <path>.yaml`',
      '7. Run pin-aware triage interview per comment; confirm with `delivery-os frameio triage-confirm` only after PO confirms expected_output and assertions',
      '8. Reconcile each thread in `docs/delivery/evidence/frameio-comment-reconciliation/<manifest-basename>.yaml` (YAML required)',
      '9. Before marking any comment `implemented`, run `delivery-os frameio grade-all --reconciliation <path> --status implemented`',
      '10. If changes are required: fix work, re-record walkthroughs, verify `recording_sha256` changed, then upload new Frame.io version',
      '11. Repeat steps 4-10 until stakeholder confirms no more reviews are needed',
      '12. Wait for explicit PO confirmation in chat before `review_closed: true` or `delivery-os approve`',
      '13. Register final reconciliation with `--reconciled --review-closed --client-signoff-obtained --product-owner-signoff-obtained`',
      '',
      'Never re-upload Frame.io without implementing feedback and passing mechanical grading.',
    );
  }

  lines.push(
    '',
    '## Validation loop',
    '',
    '```bash',
    ...notes.validation.map((cmd) => `node scripts/delivery-os.mjs ${cmd.replace(/^delivery-os /, '')}`),
    ...(notes.extra_validation_commands || []),
    '```',
    '',
    'Only proceed when validation passes or blockers are explicitly remediated.',
  );

  return `${lines.join('\n')}\n`;
}

fs.mkdirSync(contracts_dir, { recursive: true });
for (const phase_id of PHASES) {
  const file_path = path.join(contracts_dir, `${phase_id}.md`);
  fs.writeFileSync(file_path, build_contract(phase_id));
}
console.log(`generated ${PHASES.length} phase output contracts in ${contracts_dir}`);

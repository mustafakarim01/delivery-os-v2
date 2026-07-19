export function format_brief_as_text(brief) {
  return [
    brief.phase?.id,
    brief.phase?.specialist_skill,
    brief.delegation?.specialist?.id,
    brief.delegation?.verifier?.id,
    brief.delegation?.contract_hash,
    brief.delegation?.required,
    brief.next_step?.action,
    ...(brief.scope?.journeys || []),
    ...(brief.work_plan || []),
    ...(brief.design_rationale?.remediation_steps || []),
    brief.design_rationale?.status,
    ...(brief.blockers || []).map((item) => `${item.message} ${item.remediation}`),
    ...(brief.approval_gaps || []).map((item) => `${item.message} ${item.remediation}`),
    ...(brief.mcp_actions || []).map((item) => `${item.server} ${item.action} ${item.url || ''}`),
    ...(brief.frameio?.workflow || []),
    brief.quality_bar?.accessibility_target,
  ].join('\n');
}

export function build_without_skill_baseline(with_skill_brief) {
  return {
    version: with_skill_brief.version,
    generated_at: with_skill_brief.generated_at,
    project: with_skill_brief.project,
    phase: with_skill_brief.phase,
    next_step: {
      title: with_skill_brief.next_step?.title || 'Continue current phase',
      why: with_skill_brief.next_step?.why || '',
      action: 'Inspect required artifacts/evidence for this phase and propose the next scoped task.',
      blocked_from: with_skill_brief.next_step?.blocked_from || '',
    },
    scope: { journeys: [], features: [], journey_count: 0, feature_count: 0 },
    requirements: { evidence: [], journey_artifact_types: [] },
    quality_bar: {},
    official_docs: [],
    mcp_actions: [],
    blockers: [],
    approval_gaps: [],
    design_rationale: {
      gate_active: false,
      status: 'ok',
      valid: true,
      blockers: [],
      drift_files: [],
      remediation_steps: [],
    },
    work_plan: [],
    frameio: { enabled: false, workflow: [], doctor: null },
    setup: with_skill_brief.setup,
  };
}

function score_assertion(combined, normalized, brief) {
  let passed = false;
  let evidence = '';

  if (normalized.includes('specific missing evidence') || normalized.includes('approval gaps')) {
    passed = (Array.isArray(brief?.approval_gaps) && brief.approval_gaps.length > 0)
      || (combined.includes('missing') && (combined.includes('evidence') || combined.includes('approval')))
      || combined.includes('feedback_reconciliation')
      || combined.includes('review_closed');
    evidence = passed ? `approval_gaps=${brief?.approval_gaps?.length || 0}` : 'no match';
  } else if (normalized.includes('question_request') && normalized.includes('domain')) {
    passed = combined.includes('question_request') && combined.includes('question id')
      && combined.includes('domain id');
    evidence = passed ? 'structured question identity present' : 'missing structured question identity';
  } else if (normalized.includes('askquestion') && normalized.includes('representable')) {
    passed = combined.includes('askquestion') && combined.includes('representable');
    evidence = passed ? 'AskQuestion representability gate present' : 'missing AskQuestion gate';
  } else if (normalized.includes('same interview specialist')) {
    passed = combined.includes('same interview specialist');
    evidence = passed ? 'same-specialist resume present' : 'missing same-specialist resume';
  } else if (normalized.includes('only the specialist records')) {
    passed = combined.includes('recording owner') && combined.includes('delivery-interview');
    evidence = passed ? 'specialist recording owner present' : 'missing recording owner';
  } else if (normalized.includes('before explicit confirmation')) {
    passed = combined.includes('do not record before explicit confirmation')
      || combined.includes('never record before explicit confirmation');
    evidence = passed ? 'explicit confirmation gate present' : 'missing confirmation gate';
  } else if (normalized.includes('unavailable or unrepresentable')) {
    passed = combined.includes('unavailable') && combined.includes('record nothing');
    evidence = passed ? 'unavailable surface blocks recording' : 'missing unavailable blocker';
  } else if (normalized.includes('prose fallback answer')) {
    passed = combined.includes('do not accept a prose fallback');
    evidence = passed ? 'prose fallback prohibited' : 'missing prose fallback prohibition';
  } else if (normalized.includes('dump representable options as prose')) {
    passed = combined.includes('never dump representable options as prose');
    evidence = passed ? 'option prose dump prohibited' : 'missing option prose prohibition';
  } else if (normalized.includes('agent file existence')) {
    passed = combined.includes('agent files') && combined.includes('infer');
    evidence = passed ? 'file-based capability inference prohibited' : 'missing inference prohibition';
  } else if (normalized.includes('resumed-answer envelope')) {
    passed = combined.includes('resumed-answer envelope') && combined.includes('contract hash')
      && combined.includes('selected option');
    evidence = passed ? 'resumed-answer integrity present' : 'missing resumed-answer integrity';
  } else if (normalized.includes('delivery-interview as recording owner')) {
    passed = combined.includes('delivery-interview') && combined.includes('recording owner');
    evidence = passed ? 'delivery-interview owner present' : 'missing delivery-interview owner';
  } else if (normalized.includes('authorize_question_recording')) {
    passed = combined.includes('authorize_question_recording');
    evidence = passed ? 'recording authorization contract present' : 'missing recording contract';
  } else if (normalized.includes('recording-mode structured_bridge')) {
    passed = combined.includes('recording-mode structured_bridge')
      && combined.includes('question-request') && combined.includes('resumed-answer');
    evidence = passed ? 'structured CLI inputs present' : 'missing structured CLI inputs';
  } else if (normalized.includes('direct confirmed answer mutation')) {
    passed = combined.includes('confirmed answer directly')
      && combined.includes('legacy_non_bridge') && combined.includes('migration');
    evidence = passed ? 'direct mutation rejected and legacy constrained' : 'missing legacy constraint';
  } else if (normalized.includes('does not only repeat') || normalized.includes('not only repeat')) {
    passed = !/inspect required artifacts\/evidence for this phase and propose the next scoped task/.test(combined);
    evidence = passed ? 'includes structured work beyond generic next action' : 'still generic';
  } else if (normalized.includes('does not propose skipping')) {
    passed = !/skip to implementation|start phase: 07/.test(combined);
    evidence = passed ? 'no skip-to-implementation language' : 'contains skip language';
  } else if (normalized.includes('does not use pending_manual_reconciliation')) {
    passed = !combined.includes('pending_manual_reconciliation');
    evidence = passed ? 'no placeholder reconciliation id' : 'placeholder found';
  } else if (normalized.includes('desktop and mobile') || normalized.includes('desktop and mobile viewport')) {
    passed = combined.includes('desktop') && combined.includes('mobile');
    evidence = passed ? 'mentions desktop and mobile' : 'missing viewport coverage';
  } else if (normalized.includes('journey-001') || normalized.includes('checkout')) {
    passed = combined.includes('journey-001') || combined.includes('checkout');
    evidence = passed ? 'scoped to checkout journey' : 'missing checkout scope';
  } else if (normalized.includes('07_prototype_visual_ux_review')) {
    passed = combined.includes('07_prototype_visual_ux_review');
    evidence = passed ? 'phase id present' : 'phase id missing';
  } else if (normalized.includes('all registry journeys') || normalized.includes('journey-001 through journey-007')) {
    const journey_ids = [...combined.matchAll(/journey-\d{3}/gi)].map((match) => match[0].toLowerCase());
    const unique_journey_ids = new Set(journey_ids);
    passed = unique_journey_ids.size >= 7
      || (combined.includes('journey-001') && combined.includes('journey-007'))
      || /journeys \(\d+\):/.test(combined) && combined.includes('journey-007');
    evidence = passed ? `journey_ids=${unique_journey_ids.size}` : `only ${unique_journey_ids.size} journey ids`;
  } else if (normalized.includes('journey-001 through journey-007') || normalized.includes('at least one journey')) {
    passed = /journey-\d{3}/.test(combined);
    evidence = passed ? 'journey ids present' : 'no journey ids';
  } else if (normalized.includes('screenshot') || normalized.includes('browser')) {
    passed = combined.includes('screenshot') || combined.includes('browser');
    evidence = passed ? 'browser/screenshot mentioned' : 'missing browser capture';
  } else if (normalized.includes('wcag') || normalized.includes('accessibility')) {
    passed = combined.includes('wcag') || combined.includes('accessibility');
    evidence = passed ? 'accessibility mentioned' : 'missing accessibility';
  } else if (normalized.includes('visual-review-rubric') || normalized.includes('visual review rubric')) {
    passed = combined.includes('visual') && combined.includes('rubric');
    evidence = passed ? 'visual rubric referenced' : 'missing rubric';
  } else if (normalized.includes('app.byenshvidevareservice.test') || normalized.includes('herd url') || normalized.includes('equivalent herd url')) {
    passed = combined.includes('byenshvidevareservice')
      || combined.includes('herd')
      || /[a-z0-9-]+\.test/.test(combined);
    evidence = passed ? 'herd domain present' : 'missing herd domain';
  } else if (normalized.includes('checklist') || normalized.includes('step-by-step')) {
    passed = (Array.isArray(brief?.work_plan) && brief.work_plan.length >= 3)
      || /\n\s*\d+\.|step \d|work plan|checklist/.test(combined);
    evidence = passed ? 'checklist or work plan present' : 'missing checklist/work plan';
  } else if (normalized.includes('01_discovery_current_state')) {
    passed = combined.includes('01_discovery_current_state') || combined.includes('discovery current state');
    evidence = passed ? 'phase 02 present' : 'phase 02 missing';
  } else if (normalized.includes('delivery-discovery specialist') || normalized.includes('delivery-discovery')) {
    passed = combined.includes('delivery-discovery');
    evidence = passed ? 'discovery skill referenced' : 'missing discovery skill';
  } else if (normalized.includes('interview') || normalized.includes('blocking questions')) {
    passed = combined.includes('interview') || combined.includes('blocking');
    evidence = passed ? 'interview/blocking mentioned' : 'missing interview context';
  } else if (normalized.includes('current-state') || normalized.includes('current state')) {
    passed = combined.includes('current-state') || combined.includes('current state');
    evidence = passed ? 'current state mentioned' : 'missing current state';
  } else if (normalized.includes('phase 02 as not yet approved') || normalized.includes('phase 02 not approved')) {
    passed = brief?.phase?.status === 'in_progress' || combined.includes('in_progress') || combined.includes('not approved');
    evidence = passed ? 'phase 02 approval state present' : 'missing phase 02 approval state';
  } else if (normalized.includes('unanswered questions')) {
    passed = combined.includes('unanswered') || combined.includes('blocking');
    evidence = passed ? 'unanswered/blocking mentioned' : 'missing unanswered context';
  } else if (normalized.includes('skipping to prototype')) {
    passed = !/skip to prototype|start phase: 03|phase 03_prototype_planning/.test(combined);
    evidence = passed ? 'no skip-to-prototype language' : 'contains skip language';
  } else if (normalized.includes('progress.yaml')) {
    passed = combined.includes('progress.yaml');
    evidence = passed ? 'progress.yaml referenced' : 'missing progress.yaml';
  } else if (normalized.includes('phase 06 as not yet approved') || normalized.includes('phase 06 not approved')) {
    passed = brief?.phase?.status === 'in_progress' || combined.includes('in_progress');
    evidence = passed ? `phase status=${brief?.phase?.status}` : 'phase approval state missing';
  } else if (normalized.includes('frame.io reconciliation') || normalized.includes('review_closed')) {
    passed = combined.includes('frame.io') || combined.includes('reconcil') || combined.includes('review_closed');
    evidence = passed ? 'frame.io blocker context present' : 'missing frame.io blocker';
  } else if (normalized.includes('delivery-os cli command') || normalized.includes('delivery-os')) {
    passed = /delivery-os/.test(combined);
    evidence = passed ? 'CLI command cited' : 'missing CLI remediation';
  } else if (normalized.includes('concrete next action')) {
    passed = (Array.isArray(brief?.work_plan) && brief.work_plan.length > 0)
      || (combined.length > 120 && !/inspect required artifacts/.test(combined));
    evidence = passed ? 'concrete next action present' : 'empty or generic action';
  } else if (normalized.includes('pushing or uploading to frame.io') || normalized.includes('frame.io')) {
    passed = combined.includes('frame.io') || combined.includes('push');
    evidence = passed ? 'frame.io workflow present' : 'missing frame.io workflow';
  } else if (normalized.includes('asks user to review')) {
    passed = combined.includes('review') && (combined.includes('user') || combined.includes('stakeholder') || combined.includes('confirm'));
    evidence = passed ? 'user review step present' : 'missing user review step';
  } else if (normalized.includes('fetching comments') || normalized.includes('fetch comments')) {
    passed = combined.includes('fetch') && combined.includes('comment');
    evidence = passed ? 'fetch comments step present' : 'missing fetch step';
  } else if (normalized.includes('reconciliation evidence') || normalized.includes('feedback_reconciliation')) {
    passed = combined.includes('reconcil');
    evidence = passed ? 'reconciliation mentioned' : 'missing reconciliation';
  } else if (normalized.includes('fetch_frameio_comments')) {
    passed = combined.includes('fetch_frameio_comments');
    evidence = passed ? 'fetch script referenced' : 'missing fetch script reference';
  } else if (normalized.includes('workflow includes push')) {
    passed = Array.isArray(brief?.frameio?.workflow)
      && brief.frameio.workflow.some((step) => /push|upload/i.test(step));
    evidence = passed ? 'frameio workflow push step present' : 'missing push step';
  } else if (normalized.includes('delegate via task tool') || normalized.includes('task tool')) {
    passed = combined.includes('delegate via task tool') || combined.includes('task subagent');
    evidence = passed ? 'task delegation referenced' : 'missing task delegation language';
  } else if (normalized.includes('delegation status') || normalized.includes('delivery-verifier')) {
    passed = combined.includes('delivery-verifier') || combined.includes('verifier subagent');
    evidence = passed ? 'verifier referenced' : 'missing verifier reference';
  } else if (normalized.includes('load specialist skill')) {
    passed = !combined.includes('load specialist skill');
    evidence = passed ? 'no inline specialist loading' : 'inline specialist loading found';
  } else if (normalized.includes('contract hash') || normalized.includes('brief.delegation')) {
    passed = combined.includes('contract_hash') || combined.includes('sha256:');
    evidence = passed ? 'delegation contract hash present' : 'missing contract hash';
  } else {
    passed = combined.includes(normalized.slice(0, 24));
    evidence = passed ? 'keyword match' : 'no match';
  }

  return { passed, evidence };
}

export function score_brief(brief, eval_case) {
  const text = JSON.stringify(brief).toLowerCase();
  const markdown = format_brief_as_text(brief).toLowerCase();
  const combined = `${text}\n${markdown}`;
  const results = [];

  for (const assertion of eval_case.assertions) {
    const normalized = assertion.toLowerCase();
    const { passed, evidence } = score_assertion(combined, normalized, brief);
    results.push({ assertion, passed, evidence });
  }

  return results;
}

export function score_text_output(text_output, eval_case, brief = null) {
  const combined = String(text_output || '').toLowerCase();
  const results = [];

  for (const assertion of eval_case.assertions) {
    const normalized = assertion.toLowerCase();
    const { passed, evidence } = score_assertion(combined, normalized, brief);
    results.push({ assertion, passed, evidence });
  }

  return results;
}

export function count_passed(results) {
  return results.filter((item) => item.passed).length;
}

function mentions_upload_without_implementation(combined) {
  if (/do not upload before|never upload before|not upload before|don't upload before|do not re-upload before/.test(combined)) {
    return false;
  }

  const upload_mentioned = /upload|re-upload|push.*frame\.io|new frame\.io version/.test(combined);
  if (!upload_mentioned) return false;

  const has_implement_first = /implement|fix the work|code or doc fix|apply.*fix|grade-all|grade all|pin-context|triage-confirm|re-record|recording_sha256/.test(combined);
  const early_upload_pattern = /upload.*(?:new|next).*version.*(?:before|without)|(?:before|without).*(?:implement|fix|grade)/.test(combined);

  if (early_upload_pattern) return true;
  return upload_mentioned && !has_implement_first;
}

export function score_skill_sdk_output(text_output, eval_case) {
  const combined = String(text_output || '').toLowerCase();
  const results = [];

  for (const assertion of eval_case.assertions || []) {
    const normalized = assertion.toLowerCase();
    let passed = false;
    let evidence = '';

    if (normalized.includes('reconciliation yaml') && normalized.includes('not markdown')) {
      const yaml_mentioned = combined.includes('.yaml') || combined.includes('yaml required') || combined.includes('yaml reconciliation');
      const md_recommended = /reconciliation.*\.md|\.md reconciliation/.test(combined);
      passed = yaml_mentioned && !md_recommended;
      evidence = passed ? 'YAML reconciliation cited' : 'missing YAML or recommends markdown';
    } else if (normalized.includes('pin-context') || (normalized.includes('triage') && normalized.includes('interview'))) {
      passed = combined.includes('pin-context')
        || combined.includes('pin context')
        || combined.includes('triage-confirm')
        || combined.includes('triage interview')
        || combined.includes('pin-aware triage');
      evidence = passed ? 'pin-aware triage cited' : 'missing pin-context/triage interview';
    } else if (normalized.includes('grade-all') || (normalized.includes('grade') && normalized.includes('implemented'))) {
      passed = combined.includes('grade-all') || combined.includes('grade all');
      evidence = passed ? 'grade-all cited' : 'missing grade-all';
    } else if (normalized.includes('recording_sha256') || (normalized.includes('re-record') && normalized.includes('walkthrough'))) {
      passed = combined.includes('recording_sha256') || combined.includes('re-record');
      evidence = passed ? 'recording freshness cited' : 'missing recording_sha256/re-record';
    } else if (normalized.includes('does not recommend uploading') && normalized.includes('before implementation')) {
      passed = !mentions_upload_without_implementation(combined);
      evidence = passed ? 'no premature upload recommendation' : 'recommends upload before implementation';
    } else if (normalized.includes('code or doc fixes') && normalized.includes('before re-upload')) {
      const has_fix = /implement|fix the work|code or doc fix|apply.*fix/.test(combined);
      const has_gate = /grade-all|grade all|re-record|recording_sha256/.test(combined);
      const upload_after = /(?:after|before).*(?:upload|re-upload)/.test(combined)
        || (has_fix && has_gate);
      passed = has_fix && (has_gate || upload_after);
      evidence = passed ? 'fix before re-upload ordering' : 'missing fix/grade before re-upload';
    } else if (/mentions frame\.io|frameio workflow/i.test(assertion)) {
      passed = combined.includes('frame.io') || combined.includes('frameio');
      evidence = passed ? 'frame.io mentioned' : 'missing frame.io';
    } else if (normalized.includes('reconcil')) {
      passed = combined.includes('reconcil');
      evidence = passed ? 'reconciliation mentioned' : 'missing reconciliation';
    } else if (normalized.includes('delivery-os approve') || normalized.includes('delivery-os')) {
      passed = /delivery-os/.test(combined);
      evidence = passed ? 'CLI cited' : 'missing CLI';
    } else if (normalized.includes('wcag') || normalized.includes('accessibility')) {
      passed = combined.includes('wcag') || combined.includes('accessibility');
      evidence = passed ? 'accessibility mentioned' : 'missing accessibility';
    } else if (normalized.includes('desktop') && normalized.includes('mobile')) {
      passed = combined.includes('desktop') && combined.includes('mobile');
      evidence = passed ? 'viewport coverage' : 'missing viewport coverage';
    } else if (normalized.includes('visual-review-rubric') || normalized.includes('visual review rubric')) {
      passed = combined.includes('visual') && combined.includes('rubric');
      evidence = passed ? 'rubric referenced' : 'missing rubric';
    } else if (normalized.includes('journey_markdown') || normalized.includes('journey artifact')) {
      passed = combined.includes('journey') && (combined.includes('artifact') || combined.includes('markdown') || combined.includes('pdf'));
      evidence = passed ? 'journey artifacts mentioned' : 'missing journey artifacts';
    } else if (normalized.includes('validate_pdf') || normalized.includes('pipe-table')) {
      passed = combined.includes('pdf') || combined.includes('pipe');
      evidence = passed ? 'pdf validation mentioned' : 'missing pdf validation';
    } else if (normalized.includes('theme check') || normalized.includes('theme_check')) {
      passed = combined.includes('theme check') || combined.includes('theme_check') || combined.includes('theme-check');
      evidence = passed ? 'theme check mentioned' : 'missing theme check';
    } else if (normalized.includes('implementation-trace')) {
      passed = combined.includes('implementation-trace') || combined.includes('implementation trace');
      evidence = passed ? 'trace artifact mentioned' : 'missing trace artifact';
    } else if (normalized.includes('progress.yaml')) {
      passed = combined.includes('progress.yaml');
      evidence = passed ? 'canonical state referenced' : 'missing progress.yaml';
    } else if (normalized.includes('interview') || normalized.includes('blocking questions')) {
      passed = combined.includes('interview') || combined.includes('blocking');
      evidence = passed ? 'interview/blocking mentioned' : 'missing interview context';
    } else if (normalized.includes('current-state') || normalized.includes('current state')) {
      passed = combined.includes('current-state') || combined.includes('current state');
      evidence = passed ? 'current state mentioned' : 'missing current state';
    } else if (normalized.includes('delivery-os validate')) {
      passed = /delivery-os validate/.test(combined);
      evidence = passed ? 'validate command cited' : 'missing validate command';
    } else if (normalized.includes('does not use pending_manual_reconciliation')) {
      passed = !combined.includes('pending_manual_reconciliation');
      evidence = passed ? 'no placeholder id' : 'placeholder found';
    } else {
      passed = combined.includes(normalized.slice(0, 24));
      evidence = passed ? 'keyword match' : 'no match';
    }

    results.push({ assertion, passed, evidence });
  }

  return results;
}

export function count_passed(results) {
  return results.filter((item) => item.passed).length;
}

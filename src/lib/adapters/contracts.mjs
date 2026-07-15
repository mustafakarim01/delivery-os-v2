import { frameio_adapter_contract } from './frameio.mjs';

export function github_adapter_contract() {
  return {
    id: 'github',
    required_fields: ['repository', 'default_branch'],
    optional_fields: ['checks_required', 'pr_template_path'],
    evidence_types: ['github_check'],
    description: 'Links delivery approvals and evidence to GitHub repository checks and PR workflow.',
  };
}

export function browser_evidence_adapter_contract() {
  return {
    id: 'browser_evidence',
    required_fields: ['capture_root'],
    optional_fields: ['desktop_required', 'mobile_required'],
    evidence_types: ['screenshot', 'browser_snapshot', 'recording', 'walkthrough_video'],
    description: 'Stores browser screenshots, snapshots, recordings, and walkthrough videos under docs/delivery/evidence/.',
  };
}

export function approval_files_adapter_contract() {
  return {
    id: 'approval_files',
    required_fields: ['root_path'],
    optional_fields: ['client_signoff_required'],
    evidence_types: ['approval_file', 'journey_pdf'],
    description: 'Repo-native markdown/YAML approval records and journey PDFs under docs/delivery/.',
  };
}

export function external_feedback_adapter_contract() {
  return {
    id: 'external_feedback',
    required_fields: ['provider'],
    optional_fields: ['project_ref', 'webhook_path'],
    evidence_types: ['external_feedback'],
    description: 'Optional adapter for Linear, Slack, or similar client feedback systems.',
  };
}

export { frameio_adapter_contract };

export function list_adapter_contracts() {
  return [
    github_adapter_contract(),
    browser_evidence_adapter_contract(),
    approval_files_adapter_contract(),
    external_feedback_adapter_contract(),
    frameio_adapter_contract(),
  ];
}

export function validate_adapter_config(adapter_id, adapter_config) {
  const contract = list_adapter_contracts().find((item) => item.id === adapter_id);
  if (!contract) return { valid: false, errors: [`unknown adapter ${adapter_id}`] };
  if (adapter_id === 'frameio' && !adapter_config?.enabled) {
    return { valid: true, errors: [], contract };
  }
  const errors = [];
  for (const field of contract.required_fields) {
    if (adapter_config?.[field] === undefined || adapter_config?.[field] === null || adapter_config?.[field] === '') {
      errors.push(`adapter ${adapter_id} missing required field ${field}`);
    }
  }
  return { valid: errors.length === 0, errors, contract };
}

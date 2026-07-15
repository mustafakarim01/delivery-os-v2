import { JOURNEY_REQUIRED_ARTIFACT_TYPES } from './journey_artifacts.mjs';
import { FEATURE_REQUIRED_ARTIFACT_TYPES } from './feature_artifacts.mjs';

export const EVIDENCE_TYPES = new Set([
  'screenshot',
  'recording',
  'browser_snapshot',
  'test_result',
  'approval_file',
  'github_check',
  'external_feedback',
  'accessibility_report',
  'frameio_review',
  'feedback_reconciliation',
  'po_chat_audit',
  'viability_audit_report',
  ...JOURNEY_REQUIRED_ARTIFACT_TYPES,
  ...FEATURE_REQUIRED_ARTIFACT_TYPES,
]);

export function is_known_evidence_type(type) {
  return EVIDENCE_TYPES.has(type);
}

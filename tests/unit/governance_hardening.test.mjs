import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  po_chat_audit_gate_errors,
  load_po_chat_audit_document,
} from '../../src/lib/governance/po_chat_audit.mjs';
import { viability_audit_gate_errors } from '../../src/lib/governance/viability_audit_gate.mjs';
import { validate_full_journey_media_required } from '../../src/lib/governance/handoff_media.mjs';
import { detect_false_pass_findings, FALSE_PASS_PATTERNS } from '../../src/lib/audit/viability_audit.mjs';

test('FALSE_PASS_PATTERNS includes FP-001 through FP-006', () => {
  const ids = FALSE_PASS_PATTERNS.map((pattern) => pattern.id);
  for (let index = 1; index <= 6; index += 1) {
    assert.ok(ids.includes(`FP-00${index}`), `missing FP-00${index}`);
  }
});

test('po_chat_audit_gate_errors requires evidence for client-facing phase', () => {
  const progress = {
    evidence: [],
    phases: { '08_prototype_approval': { status: 'approved' } },
  };
  const errors = po_chat_audit_gate_errors(progress, '/tmp', '08_prototype_approval');
  assert.match(errors.join('\n'), /missing po_chat_audit/);
});

test('load_po_chat_audit_document validates schema', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'po-chat-audit-'));
  const audit_path = path.join(temp_dir, 'po-chat-audit.yaml');
  fs.writeFileSync(audit_path, `artifact_role: po_chat_audit
confirmed_at: "2026-07-13T10:00:00.000Z"
confirmed_by: product_owner
confirmation_scope:
  phase_id: 08_prototype_approval
confirmation_prompt_hash: sha256:${'a'.repeat(64)}
`);
  const loaded = load_po_chat_audit_document(temp_dir, 'po-chat-audit.yaml');
  assert.equal(loaded.ok, true);
});

test('viability_audit_gate_errors blocks phase 12 without report', () => {
  const progress = { evidence: [] };
  const errors = viability_audit_gate_errors(progress, '/tmp', '12_production_visual_ux_review');
  assert.match(errors.join('\n'), /missing viability_audit_report/);
});

test('validate_full_journey_media_required rejects missing media when configured', () => {
  const progress = { evidence: [], project: { current_phase: '13_client_handoff' } };
  const registry = { journeys: { 'Journey-001-example': { title: 'Example' } } };
  const config = { handoff: { require_full_journey_media: true } };
  const result = validate_full_journey_media_required(progress, registry, config, {
    phase_id: '13_client_handoff',
  });
  assert.equal(result.valid, false);
  assert.match(result.errors.join('\n'), /Journey-001-example/);
});

test('detect_false_pass_findings flags Frame.io signoff without po_chat_audit', () => {
  const progress = {
    phases: {},
    evidence: [
      {
        type: 'feedback_reconciliation',
        path: 'reconciliation.yaml',
        scope: {
          phase: '08_prototype_approval',
          review_closed: true,
          po_explicit_approval: true,
        },
      },
    ],
  };
  const findings = detect_false_pass_findings({
    progress,
    project_root: '/tmp',
    config: {},
    registry: null,
  });
  assert.ok(findings.some((finding) => finding.false_pass_pattern_id === 'FP-001'));
});

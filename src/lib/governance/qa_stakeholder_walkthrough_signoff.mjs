import fs from 'node:fs';
import path from 'node:path';

import { read_yaml } from '../schema/loader.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { normalize_registry } from './registry.mjs';
import { resolve_repo_path } from '../utils/paths.mjs';

/**
 * @param {object} progress
 * @param {string} journey_id
 * @returns {boolean}
 */
function video_is_waived(progress, journey_id) {
  const metadata = progress?.journeys?.[journey_id]?.exception_metadata;
  if (!metadata || metadata.exception_kind !== 'boundary_only') return false;
  const waived = metadata.waive_required_artifact_types;
  return Array.isArray(waived) && waived.includes('walkthrough_video');
}

/**
 * @param {string} root_path
 * @param {{ config?: object | null, phase_id?: string }} [options]
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validate_stakeholder_walkthrough_signoffs(root_path, options = {}) {
  const errors = [];
  const layout = detect_layout_from_disk(root_path, options.config ?? null);
  const registry = normalize_registry(read_yaml(layout.registry_abs()) || { journeys: {} });
  const progress = read_yaml(layout.progress_abs()) || { journeys: {} };
  const phase_id = options.phase_id || '13_client_handoff';
  const phase_status = progress?.phases?.[phase_id]?.status;

  if (!['approved', 'in_progress'].includes(phase_status)) {
    return { valid: true, errors: [] };
  }

  for (const [journey_id, journey] of Object.entries(registry.journeys || {})) {
    if (video_is_waived(progress, journey_id)) continue;

    const signoff_path = resolve_repo_path(
      root_path,
      path.posix.join(
        layout.journey_review_dir_rel(journey_id, journey?.title),
        'stakeholder-walkthrough-signoff.yaml',
      ),
    );

    if (!fs.existsSync(signoff_path)) {
      errors.push(`${journey_id} missing stakeholder-walkthrough-signoff.yaml before ${phase_id} approval`);
      continue;
    }

    const signoff = read_yaml(signoff_path);
    if (signoff?.po_explicit_video_approval !== true) {
      errors.push(`${journey_id} stakeholder-walkthrough-signoff.yaml requires po_explicit_video_approval: true`);
    }
  }

  return { valid: errors.length === 0, errors };
}

export const SETUP_MODE_IDS = ['light', 'standard', 'full'];

export const SETUP_MODE_PROFILES = {
  light: {
    label: 'Light internal project bootstrap',
    skip_frameio: true,
    frameio_enabled: false,
    install_enforcement: false,
    pre_commit: false,
    run_legacy_intake: false,
    seed_interview: false,
    interview_domain_limit: 3,
    require_adapter_lock: false,
  },
  standard: {
    label: 'Standard governed client project',
    skip_frameio: false,
    frameio_enabled: null,
    install_enforcement: true,
    pre_commit: null,
    run_legacy_intake: true,
    seed_interview: true,
    interview_domain_limit: null,
    require_adapter_lock: true,
  },
  full: {
    label: 'Full governed client project with Frame.io and enforcement',
    skip_frameio: false,
    frameio_enabled: true,
    install_enforcement: true,
    pre_commit: true,
    run_legacy_intake: true,
    seed_interview: true,
    interview_domain_limit: null,
    require_adapter_lock: true,
  },
};

export function resolve_setup_mode(mode_id) {
  const normalized = String(mode_id || 'standard').toLowerCase();
  if (!SETUP_MODE_IDS.includes(normalized)) {
    throw new Error(`unsupported setup mode ${mode_id}; expected light|standard|full`);
  }
  return { id: normalized, ...SETUP_MODE_PROFILES[normalized] };
}

export function apply_setup_mode_to_options(options, mode_profile) {
  const merged = { ...options, setup_mode: mode_profile.id };
  merged.skip_frameio = mode_profile.skip_frameio;
  if (mode_profile.frameio_enabled !== null) {
    merged.frameio_enabled = mode_profile.frameio_enabled;
  }
  merged.install_enforcement = mode_profile.install_enforcement;
  if (mode_profile.pre_commit !== null) {
    merged.pre_commit = mode_profile.pre_commit;
  }
  merged.run_legacy_intake = mode_profile.run_legacy_intake;
  merged.seed_interview = mode_profile.seed_interview;
  merged.interview_domain_limit = mode_profile.interview_domain_limit;
  merged.require_adapter_lock = mode_profile.require_adapter_lock;
  return merged;
}

#!/usr/bin/env node
/**
 * Apply granular official_doc_refs to all app.a-brain feature artifacts
 * and align future-state-spec feature_specs.
 */
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

const repo_root = path.resolve(process.argv[2] || path.join(process.cwd(), '..', 'app.a-brain'));
const retrieved_on = '2026-07-10';

const feature_refs = {
  'Feature-001': {
    journey_id: 'Journey-001',
    refs: [
      {
        topic: 'Fortify registration views',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/fortify#registration',
        standard_id: 'std-laravel-fortify-registration',
        retrieved_on,
        implementation_rule: 'Gate /register unless a pending invitation code is present; render Inertia register view with invitation context.',
      },
      {
        topic: 'Fortify customizing user creation',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/fortify#customizing-user-authentication',
        standard_id: 'std-laravel-fortify-customization',
        retrieved_on,
        implementation_rule: 'CreateNewUser validates invitation_code and email match before creating the user.',
      },
      {
        topic: 'Fortify email verification',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/fortify#email-verification',
        standard_id: 'std-laravel-fortify-email-verification',
        retrieved_on,
        implementation_rule: 'Keep email verification enabled for new accounts when required by config.',
      },
      {
        topic: 'Fortify two-factor authentication and passkeys',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/fortify#two-factor-authentication',
        standard_id: 'std-laravel-fortify-2fa',
        retrieved_on,
        implementation_rule: '2FA and passkey login remain available after account creation per config/fortify.php.',
      },
    ],
  },
  'Feature-002': {
    journey_id: 'Journey-002',
    refs: [
      {
        topic: 'Spatie Laravel multitenancy',
        source_type: 'official_docs',
        source_url: 'https://spatie.be/docs/laravel-multitenancy/v4',
        standard_id: 'std-spatie-multitenancy',
        retrieved_on,
        implementation_rule: 'Each team is an isolated tenant; workspace models extend TenantModel.',
      },
      {
        topic: 'Spatie switching tenants',
        source_type: 'official_docs',
        source_url: 'https://spatie.be/docs/laravel-multitenancy/v4/basic-usage/switching-tenants',
        standard_id: 'std-spatie-multitenancy-switching',
        retrieved_on,
        implementation_rule: 'Team switcher updates tenant context and /{team-slug}/ URLs without cross-team leaks.',
      },
      {
        topic: 'Laravel middleware',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/middleware',
        standard_id: 'std-laravel-middleware',
        retrieved_on,
        implementation_rule: 'EnsureTeamMembership middleware blocks cross-team workspace access.',
      },
    ],
  },
  'Feature-003': {
    journey_id: 'Journey-003',
    refs: [
      {
        topic: 'Laravel authorization policies',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/authorization#creating-policies',
        standard_id: 'std-laravel-policies',
        retrieved_on,
        implementation_rule: 'TeamPolicy enforces owner/admin/member gates on invite and role mutations.',
      },
      {
        topic: 'Laravel validation',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/validation',
        standard_id: 'std-laravel-validation',
        retrieved_on,
        implementation_rule: 'Invitation forms return field-level validation errors for email and role inputs.',
      },
      {
        topic: 'Inertia.js with Vue 3 pages',
        source_type: 'official_docs',
        source_url: 'https://inertiajs.com/',
        standard_id: 'std-inertia-vue',
        retrieved_on,
        implementation_rule: 'Team settings invite modal uses Inertia forms with preserved validation state.',
      },
    ],
  },
  'Feature-004': {
    journey_id: 'Journey-004',
    refs: [
      {
        topic: 'Laravel AI SDK provider configuration',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/ai-sdk',
        standard_id: 'std-laravel-ai-sdk',
        retrieved_on,
        implementation_rule: 'AiProviderConfig is tenant-scoped with per-team API keys and provider slugs.',
      },
      {
        topic: 'OpenAI list models API',
        source_type: 'official_docs',
        source_url: 'https://platform.openai.com/docs/api-reference/models/list',
        standard_id: 'std-openai-list-models',
        retrieved_on,
        implementation_rule: 'OpenAI provider setup discovers available models via list models endpoint.',
      },
      {
        topic: 'xAI language models API',
        source_type: 'official_docs',
        source_url: 'https://docs.x.ai/developers/rest-api-reference/inference/models',
        standard_id: 'std-xai-models-api',
        retrieved_on,
        implementation_rule: 'xAI provider setup discovers Grok models via xAI models endpoint.',
      },
    ],
  },
  'Feature-005': {
    journey_id: 'Journey-005',
    refs: [
      {
        topic: 'Timely API',
        source_type: 'official_docs',
        source_url: 'https://dev.timelyapp.com',
        standard_id: 'std-timely-api',
        retrieved_on,
        implementation_rule: 'Timely OAuth connection and sync follow Timely API contracts.',
      },
      {
        topic: 'Laravel queues and jobs',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/queues',
        standard_id: 'std-laravel-queues',
        retrieved_on,
        implementation_rule: 'Hourly Timely sync runs as a queued job with tenant context.',
      },
      {
        topic: 'Laravel AI SDK sub-agents',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/ai-sdk#sub-agents',
        standard_id: 'std-laravel-ai-sdk-subagents',
        retrieved_on,
        implementation_rule: 'Chat orchestrator routes Timely questions to the Timely specialist sub-agent.',
      },
    ],
  },
  'Feature-006': {
    journey_id: 'Journey-006',
    refs: [
      {
        topic: 'Laravel queues and jobs',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/queues',
        standard_id: 'std-laravel-queues',
        retrieved_on,
        implementation_rule: 'Hourly eRegnskab sync runs as a queued job with tenant context.',
      },
      {
        topic: 'Laravel encryption',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/encryption',
        standard_id: 'std-laravel-encryption',
        retrieved_on,
        implementation_rule: 'eRegnskab API keys are stored encrypted on tenant connection models.',
      },
      {
        topic: 'Spatie Laravel multitenancy',
        source_type: 'official_docs',
        source_url: 'https://spatie.be/docs/laravel-multitenancy/v4',
        standard_id: 'std-spatie-multitenancy',
        retrieved_on,
        implementation_rule: 'Connection credentials and synced data remain tenant-scoped.',
      },
    ],
  },
  'Feature-007': {
    journey_id: 'Journey-007',
    refs: [
      {
        topic: 'Google Ads API',
        source_type: 'official_docs',
        source_url: 'https://developers.google.com/google-ads/api/docs/start',
        standard_id: 'std-google-ads-api',
        retrieved_on,
        implementation_rule: 'Google Ads OAuth connection follows the official getting-started flow.',
      },
      {
        topic: 'Laravel encryption',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/encryption',
        standard_id: 'std-laravel-encryption',
        retrieved_on,
        implementation_rule: 'OAuth tokens are stored encrypted on the tenant connection model.',
      },
    ],
  },
  'Feature-008': {
    journey_id: 'Journey-008',
    refs: [
      {
        topic: 'Meta Marketing API',
        source_type: 'official_docs',
        source_url: 'https://developers.facebook.com/docs/marketing-apis',
        standard_id: 'std-meta-marketing-api',
        retrieved_on,
        implementation_rule: 'Meta OAuth connection and insights tools follow Marketing API docs.',
      },
      {
        topic: 'Laravel encryption',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/encryption',
        standard_id: 'std-laravel-encryption',
        retrieved_on,
        implementation_rule: 'OAuth tokens are stored encrypted on the tenant connection model.',
      },
    ],
  },
  'Feature-009': {
    journey_id: 'Journey-009',
    refs: [
      {
        topic: 'Laravel filesystem and uploads',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/filesystem',
        standard_id: 'std-laravel-filesystem',
        retrieved_on,
        implementation_rule: 'Document uploads use tenant-scoped storage paths and visibility rules.',
      },
      {
        topic: 'smalot/pdfparser',
        source_type: 'official_docs',
        source_url: 'https://github.com/smalot/pdfparser',
        standard_id: 'std-smalot-pdfparser',
        retrieved_on,
        implementation_rule: 'PDF text extraction runs through smalot/pdfparser in queued jobs.',
      },
      {
        topic: 'PHPOffice PHPWord',
        source_type: 'official_docs',
        source_url: 'https://phpword.readthedocs.io/en/latest/',
        standard_id: 'std-phpword',
        retrieved_on,
        implementation_rule: 'DOC and DOCX text extraction runs through PHPWord in queued jobs.',
      },
      {
        topic: 'Laravel authorization policies',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/authorization#creating-policies',
        standard_id: 'std-laravel-policies',
        retrieved_on,
        implementation_rule: 'DocumentPolicy controls team-scoped document access.',
      },
    ],
  },
  'Feature-010': {
    journey_id: 'Journey-010',
    refs: [
      {
        topic: 'Laravel AI SDK streaming chat',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/ai-sdk',
        standard_id: 'std-laravel-ai-streaming',
        retrieved_on,
        implementation_rule: 'Chat replies stream over SSE with cancel support in the browser.',
      },
      {
        topic: 'Laravel AI SDK sub-agents',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/ai-sdk#sub-agents',
        standard_id: 'std-laravel-ai-sdk-subagents',
        retrieved_on,
        implementation_rule: 'ChatOrchestratorAgent routes integration questions to specialist sub-agents.',
      },
      {
        topic: 'Inertia.js with Vue 3 pages',
        source_type: 'official_docs',
        source_url: 'https://inertiajs.com/',
        standard_id: 'std-inertia-vue',
        retrieved_on,
        implementation_rule: 'Chat UI uses Inertia pages with shared workspace props.',
      },
      {
        topic: 'Accessibility target WCAG 2.2 AA',
        source_type: 'industry_standard',
        source_url: 'https://www.w3.org/TR/WCAG22/',
        standard_id: 'std-wcag-22-aa',
        retrieved_on,
        implementation_rule: 'Chat streaming UI meets WCAG 2.2 AA for forms, focus, and status updates.',
      },
    ],
  },
  'Feature-011': {
    journey_id: 'Journey-011',
    refs: [
      {
        topic: 'Inertia.js with Vue 3 pages',
        source_type: 'official_docs',
        source_url: 'https://inertiajs.com/',
        standard_id: 'std-inertia-vue',
        retrieved_on,
        implementation_rule: 'Widget dashboard and pin-from-chat flows use Inertia pages and forms.',
      },
      {
        topic: 'Chart.js visualizations',
        source_type: 'official_docs',
        source_url: 'https://www.chartjs.org',
        standard_id: 'std-chartjs',
        retrieved_on,
        implementation_rule: 'Widgets render charts with Chart.js and vue-chartjs.',
      },
      {
        topic: 'Laravel queues and jobs',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/queues',
        standard_id: 'std-laravel-queues',
        retrieved_on,
        implementation_rule: 'Widget refresh and CSV export run through queued tenant-scoped jobs.',
      },
    ],
  },
  'Feature-012': {
    journey_id: 'Journey-012',
    refs: [
      {
        topic: 'Laravel AI SDK',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/ai-sdk',
        standard_id: 'std-laravel-ai-sdk',
        retrieved_on,
        implementation_rule: 'Side-by-side comparison uses the same tenant provider configs as chat.',
      },
      {
        topic: 'OpenAI Responses API',
        source_type: 'official_docs',
        source_url: 'https://platform.openai.com/docs/api-reference/responses',
        standard_id: 'std-openai-responses-api',
        retrieved_on,
        implementation_rule: 'Comparison runs invoke Responses API contracts for configured providers.',
      },
    ],
  },
  'Feature-013': {
    journey_id: 'Journey-013',
    refs: [
      {
        topic: 'Laravel filesystem and uploads',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/filesystem',
        standard_id: 'std-laravel-filesystem',
        retrieved_on,
        implementation_rule: 'Logo and favicon uploads store assets on the landlord team record.',
      },
      {
        topic: 'Inertia.js with Vue 3 pages',
        source_type: 'official_docs',
        source_url: 'https://inertiajs.com/',
        standard_id: 'std-inertia-vue',
        retrieved_on,
        implementation_rule: 'Branding settings use Inertia forms with shared tenant branding props.',
      },
      {
        topic: 'Laravel validation',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/validation',
        standard_id: 'std-laravel-validation',
        retrieved_on,
        implementation_rule: 'Branding form validates file types and brand name constraints inline.',
      },
    ],
  },
  'Feature-014': {
    journey_id: 'Journey-014',
    refs: [
      {
        topic: 'Laravel middleware',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/middleware',
        standard_id: 'std-laravel-middleware',
        retrieved_on,
        implementation_rule: 'Landlord /admin/tenants routes require EnsureSuperAdmin middleware.',
      },
      {
        topic: 'Laravel authorization policies',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/authorization#creating-policies',
        standard_id: 'std-laravel-policies',
        retrieved_on,
        implementation_rule: 'Super-admin suspend action blocks team switch and workspace access.',
      },
      {
        topic: 'Spatie Laravel multitenancy',
        source_type: 'official_docs',
        source_url: 'https://spatie.be/docs/laravel-multitenancy/v4',
        standard_id: 'std-spatie-multitenancy',
        retrieved_on,
        implementation_rule: 'Tenant management operates on landlord teams while respecting tenant isolation.',
      },
    ],
  },
  'Feature-015': {
    journey_id: 'Journey-015',
    refs: [
      {
        topic: 'Laravel session',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/session',
        standard_id: 'std-laravel-session',
        retrieved_on,
        implementation_rule: 'Impersonation state persists in session with explicit start/stop markers.',
      },
      {
        topic: 'Laravel middleware',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/middleware',
        standard_id: 'std-laravel-middleware',
        retrieved_on,
        implementation_rule: 'Impersonation middleware shows audit banner and scopes mutations to target tenant.',
      },
    ],
  },
  'Feature-016': {
    journey_id: 'Journey-016',
    refs: [
      {
        topic: 'Laravel queues and jobs',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/queues',
        standard_id: 'std-laravel-queues',
        retrieved_on,
        implementation_rule: 'Profile and team export jobs run asynchronously with secure download links.',
      },
      {
        topic: 'GDPR data subject rights baseline',
        source_type: 'industry_standard',
        source_url: 'https://gdpr-info.eu/',
        standard_id: 'std-gdpr-baseline',
        retrieved_on,
        implementation_rule: 'Exports support data portability; retention copy remains subject to legal review.',
      },
      {
        topic: 'Laravel filesystem and uploads',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/filesystem',
        standard_id: 'std-laravel-filesystem',
        retrieved_on,
        implementation_rule: 'Export archives are stored on configured disks with time-limited access.',
      },
    ],
  },
  'Feature-017': {
    journey_id: 'Journey-017',
    refs: [
      {
        topic: 'Laravel localization',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/localization',
        standard_id: 'std-laravel-localization',
        retrieved_on,
        implementation_rule: 'Default locale da with English available via session switcher.',
      },
      {
        topic: 'Laravel session',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/session',
        standard_id: 'std-laravel-session',
        retrieved_on,
        implementation_rule: 'Locale preference persists in session across workspace navigation.',
      },
      {
        topic: 'Accessibility target WCAG 2.2 AA',
        source_type: 'industry_standard',
        source_url: 'https://www.w3.org/TR/WCAG22/',
        standard_id: 'std-wcag-22-aa',
        retrieved_on,
        implementation_rule: 'Locale switcher is keyboard accessible with visible focus and labels.',
      },
    ],
  },
  'Feature-018': {
    journey_id: 'Journey-018',
    refs: [
      {
        topic: 'Laravel AI SDK',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/ai-sdk',
        standard_id: 'std-laravel-ai-sdk',
        retrieved_on,
        implementation_rule: 'UserAiPersona settings combine with team company skill in chat orchestration.',
      },
      {
        topic: 'Inertia.js with Vue 3 pages',
        source_type: 'official_docs',
        source_url: 'https://inertiajs.com/',
        standard_id: 'std-inertia-vue',
        retrieved_on,
        implementation_rule: 'Persona settings form uses Inertia with user-scoped persistence.',
      },
      {
        topic: 'Laravel validation',
        source_type: 'official_docs',
        source_url: 'https://laravel.com/docs/13.x/validation',
        standard_id: 'std-laravel-validation',
        retrieved_on,
        implementation_rule: 'Persona fields validate length and allowed tone presets inline.',
      },
    ],
  },
};

function list_feature_dirs(features_root) {
  return fs.readdirSync(features_root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^Feature-\d{3}/.test(entry.name))
    .map((entry) => path.join(features_root, entry.name));
}

function feature_id_from_dir(dir_name) {
  return dir_name.match(/^(Feature-\d{3})/)?.[1] || null;
}

function write_feature_refs(feature_dir, feature_id, journey_id, refs) {
  const doc = {
    artifact_role: 'feature_official_doc_refs',
    feature_id,
    journey_id,
    updated_at: new Date().toISOString(),
    official_doc_refs: refs,
  };
  const target = path.join(feature_dir, 'official-doc-refs.yaml');
  fs.writeFileSync(target, YAML.stringify(doc), 'utf8');
  return path.relative(repo_root, target);
}

function update_future_state_spec(future_state_path) {
  const spec = YAML.parse(fs.readFileSync(future_state_path, 'utf8'));
  for (const feature_spec of spec.feature_specs || []) {
    const mapping = feature_refs[feature_spec.feature_id];
    if (!mapping) continue;
    feature_spec.official_doc_refs = mapping.refs.map((ref) => ({ ...ref }));
  }
  for (const journey_spec of spec.journey_specs || []) {
    const primary_feature_id = Array.isArray(journey_spec.feature_ids)
      ? journey_spec.feature_ids[0]
      : null;
    const mapping = primary_feature_id ? feature_refs[primary_feature_id] : null;
    if (!mapping) continue;
    journey_spec.official_doc_refs = mapping.refs.map((ref) => ({ ...ref }));
  }
  fs.writeFileSync(future_state_path, YAML.stringify(spec), 'utf8');
}

const features_root = path.join(repo_root, 'docs/delivery/machine/features');
const future_state_path = path.join(repo_root, 'docs/delivery/machine/future-state/future-state-spec.yaml');
const written = [];

for (const feature_dir of list_feature_dirs(features_root)) {
  const feature_id = feature_id_from_dir(path.basename(feature_dir));
  const mapping = feature_refs[feature_id];
  if (!mapping) {
    console.error(`missing mapping for ${feature_id}`);
    process.exit(1);
  }
  written.push(write_feature_refs(feature_dir, feature_id, mapping.journey_id, mapping.refs));
}

update_future_state_spec(future_state_path);
written.push(path.relative(repo_root, future_state_path));

console.log(JSON.stringify({ ok: true, written }, null, 2));

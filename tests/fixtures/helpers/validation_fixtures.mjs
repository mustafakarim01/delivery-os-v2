import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { read_yaml, write_yaml } from '../../../src/lib/schema/loader.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

const MIN_VALID_SCREENSHOT_BYTES = 1_024;
const ONE_PIXEL_PNG_BASE64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO7ZxioAAAAASUVORK5CYII=';

function load_required_interview_domains() {
  const domains_path = path.join(package_root, 'packages/schemas/interview-domains.yaml');
  const domains_doc = YAML.parse(fs.readFileSync(domains_path, 'utf8'));
  return (domains_doc.domains || []).filter((domain) => domain.required !== false);
}

function question_id_for_index(index) {
  return `Q-${String(index + 1).padStart(3, '0')}`;
}

function create_confirmed_question(domain_doc, index, confirmed_by, confirmed_at) {
  return {
    id: question_id_for_index(index),
    domain: domain_doc.id,
    phase_id: domain_doc.phase_id || null,
    prompt: domain_doc.seed_questions?.[0] || `Fixture validation prompt for ${domain_doc.id}`,
    answer_state: 'confirmed',
    answer: `Confirmed fixture answer for ${domain_doc.id} with enough detail for validation gates.`,
    confirmed_by,
    confirmed_at,
    scope: {},
  };
}

export function build_complete_interview_state(options = {}) {
  const confirmed_by = options.confirmed_by || 'product_owner';
  const confirmed_at = options.confirmed_at || '2026-01-01T00:00:00.000Z';
  const required_domains = load_required_interview_domains();
  return {
    status: 'complete',
    domains: required_domains.map((domain) => domain.id),
    questions: required_domains.map((domain, index) =>
      create_confirmed_question(domain, index, confirmed_by, confirmed_at)),
    phase_interview_status: Object.fromEntries(
      [...new Set(required_domains.map((domain) => domain.phase_id).filter(Boolean))]
        .map((phase_id) => [phase_id, 'complete']),
    ),
  };
}

export function populate_complete_interview(progress_path, options = {}) {
  const progress = read_yaml(progress_path);
  progress.interview = build_complete_interview_state(options);
  write_yaml(progress_path, progress);
  return progress;
}

export function write_valid_png_fixture(file_path, options = {}) {
  const min_bytes = options.min_bytes || MIN_VALID_SCREENSHOT_BYTES;
  const png_bytes = Buffer.from(ONE_PIXEL_PNG_BASE64, 'base64');
  const target_size = Math.max(min_bytes, png_bytes.length);
  const padded_png_bytes = target_size === png_bytes.length
    ? png_bytes
    : Buffer.concat([png_bytes, Buffer.alloc(target_size - png_bytes.length, 0)]);
  fs.mkdirSync(path.dirname(file_path), { recursive: true });
  fs.writeFileSync(file_path, padded_png_bytes);
}

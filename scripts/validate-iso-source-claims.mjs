#!/usr/bin/env node
/**
 * Validate ISO industry-standard sources (alias — delegates to validate-verified-sources).
 */
export { validate_verified_sources as validate_iso_source_claims } from './validate-verified-sources.mjs';

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validate_verified_sources } from './validate-verified-sources.mjs';

export function format_iso_source_status({ skip_network, result }) {
  if (skip_network) {
    return 'validate:iso-sources ok (cache valid; online availability not checked)';
  }

  const attempted = Number(result.online_checks?.attempted || 0);
  const succeeded = Number(result.online_checks?.succeeded || 0);
  const warning_count = Number(result.online_checks?.warnings ?? result.warnings?.length ?? 0);

  if (attempted > 0 && succeeded === attempted) {
    return `validate:iso-sources ok (cache valid; online availability verified ${succeeded}/${attempted})`;
  }
  if (attempted > 0 && succeeded > 0) {
    return `validate:iso-sources ok (cache valid; online availability partially verified ${succeeded}/${attempted}; ${warning_count} warnings)`;
  }
  if (attempted > 0) {
    return `validate:iso-sources ok (cache valid; online availability unverified; 0/${attempted} checks succeeded; ${warning_count} warnings)`;
  }
  return 'validate:iso-sources ok (cache valid; online availability unverified; no successful online checks recorded)';
}

async function main() {
  const skip_network = process.argv.includes('--offline');
  const result = await validate_verified_sources({ skip_network });

  for (const warning of result.warnings) {
    console.warn(`WARN ${warning}`);
  }

  if (!result.valid) {
    for (const error of result.errors) {
      console.error(error);
    }
    process.exit(1);
  }

  console.log(format_iso_source_status({ skip_network, result }));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}

#!/usr/bin/env node
/**
 * Build all verified external source cache files (ISO, W3C, vendor).
 * Run: node scripts/build-verified-source-cache.mjs [--force] [--dry-run]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_FETCH_POLICY,
  VERIFIED_SOURCE_SPECS,
  build_verified_source_cache_file,
} from './lib/verified-source-fetch.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function parse_args(argv) {
  return {
    dry_run: argv.includes('--dry-run'),
    force: argv.includes('--force'),
  };
}

async function main() {
  const options = parse_args(process.argv.slice(2));
  let built = 0;
  let skipped = 0;

  for (const spec of VERIFIED_SOURCE_SPECS) {
    const target_path = path.join(package_root, spec.cache_path);
    const content = await build_verified_source_cache_file(spec, { policy: DEFAULT_FETCH_POLICY });

    if (!options.dry_run) {
      fs.mkdirSync(path.dirname(target_path), { recursive: true });
      if (!options.force && fs.existsSync(target_path)) {
        const existing = fs.readFileSync(target_path, 'utf8');
        if (existing === content) {
          skipped += 1;
          console.log(`skipped ${spec.source_id}`);
          continue;
        }
      }
      fs.writeFileSync(target_path, content);
    }

    built += 1;
    console.log(`built ${spec.source_id} -> ${spec.cache_path}`);
  }

  console.log(`build-verified-source-cache built=${built} skipped=${skipped}${options.dry_run ? ' (dry-run)' : ''}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

#!/usr/bin/env node
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { build_journey_yaml_from_spec } from '../../src/lib/governance/build_journey_yaml_from_spec.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const dry_run = process.argv.includes('--dry-run');
const report = build_journey_yaml_from_spec(root, { dry_run });
console.log(JSON.stringify(report, null, 2));
if (!report.ok || report.errors.length) process.exit(1);

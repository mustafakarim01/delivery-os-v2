#!/usr/bin/env node
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  run_setup_compliance_checks,
  write_compliance_report,
} from '../src/lib/compliance/setup_compliance.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const report_path = path.join(package_root, 'packages/official-docs/compliance-report.json');
const write_report = process.argv.includes('--write');

const report = run_setup_compliance_checks();
if (write_report) write_compliance_report(report, report_path);

console.log(JSON.stringify(report.summary, null, 2));
if (write_report) console.error(`Compliance report written to ${report_path}`);

if (!report.summary.ok) {
  const failures = report.checks.filter((check) => check.status === 'fail');
  for (const failure of failures) {
    console.error(`FAIL [${failure.id}] ${failure.message}`);
  }
  process.exit(1);
}

if (report.summary.warnings > 0) {
  const warnings = report.checks.filter((check) => check.status === 'warn');
  for (const warning of warnings) {
    console.error(`WARN [${warning.id}] ${warning.message}`);
  }
}

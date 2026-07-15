#!/usr/bin/env node
// @delivery-os/managed version=2.9.0
/**
 * Run Shopify Theme Check when Shopify CLI is available.
 * Usage: node scripts/run_theme_check.mjs [--path <theme-dir>]
 * Exit 0 on pass; exit 1 on failures or missing CLI.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const args = process.argv.slice(2);

function get_flag(name) {
  const index = args.indexOf(name);
  if (index === -1) return null;
  return args[index + 1] || null;
}

const theme_path = path.resolve(get_flag('--path') || process.cwd());

if (!fs.existsSync(theme_path)) {
  console.error(`theme path not found: ${theme_path}`);
  process.exit(1);
}

const shopify_cli = spawnSync('shopify', ['version'], { encoding: 'utf8' });
if (shopify_cli.status !== 0) {
  console.error('shopify CLI not found — install from https://shopify.dev/docs/api/shopify-cli');
  process.exit(1);
}

const result = spawnSync('shopify', ['theme', 'check', '--path', theme_path], {
  encoding: 'utf8',
  stdio: 'pipe',
});

if (result.stdout) process.stdout.write(result.stdout);
if (result.stderr) process.stderr.write(result.stderr);

if (result.status !== 0) {
  console.error('shopify theme check failed');
  process.exit(result.status || 1);
}

console.log('shopify theme check passed');

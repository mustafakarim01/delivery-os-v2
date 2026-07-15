#!/usr/bin/env node
// @delivery-os/managed version=2.9.0
/**
 * Validate journey PDFs or markdown sources do not contain raw markdown pipe-table artifacts.
 * Usage: node scripts/validate_pdf_semantics.mjs [--path <file-or-dir>]
 * Exit 0 when clean; exit 1 when raw pipe-table patterns are found.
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

const target_path = get_flag('--path') || process.cwd();
const pipe_table_pattern = /\|\s*[^|\n]+\s*\|\s*[^|\n]+\s*\|\s*\n\s*\|\s*[-:]+\s*\|/;
const inline_pipe_pattern = /\|\s*Actor\s*\|\s*Goal\s*\|.*\|\s*---\s*\|/i;

function scan_text(content, file_path) {
  const errors = [];
  if (pipe_table_pattern.test(content) || inline_pipe_pattern.test(content)) {
    errors.push(`${file_path}: raw markdown pipe-table artifact detected`);
  }
  return errors;
}

function extract_pdf_text(file_path) {
  const pdftotext = spawnSync('pdftotext', [file_path, '-'], { encoding: 'utf8' });
  if (pdftotext.status === 0 && pdftotext.stdout) return pdftotext.stdout;
  try {
    return fs.readFileSync(file_path, 'utf8');
  } catch {
    return '';
  }
}

function scan_file(file_path) {
  const ext = path.extname(file_path).toLowerCase();
  if (ext === '.pdf') {
    const text = extract_pdf_text(file_path);
    if (!text.trim()) {
      return [`${file_path}: unable to extract PDF text (install pdftotext for reliable checks)`];
    }
    return scan_text(text, file_path);
  }
  if (['.md', '.markdown', '.txt'].includes(ext)) {
    return scan_text(fs.readFileSync(file_path, 'utf8'), file_path);
  }
  return [];
}

function collect_files(input_path) {
  if (!fs.existsSync(input_path)) return [];
  const stat = fs.statSync(input_path);
  if (stat.isFile()) return [input_path];
  const files = [];
  for (const entry of fs.readdirSync(input_path, { withFileTypes: true })) {
    const absolute = path.join(input_path, entry.name);
    if (entry.isDirectory()) files.push(...collect_files(absolute));
    else if (/\.(pdf|md|markdown|txt)$/i.test(entry.name)) files.push(absolute);
  }
  return files;
}

const files = collect_files(path.resolve(target_path));
if (!files.length) {
  console.error(`no PDF or markdown files found under ${target_path}`);
  process.exit(1);
}

const all_errors = files.flatMap(scan_file);
if (all_errors.length) {
  for (const error of all_errors) console.error(error);
  process.exit(1);
}

console.log(`validate_pdf_semantics: ${files.length} file(s) passed`);

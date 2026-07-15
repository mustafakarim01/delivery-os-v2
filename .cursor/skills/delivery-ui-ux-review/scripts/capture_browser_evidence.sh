#!/usr/bin/env bash
# @delivery-os/managed version=2.9.0
# Validate browser evidence prerequisites from delivery-os brief.
# Does not drive the browser — use cursor-ide-browser MCP for capture.
# Usage: ./scripts/capture_browser_evidence.sh [--project-root <path>]
set -euo pipefail

project_root="."
if [[ "${1:-}" == "--project-root" ]]; then
  project_root="${2:-.}"
fi

cli_path="${project_root}/scripts/delivery-os.mjs"
if [[ ! -f "${cli_path}" ]]; then
  echo "capture_browser_evidence: ${cli_path} not found" >&2
  exit 1
fi

brief_json="$(node "${cli_path}" brief --json)"
herd_domain="$(printf '%s' "${brief_json}" | node -e "let d='';process.stdin.on('data',c=>d+=c);process.stdin.on('end',()=>{const b=JSON.parse(d);process.stdout.write(b.project?.herd_domain||'')})")"
phase_id="$(printf '%s' "${brief_json}" | node -e "let d='';process.stdin.on('data',c=>d+=c);process.stdin.on('end',()=>{const b=JSON.parse(d);process.stdout.write(b.phase?.id||'')})")"

if [[ -z "${herd_domain}" ]]; then
  echo "capture_browser_evidence: brief missing herd_domain — configure workspace registry" >&2
  exit 1
fi

screenshot_root="${project_root}/docs/delivery/evidence/prototype-screenshots"
echo "Phase: ${phase_id}"
echo "Herd URL: https://${herd_domain}"
echo "Use cursor-ide-browser MCP: browser_navigate → desktop + mobile screenshots per journey"
echo "Register evidence: delivery-os evidence add --type screenshot --viewport desktop|mobile"

if [[ ! -d "${screenshot_root}" ]]; then
  echo "capture_browser_evidence: missing ${screenshot_root}" >&2
  exit 1
fi

echo "capture_browser_evidence: prerequisites OK"

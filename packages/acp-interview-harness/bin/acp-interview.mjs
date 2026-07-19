#!/usr/bin/env node
/**
 * ACP interview harness — maps cursor/ask_question outcomes to Delivery OS
 * structured_bridge envelopes (DEC-011 deterministic recording path).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  build_question_request_from_catalog,
  build_resumed_answer_envelope,
  map_acp_ask_question_response,
  validate_question_request,
  validate_resumed_answer_envelope,
} from '../../../src/lib/governance/question_bridge.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function die(message) {
  console.error(message);
  process.exit(1);
}

function read_json(file_path) {
  return JSON.parse(fs.readFileSync(file_path, 'utf8'));
}

function write_json(file_path, value) {
  fs.mkdirSync(path.dirname(file_path), { recursive: true });
  fs.writeFileSync(file_path, `${JSON.stringify(value, null, 2)}\n`);
}

function get_flag(args, name) {
  const index = args.indexOf(name);
  if (index === -1) return null;
  return args[index + 1] || null;
}

function print_help() {
  console.log(`usage:
  acp-interview --question-request <file> --acp-response <file> [--out-dir <dir>] [--actor product_owner]
  acp-interview --emit-acp-request --question-request <file> [--out <file>]
  acp-interview --from-catalog --question-id Q-001 --domain-id d --prompt "..." --option id:label [--contract-hash sha256:...] [--out <file>]

Maps Cursor ACP cursor/ask_question answered outcomes to RESUMED_ANSWER_ENVELOPE_JSON.
Does not spawn agent acp itself — see packages/acp-interview-harness/README.md.`);
}

function parse_options(args) {
  const options = [];
  for (let index = 0; index < args.length; index += 1) {
    if (args[index] === '--option') {
      const raw = args[index + 1];
      if (!raw || !raw.includes(':')) die('--option must be id:label');
      const colon = raw.indexOf(':');
      options.push({ id: raw.slice(0, colon), label: raw.slice(colon + 1) });
      index += 1;
    }
  }
  return options;
}

function to_acp_request(question_request, tool_call_id = 'call_delivery_os_interview') {
  return {
    toolCallId: tool_call_id,
    title: `Delivery OS interview ${question_request.question_id}`,
    questions: [
      {
        id: question_request.question_id,
        prompt: question_request.prompt,
        options: (question_request.options || []).map((option) => ({
          id: option.id,
          label: option.label,
        })),
        allowMultiple: Boolean(question_request.allow_multiple),
      },
    ],
  };
}

function main() {
  const args = process.argv.slice(2);
  if (!args.length || args.includes('--help') || args.includes('-h')) {
    print_help();
    return;
  }

  if (args.includes('--from-catalog')) {
    const question_id = get_flag(args, '--question-id');
    const domain_id = get_flag(args, '--domain-id');
    const prompt = get_flag(args, '--prompt');
    const contract_hash = get_flag(args, '--contract-hash') || 'sha256:pending';
    if (!question_id || !domain_id || !prompt) {
      die('--from-catalog requires --question-id --domain-id --prompt');
    }
    const request = build_question_request_from_catalog({
      question_id,
      domain_id,
      prompt,
      context: get_flag(args, '--context') || '',
      options: parse_options(args),
      allow_multiple: args.includes('--allow-multiple'),
      free_text_policy: get_flag(args, '--free-text-policy') || 'disallowed',
      contract_hash,
    });
    const out = get_flag(args, '--out') || path.join(process.cwd(), 'question-request.json');
    write_json(out, request);
    console.log(JSON.stringify({ ok: true, out, question_id }, null, 2));
    return;
  }

  const question_request_path = get_flag(args, '--question-request');
  if (!question_request_path) die('--question-request is required');
  const question_request = read_json(question_request_path);

  if (args.includes('--emit-acp-request')) {
    const acp_request = to_acp_request(question_request);
    const out = get_flag(args, '--out') || path.join(process.cwd(), 'acp-ask-question-request.json');
    write_json(out, acp_request);
    console.log(JSON.stringify({ ok: true, out, method: 'cursor/ask_question' }, null, 2));
    return;
  }

  const acp_response_path = get_flag(args, '--acp-response');
  if (!acp_response_path) die('--acp-response is required (or use --emit-acp-request)');
  const acp_response = read_json(acp_response_path);

  const contract_hash = question_request.contract_hash;
  const request_validation = validate_question_request(question_request, contract_hash);
  if (!request_validation.valid) {
    die(`invalid question_request: ${request_validation.errors.join('; ')}`);
  }

  const mapped = map_acp_ask_question_response({
    acp_response,
    question_id: question_request.question_id,
  });
  if (!mapped.ok) die(mapped.error);

  const resumed_answer = build_resumed_answer_envelope({
    question_request,
    selectedOptionIds: mapped.selected_option_ids,
    user_actor: get_flag(args, '--actor') || 'product_owner',
    interaction_mode: 'acp_ask_question',
    contract_hash,
  });

  const envelope_validation = validate_resumed_answer_envelope({
    question_request,
    resumed_answer,
    expected_contract_hash: contract_hash,
  });
  if (!envelope_validation.valid) {
    die(`invalid resumed_answer: ${envelope_validation.errors.join('; ')}`);
  }

  const out_dir = get_flag(args, '--out-dir') || path.join(process.cwd(), 'docs/delivery/machine/audit');
  const request_out = path.join(out_dir, `question-request-${question_request.question_id}.json`);
  const answer_out = path.join(out_dir, `resumed-answer-${question_request.question_id}.json`);
  write_json(request_out, question_request);
  write_json(answer_out, resumed_answer);

  console.log(JSON.stringify({
    ok: true,
    question_id: question_request.question_id,
    interaction_mode: 'acp_ask_question',
    question_request_path: request_out,
    resumed_answer_path: answer_out,
    selected_option_ids: resumed_answer.selected_option_ids,
    next: 'Task delivery-interview record-only with these files + DELEGATION_ENVELOPE_JSON',
  }, null, 2));
}

main();

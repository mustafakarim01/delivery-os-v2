import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { omit_nullish } from '../utils/sanitize.mjs';

const package_root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

export function read_yaml(file_path) {
  const content = fs.readFileSync(file_path, 'utf8');
  return YAML.parse(content);
}

export function write_yaml(file_path, data) {
  fs.mkdirSync(path.dirname(file_path), { recursive: true });
  fs.writeFileSync(file_path, YAML.stringify(omit_nullish(data)));
}

export function load_schema(schema_name) {
  const schema_path = path.join(package_root, 'packages', 'schemas', schema_name);
  return JSON.parse(fs.readFileSync(schema_path, 'utf8'));
}

export function create_validator(schema_name) {
  const ajv = new Ajv2020({ allErrors: true, strict: false });
  addFormats(ajv);
  const schema = load_schema(schema_name);
  const schemas_root = path.join(package_root, 'packages', 'schemas');
  for (const candidate_name of fs.readdirSync(schemas_root)) {
    if (!candidate_name.endsWith('.schema.json') || candidate_name === schema_name) continue;
    const candidate = load_schema(candidate_name);
    if (candidate.$id) ajv.addSchema(candidate, candidate_name);
  }
  return ajv.compile(schema);
}

export function validate_document(schema_name, document) {
  const validate = create_validator(schema_name);
  const valid = validate(document);
  return {
    valid,
    errors: valid ? [] : (validate.errors || []).map((error) => `${error.instancePath || '/'} ${error.message}`),
  };
}

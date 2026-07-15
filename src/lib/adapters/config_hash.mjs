import crypto from 'node:crypto';
import fs from 'node:fs';

export function config_file_hash(config_path) {
  const content = fs.readFileSync(config_path);
  return `sha256:${crypto.createHash('sha256').update(content).digest('hex')}`;
}

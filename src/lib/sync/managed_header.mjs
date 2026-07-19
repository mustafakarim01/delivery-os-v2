import path from 'node:path';
import { DELIVERY_OS_VERSION } from '../governance/phases.mjs';

export const MANAGED_HEADER = '@delivery-os/managed';
const MANAGED_HEADER_PATTERN = /^(?:#\s|\/\/\s)@delivery-os\/managed version=/;

function strip_shebang(content) {
  if (!content.startsWith('#!')) return content;
  const newline_index = content.indexOf('\n');
  if (newline_index === -1) return '';
  return content.slice(newline_index + 1);
}

function managed_header_line(version, file_path = '') {
  const ext = path.extname(file_path).toLowerCase();
  const prefix = ['.mjs', '.js', '.cjs'].includes(ext) ? '// ' : '# ';
  return `${prefix}${MANAGED_HEADER} version=${version}`;
}

export function has_managed_header(content) {
  const body = strip_shebang(content).trimStart();
  if (MANAGED_HEADER_PATTERN.test(body)) return true;
  if (!body.startsWith('---\n')) return false;
  const closing_index = body.indexOf('\n---', 4);
  if (closing_index === -1) return false;
  const after_frontmatter = body.slice(closing_index + 4).trimStart();
  return MANAGED_HEADER_PATTERN.test(after_frontmatter);
}

export function with_managed_header(content, version = DELIVERY_OS_VERSION, file_path = '') {
  const header_line = managed_header_line(version, file_path);
  if (content.startsWith('#!')) {
    const newline_index = content.indexOf('\n');
    if (newline_index === -1) {
      return `${content}\n${header_line}\n`;
    }
    const shebang = content.slice(0, newline_index + 1);
    const rest = content.slice(newline_index + 1);
    return `${shebang}${header_line}\n${rest}`;
  }
  if (content.startsWith('---\n')) {
    const closing_index = content.indexOf('\n---', 4);
    if (closing_index !== -1) {
      const frontmatter_end = closing_index + 4;
      const frontmatter = content.slice(0, frontmatter_end);
      const rest = content.slice(frontmatter_end)
        .replace(/^(?:\r?\n)?(?:(?:#|\/\/) @delivery-os\/managed version=\S+\r?\n)+/, '\n');
      return `${frontmatter}\n${header_line}${rest.startsWith('\n') ? rest : `\n${rest}`}`;
    }
  }
  const stripped = content.replace(/^(?:(?:#|\/\/) @delivery-os\/managed version=\S+\r?\n)+/, '');
  return `${header_line}\n${stripped}`;
}

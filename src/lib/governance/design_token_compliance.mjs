import fs from 'node:fs';
import path from 'node:path';
import { resolve_repo_path } from '../utils/paths.mjs';
import { read_yaml } from '../schema/loader.mjs';
import { detect_layout_from_disk } from './delivery_layout.mjs';
import { load_design_standards_decision } from './design_standards.mjs';
import { design_tokens_rel, load_visual_identity_spec } from './visual_identity.mjs';
import { list_screen_specs } from './design_constitution.mjs';

export const DESIGN_TOKEN_COMPLIANCE_PHASES = new Set([
  '06_prototype_build',
  '07_prototype_visual_ux_review',
  '08_prototype_approval',
  '10_implementation',
  '11_refactor_and_code_quality_review',
  '12_production_visual_ux_review',
]);

const TOKEN_CSS_VAR_MAP = {
  'brand.primary': ['--primary', '--color-primary'],
  'brand.secondary': ['--secondary', '--color-secondary'],
  'font.family.sans': ['--font-sans'],
};

const DEFAULT_REQUIRED_BINDINGS = [
  'brand.primary',
  'brand.secondary',
  'font.family.sans',
];

const HARDCODED_PALETTE_PATTERN = /\b(?:bg|text|border|ring|fill|stroke|from|to|via)-(?:emerald|amber|green|orange|teal|lime)-(?:50|100|200|300|400|500|600|700|800|900|950)\b/g;

function resolve_design_enforcement(config = null) {
  const configured = config?.design_enforcement || {};
  return {
    theme_css_path: configured.theme_css_path || 'resources/css/app.css',
    fail_on_hardcoded_palette: configured.fail_on_hardcoded_palette !== false,
    required_token_bindings: Array.isArray(configured.required_token_bindings) && configured.required_token_bindings.length
      ? configured.required_token_bindings.map(String)
      : DEFAULT_REQUIRED_BINDINGS,
    scan_implementation_paths: Array.isArray(configured.scan_implementation_paths)
      ? configured.scan_implementation_paths.map(String)
      : [],
  };
}

function get_nested_token_value(tokens_doc, token_path) {
  const parts = token_path.split('.');
  let current = tokens_doc;
  for (const part of parts) {
    if (current == null || typeof current !== 'object') return null;
    current = current[part];
  }
  if (current && typeof current === 'object' && '$value' in current) {
    return current.$value;
  }
  return typeof current === 'string' ? current : null;
}

export function hex_to_rgb(hex) {
  const normalized = String(hex).trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) return null;
  return {
    r: parseInt(normalized.slice(0, 2), 16),
    g: parseInt(normalized.slice(2, 4), 16),
    b: parseInt(normalized.slice(4, 6), 16),
  };
}

function hsl_to_rgb(h, s, l) {
  const hue = Number(h);
  const sat = Number(s) / 100;
  const light = Number(l) / 100;
  const chroma = (1 - Math.abs(2 * light - 1)) * sat;
  const intermediate = chroma * (1 - Math.abs(((hue / 60) % 2) - 1));
  let red = 0;
  let green = 0;
  let blue = 0;
  if (hue >= 0 && hue < 60) {
    red = chroma;
    green = intermediate;
  } else if (hue < 120) {
    red = intermediate;
    green = chroma;
  } else if (hue < 180) {
    green = chroma;
    blue = intermediate;
  } else if (hue < 240) {
    green = intermediate;
    blue = chroma;
  } else if (hue < 300) {
    red = intermediate;
    blue = chroma;
  } else {
    red = chroma;
    blue = intermediate;
  }
  const offset = light - chroma / 2;
  return {
    r: Math.round((red + offset) * 255),
    g: Math.round((green + offset) * 255),
    b: Math.round((blue + offset) * 255),
  };
}

export function parse_css_color(value) {
  const trimmed = String(value || '').trim().replace(/;$/, '');
  const hex_match = trimmed.match(/^#([0-9a-fA-F]{6})$/);
  if (hex_match) return hex_to_rgb(`#${hex_match[1]}`);

  const hsl_match = trimmed.match(/^hsl\(\s*([0-9.]+)\s+([0-9.]+)%\s+([0-9.]+)%\s*\)$/i);
  if (hsl_match) return hsl_to_rgb(hsl_match[1], hsl_match[2], hsl_match[3]);

  const hsl_comma_match = trimmed.match(/^hsl\(\s*([0-9.]+)\s*,\s*([0-9.]+)%\s*,\s*([0-9.]+)%\s*\)$/i);
  if (hsl_comma_match) return hsl_to_rgb(hsl_comma_match[1], hsl_comma_match[2], hsl_comma_match[3]);

  return null;
}

function rgb_distance(a, b) {
  return Math.sqrt((a.r - b.r) ** 2 + (a.g - b.g) ** 2 + (a.b - b.b) ** 2);
}

export function colors_match(expected, actual, tolerance = 18) {
  const expected_rgb = typeof expected === 'string' ? parse_css_color(expected) || hex_to_rgb(expected) : expected;
  const actual_rgb = typeof actual === 'string' ? parse_css_color(actual) : actual;
  if (!expected_rgb || !actual_rgb) return false;
  return rgb_distance(expected_rgb, actual_rgb) <= tolerance;
}

function extract_css_custom_properties(css_text) {
  const properties = new Map();
  const block_pattern = /([^{}]+)\{([^{}]*)\}/g;
  let match = block_pattern.exec(css_text);
  while (match) {
    const declarations = match[2];
    for (const declaration of declarations.split(';')) {
      const trimmed = declaration.trim();
      if (!trimmed.startsWith('--')) continue;
      const separator = trimmed.indexOf(':');
      if (separator <= 0) continue;
      const property_name = trimmed.slice(0, separator).trim();
      const property_value = trimmed.slice(separator + 1).trim();
      properties.set(property_name, property_value);
    }
    match = block_pattern.exec(css_text);
  }
  return properties;
}

function resolve_css_value(properties, raw_value, depth = 0) {
  if (depth > 8) return raw_value;
  const trimmed = String(raw_value || '').trim();
  const var_match = trimmed.match(/^var\(\s*(--[^,)]+)(?:\s*,\s*([^)]+))?\s*\)$/);
  if (!var_match) return trimmed;
  const referenced = properties.get(var_match[1]);
  if (referenced) return resolve_css_value(properties, referenced, depth + 1);
  return var_match[2] ? var_match[2].trim() : trimmed;
}

function load_design_tokens(root_path, options = {}) {
  const layout = options.layout || detect_layout_from_disk(root_path, options.config ?? null);
  const spec_result = load_visual_identity_spec(root_path, { layout, config: options.config });
  const tokens_rel = spec_result.document?.design_tokens_path || design_tokens_rel(layout);
  const tokens_abs = resolve_repo_path(root_path, tokens_rel);
  if (!fs.existsSync(tokens_abs)) {
    return { ok: false, error: `design tokens missing: ${tokens_rel}` };
  }
  try {
    return { ok: true, document: JSON.parse(fs.readFileSync(tokens_abs, 'utf8')), tokens_rel };
  } catch (error) {
    return { ok: false, error: `design tokens invalid JSON at ${tokens_rel}: ${error.message}` };
  }
}

function collect_implementation_paths(root_path, options = {}) {
  const paths = new Set();
  const screen_result = list_screen_specs(root_path, options);
  for (const spec of screen_result.specs || []) {
    if (spec.implementation_path) paths.add(spec.implementation_path);
  }
  return [...paths];
}

function scan_file_for_hardcoded_palette(relative_path, root_path) {
  const absolute_path = resolve_repo_path(root_path, relative_path);
  if (!fs.existsSync(absolute_path)) return [];
  const content = fs.readFileSync(absolute_path, 'utf8');
  const matches = content.match(HARDCODED_PALETTE_PATTERN) || [];
  return [...new Set(matches)];
}

export function assess_design_token_compliance(root_path, options = {}) {
  const errors = [];
  const config = options.config ?? (fs.existsSync(path.join(root_path, 'delivery.config.yaml'))
    ? read_yaml(path.join(root_path, 'delivery.config.yaml'))
    : null);
  const layout = options.layout || detect_layout_from_disk(root_path, config ?? null);
  const decision = load_design_standards_decision(root_path, { layout, config });
  if (!decision.found) {
    return { valid: true, errors, required: false, brand_token_compliance: 'pass' };
  }

  const enforcement = resolve_design_enforcement(config);
  const tokens_result = load_design_tokens(root_path, { layout, config });
  if (!tokens_result.ok) {
    errors.push(tokens_result.error);
    return { valid: false, errors, required: true, brand_token_compliance: 'fail' };
  }

  const theme_abs = resolve_repo_path(root_path, enforcement.theme_css_path);
  if (!fs.existsSync(theme_abs)) {
    errors.push(`design token theme CSS missing: ${enforcement.theme_css_path}`);
    return { valid: false, errors, required: true, brand_token_compliance: 'fail' };
  }

  const css_properties = extract_css_custom_properties(fs.readFileSync(theme_abs, 'utf8'));
  for (const token_binding of enforcement.required_token_bindings) {
    const expected_value = get_nested_token_value(tokens_result.document, token_binding);
    if (!expected_value) {
      errors.push(`design-tokens.json missing required binding ${token_binding}`);
      continue;
    }

    const css_vars = TOKEN_CSS_VAR_MAP[token_binding] || [`--${token_binding.replace(/\./g, '-')}`];
    const css_var = css_vars.find((candidate) => css_properties.has(candidate));
    if (!css_var) {
      errors.push(`theme CSS missing variable for ${token_binding} (expected one of ${css_vars.join(', ')})`);
      continue;
    }

    const resolved_value = resolve_css_value(css_properties, css_properties.get(css_var));
    if (token_binding.startsWith('font.')) {
      const expected_font = String(expected_value).split(',')[0].trim().replace(/['"]/g, '').toLowerCase();
      const actual_font = String(resolved_value).split(',')[0].trim().replace(/['"]/g, '').toLowerCase();
      if (!actual_font.includes(expected_font)) {
        errors.push(`${token_binding} font mismatch: expected ${expected_font}, found ${actual_font || resolved_value}`);
      }
      continue;
    }

    if (!colors_match(expected_value, resolved_value)) {
      errors.push(`${token_binding} color mismatch: token ${expected_value} != CSS ${css_var} ${resolved_value}`);
    }
  }

  if (enforcement.fail_on_hardcoded_palette) {
    const scan_paths = [
      ...collect_implementation_paths(root_path, { layout, config }),
      ...enforcement.scan_implementation_paths,
    ];
    if (!scan_paths.length) {
      return {
        valid: errors.length === 0,
        errors,
        required: true,
        brand_token_compliance: errors.length === 0 ? 'pass' : 'fail',
      };
    }
    for (const scan_path of scan_paths) {
      const absolute_scan_path = resolve_repo_path(root_path, scan_path);
      if (!fs.existsSync(absolute_scan_path)) continue;
      const files = fs.statSync(absolute_scan_path).isDirectory()
        ? walk_vue_files(absolute_scan_path)
        : [absolute_scan_path];
      for (const file_abs of files) {
        const relative_path = path.relative(root_path, file_abs).split(path.sep).join('/');
        const matches = scan_file_for_hardcoded_palette(relative_path, root_path);
        if (matches.length) {
          errors.push(`hardcoded Tailwind palette in ${relative_path}: ${matches.slice(0, 5).join(', ')}`);
        }
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    required: true,
    brand_token_compliance: errors.length === 0 ? 'pass' : 'fail',
  };
}

function walk_vue_files(directory_abs) {
  const results = [];
  for (const entry of fs.readdirSync(directory_abs, { withFileTypes: true })) {
    const entry_abs = path.join(directory_abs, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk_vue_files(entry_abs));
      continue;
    }
    if (/\.(vue|tsx|jsx|css)$/.test(entry.name)) results.push(entry_abs);
  }
  return results;
}

export function validate_design_token_compliance(progress, root_path, options = {}) {
  if (!root_path) return { valid: true, errors: [], brand_token_compliance: 'pass' };

  const current_phase = progress?.project?.current_phase;
  const active_phase = DESIGN_TOKEN_COMPLIANCE_PHASES.has(current_phase)
    || Object.entries(progress?.phases || {}).some(
      ([phase_id, phase_state]) => DESIGN_TOKEN_COMPLIANCE_PHASES.has(phase_id)
        && ['in_progress', 'changes_required', 'approved'].includes(phase_state?.status),
    );

  if (!active_phase) {
    return { valid: true, errors: [], brand_token_compliance: 'pass' };
  }

  const result = assess_design_token_compliance(root_path, options);
  return {
    valid: result.valid,
    errors: result.errors.map((message) => `design_token_compliance ${message}`),
    brand_token_compliance: result.brand_token_compliance,
  };
}

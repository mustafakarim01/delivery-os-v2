export function omit_nullish(value) {
  if (Array.isArray(value)) {
    return value.map((item) => omit_nullish(item));
  }
  if (value && typeof value === 'object') {
    const cleaned = {};
    for (const [key, nested_value] of Object.entries(value)) {
      if (nested_value === null || nested_value === undefined) continue;
      cleaned[key] = omit_nullish(nested_value);
    }
    return cleaned;
  }
  return value;
}

export function clean_scope(scope = {}) {
  return omit_nullish(scope);
}

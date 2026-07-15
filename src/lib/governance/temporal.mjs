export function is_valid_iso_timestamp(value) {
  if (!value || typeof value !== 'string') return false;
  const parsed = new Date(value);
  return !Number.isNaN(parsed.getTime());
}

export function timestamp_is_after(later_value, earlier_value) {
  if (!is_valid_iso_timestamp(later_value) || !is_valid_iso_timestamp(earlier_value)) return false;
  return new Date(later_value) > new Date(earlier_value);
}

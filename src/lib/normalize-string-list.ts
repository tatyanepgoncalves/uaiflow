export function normalizeStringList(value: unknown): string[] {
  if (typeof value === 'string') {
    const normalizedValue = value.trim()
    return normalizedValue ? [normalizedValue] : []
  }

  if (!Array.isArray(value)) {
    return []
  }

  return value
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim())
    .filter(Boolean)
}

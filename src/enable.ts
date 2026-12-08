export function enable(prefix: string, names: readonly string[]): Record<string, 'error'> {
  return Object.fromEntries(names.map((name) => [`${prefix}${name}`, 'error']))
}

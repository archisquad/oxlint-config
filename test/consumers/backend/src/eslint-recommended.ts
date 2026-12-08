export function label(kind: number): string {
  switch (kind) {
    case 1:
      const name = 'one'
      return name
    case 2:
      kind += 1
    default:
      return 'other'
  }
}

export function hasId(record: object): boolean {
  try {
    return record.hasOwnProperty('id')
  } catch {}
  return false
}

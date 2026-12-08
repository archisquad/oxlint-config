export type Headers = Record<string, unknown>

export function parse(text: string): { id: number } {
  const data = JSON.parse(text)
  return data
}

export function first(items: string[]): string {
  return items.find(Boolean)!
}

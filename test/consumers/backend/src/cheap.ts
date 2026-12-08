export function sameNumber(a: number, b: string): boolean {
  return a == Number(b)
}

export function point(x: number, y: number): { x: number; y: number } {
  return { x: x, y: y }
}

export function last(items: readonly string[]): string | undefined {
  return items[items.length - 1]
}

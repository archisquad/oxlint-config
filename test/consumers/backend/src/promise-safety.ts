async function load(): Promise<number> {
  return 1
}

export function start(): void {
  load()
}

export async function value(): Promise<number> {
  return await 2
}

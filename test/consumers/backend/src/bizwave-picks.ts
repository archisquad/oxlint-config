import { readFile } from 'fs/promises'

export var counter = 0

export async function readAll(paths: string[]): Promise<string[]> {
  const contents: string[] = []
  for (const path of paths) {
    contents.push(await readFile(path, 'utf8'))
  }
  return contents
}

export function middleware(authorized: boolean): Response | undefined {
  if (!authorized) return new Response(null, { status: 401 })
}

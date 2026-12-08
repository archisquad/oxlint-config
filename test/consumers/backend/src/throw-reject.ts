export function fail(): never {
  throw 'boom'
}

export function refuse(): Promise<never> {
  return Promise.reject('refused')
}

export const ready = new Promise<void>((resolve) => resolve())

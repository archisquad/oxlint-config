import { describe, expect, it, test, vi } from 'vitest'

import { sum } from './sum.js'

describe('sum', () => {
  it.only('adds two numbers', () => {
    expect(sum(1, 2), 'small numbers').toBe(3)
  })

  test('adds negative numbers', () => {
    const spy = { log: vi.fn() }
    const stub = JSON.parse('{}') as { value?: number }
    expect(spy.log).not.toHaveBeenCalled()
    expect(sum(stub.value!, -1)).toBe(-1)
  })
})

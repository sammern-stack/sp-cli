import { describe, expect, it } from 'vitest'

describe('test setup', () => {
  it('runs a TypeScript test file with vitest', () => {
    const sum: number = 1 + 1
    expect(sum).toBe(2)
  })
})

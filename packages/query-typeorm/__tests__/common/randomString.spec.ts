import { randomString } from '../../src/common/randomString'

describe('randomString', () => {
  it('returns 32 lowercase hex characters without dashes', () => {
    expect(randomString()).toMatch(/^[0-9a-f]{32}$/)
  })

  it('returns a different value on each call', () => {
    expect(randomString()).not.toBe(randomString())
  })
})

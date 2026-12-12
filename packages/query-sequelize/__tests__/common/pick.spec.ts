import { pick } from '../../src/common/pick'

describe('pick', () => {
  it('copies only the given keys', () => {
    expect(pick({ a: 1, b: 'two', c: true }, ['a', 'c'])).toEqual({ a: 1, c: true })
  })

  it('keeps falsy and undefined values of present keys', () => {
    expect(pick({ a: 0, b: null, c: undefined }, ['a', 'b', 'c'])).toEqual({ a: 0, b: null, c: undefined })
    expect(Object.keys(pick({ c: undefined }, ['c']))).toEqual(['c'])
  })

  it('skips keys missing from the object', () => {
    const obj: Record<string, number> = { a: 1 }
    expect(pick(obj, ['a', 'missing'])).toEqual({ a: 1 })
  })

  it('returns an empty object for no keys and does not mutate the source', () => {
    const obj = { a: 1 }
    expect(pick(obj, [])).toEqual({})
    expect(obj).toEqual({ a: 1 })
  })
})

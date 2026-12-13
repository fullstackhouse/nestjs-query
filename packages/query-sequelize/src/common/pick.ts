/**
 * Returns a shallow copy of `obj` with only the given `keys` that exist on it (like `lodash.pick`).
 * @internal
 */
export function pick<T extends object, K extends keyof T>(obj: T, keys: readonly K[]): Pick<T, K> {
  const picked = {} as Pick<T, K>
  for (const key of keys) {
    if (key in obj) {
      picked[key] = obj[key]
    }
  }
  return picked
}

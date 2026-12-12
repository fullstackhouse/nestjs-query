import { randomUUID } from 'crypto'

const replacer = /-/g

export function randomString(): string {
  return randomUUID().replace(replacer, '')
}

import { registerEnumType } from '@nestjs/graphql'

import { getGraphqlEnumMetadata } from '../../src/common'

describe('getGraphqlEnumMetadata', () => {
  it('loads enums queued by registerEnumType', () => {
    enum ExternalUtilsSpecEnum {
      ONE = 'one'
    }
    registerEnumType(ExternalUtilsSpecEnum, { name: 'ExternalUtilsSpecEnum' })

    expect(getGraphqlEnumMetadata(ExternalUtilsSpecEnum)?.name).toBe('ExternalUtilsSpecEnum')
  })

  it('returns undefined for an unregistered enum', () => {
    enum UnregisteredSpecEnum {
      ONE = 'one'
    }

    expect(getGraphqlEnumMetadata(UnregisteredSpecEnum)).toBeUndefined()
  })
})

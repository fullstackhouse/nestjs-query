import { TypeMetadataStorage } from '@nestjs/graphql'
import { Class } from '@ptc-org/nestjs-query-core'

import { UnregisteredObjectType } from '../types/type.errors'

type ObjectTypeMetadata = ReturnType<typeof TypeMetadataStorage.getObjectTypesMetadata>[number]
type EnumMetadata = ReturnType<typeof TypeMetadataStorage.getEnumsMetadata>[number]

/**
 * `@nestjs/graphql` keeps its lazy metadata storage (where `registerEnumType` queues enums) on this
 * global in every supported version (11 to 13). Reading it avoids a deep import of
 * `dist/schema-builder/storages/lazy-metadata.storage`, which `@nestjs/graphql` >= 13.3 no longer
 * resolves without a file extension because its package `exports` map forbids it.
 */
type LazyMetadataStorageGlobal = { GqlLazyMetadataStorageHost?: { load(): void } }

/**
 * @internal
 */
export function findGraphqlObjectMetadata<T>(objType: Class<T>): ObjectTypeMetadata | undefined {
  return TypeMetadataStorage.getObjectTypesMetadata().find((o) => o.target === objType)
}

export function getGraphqlObjectMetadata<T>(objType: Class<T>, notFoundMsg: string): ObjectTypeMetadata {
  const metadata = findGraphqlObjectMetadata(objType)
  if (!metadata) {
    throw new UnregisteredObjectType(objType, notFoundMsg)
  }
  return metadata
}

export function getGraphqlObjectName<DTO>(DTOClass: Class<DTO>, notFoundMsg: string): string {
  return getGraphqlObjectMetadata(DTOClass, notFoundMsg).name
}

// eslint-disable-next-line @typescript-eslint/ban-types
export function getGraphqlEnumMetadata(objType: object): EnumMetadata | undefined {
  // Enums registered with registerEnumType stay queued until the lazy metadata is loaded.
  const { GqlLazyMetadataStorageHost } = globalThis as LazyMetadataStorageGlobal
  GqlLazyMetadataStorageHost?.load()
  return TypeMetadataStorage.getEnumsMetadata().find((o) => o.ref === objType)
}

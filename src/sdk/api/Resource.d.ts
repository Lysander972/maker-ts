/** @noSelf */
declare module 'maker/internal' {
  interface Resource extends Omit<
    Object,
    | 'name'
    | 'nameHash'
    | 'memoryUse'
    | 'Load'
    | 'Load'
    | 'Save'
    | 'Save'
    | 'GetName'
    | 'GetNameHash'
    | 'GetMemoryUse'
  > {
    name: string
    nameHash: StringHash | string
    memoryUse: number
    Load(source: Deserializer): boolean
    Load(fileName: string): boolean
    Save(dest: Serializer): boolean
    Save(fileName: string): boolean
    GetName(): string
    GetNameHash(): StringHash | string
    GetMemoryUse(): number
  }
  const Resource: {}
  interface ResourceWithMetadata extends Omit<
    Resource,
    'AddMetadata' | 'RemoveMetadata' | 'RemoveAllMetadata' | 'GetMetadata' | 'HasMetadata'
  > {
    AddMetadata(name: string, value: VariantInput): LuaMultiReturn<[undefined]>
    RemoveMetadata(name: string): LuaMultiReturn<[undefined]>
    RemoveAllMetadata(): LuaMultiReturn<[undefined]>
    GetMetadata(name: string): Variant
    HasMetadata(): boolean
  }
  const ResourceWithMetadata: {}
}

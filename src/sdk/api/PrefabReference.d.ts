/** @noSelf */
declare module 'maker/internal' {
  interface PrefabReference extends Omit<
    Component,
    | 'prefab'
    | 'prefabPath'
    | 'instanceNode'
    | 'SetPrefab'
    | 'GetPrefab'
    | 'GetPrefabPath'
    | 'GetInstanceNode'
    | 'Inline'
  > {
    prefab: PrefabResource
    prefabPath: string
    instanceNode: Node
    SetPrefab(resourceName: string): LuaMultiReturn<[undefined]>
    GetPrefab(): PrefabResource
    GetPrefabPath(): string
    GetInstanceNode(): Node
    Inline(): LuaMultiReturn<[undefined]>
  }
  const PrefabReference: {}
}

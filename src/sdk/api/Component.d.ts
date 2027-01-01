/** @noSelf */
declare module 'maker/internal' {
  /** AutoRemoveMode enum values */
  type AutoRemoveMode = number
  const REMOVE_DISABLED: AutoRemoveMode
  const REMOVE_COMPONENT: AutoRemoveMode
  const REMOVE_NODE: AutoRemoveMode
  interface Component extends Omit<
    Animatable,
    | 'ID'
    | 'replicated'
    | 'enabled'
    | 'enabledEffective'
    | 'node'
    | 'scene'
    | 'GetComponent'
    | 'SetEnabled'
    | 'Remove'
    | 'Dispose'
    | 'DrawDebugGeometry'
    | 'GetID'
    | 'IsReplicated'
    | 'GetNode'
    | 'GetScene'
    | 'IsEnabled'
    | 'IsEnabledEffective'
  > {
    ID: number
    replicated: boolean
    enabled: boolean
    enabledEffective: boolean
    node: Node
    scene: Scene
    GetComponent<
      K extends Parameters<__union_func__type_str__ret_ComponentT>[0],
      F extends Extract<
        __union_func__type_str__ret_ComponentT,
        (type: K, ...args: never[]) => unknown
      > = Extract<__union_func__type_str__ret_ComponentT, (type: K, ...args: never[]) => unknown>,
    >(
      type: K,
      ...args: Parameters<F> extends [unknown, ...infer Rest] ? Rest : never
    ): ReturnType<F>
    SetEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    Remove(): LuaMultiReturn<[undefined]>
    Dispose(): LuaMultiReturn<[undefined]>
    DrawDebugGeometry(debug: DebugRenderer, depthTest: boolean): LuaMultiReturn<[undefined]>
    GetID(): number
    IsReplicated(): boolean
    GetNode(): Node
    GetScene(): Scene
    IsEnabled(): boolean
    IsEnabledEffective(): boolean
  }
  const Component: {}
}

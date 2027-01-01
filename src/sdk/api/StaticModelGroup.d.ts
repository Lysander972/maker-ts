/** @noSelf */
declare module 'maker/internal' {
  interface StaticModelGroup extends Omit<
    StaticModel,
    | 'numInstanceNodes'
    | 'AddInstanceNode'
    | 'RemoveInstanceNode'
    | 'RemoveAllInstanceNodes'
    | 'GetNumInstanceNodes'
    | 'GetInstanceNode'
  > {
    numInstanceNodes: number
    AddInstanceNode(node: Node): LuaMultiReturn<[undefined]>
    RemoveInstanceNode(node: Node): LuaMultiReturn<[undefined]>
    RemoveAllInstanceNodes(): LuaMultiReturn<[undefined]>
    GetNumInstanceNodes(): number
    GetInstanceNode(index: number): Node
  }
  const StaticModelGroup: {}
}

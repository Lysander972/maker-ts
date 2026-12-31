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
    AddInstanceNode(node: Node): undefined
    RemoveInstanceNode(node: Node): undefined
    RemoveAllInstanceNodes(): undefined
    GetNumInstanceNodes(): number
    GetInstanceNode(index: number): Node
  }
  const StaticModelGroup: {}
}

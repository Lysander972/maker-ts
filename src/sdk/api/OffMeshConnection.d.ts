/** @noSelf */
declare module 'maker/internal' {
  interface OffMeshConnection extends Omit<
    Component,
    | 'endPoint'
    | 'radius'
    | 'bidirectional'
    | 'mask'
    | 'areaID'
    | 'SetEndPoint'
    | 'SetRadius'
    | 'SetBidirectional'
    | 'SetMask'
    | 'SetAreaID'
    | 'GetEndPoint'
    | 'GetRadius'
    | 'IsBidirectional'
    | 'GetMask'
    | 'GetAreaID'
  > {
    endPoint: Node
    radius: number
    bidirectional: boolean
    mask: number
    areaID: number
    SetEndPoint(node: Node): LuaMultiReturn<[undefined]>
    SetRadius(radius: number): LuaMultiReturn<[undefined]>
    SetBidirectional(enabled: boolean): LuaMultiReturn<[undefined]>
    SetMask(newMask: number): LuaMultiReturn<[undefined]>
    SetAreaID(newAreaID: number): LuaMultiReturn<[undefined]>
    GetEndPoint(): Node
    GetRadius(): number
    IsBidirectional(): boolean
    GetMask(): number
    GetAreaID(): number
  }
  const OffMeshConnection: {}
}

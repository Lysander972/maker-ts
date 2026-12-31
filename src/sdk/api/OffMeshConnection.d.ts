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
    SetEndPoint(node: Node): undefined
    SetRadius(radius: number): undefined
    SetBidirectional(enabled: boolean): undefined
    SetMask(newMask: number): undefined
    SetAreaID(newAreaID: number): undefined
    GetEndPoint(): Node
    GetRadius(): number
    IsBidirectional(): boolean
    GetMask(): number
    GetAreaID(): number
  }
  const OffMeshConnection: {}
}

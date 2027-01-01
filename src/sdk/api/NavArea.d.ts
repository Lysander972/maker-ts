/** @noSelf */
declare module 'maker/internal' {
  interface NavArea extends Omit<
    Component,
    | 'areaID'
    | 'boundingBox'
    | 'worldBoundingBox'
    | 'GetAreaID'
    | 'SetAreaID'
    | 'GetBoundingBox'
    | 'SetBoundingBox'
    | 'GetWorldBoundingBox'
  > {
    areaID: number
    boundingBox: BoundingBox
    worldBoundingBox: BoundingBox
    GetAreaID(): number
    SetAreaID(param0: number): LuaMultiReturn<[undefined]>
    GetBoundingBox(): BoundingBox
    SetBoundingBox(bnds: BoundingBox): LuaMultiReturn<[undefined]>
    GetWorldBoundingBox(): BoundingBox
  }
  const NavArea: {}
}
